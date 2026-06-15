export default function DiceD6({ value, discarded }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-24 h-24 transition-all ${
        discarded ? "opacity-40 scale-90" : ""
      }`}

    >
      {/* face */}
      <rect
        x="5"
        y="5"
        width="90"
        height="90"
        rx="12"
        fill="white"
        stroke="#ccc"
        strokeWidth="4"
      />

      {/* valor central */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontSize="42"
        fontWeight="bold"
        fill="#111"
      >
        {value}
      </text>
    </svg>
  )
}
