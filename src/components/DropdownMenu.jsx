import React, { useState, useRef, useEffect } from 'react'

function DropdownMenu({ 
  label, 
  items, 
  buttonClassName = "px-4 py-2 rounded-lg hover:bg-white/20 backdrop-blur-lg transition-all font-medium",
  buttonTextColor = "text-white",
  menuClassName = "absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1",
  itemClassName = "block px-4 py-2 rounded-lg hover:bg-gray-100 transition-all"
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={toggleDropdown}
        className={`${buttonClassName} ${buttonTextColor}`}
      >
        {label}
      </button>
      {isOpen && (
        <div className={menuClassName}>
          {items.map((item, index) => (
            <a 
              key={index}
              href={item.href} 
              className={itemClassName}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default DropdownMenu

