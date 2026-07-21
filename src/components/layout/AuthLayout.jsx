import React from 'react';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
              <span className="text-blue-600 dark:text-blue-400">Blog</span>Platform
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Share your thoughts with the world</p>
          </div>
          {children}
          <p className="text-center text-sm text-gray-500 dark:text-gray-500 mt-8">
            © {new Date().getFullYear()} BlogPlatform. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;