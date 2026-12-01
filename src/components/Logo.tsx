type LogoProps = {
  className?: string
  size?: number
}

export function Logo({ className = '', size = 36 }: LogoProps) {
  return (
    <a
      href="#top"
      className={`inline-flex items-center no-underline ${className}`}
      aria-label="Lensly — back to top"
    >
      <img
        src="/logo.jpg"
        alt="Lensly"
        width={size}
        height={size}
        className="rounded-full object-cover dark:invert"
        style={{ width: size, height: size }}
      />
    </a>
  )
}
