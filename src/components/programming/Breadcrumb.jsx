import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumb = React.memo(({ items }) => {
  return (
    <nav className="text-sm text-gray-500 mb-4 bg-white px-4 py-2 rounded-lg shadow-sm" aria-label="Breadcrumb">
      <ol className="flex items-center flex-wrap gap-1">
        {items.map((item, index) => (
          <React.Fragment key={index}>
            {index > 0 && <li className="mx-1">/</li>}
            <li>
              {item.path ? (
                <Link to={item.path} className="hover:text-blue-600">
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-700 font-medium truncate">
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
});

Breadcrumb.displayName = 'Breadcrumb';
export default Breadcrumb;