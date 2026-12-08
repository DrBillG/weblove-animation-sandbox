export function HoverLiftCard() {
  return (
    <button type="button" className="hover-lift">
      <span className="hover-lift-kicker">300ms · ease-out</span>
      <span className="hover-lift-title">Tap or hover to lift</span>
      <span className="hover-lift-copy">
        Two pixels up, a soft shadow, then ease-out so it settles instead of
        stopping like a robot. Linear felt the same distance — just stiffer.
      </span>
    </button>
  )
}
