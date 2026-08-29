// src/components/GridBackground.jsx
// Subtle static grid + ambient glow — pure CSS, no JS, performant
export default function GridBackground() {
  return (
    <div className="grid-bg" aria-hidden="true">
      <div className="grid-bg__lines" />
      <div className="grid-bg__fade" />
    </div>
  )
}
