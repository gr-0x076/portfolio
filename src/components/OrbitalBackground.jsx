// src/components/OrbitalBackground.jsx
// Subtle space-inspired background: star field, technical grid, ambient glow
// No JS animation — pure CSS. Zero performance cost.

export default function OrbitalBackground() {
  return (
    <div className="orbital-bg" aria-hidden="true">
      <div className="orbital-bg__stars" />
      <div className="orbital-bg__grid" />
      <div className="orbital-bg__glow" />
    </div>
  )
}
