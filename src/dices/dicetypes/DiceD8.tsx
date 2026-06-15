type DiceSVGProps = {
  value: number
  className?: string
}

export default function DiceD8({ value, className }: DiceSVGProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
    >
      {/* hexágono */}
      <polygon
        points="
          50,5
          90,27
          90,73
          50,95
          10,73
          10,27
        "
        fill="white"
        stroke="#ccc"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* número central */}
      <text
        x="50"
        y="58"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="36"
        fontWeight="bold"
        fill="#111"
      >
        {value}
      </text>
    </svg>
  )
}