type HexagonBadgeProps = {
  className?: string
}

export function HexagonBadge({ className }: HexagonBadgeProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="25,6 75,6 100,50 75,94 25,94 0,50"
        fill="white"
        stroke="black"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  )
}