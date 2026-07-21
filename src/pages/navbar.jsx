import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.scss';

import logo from '../assets/deepryc.png'

const Logo = () => (
  <Link to="/" className="inline-block">
    <div className="flex items-center">
      <div className="flex h-11 w-11 items-center justify-center relative">
        <img src={logo} alt="DeepRyc Logo" className="h-8 w-8 object-contain relative z-10" />
        <span className="absolute left-[32px] top-1/2 -translate-y-1/2 text-2xl font-extrabold text-gray-800 whitespace-nowrap z-0">
          eepryc
        </span>
      </div>
    </div>
  </Link>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const dropdownTimeoutRef = useRef(null);
  const profileMenuRef = useRef(null);
  const location = useLocation();
  const prevPathname = useRef(location.pathname);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (prevPathname.current !== location.pathname) {
      setIsOpen(false);
      setActiveDropdown(null);
      setShowProfileMenu(false);
      prevPathname.current = location.pathname;
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = () => {
    setIsOpen((prev) => !prev);
    setActiveDropdown(null);
    setShowProfileMenu(false);
  };

  const toggleMobileDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const handleMouseEnter = (name) => {
    clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 4000);
  };

  const handleDropdownMouseEnter = () => {
    clearTimeout(dropdownTimeoutRef.current);
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 4000);
  };

  const toggleProfileMenu = () => {
    setShowProfileMenu((prev) => !prev);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowProfileMenu(false);
  };

  const isHomePage = location.pathname === '/';

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Programming', path: '/programming' },
    {
      name: 'Blogs',
      dropdown: {
        items: [
          { name: 'Tech Trends', path: '/posts' },
          { name: 'Tutorials', path: '/posts' },
          { name: 'Case Studies', path: '/posts' },
        ]
      }
    },
    {
      name: 'Resources',
      dropdown: {
        items: [
          { name: 'Books', path: '/books' },
          { name: 'Videos', path: '/resources' },
          { name: 'Documentation', path: '/resources' },
        ]
      }
    },
    {
      name: 'Lab',
      dropdown: {
        items: [
          { name: 'Code Editor', path: '/code/editor' },
          { name: 'Quiz', path: '/quizzes' },
        ]
      }
    },
    {
      name: 'Tools',
      dropdown: {
        items: [
          { name: 'Dev Tools', path: '/tools' },
          { name: 'Testing Tools', path: '/tools' },
        ]
      }
    },
    { name: 'APIs', path: '/apis' },
  ];

  const profileMenuItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Settings', path: '/settings' },
    { name: 'Logout', action: handleLogout },
  ];

  const filteredNavItems = isHomePage 
    ? navItems.filter(item => item.name !== 'Home')
    : navItems;

  const renderMobileDropdown = (item) => {
    if (!item.dropdown) return null;

    return (
      <div className="mobile-dropdown">
        {item.dropdown.items.map((subItem) => (
          <Link
            key={subItem.name}
            to={subItem.path}
            className="mobile-dropdown-link"
            onClick={() => {
              setIsOpen(false);
              setActiveDropdown(null);
            }}
          >
            <span>{subItem.name}</span>
          </Link>
        ))}
      </div>
    );
  };

  return (
    <nav className="navbar" onMouseLeave={handleMouseLeave}>
      <div className="navbar-container">
        <div className="navbar-inner">
          <div className="navbar-logo">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div className="navbar-nav">
            {filteredNavItems.map((item) => {
              if (item.dropdown) {
                return (
                  <div
                    key={item.name}
                    className="nav-dropdown"
                    onMouseEnter={() => handleMouseEnter(item.name)}
                    onMouseLeave={handleDropdownMouseLeave}
                  >
                    <button
                      className={`nav-link ${location.pathname.startsWith(item.path || '') ? 'active' : ''}`}
                    >
                      <span>{item.name}</span>
                      <span className="chevron-icon">▼</span>
                    </button>
                    {activeDropdown === item.name && (
                      <div
                        className="dropdown-menu"
                        onMouseEnter={handleDropdownMouseEnter}
                        onMouseLeave={handleDropdownMouseLeave}
                      >
                        <div className="dropdown-grid">
                          {item.dropdown.items.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              className="dropdown-item"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <span>{subItem.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path || location.pathname.startsWith(item.path + '/') ? 'active' : ''}`}
                >
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="navbar-actions">
            <button className="action-btn" aria-label="Language">
              <span className="action-text">🌐</span>
            </button>
            <button className="action-btn" aria-label="Theme">
              <span className="action-text">🌙</span>
            </button>

            {isLoggedIn ? (
              <div className="profile-container" ref={profileMenuRef}>
                <button
                  className={`profile-btn ${showProfileMenu ? 'active' : ''}`}
                  onClick={toggleProfileMenu}
                >
                  <div className="profile-avatar">
                    <span className="profile-initial">U</span>
                  </div>
                  <span className="profile-name">User</span>
                  <span className={`profile-chevron ${showProfileMenu ? 'rotated' : ''}`}>▼</span>
                </button>

                {showProfileMenu && (
                  <div className="profile-dropdown">
                    {profileMenuItems.map((item) => (
                      item.action ? (
                        <button
                          key={item.name}
                          className="profile-dropdown-item"
                          onClick={item.action}
                        >
                          <span>{item.name}</span>
                        </button>
                      ) : (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="profile-dropdown-item"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <span>{item.name}</span>
                        </Link>
                      )
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="login-btn">
                Login
              </Link>
            )}
          </div>

          <div className="mobile-menu-btn-wrapper">
            <button
              onClick={toggleMobileMenu}
              className="mobile-menu-btn"
              aria-label="Toggle menu"
            >
              <span className="menu-icon">{isOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {isOpen && isMobile && (
          <div className="mobile-menu">
            <div className="mobile-menu-inner">
              {filteredNavItems.map((item) => {
                if (item.dropdown) {
                  return (
                    <div key={item.name} className="mobile-nav-item">
                      <button
                        onClick={() => toggleMobileDropdown(item.name)}
                        className={`mobile-nav-link ${location.pathname.startsWith(item.path || '') ? 'active' : ''}`}
                      >
                        <span>{item.name}</span>
                        <span className={`mobile-chevron ${activeDropdown === item.name ? 'rotated' : ''}`}>▼</span>
                      </button>
                      {activeDropdown === item.name && renderMobileDropdown(item)}
                    </div>
                  );
                }
                
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`mobile-nav-link ${location.pathname === item.path || location.pathname.startsWith(item.path + '/') ? 'active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              {isLoggedIn && (
                <div className="mobile-profile-section">
                  <div className="mobile-profile-divider" />
                  {profileMenuItems.map((item) => (
                    item.action ? (
                      <button
                        key={item.name}
                        className="mobile-profile-link"
                        onClick={() => {
                          item.action();
                          setIsOpen(false);
                        }}
                      >
                        <span>{item.name}</span>
                      </button>
                    ) : (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="mobile-profile-link"
                        onClick={() => setIsOpen(false)}
                      >
                        <span>{item.name}</span>
                      </Link>
                    )
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;