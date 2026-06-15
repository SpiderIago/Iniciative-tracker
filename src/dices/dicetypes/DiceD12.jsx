export default function DiceD12({ value, discarded }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-24 h-24 transition-all ${
        discarded ? "opacity-40 scale-90" : ""
      }`}
    >
      <polygon
        points="50,5 80,20 95,50 80,80 50,95 20,80 5,50 20,20"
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