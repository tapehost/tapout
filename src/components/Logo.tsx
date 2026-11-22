type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 28"
      fill="none"
      aria-hidden="true"
    >
      <text
        x="0"
        y="22"
        fill="currentColor"
        fontFamily="system-ui, sans-serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        Tapout
      </text>
      <rect x="96" y="6" width="3" height="16" fill="#e85d3a" />
    </svg>
  )
}