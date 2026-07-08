
const Skeleton = ({
  variant = 'text',
  width = '100%',
  height = '20px',
  className = '',
  count = 1,
  circle = false,
}) => {
  const variants = {
    text: 'h-4 w-full',
    title: 'h-8 w-3/4',
    avatar: 'h-16 w-16 rounded-full',
    card: 'h-48 w-full rounded-lg',
    button: 'h-10 w-24 rounded-lg',
    image: 'h-64 w-full rounded-lg',
  };

  const getSkeletonClass = () => {
    const baseClass = `
      animate-pulse bg-gray-200 rounded
      ${circle ? 'rounded-full' : ''}
      ${variants[variant] || variants.text}
      ${className}
    `;

    if (variant === 'avatar') {
      return `${baseClass} h-16 w-16`;
    }

    return baseClass;
  };

  const renderSkeleton = () => {
    const skeletonClass = getSkeletonClass();

    if (variant === 'avatar') {
      return <div className={skeletonClass} />;
    }

    return (
      <div
        className={skeletonClass}
        style={{
          width: typeof width === 'number' ? `${width}px` : width,
          height: typeof height === 'number' ? `${height}px` : height,
        }}
      />
    );
  };

  if (count > 1) {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i}>{renderSkeleton()}</div>
        ))}
      </div>
    );
  }

  return renderSkeleton();
};

export const ProfileSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center gap-6">
        <Skeleton variant="avatar" />
        <div className="flex-1 space-y-3">
          <Skeleton variant="title" width="60%" />
          <Skeleton width="40%" />
          <Skeleton width="30%" />
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton count={4} />
        </div>
      </div>
    </div>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <Skeleton variant="title" width="60%" />
          <Skeleton width="80%" className="mt-2" />
          <Skeleton width="40%" className="mt-2" />
        </div>
      ))}
    </div>
  );
};

export default Skeleton;