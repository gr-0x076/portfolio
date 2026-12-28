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

  float fieldHeight(vec2 p, float t, float scrollPhase) {
    float waveA = sin(p.x * 0.42 + t * 0.36) * cos(p.y * 0.36 - t * 0.22) * 1.15;
    float waveB = sin((p.x * 0.24 - p.y * 0.28) * 1.8 + t * 0.18) * 0.65;
    float ridge = cos(length(p * vec2(0.75, 0.95)) * 0.58 - t * 0.44) * 0.48;
    float saddle = (p.x * p.x - p.y * p.y) * 0.011 * (1.0 - smoothstep(0.1, 0.85, scrollPhase));
    float calmFactor = mix(1.0, 0.48, smoothstep(0.05, 0.65, scrollPhase));
    return (waveA + waveB + ridge + saddle) * calmFactor;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = fieldHeight(pos.xy, uTime, uScroll);

    vec2 mouseWorld = uMouse * vec2(11.5, 7.2);
    float dist = length(pos.xy - mouseWorld);
    vMouseDist = dist;
    float ripple = exp(-dist * dist * 0.11) * (0.95 + sin(dist * 2.1 - uTime * 3.6) * 0.32);
    h += ripple * uPointerActive * 1.25;

    float velBoost = clamp(abs(uVelocity) * 0.025, 0.0, 0.42);
    h += sin(pos.x * 0.9 + uTime * 1.5) * velBoost * 0.36;

    pos.z = h;
    vElevation = h;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SURFACE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uLight;
  uniform vec3 uAccent;
  uniform float uPointerActive;

  varying float vElevation;
  varying float vMouseDist;
  varying vec2 vUv;

  void main() {
    float freqMajor = 3.1;
    float freqMinor = 12.4;

    float cMajor = abs(sin(vElevation * 3.14159 * freqMajor));
    float lineMajor = 1.0 - smoothstep(0.015, 0.105, cMajor);

    float cMinor = abs(sin(vElevation * 3.14159 * freqMinor));
    float lineMinor = (1.0 - smoothstep(0.01, 0.072, cMinor)) * 0.25;

    vec2 gridUv = abs(fract(vUv * 26.0 - 0.5) - 0.5);
    float gridLine = 1.0 - smoothstep(0.0, 0.032, min(gridUv.x, gridUv.y));

    float heightNorm = clamp((vElevation + 1.8) / 3.6, 0.0, 1.0);
    float pulseWave = smoothstep(0.87, 1.0, sin(vUv.x * 10.0 - vUv.y * 6.0 - uTime * 0.9));
    float pointerGlow = exp(-vMouseDist * vMouseDist * 0.075) * uPointerActive;

    vec2 centered = vUv - 0.5;
    float radialFade = 1.0 - smoothstep(0.24, 0.53, length(centered));
    float scrollDim = mix(1.0, 0.44, smoothstep(0.06, 0.42, uScroll));
    scrollDim = mix(scrollDim, 0.64, smoothstep(0.75, 1.0, uScroll));

    float accentStrength = lineMajor * (pulseWave * 0.85 + pointerGlow * 1.05 + smoothstep(0.70, 0.96, heightNorm) * 0.62);

    // Dark theme: deep graphite + cool silver ridges + restrained vermilion peaks
    vec3 darkBase = vec3(0.085, 0.095, 0.12) * (0.28 + heightNorm * 0.52);
    vec3 darkColor = darkBase
      + vec3(0.60, 0.63, 0.70) * lineMinor * 0.62
      + vec3(0.64, 0.67, 0.74) * lineMajor * (0.44 + heightNorm * 0.52)
      + vec3(0.32, 0.35, 0.42) * gridLine * 0.11
      + uAccent * accentStrength * 0.98
      + uAccent * pointerGlow * 0.11;

    float darkAlpha = (0.09 + lineMajor * 0.68 + lineMinor * 0.28 + gridLine * 0.10 + pointerGlow * 0.22);

    // Light theme (Daylight Paper): etched charcoal topographic ink + burnt terracotta peaks
    vec3 inkCharcoal = vec3(0.11, 0.12, 0.14);
    float lightLineMix = clamp(lineMajor * 0.65 + lineMinor * 0.42 + gridLine * 0.14, 0.0, 1.0);
    vec3 lightColor = mix(inkCharcoal, uAccent, clamp(accentStrength * 0.85 + pointerGlow * 0.35, 0.0, 0.92));
    float lightAlpha = (lightLineMix * 0.42 + accentStrength * 0.34 + pointerGlow * 0.09);

    vec3 finalColor = mix(darkColor, lightColor, uLight);
    float finalAlpha = mix(darkAlpha, lightAlpha, uLight) * radialFade * scrollDim;

    gl_FragColor = vec4(finalColor, clamp(finalAlpha, 0.0, 0.88));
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
    p.z += sin(p.x * 0.42 + uTime * 0.36) * cos(p.y * 0.36 - uTime * 0.22) * 1.15 * mix(1.0, 0.5, smoothstep(0.05, 0.6, uScroll));
    p.z += sin(uTime * 0.55 + aSeed * 6.28) * 0.24;

    vec2 mouseWorld = uMouse * vec2(11.5, 7.2);
    float d = length(p.xy - mouseWorld);
    float pull = exp(-d * d * 0.09) * uPointerActive;
    p.z += pull * 1.0;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aScale * uPixelRatio * (42.0 / max(-mvPos.z, 2.0));
    vHot = smoothstep(0.28, 0.9, pull + step(0.87, aSeed) * 0.5);
    vAlpha = (0.16 + 0.48 * aScale) * mix(1.0, 0.52, smoothstep(0.08, 0.5, uScroll));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  uniform vec3 uAccent;
  uniform float uLight;
  varying float vAlpha;
  varying float vHot;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = 1.0 - smoothstep(0.08, 0.5, d);
    vec3 baseCol = mix(vec3(0.75, 0.78, 0.85), vec3(0.16, 0.17, 0.20), uLight);
    vec3 col = mix(baseCol, uAccent, vHot * mix(0.85, 0.9, uLight));
    float alpha = core * vAlpha * mix(1.0, 0.42, uLight);
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function ManifoldCanvas({
  quality = 'high',
  theme = 'dark',
  accentHex = '#FF5A1F',
  scrollRef,
}) {
  const hostRef = useRef(null);
  const accentTargetRef = useRef(new THREE.Color(accentHex));
  const lightTargetRef = useRef(theme === 'light' ? 1 : 0);
  const particleMatRef = useRef(null);

  useEffect(() => {
    const c = new THREE.Color(accentHex || (theme === 'light' ? '#C23B12' : '#FF5A1F'));
    // Slight 0.78x desaturation on custom hover tints keeps transitions cinematic, never RGB-loud
    const hsl = {};
    c.getHSL(hsl);
    c.setHSL(hsl.h, Math.min(hsl.s * 0.86, 0.88), hsl.l);
    accentTargetRef.current.copy(c);
  }, [accentHex, theme]);

  useEffect(() => {
    lightTargetRef.current = theme === 'light' ? 1 : 0;
    if (particleMatRef.current) {
      particleMatRef.current.blending = theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending;
      particleMatRef.current.needsUpdate = true;
    }
  }, [theme]);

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
    const currentAccent = accentTargetRef.current.clone();
    let currentLight = lightTargetRef.current;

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
        uLight: { value: currentLight },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPointerActive: { value: 0 },
        uAccent: { value: currentAccent },
      },
    });

    const surfaceMesh = new THREE.Mesh(planeGeo, surfaceMat);
    scene.add(surfaceMesh);

    const particleCount = quality === 'high' ? 320 : 110;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const seeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = 0.28 + Math.random() * 1.1;
      scales[i] = 0.38 + Math.random() * 0.85;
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
      blending: lightTargetRef.current > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uScroll: { value: 0 },
        uLight: { value: currentLight },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPointerActive: { value: 0 },
        uAccent: { value: currentAccent },
      },
    });
    particleMatRef.current = particleMat;

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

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
      currentLight += (lightTargetRef.current - currentLight) * Math.min(dt * 5.0, 1);
      smoothMouse.lerp(targetMouse, Math.min(dt * 4.8, 1));
      smoothPointerActive += (pointerActiveTarget - smoothPointerActive) * Math.min(dt * 3.5, 1);
      currentAccent.lerp(accentTargetRef.current, Math.min(dt * 3.2, 1));

      const camX = smoothMouse.x * 1.1 + Math.sin(smoothScroll * Math.PI * 1.35) * 1.3;
      const camY = THREE.MathUtils.lerp(-10.8, -5.2, Math.min(smoothScroll * 1.5, 1)) + smoothMouse.y * 0.6;
      const camZ = THREE.MathUtils.lerp(8.4, 13.8, Math.sin(Math.min(smoothScroll, 1) * Math.PI * 0.85));
      camera.position.set(camX, camY, camZ);
      camera.lookAt(smoothMouse.x * 0.42, THREE.MathUtils.lerp(0.6, 0.0, smoothScroll), 0);

      surfaceMesh.rotation.z = Math.sin(t * 0.07) * 0.04 + smoothScroll * 0.34;
      particles.rotation.z = surfaceMesh.rotation.z;

      surfaceMat.uniforms.uTime.value = t;
      surfaceMat.uniforms.uScroll.value = smoothScroll;
      surfaceMat.uniforms.uVelocity.value = targetVel;
      surfaceMat.uniforms.uLight.value = currentLight;
      surfaceMat.uniforms.uMouse.value.copy(smoothMouse);
      surfaceMat.uniforms.uPointerActive.value = smoothPointerActive;

      particleMat.uniforms.uTime.value = t;
      particleMat.uniforms.uScroll.value = smoothScroll;
      particleMat.uniforms.uLight.value = currentLight;
      particleMat.uniforms.uMouse.value.copy(smoothMouse);
      particleMat.uniforms.uPointerActive.value = smoothPointerActive;

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      particleMatRef.current = null;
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
