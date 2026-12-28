import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SURFACE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uVelocity;
  uniform vec2 uMouse;
  uniform float uPointerActive;

  varying float vElevation;
  varying float vMouseDist;
  varying vec2 vUv;
  varying float vDepth;

  // Smooth multi-harmonic eigen-surface echoing numerical optimization & loss landscapes
  float fieldHeight(vec2 p, float t, float scrollPhase) {
    float waveA = sin(p.x * 0.42 + t * 0.38) * cos(p.y * 0.36 - t * 0.24) * 1.15;
    float waveB = sin((p.x * 0.24 - p.y * 0.28) * 1.8 + t * 0.19) * 0.65;
    float ridge = cos(length(p * vec2(0.75, 0.95)) * 0.58 - t * 0.48) * 0.48;
    float saddle = (p.x * p.x - p.y * p.y) * 0.011 * (1.0 - smoothstep(0.1, 0.85, scrollPhase));
    float calmFactor = mix(1.0, 0.48, smoothstep(0.05, 0.65, scrollPhase));
    return (waveA + waveB + ridge + saddle) * calmFactor;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = fieldHeight(pos.xy, uTime, uScroll);

    // Localized cursor wave perturbation (world-plane projection)
    vec2 mouseWorld = uMouse * vec2(11.5, 7.2);
    float dist = length(pos.xy - mouseWorld);
    vMouseDist = dist;
    float ripple = exp(-dist * dist * 0.11) * (0.95 + sin(dist * 2.1 - uTime * 3.8) * 0.35);
    h += ripple * uPointerActive * 1.35;

    // Subtle velocity stretch during rapid scrolling
    float velBoost = clamp(abs(uVelocity) * 0.025, 0.0, 0.45);
    h += sin(pos.x * 0.9 + uTime * 1.6) * velBoost * 0.4;

    pos.z = h;
    vElevation = h;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vDepth = -mvPosition.z;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SURFACE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uAccent;
  uniform float uPointerActive;

  varying float vElevation;
  varying float vMouseDist;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    // Crisp dual-frequency topographic iso-contours (no extension required)
    float freqMajor = 3.1;
    float freqMinor = 12.4;

    float cMajor = abs(sin(vElevation * 3.14159 * freqMajor));
    float lineMajor = 1.0 - smoothstep(0.015, 0.11, cMajor);

    float cMinor = abs(sin(vElevation * 3.14159 * freqMinor));
    float lineMinor = (1.0 - smoothstep(0.01, 0.075, cMinor)) * 0.24;

    // Subtle grid reticle lines echoing scientific instrumentation
    vec2 gridUv = abs(fract(vUv * 26.0 - 0.5) - 0.5);
    float gridLine = 1.0 - smoothstep(0.0, 0.032, min(gridUv.x, gridUv.y));

    // Normalized height & traveling signal energy wave
    float heightNorm = clamp((vElevation + 1.8) / 3.6, 0.0, 1.0);
    float pulseWave = smoothstep(0.86, 1.0, sin(vUv.x * 10.0 - vUv.y * 6.0 - uTime * 0.95));

    // Mouse focus highlight
    float pointerGlow = exp(-vMouseDist * vMouseDist * 0.075) * uPointerActive;

    // Edge vignette & depth falloff so DOM text remains ultra-legible
    vec2 centered = vUv - 0.5;
    float radialFade = 1.0 - smoothstep(0.24, 0.53, length(centered));
    float scrollDim = mix(1.0, 0.42, smoothstep(0.06, 0.42, uScroll));
    scrollDim = mix(scrollDim, 0.62, smoothstep(0.75, 1.0, uScroll));

    vec3 baseGraphite = vec3(0.09, 0.10, 0.125);
    vec3 ridgeSilver = vec3(0.62, 0.65, 0.72);

    vec3 color = baseGraphite * (0.3 + heightNorm * 0.55);
    color += ridgeSilver * lineMinor * 0.65;
    color += ridgeSilver * lineMajor * (0.45 + heightNorm * 0.55);
    color += vec3(0.32, 0.35, 0.42) * gridLine * 0.13;

    // Surgical vermilion / dynamic accent highlights on peaks, pulses, and cursor zone
    float accentMask = lineMajor * (pulseWave * 1.05 + pointerGlow * 1.25 + smoothstep(0.68, 0.96, heightNorm) * 0.72);
    color += uAccent * accentMask * 1.3;
    color += uAccent * pointerGlow * 0.18;

    float alpha = (0.1 + lineMajor * 0.72 + lineMinor * 0.3 + gridLine * 0.11 + pointerGlow * 0.28);
    alpha *= radialFade * scrollDim;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
  }
`;

const PARTICLE_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aSeed;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uPointerActive;

  varying float vAlpha;
  varying float vHot;

  void main() {
    vec3 p = position;
    p.z += sin(p.x * 0.42 + uTime * 0.38) * cos(p.y * 0.36 - uTime * 0.24) * 1.15 * mix(1.0, 0.5, smoothstep(0.05, 0.6, uScroll));
    p.z += sin(uTime * 0.6 + aSeed * 6.28) * 0.25;

    vec2 mouseWorld = uMouse * vec2(11.5, 7.2);
    float d = length(p.xy - mouseWorld);
    float pull = exp(-d * d * 0.09) * uPointerActive;
    p.z += pull * 1.1;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aScale * uPixelRatio * (46.0 / max(-mvPos.z, 2.0));
    vHot = smoothstep(0.25, 0.9, pull + step(0.86, aSeed) * 0.55);
    vAlpha = (0.18 + 0.55 * aScale) * mix(1.0, 0.55, smoothstep(0.08, 0.5, uScroll));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  uniform vec3 uAccent;
  varying float vAlpha;
  varying float vHot;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = 1.0 - smoothstep(0.08, 0.5, d);
    vec3 col = mix(vec3(0.75, 0.78, 0.85), uAccent, vHot);
    gl_FragColor = vec4(col, core * vAlpha);
  }
`;

