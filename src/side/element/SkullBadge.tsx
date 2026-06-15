type SkullBadgeProps = {
  className?: string
}

export function SkullBadge({ className }: SkullBadgeProps) {
  return (
    <svg
      viewBox="0 0 640 640"
      className={className + ' scale-[1.14]'}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="
          M480 491.4
          C538.5 447.4 576 379.8 576 304
          C576 171.5 461.4 64 320 64
          C178.6 64 64 171.5 64 304
          C64 379.8 101.5 447.4 160 491.4
          L160 528
          C160 554.5 181.5 576 208 576
          L240 576
          L240 536
          C240 522.7 250.7 512 264 512
          C277.3 512 288 522.7 288 536
          L288 576
          L352 576
          L352 536
          C352 522.7 362.7 512 376 512
          C389.3 512 400 522.7 400 536
          L400 576
          L432 576
          C458.5 576 480 554.5 480 528
          L480 491.4
          Z
        "
        fill="white"
        stroke="black"
        strokeWidth="24"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}