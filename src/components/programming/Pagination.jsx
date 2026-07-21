import React, { useMemo } from 'react';

const Pagination = React.memo(({ 
  currentPage, 
  totalPages, 
  onPageChange,
  variant = 'default' // 'default' | 'compact'
}) => {
  const pages = useMemo(() => {
    const delta = variant === 'compact' ? 2 : 3;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  }, [currentPage, totalPages, variant]);

  if (totalPages <= 1) return null;

  const buttonClass = variant === 'compact'
    ? 'px-3 py-1.5 text-sm'
    : 'px-4 py-2';

  return (
    <div className={`flex items-center justify-center gap-2 ${variant === 'compact' ? 'text-sm' : ''}`}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${buttonClass} border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors`}
      >
        ←
      </button>
      
      {pages.map((page, index) => (
        <button
          key={index}
          onClick={() => typeof page === 'number' && onPageChange(page)}
          disabled={page === '...'}
          className={`${buttonClass} rounded-lg transition-colors ${
            page === currentPage
              ? 'bg-blue-600 text-white'
              : page === '...'
              ? 'cursor-default'
              : 'border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${buttonClass} border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors`}
      >
        →
      </button>
    </div>
  );
});

Pagination.displayName = 'Pagination';
export default Pagination;