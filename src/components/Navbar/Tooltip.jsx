import React from "react";
import { FaMapMarkedAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { CONTACT_INFO } from "../../Contacts/ContactInfo";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // New X icon
import { Link } from "react-router-dom";



export default function Tooltip() {
  return (
    <div className="w-full bg-green-950 text-white py-2 shadow-md">
      <div className="lg:px-12 px-4 mx-auto flex flex-row justify-between items-center gap-4">

        {/* Left Side: Contact Info */}
        <div className="flex items-center gap-4">
          {/* Email */}
          <Link
            to={`mailto:${CONTACT_INFO.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
              <FaEnvelope size={12} />
            </div>
            <div className="text-xs md:text-sm hidden sm:block">
              {CONTACT_INFO.email}
            </div>
          </Link>

          {/* Phone */}
          <Link
            to={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
              <FaPhoneAlt size={12} />
            </div>
            <div className="text-xs md:text-sm hidden sm:block">
              {CONTACT_INFO.phone} <span>|</span> {CONTACT_INFO.formattedPhone}
            </div>
          </Link>

          {/* Address */}
          <Link
            to="https://maps.app.goo.gl/KFhaWN24ms8PpEaUA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
              <FaMapMarkedAlt size={12} />
            </div>
            <div className="text-xs md:text-sm hidden sm:block">
              {CONTACT_INFO.address.street} {CONTACT_INFO.address.state}
            </div>
          </Link>
        </div>

        {/* Right Side: (Optional Social Media or Future Links) */}
        <div className="flex items-center gap-2">
          {/* Example placeholder for future icons */}
          <Link 
          to="#" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/20 p-2 rounded-full hover:bg-blue-700 transition">
            <FaFacebookF size={12} />
          </Link>
          
          <Link 
          to="#" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/20 p-2 rounded-full hover:bg-pink-600 transition">
            <FaInstagram size={12} />
          </Link>

          <Link 
          to="#" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/20 p-2 rounded-full hover:bg-blue-400 transition">
            <FaLinkedinIn size={12} />
          </Link>

          <Link 
          to="#" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/20 p-2 rounded-full hover:bg-gray-900 transition">
            <FaXTwitter size={12} />
          </Link>
        </div>
      </div>
    </div>

  );
}
