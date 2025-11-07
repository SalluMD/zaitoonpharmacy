import React from 'react';
import { FaAward, FaShieldAlt, FaLeaf, FaClinicMedical } from 'react-icons/fa';
import N from "./../../assets/images/logo/NABP_Logo.jpg"
import H from "./../../assets/images/logo/OIP.jpeg"
import dp from './../../assets/images/logo/istockphoto-1483109187-612x612.jpg'

export default function TrustSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Certifications & Awards */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Trusted <span className="text-green-600">Healthcare Partner</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-12">
            Recognized for excellence in pharmaceutical care and patient services
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: <FaAward className="text-4xl text-green-600 mx-auto mb-4" />,
                title: "NABP Accredited",
                description: "National Association of Boards of Pharmacy"
              },
              {
                icon: <FaShieldAlt className="text-4xl text-green-600 mx-auto mb-4" />,
                title: "HIPAA Compliant",
                description: "Patient privacy protected"
              },
              {
                icon: <FaLeaf className="text-4xl text-green-600 mx-auto mb-4" />,
                title: "Eco-Friendly",
                description: "Sustainable practices"
              },
              {
                icon: <FaClinicMedical className="text-4xl text-green-600 mx-auto mb-4" />,
                title: "24/7 Support",
                description: "Always available"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                {item.icon}
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership Logos */}
        <div className="mb-20">
          <h3 className="text-center text-gray-500 uppercase tracking-wider text-sm font-medium mb-8">
            Partnered With Leading Healthcare Organizations
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              H,
              N
            ].map((logo, index) => (
              <img 
                key={index}
                src={logo}
                alt="Partner logo"
                className="h-50 shadow rounded-2xl object-contain opacity-70 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            ))}
          </div>
        </div>

        {/* Testimonial + Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="flex mr-2">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-500 text-sm">Verified Patient</span>
            </div>
            <blockquote className="text-xl italic text-gray-700 mb-6">
              "After trying 3 other pharmacies, I finally found one that combines professional expertise with genuine care. They caught a dangerous medication interaction my doctor missed!"
            </blockquote>
            <div className="flex items-center">
              <img 
                src={dp} 
                alt="Patient" 
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
              <div>
                <p className="font-medium">Abdur Rahman</p>
                <p className="text-gray-600 text-sm">Diabetes Patient, 5+ years</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: "10,000+", label: "Patients Served" },
              { number: "98%", label: "Satisfaction Rate" },
              { number: "24/7", label: "Pharmacist Support" },
              { number: "15+", label: "Years Experience" }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <p className="text-4xl font-bold text-green-600 mb-2">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}