import React, { useState } from 'react';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

export const CollapsibleSection = ({ title, icon: Icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="mb-4 border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-3.5 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
      >
        <span className="flex items-center gap-2.5 font-semibold text-gray-800 text-sm">
          {Icon && <Icon className="text-blue-600 text-lg" />}
          {title}
        </span>
        <span className="text-gray-500 text-lg">
          {isOpen ? <FiChevronDown /> : <FiChevronRight />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 py-4 text-gray-700 text-sm leading-relaxed space-y-3">{children}</div>
      </div>
    </div>
  );
};

export default CollapsibleSection;