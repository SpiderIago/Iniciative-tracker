export default function DiceD20({ value, discarded }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-24 h-24 transition-all ${
        discarded ? "opacity-40 scale-90" : ""
      }`}
    >
      {/* faces */}
      <polygon
        points="50,5 90,30 75,85 25,85 10,30"
        fill="white"
        stroke="#ccc"
        strokeWidth="3"
      />

      {/* linhas internas (sensação de faces) */}
      <line x1="50" y1="5" x2="75" y2="85" stroke="#ddd" />
      <line x1="50" y1="5" x2="25" y2="85" stroke="#ddd" />
      <line x1="10" y1="30" x2="90" y2="30" stroke="#ddd" />

      {/* valor central */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontSize="36"
        fontWeight="bold"
        fill="#111"
      >
        {value}
      </text>
    </svg>
  )
}