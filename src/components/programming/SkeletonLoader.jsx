import React from 'react';

const SkeletonLoader = React.memo(({ 
  type = 'card',
  count = 1,
  className = ''
}) => {
  if (type === 'card') {
    return (
      <div className={`bg-white rounded-xl shadow-lg p-6 ${className}`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
          <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
        </div>
        <div className="mt-4 h-5 bg-gray-200 rounded w-1/3 animate-pulse" />
      </div>
    );
  }

  if (type === 'sidebar') {
    return (
      <div className={className}>
        <div className="h-8 bg-gray-200 rounded w-full animate-pulse" />
        <div className="mt-4 space-y-2">
          {[...Array(count)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-200 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'content') {
    return (
      <div className={className}>
        <div className="h-10 bg-gray-200 rounded w-3/4 animate-pulse" />
        <div className="mt-2 h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
        <div className="mt-4 space-y-2">
          {[...Array(count)].map((_, i) => (
            <div key={i} className="h-4 bg-gray-200 rounded w-full animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gray-200 rounded animate-pulse ${className}`} />
  );
});

SkeletonLoader.displayName = 'SkeletonLoader';
export default SkeletonLoader;