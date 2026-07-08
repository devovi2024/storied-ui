
const LoadingSpinner = ({ size }) => {
  const spinnerSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  return (
    <svg
      className={`animate-spin ${spinnerSize}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );
};

const Button = ({
  children,
  type = 'button',
  onClick,
  isLoading = false,
  fullWidth = false,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loadingText = 'Loading...',
  icon = null,
}) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-800',
    success: 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white',
    danger: 'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 text-white',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:bg-blue-100',
    ghost: 'hover:bg-gray-100 active:bg-gray-200 text-gray-700',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        rounded-lg font-medium
        transition-all duration-200
        flex items-center justify-center gap-2
        ${isDisabled ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md'}
        ${className}
      `}
    >
      {isLoading ? (
        <>
          <LoadingSpinner size={size} />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {icon && <span>{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;