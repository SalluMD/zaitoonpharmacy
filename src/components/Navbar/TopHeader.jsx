// TopHeader.js - New component for the top section with real-time features
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaShoppingCart, FaBell, FaPhoneAlt, FaStore, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../AuthContext'; // Adjust path
import logo from './../../assets/images/logo/ZP-Logo.png'; // Adjust path

// Assume CartContext for real cart (create if not exists; see notes below)
import { useCart } from '../CartContext'; // Adjust path - real Firestore-based cart

export default function TopHeader() {
  const navigate = useNavigate();
  
  const { isLoggedIn, user, logout } = useAuth();
  const { cartCount, notificationCount } = useCart(); // Real counts from Firestore
  const [currentLocation, setCurrentLocation] = useState('Detecting location...');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Real-time geolocation for current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Real reverse geocoding with Nominatim API (free, no key needed)
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
            );
            const data = await response.json();
            const city = data.address?.city || data.address?.town || 'Unknown City';
            const state = data.address?.state || 'Unknown State';
            setCurrentLocation(`${city}, ${state}`);
          } catch (error) {
            console.error('Location error:', error);
            setCurrentLocation('Location unavailable');
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          setCurrentLocation('Enable location services');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 } // Real-time watch
      );
    } else {
      setCurrentLocation('Geolocation not supported');
    }
  }, []);

  const toggleUserMenu = () => setUserMenuOpen(!userMenuOpen);
  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  const handleStoreFinder = () => {
    // Navigate to real store finder page or open modal with Google Maps integration
    navigate('/store-finder'); // Assume a route for store finder with real API (e.g., Google Places)
  };

  const handleCallSupport = () => {
    // Real phone call via tel: URI
    window.location.href = 'tel:+1-800-123-4567'; // Replace with real support number
  };

  const userName = user?.displayName || user?.email?.split('@')[0] || 'User';
  const initials = userName.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();

  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Left: Logo + Current Location */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex-shrink-0">
              <img src={logo} alt="ZP Logo" className="h-8 w-auto" />
            </Link>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FaMapMarkerAlt className="text-red-500" />
              <span>{currentLocation}</span>
            </div>
          </div>

          {/* Right: Icons and Actions */}
          <div className="flex items-center space-x-4">
            {/* Store Finder */}
            <button
              onClick={handleStoreFinder}
              className="flex items-center space-x-1 text-sm text-gray-600 hover:text-green-600 transition-colors"
              title="Find Nearby Stores"
            >
              <FaStore />
              <span>Store Finder</span>
            </button>

            {/* Call Support */}
            <button
              onClick={handleCallSupport}
              className="flex items-center space-x-1 text-sm text-gray-600 hover:text-green-600 transition-colors"
              title="Call Support"
            >
              <FaPhoneAlt />
              <span>Support</span>
            </button>

            {/* Notification */}
            <button className="relative p-1 text-gray-600 hover:text-green-600 transition-colors">
              <FaBell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative p-1 text-gray-600 hover:text-green-600 transition-colors">
              <FaShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Conditional Login/Signup or Account */}
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="text-sm text-gray-600 hover:text-green-600 transition-colors px-3"
                >
                  Login
                </Link>
                <Link
                  to="/usersignup"
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold hover:from-green-600 hover:to-green-700 transition-all"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={toggleUserMenu}
                  className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition-colors"
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-md text-white font-semibold text-xs">
                    {initials || <FaUser className="h-4 w-4" />}
                  </div>
                  <span className="text-sm hidden sm:inline">{userName.split(' ')[0]}</span>
                </button>

                {userMenuOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white ring-1 ring-gray-200/50 backdrop-blur-md py-1 z-50 border border-gray-100">
                    <div className="px-4 py-2 text-sm font-medium text-gray-900 border-b border-gray-100">
                      Welcome, {userName.split(' ')[0]}!
                      {user?.email && <p className="text-xs text-gray-500">{user.email}</p>}
                    </div>
                    <Link
                      to="/account"
                      className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-all"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FaUser className="mr-3 text-green-500" /> My Account
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all"
                    >
                      <FaSignOutAlt className="mr-3 text-red-500" /> Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}