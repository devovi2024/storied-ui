
const Input = ({
  label,
  name,
  type = 'text',
  icon,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  className = '',
  required = false,
  disabled = false,
  autoComplete = 'off',
}) => {
  const showError = error && touched;

  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`
            w-full 
            ${icon ? 'pl-10' : 'pl-3'} 
            pr-3 py-2.5 
            border rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            transition-all duration-200
            bg-white
            ${showError ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}
            ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}
            ${className}
          `}
        />
      </div>

      {showError && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;