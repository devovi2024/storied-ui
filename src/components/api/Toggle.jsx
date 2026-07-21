import React, { useState } from 'react';

export const Toggle = ({ label, defaultChecked = false, onChange }) => {
  const [checked, setChecked] = useState(defaultChecked);
  const handleToggle = () => {
    const newVal = !checked;
    setChecked(newVal);
    onChange?.(newVal);
  };
  return (
    <div className="flex items-center gap-3 cursor-pointer select-none" onClick={handleToggle}>
      <span className="text-gray-700 text-sm font-medium">{label}</span>
      <div
        className={`w-11 h-6 rounded-full transition-colors duration-200 flex items-center ${
          checked ? 'bg-blue-600' : 'bg-gray-300'
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </div>
    </div>
  );
};

export default Toggle;