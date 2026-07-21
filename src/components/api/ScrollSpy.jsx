import React from 'react';

export const ScrollSpy = ({ activeId, actsData }) => {
  const total = Object.keys(actsData).length;
  const indices = Object.keys(actsData);
  const currentIndex = indices.indexOf(activeId);
  const progress = ((currentIndex + 1) / total) * 100;
  return (
    <div className="hidden lg:flex items-center gap-3 text-xs text-gray-400">
      <span className="font-mono">
        {currentIndex + 1} / {total}
      </span>
      <div className="w-20 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ScrollSpy;