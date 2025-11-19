import React from 'react'
import dayjs from 'dayjs'
function Rdate({
  label,
  name,
  value,
  onChange,
  error = '',
  required = false,
  disabled = false,
  readOnly = false,
  size = 'md',
  className = '',
  min = '',
  max = '',
  helperText = '',
  ...rest
}) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg'
  }

  const baseInputClasses = `
    w-full rounded-md border transition-colors
    focus:outline-none focus:ring-2 focus:ring-offset-0
    disabled:bg-gray-100 disabled:cursor-not-allowed
    read-only:bg-gray-50
    ${sizeClasses[size] || sizeClasses.md}
    ${error 
      ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
    }
    ${className}
  `.trim().replace(/\s+/g, ' ')

  const handleChange = (e) => {
    const inputValue = e.target.value
    let formattedValue = ''
    
    if (inputValue) {
      if (typeof inputValue === 'string' && inputValue.match(/^\d{4}-\d{2}-\d{2}$/)) {
        formattedValue = inputValue
      } else {
        const date = dayjs(inputValue)
        if (date.isValid()) {
          formattedValue = date.format('YYYY-MM-DD')
        } else {
          formattedValue = inputValue
        }
      }
    }
    
    const syntheticEvent = {
      ...e,
      target: {
        ...e.target,
        name,
        value: formattedValue
      }
    }
    
    onChange(syntheticEvent)
  }

  const formatValue = (val) => {
    if (!val) return ''
    if (typeof val === 'string' && val.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return val
    }
    const date = dayjs(val)
    if (date.isValid()) {
      return date.format('YYYY-MM-DD')
    }
    return val
  }

  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <input
        type="date"
        id={name}
        name={name}
        value={formatValue(value)}
        onChange={handleChange}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        min={min}
        max={max}
        className={baseInputClasses}
        {...rest}
      />
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  )
}

export default Rdate

