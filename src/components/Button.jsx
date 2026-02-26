import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-gradient-to-r from-yellow-500 to-green-500 text-white hover:from-yellow-600 hover:to-green-600 shadow-md hover:shadow-lg',
  secondary:
    'bg-white text-green-700 border border-green-300 hover:bg-green-50 hover:border-green-400',
  outline:
    'bg-transparent text-yellow-700 border border-yellow-400 hover:bg-yellow-50 hover:border-yellow-500',
  ghost:
    'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-800',
  danger:
    'bg-gradient-to-r from-red-400 to-rose-500 text-white hover:from-red-500 hover:to-rose-600 shadow-md hover:shadow-lg',
  blue:
    'bg-gradient-to-r from-blue-400 to-cyan-400 text-white hover:from-blue-500 hover:to-cyan-500 shadow-md hover:shadow-lg',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-7 py-3 text-base rounded-xl',
  xl: 'px-9 py-4 text-lg rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to = null,
  href = null,
  onClick = null,
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon = null,
  iconPosition = 'left',
  className = '',
}) {
  const base = `
    inline-flex items-center justify-center gap-2 font-medium
    transition-all duration-200 active:scale-95
    focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-1
    disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
    ${fullWidth ? 'w-full' : ''}
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${className}
  `

  const content = (
    <>
      {loading && (
        <svg
          className="animate-spin h-4 w-4 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12" cy="12" r="10"
            stroke="currentColor" strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
          />
        </svg>
      )}
      {!loading && icon && iconPosition === 'left' && (
        <span className="shrink-0 text-base">{icon}</span>
      )}
      <span>{loading ? 'Please wait...' : children}</span>
      {!loading && icon && iconPosition === 'right' && (
        <span className="shrink-0 text-base">{icon}</span>
      )}
    </>
  )

  // Render as React Router Link
  if (to) {
    return (
      <Link to={to} className={base}>
        {content}
      </Link>
    )
  }

  // Render as anchor tag
  if (href) {
    return (
      <a href={href} className={base} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  // Render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={base}
    >
      {content}
    </button>
  )
}