import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaHome, FaFileAlt, FaComments, FaUsers, FaTags, 
  FaFolderOpen, FaCog, FaSignOutAlt, FaBlog, FaBars, FaTimes, FaBell
} from 'react-icons/fa';
import useAuthStore from '../../store/useAuthStore';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/admin', icon: <FaHome />, label: 'Dashboard' },
    { path: '/admin/posts', icon: <FaFileAlt />, label: 'Posts' },
    { path: '/admin/comments', icon: <FaComments />, label: 'Comments' },
    { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
    { path: '/admin/categories', icon: <FaFolderOpen />, label: 'Categories' },
    { path: '/admin/tags', icon: <FaTags />, label: 'Tags' },
    { path: '/admin/settings', icon: <FaCog />, label: 'Settings' },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleMobile = () => setMobileOpen(!mobileOpen);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`
          bg-white dark:bg-gray-800 shadow-lg border-r border-gray-200 dark:border-gray-700 fixed h-full overflow-y-auto z-50
          transition-all duration-300
          ${sidebarOpen ? 'w-64' : 'w-20'}
          ${mobileOpen ? 'left-0' : '-left-64 lg:left-0'}
        `}
      >
        <div className={`p-4 border-b border-gray-200 dark:border-gray-700 ${sidebarOpen ? '' : 'text-center'}`}>
          <Link to="/admin" className="flex items-center gap-2">
            <FaBlog className="text-blue-600 text-2xl flex-shrink-0" />
            {sidebarOpen && <span className="text-xl font-bold text-gray-800 dark:text-white">Admin</span>}
          </Link>
          {sidebarOpen && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 truncate">{user?.name || 'Admin'}</p>
          )}
        </div>

        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-4 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full p-1 shadow-md hover:bg-gray-50 dark:hover:bg-gray-600 hidden lg:block"
        >
          {sidebarOpen ? <FaTimes size={14} className="text-gray-600 dark:text-gray-300" /> : <FaBars size={14} className="text-gray-600 dark:text-gray-300" />}
        </button>

        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200
                ${isActive(item.path) 
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow-sm' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}
                ${!sidebarOpen && 'justify-center'}
              `}
              title={!sidebarOpen ? item.label : ''}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
              {isActive(item.path) && sidebarOpen && (
                <span className="ml-auto w-1.5 h-8 bg-blue-600 rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-3 border-t border-gray-200 dark:border-gray-700">
          <Link
            to="/"
            className={`
              flex items-center gap-3 px-3 py-3 w-full rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
              ${!sidebarOpen && 'justify-center'}
            `}
            title={!sidebarOpen ? 'Home' : ''}
          >
            <FaHome className="text-lg flex-shrink-0" />
            {sidebarOpen && <span className="font-medium">Home</span>}
          </Link>
          <button
            onClick={handleLogout}
            className={`
              flex items-center gap-3 px-3 py-3 w-full rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors mt-1
              ${!sidebarOpen && 'justify-center'}
            `}
            title={!sidebarOpen ? 'Logout' : ''}
          >
            <FaSignOutAlt className="text-lg flex-shrink-0" />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                onClick={toggleMobile}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300"
              >
                <FaBars className="text-xl" />
              </button>
              <h1 className="text-lg font-semibold text-gray-800 dark:text-white">
                {navItems.find(item => isActive(item.path))?.label || 'Dashboard'}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative text-gray-600 dark:text-gray-300">
                <FaBell className="text-xl" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                  {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:block">
                  {user?.name || 'Admin'}
                </span>
              </div>
            </div>
          </div>
        </header>
        <div className="p-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;