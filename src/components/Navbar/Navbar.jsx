import React, { useState } from 'react';
import logo from './../../assets/images/logo/ZP-Logo.png';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaBell, FaShoppingCart, FaCog } from 'react-icons/fa';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // You can manage this with auth context

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const toggleUserMenu = () => setUserMenuOpen(!userMenuOpen);

  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Products', to: '/products' },
    { name: 'Our Service', to: '/our-service' },
    { name: 'Contact us', to: '/contact-us' },
    { name: 'Our Team', to: '/our-team' }
  ];

  return (
    <nav className="bg-green-100 w-full sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Company Logo" className="h-15" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {navItems.map(({ name, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Icons */}
            <div className="flex items-center space-x-4 ml-4">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-green-600 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/usersignup"
                    className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700 transition-colors duration-200"
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <button className="text-gray-500 hover:text-green-600 p-2 rounded-full hover:bg-gray-100 relative">
                    <FaBell className="h-5 w-5" />
                    <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
                  </button>

                  <button className="text-gray-500 hover:text-green-600 p-2 rounded-full hover:bg-gray-100 relative">
                    <FaShoppingCart className="h-5 w-5" />
                    <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
                  </button>

                  <div className="relative">
                    <button
                      onClick={toggleUserMenu}
                      className="flex items-center text-gray-700 hover:text-green-600 focus:outline-none"
                    >
                      <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                        <FaUser className="h-4 w-4 text-green-600" />
                      </div>
                    </button>

                    {userMenuOpen && (
                      <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 py-1 z-50">
                        <Link
                          to="/account"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <FaUser className="inline mr-2" /> My Account
                        </Link>
                        <Link
                          to="/settings"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <FaCog className="inline mr-2" /> Settings
                        </Link>
                        <button
                          onClick={() => setIsLoggedIn(false)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Logout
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
              className="ml-4 bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition duration-200 text-sm font-medium"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            {isLoggedIn && (
              <>
                <button className="text-gray-500 hover:text-green-600 p-2 mr-2">
                  <FaBell className="h-5 w-5" />
                </button>
                <button className="text-gray-500 hover:text-green-600 p-2 mr-2">
                  <FaShoppingCart className="h-5 w-5" />
                </button>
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

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg rounded-b-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map(({ name, to }) => (
                <Link
                  key={name}
                  to={to}
                  onClick={closeMenu}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600 hover:bg-gray-50"
                >
                  {name}
                </Link>
              ))}

              {!isLoggedIn ? (
                <div className="pt-4 pb-2 border-t border-gray-200">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block w-full px-4 py-2 text-center rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 mb-2"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="block w-full px-4 py-2 text-center rounded-md bg-green-600 text-white font-medium hover:bg-green-700"
                  >
                    Sign Up
                  </Link>
                </div>
              ) : (
                <div className="pt-4 pb-2 border-t border-gray-200">
                  <Link
                    to="/account"
                    onClick={closeMenu}
                    className="flex items-center px-4 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <FaUser className="mr-2" /> My Account
                  </Link>
                  <Link
                    to="/settings"
                    onClick={closeMenu}
                    className="flex items-center px-4 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <FaCog className="mr-2" /> Settings
                  </Link>
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      closeMenu();
                    }}
                    className="block w-full px-4 py-2 text-left rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Logout
                  </button>
                </div>
              )}

              <div className="pt-2">
                <Link
                  to="/products"
                  onClick={closeMenu}
                  className="block w-full px-4 py-2 text-center rounded-md bg-green-600 text-white font-medium hover:bg-green-700"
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