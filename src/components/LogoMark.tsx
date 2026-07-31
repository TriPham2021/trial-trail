type LogoMarkProps = {
  className?: string
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 32 32"
    >
      <path d="M16 3 27 9.5v13L16 29 5 22.5v-13L16 3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 10.5h10M11 16h7M11 21.5h10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
