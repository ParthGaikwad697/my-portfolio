/** Quiet CSS accent — no image. */
export default function LiquidBlobAccent({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden>
      <span className="holo-accent-orb" />
    </div>
  )
}
