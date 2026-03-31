const Button = ({
  children,
  href,
  primary = false,
  className = '',
  onClick
}) => {
  const baseStyles = "inline-block px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-in-out"
  const primaryStyles = "bg-torii-600 text-white hover:bg-torii-500 hover:shadow-lg hover:shadow-torii-600/30 hover:-translate-y-0.5"
  const secondaryStyles = "bg-transparent border-2 border-tatami-300 text-tatami-200 hover:bg-tatami-300 hover:text-wood-900"

  const combinedStyles = `${baseStyles} ${primary ? primaryStyles : secondaryStyles} ${className}`

  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  )
}

export default Button
