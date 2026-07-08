const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">
              <span className="text-blue-600">Blog</span>Platform
            </h1>
            <p className="text-gray-600 mt-2">Share your thoughts with the world</p>
          </div>

          {children}

          <p className="text-center text-sm text-gray-500 mt-8">
            © {new Date().getFullYear()} BlogPlatform. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;