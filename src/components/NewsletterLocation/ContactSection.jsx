import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaClock } from 'react-icons/fa';
// import { CONTACT_INFO } from './../../Contacts/ContactInfo' // Adjust path as needed

export default function ContactSection() {
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      {/* ... other code ... */}
      
      {/* Updated Location & Hours section */}
      <div className="bg-gray-50 rounded-2xl p-8 md:p-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <FaMapMarkerAlt className="text-green-600 mr-2" />
          Visit Our Pharmacy
        </h2>
        
        <div className="space-y-6">
          {/* Address */}
          <div className="flex">
            <div className="flex-shrink-0 text-green-600 mt-1">
              <FaMapMarkerAlt className="text-xl" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">Main Location</h3>
              <p className="text-gray-600">
                {CONTACT_INFO.address}<br />
                {CONTACT_INFO.cityState}
              </p>
            </div>
          </div>
          
          {/* Hours */}
          <div className="flex">
            <div className="flex-shrink-0 text-green-600 mt-1">
              <FaClock className="text-xl" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">Hours</h3>
              <ul className="text-gray-600 space-y-1">
                <li className="flex justify-between">
                  <span>Mon-Fri</span>
                  <span>{CONTACT_INFO.hours.weekdays}</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>{CONTACT_INFO.hours.saturday}</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>{CONTACT_INFO.hours.sunday}</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Contact */}
          <div className="flex">
            <div className="flex-shrink-0 text-green-600 mt-1">
              <FaPhoneAlt className="text-xl" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-800">Contact</h3>
              <ul className="text-gray-600 space-y-1">
                <li>
                  <a 
                    href={`tel:+1${CONTACT_INFO.phone.replace(/\D/g, '')}`} 
                    className="hover:text-green-600 transition"
                  >
                    {CONTACT_INFO.formattedPhone}
                  </a>
                </li>
                <li>
                  <a 
                    href={`mailto:${CONTACT_INFO.email}`} 
                    className="hover:text-green-600 transition"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* ... map embed remains the same ... */}
      </div>
    </section>
  );
}