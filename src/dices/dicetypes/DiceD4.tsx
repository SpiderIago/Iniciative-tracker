type DiceSVGProps = {
  value: number
  className?: string
}

export default function DiceD4({ value, className }: DiceSVGProps) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* D4 com correção visual de base */}
      <path
        d="
          M 50 8
          Q 52 10 54 12
          L 92 88
          Q 90 92 86 92
          L 14 92
          Q 10 92 8 88
          L 46 12
          Q 48 10 50 8
          Z
        "
        fill="white"
        stroke="#ccc"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* número centralizado no centroide visual */}
      <text
        x="50"
        y="60"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="26"
        fontWeight="bold"
        fill="#111"
      >
        {value}
      </text>
    </svg>
  )
}