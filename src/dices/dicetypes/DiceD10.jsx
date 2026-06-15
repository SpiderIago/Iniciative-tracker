export default function DiceD10({ value, discarded }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-24 h-24 transition-all ${
        discarded ? "opacity-40 scale-90" : ""
      }`}
    >
      <polygon
        points="50,5 85,35 70,95 30,95 15,35"
        fill="white"
        stroke="#ccc"
        strokeWidth="3"
      />

      <text
        x="50"
        y="64"
        textAnchor="middle"
        fontSize="34"
        fontWeight="bold"
        fill="#111"
      >
        {value}
      </text>
    </svg>
  )
}