export default function ManifoldCanvas({ quality = 'high', accentHex = '#ff5a1f', scrollRef }) {
  const hostRef = useRef(null);
  const accentTargetRef = useRef(new THREE.Color(accentHex));

  useEffect(() => {
    accentTargetRef.current.set(accentHex || '#ff5a1f');
  }, [accentHex]);

  useEffect(() => {
    if (quality === 'off' || !hostRef.current) return undefined;

    const host = hostRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: quality === 'high',
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, quality === 'high' ? 2 : 1.25);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 80);
    camera.position.set(0, -10.8, 8.6);
    camera.lookAt(0, 0.6, 0);

    const segments = quality === 'high' ? 112 : 58;
    const planeGeo = new THREE.PlaneGeometry(30, 22, segments, segments);
    const currentAccent = new THREE.Color('#ff5a1f');

    const surfaceMat = new THREE.ShaderMaterial({
      vertexShader: SURFACE_VERTEX,
      fragmentShader: SURFACE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uVelocity: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPointerActive: { value: 0 },
        uAccent: { value: currentAccent },
      },
    });

    const surfaceMesh = new THREE.Mesh(planeGeo, surfaceMat);
    scene.add(surfaceMesh);

    // Subtle spectral vertex particles hovering over manifold ridges
    const particleCount = quality === 'high' ? 360 : 120;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const seeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = 0.28 + Math.random() * 1.1;
      scales[i] = 0.4 + Math.random() * 0.9;
      seeds[i] = Math.random();
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uScroll: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPointerActive: { value: 0 },
        uAccent: { value: currentAccent },
      },
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer tracking
    const targetMouse = new THREE.Vector2(0, 0);
    const smoothMouse = new THREE.Vector2(0, 0);
    let pointerActiveTarget = 0;
    let smoothPointerActive = 0;
    let contextLost = false;

    const handlePointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerActiveTarget = 1;
    };

    const handlePointerLeave = () => {
      pointerActiveTarget = 0;
    };

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
    };

    const handleContextRestored = () => {
      contextLost = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let rafId = 0;
    const clock = new THREE.Clock();
    let lastVisible = true;

    const handleVisibility = () => {
      lastVisible = document.visibilityState === 'visible';
      if (lastVisible) clock.getDelta();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    let smoothScroll = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!lastVisible || contextLost) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const targetScroll = scrollRef?.current?.progress ?? 0;
      const targetVel = scrollRef?.current?.velocity ?? 0;

      smoothScroll += (targetScroll - smoothScroll) * Math.min(dt * 4.5, 1);
      smoothMouse.lerp(targetMouse, Math.min(dt * 4.8, 1));
      smoothPointerActive += (pointerActiveTarget - smoothPointerActive) * Math.min(dt * 3.5, 1);
      currentAccent.lerp(accentTargetRef.current, Math.min(dt * 3.2, 1));

      // Scroll-choreographed camera rig: Hero hero-angle -> elevated blueprint -> closing horizon
      const camX = smoothMouse.x * 1.15 + Math.sin(smoothScroll * Math.PI * 1.35) * 1.35;
      const camY = THREE.MathUtils.lerp(-10.8, -5.2, Math.min(smoothScroll * 1.5, 1)) + smoothMouse.y * 0.65;
      const camZ = THREE.MathUtils.lerp(8.4, 13.8, Math.sin(Math.min(smoothScroll, 1) * Math.PI * 0.85));
      camera.position.set(camX, camY, camZ);
      camera.lookAt(smoothMouse.x * 0.45, THREE.MathUtils.lerp(0.6, 0.0, smoothScroll), 0);

      surfaceMesh.rotation.z = Math.sin(t * 0.07) * 0.04 + smoothScroll * 0.34;
      particles.rotation.z = surfaceMesh.rotation.z;

      surfaceMat.uniforms.uTime.value = t;
      surfaceMat.uniforms.uScroll.value = smoothScroll;
      surfaceMat.uniforms.uVelocity.value = targetVel;
      surfaceMat.uniforms.uMouse.value.copy(smoothMouse);
      surfaceMat.uniforms.uPointerActive.value = smoothPointerActive;

      particleMat.uniforms.uTime.value = t;
      particleMat.uniforms.uScroll.value = smoothScroll;
      particleMat.uniforms.uMouse.value.copy(smoothMouse);
      particleMat.uniforms.uPointerActive.value = smoothPointerActive;

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      planeGeo.dispose();
      surfaceMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [quality, scrollRef]);

  return (
    <div
      className={`manifold-stage ${quality === 'off' ? 'is-fallback' : ''}`}
      aria-hidden="true"
    >
      <div ref={hostRef} className="manifold-canvas-host" />
      <div className="manifold-fallback-grid" />
      <div className="manifold-vignette" />
    </div>
  );
}
