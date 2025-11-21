// Updated Navbar.js - Uses real Firebase user details (displayName, email)
import React, { useState, useEffect } from 'react';
import logo from './../../assets/images/logo/ZP-Logo.png';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaBell, FaShoppingCart, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from './../AuthContext'; // Adjust path

export default function Navbar() {
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0); // Integrate with real CartContext or API
  const [notificationCount, setNotificationCount] = useState(0); // Fetch from real API

  // Fetch real cart/notification counts (example: useEffect to API call)
  useEffect(() => {
    if (isLoggedIn && user) {
      // Real API call example (replace with your backend endpoint)
      fetch(`/api/user/${user.uid}/cart/count`, {
        headers: { Authorization: `Bearer ${user.getIdToken()}` }, // Real Firebase token
      })
        .then(res => res.json())
        .then(data => setCartCount(data.count))
        .catch(() => setCartCount(0));

      // Similar for notifications
      fetch(`/api/user/${user.uid}/notifications/count`)
        .then(res => res.json())
        .then(data => setNotificationCount(data.count))
        .catch(() => setNotificationCount(0));
    }
  }, [isLoggedIn, user]);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const toggleUserMenu = () => setUserMenuOpen(!userMenuOpen);

  const handleLogout = async () => {
    await logout(); // Real Firebase logout
    closeMenu();
    navigate('/');
  };

  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Products', to: '/products' },
    { name: 'Our Service', to: '/our-service' },
    { name: 'Contact us', to: '/contact-us' },
    { name: 'Our Team', to: '/our-team' }
  ];

  // Use real user.displayName or fallback to email
  const userName = user?.displayName || user?.email?.split('@')[0] || 'User';
  const initials = userName.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();

  // if (loading) return <div>Loading...</div>; // From AuthProvider

  return (
    <nav className="bg-white/80 backdrop-blur-md w-full sticky top-0 z-50 shadow-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="ZP Logo" className="h-10 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {navItems.map(({ name, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-green-50"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Icons - Conditional based on login */}
            <div className="flex items-center space-x-4 ml-4">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-green-600 px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 hover:bg-gray-100"
                  >
                    Login
                  </Link>
                  <Link
                    to="/usersignup"
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <button className="relative p-2 text-gray-500 hover:text-green-600 rounded-full hover:bg-gray-100 transition-all duration-200">
                    <FaBell className="h-5 w-5" />
                    {notificationCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                        {notificationCount}
                      </span>
                    )}
                  </button>

                  <Link to="/cart" className="relative p-2 text-gray-500 hover:text-green-600 rounded-full hover:bg-gray-100 transition-all duration-200">
                    <FaShoppingCart className="h-5 w-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>

                  <div className="relative">
                    <button
                      onClick={toggleUserMenu}
                      className="flex items-center text-gray-700 hover:text-green-600 focus:outline-none transition-all duration-200"
                    >
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-md text-white font-semibold text-sm">
                        {initials || <FaUser className="h-5 w-5" />}
                      </div>
                    </button>

                    {userMenuOpen && (
                      <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white ring-1 ring-gray-200/50 backdrop-blur-md py-1 z-50 border border-gray-100">
                        {/* User Greeting with real details */}
                        <div className="px-4 py-2 text-sm font-medium text-gray-900 border-b border-gray-100">
                          Welcome, {userName.split(' ')[0]}!
                          {user?.email && <p className="text-xs text-gray-500">{user.email}</p>}
                        </div>
                        <Link
                          to="/account"
                          className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <FaUser className="mr-3 text-green-500" /> My Account
                        </Link>
                        <Link
                          to="/settings"
                          className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <FaCog className="mr-3 text-green-500" /> Settings
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                        >
                          <FaSignOutAlt className="mr-3 text-red-500" /> Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* CTA Button */}
            <Link
              to='/products'
              className="ml-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full hover:from-green-600 hover:to-green-700 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-sm font-semibold"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile Menu Button - Similar updates for mobile */}
          <div className="md:hidden flex items-center">
            {isLoggedIn && (
              <>
                <Link to="/cart" className="relative p-2 mr-2 text-gray-500 hover:text-green-600">
                  <FaShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <button className="p-2 mr-2 text-gray-500 hover:text-green-600 relative">
                  <FaBell className="h-5 w-5" />
                  {notificationCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {notificationCount}
                    </span>
                  )}
                </button>
                <div className="relative mr-2">
                  <button
                    onClick={toggleUserMenu}
                    className="flex items-center text-gray-700 hover:text-green-600 focus:outline-none transition-all duration-200"
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-md text-white font-semibold text-xs">
                      {initials || <FaUser className="h-4 w-4" />}
                    </div>
                  </button>
                  {userMenuOpen && (
                    <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white ring-1 ring-gray-200/50 backdrop-blur-md py-1 z-50 border border-gray-100">
                      <div className="px-4 py-2 text-sm font-medium text-gray-900 border-b border-gray-100">
                        Welcome, {userName.split(' ')[0]}!
                        {user?.email && <p className="text-xs text-gray-500">{user.email}</p>}
                      </div>
                      <Link
                        to="/account"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
                        onClick={() => {
                          setUserMenuOpen(false);
                          closeMenu();
                        }}
                      >
                        <FaUser className="mr-3 text-green-500" /> My Account
                      </Link>
                      <Link
                        to="/settings"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
                        onClick={() => {
                          setUserMenuOpen(false);
                          closeMenu();
                        }}
                      >
                        <FaCog className="mr-3 text-green-500" /> Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                      >
                        <FaSignOutAlt className="mr-3 text-red-500" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
            <button
              onClick={toggleMenu}
              className="text-gray-500 hover:text-green-600 p-2 focus:outline-none"
            >
              {menuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Updated greeting with real details */}
        {menuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md shadow-xl rounded-b-xl border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map(({ name, to }) => (
                <Link
                  key={name}
                  to={to}
                  onClick={closeMenu}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all duration-200"
                >
                  {name}
                </Link>
              ))}

              {!isLoggedIn ? (
                <div className="pt-4 pb-2 border-t border-gray-200 space-y-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block w-full px-4 py-3 text-center rounded-lg text-base font-medium text-gray-700 hover:bg-gray-100 transition-all duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/usersignup"
                    onClick={closeMenu}
                    className="block w-full px-4 py-3 text-center rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold hover:from-green-600 hover:to-green-700 shadow-md transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </div>
              ) : (
                <div className="pt-4 pb-2 border-t border-gray-200 space-y-2">
                  <div className="px-4 py-2 text-sm font-medium text-gray-900 border-b border-gray-100">
                    Welcome, {userName.split(' ')[0]}!
                    {user?.email && <p className="text-xs text-gray-500">{user.email}</p>}
                  </div>
                  <Link
                    to="/account"
                    onClick={closeMenu}
                    className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
                  >
                    <FaUser className="mr-3 text-green-500" /> My Account
                  </Link>
                  <Link
                    to="/settings"
                    onClick={closeMenu}
                    className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
                  >
                    <FaCog className="mr-3 text-green-500" /> Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-3 text-left rounded-lg text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                  >
                    <FaSignOutAlt className="mr-3 text-red-500" /> Logout
                  </button>
                </div>
              )}

              <div className="pt-2">
                <Link
                  to="/products"
                  onClick={closeMenu}
                  className="block w-full px-4 py-3 text-center rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold hover:from-green-600 hover:to-green-700 shadow-md transition-all duration-200"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}