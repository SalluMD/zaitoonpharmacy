import React from 'react';
import { FaPhone, FaMapMarkerAlt, FaClock, FaEnvelope, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { MdHealthAndSafety } from 'react-icons/md';
import { CONTACT_INFO } from './../../Contacts/ContactInfo';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Pharmacy Branding */}
          <div className="space-y-4">
            <div className="flex items-center">
              <MdHealthAndSafety className="text-green-500 text-4xl mr-3" />
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                Zaitoon Medicals
              </span>
            </div>
            <p className="text-gray-300">
              Your trusted healthcare partner providing quality medicines and wellness products since 2022.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={CONTACT_INFO.social.facebook} className="text-gray-400 hover:text-green-500 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href={CONTACT_INFO.social.twitter} className="text-gray-400 hover:text-green-500 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href={CONTACT_INFO.social.instagram} className="text-gray-400 hover:text-green-500 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href={CONTACT_INFO.social.linkedin} className="text-gray-400 hover:text-green-500 transition-colors">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-green-400 flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Contact Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-green-400 flex-shrink-0" />
                <div>
                  <p className="font-medium">{CONTACT_INFO.address.street}</p>
                  <p className="text-gray-300">{CONTACT_INFO.address.city}, {CONTACT_INFO.address.state}</p>
                </div>
              </div>
              <div className="flex items-center">
                <FaPhone className="mr-3 text-green-400" />
                <div>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-green-400 transition-colors">
                    {CONTACT_INFO.formattedPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-green-400" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-green-400 transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center">
                <FaClock className="mr-3 text-green-400" />
                <div>
                  <p className="text-gray-300">Mon-Fri: 8AM-8PM</p>
                  <p className="text-gray-300">Sat: 9AM-6PM | Sun: 10AM-4PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-green-400 flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="flex items-center text-gray-300 hover:text-green-400 transition-colors group">
                  <span className="w-2 h-2 bg-gray-500 rounded-full mr-3 group-hover:bg-green-400"></span>
                  Home
                </a>
              </li>
              <li>
                <a href="/services" className="flex items-center text-gray-300 hover:text-green-400 transition-colors group">
                  <span className="w-2 h-2 bg-gray-500 rounded-full mr-3 group-hover:bg-green-400"></span>
                  Pharmacy Services
                </a>
              </li>
              <li>
                <a href="/products" className="flex items-center text-gray-300 hover:text-green-400 transition-colors group">
                  <span className="w-2 h-2 bg-gray-500 rounded-full mr-3 group-hover:bg-green-400"></span>
                  Products & Medicines
                </a>
              </li>
              <li>
                <a href="/about" className="flex items-center text-gray-300 hover:text-green-400 transition-colors group">
                  <span className="w-2 h-2 bg-gray-500 rounded-full mr-3 group-hover:bg-green-400"></span>
                  About Our Pharmacy
                </a>
              </li>
              <li>
                <a href="/blog" className="flex items-center text-gray-300 hover:text-green-400 transition-colors group">
                  <span className="w-2 h-2 bg-gray-500 rounded-full mr-3 group-hover:bg-green-400"></span>
                  Health Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-green-400 flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Health Updates
            </h3>
            <p className="text-gray-300 mb-4">
              Subscribe to receive wellness tips, medicine updates, and special offers.
            </p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded bg-gray-800 border border-gray-700 focus:border-green-500 focus:outline-none text-white placeholder-gray-500"
                required
              />
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium py-3 px-6 rounded transition-all duration-300 shadow-lg hover:shadow-green-500/20"
              >
                Subscribe Now
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Copyright and Additional Links */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Zaitoon Medicals. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="/privacy" className="text-gray-400 hover:text-green-400 text-sm transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-gray-400 hover:text-green-400 text-sm transition-colors">Terms of Service</a>
              <a href="/sitemap" className="text-gray-400 hover:text-green-400 text-sm transition-colors">Sitemap</a>
            </div>
          </div>
          <div className="mt-4 text-center md:text-left">
            <p className="text-xs text-gray-600">
              *This content is for informational purposes only and is not intended as medical advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
// import React from 'react';
// import { 
//   FaPhone, 
//   FaMapMarkerAlt, 
//   FaClock, 
//   FaEnvelope,
//   FaFacebook, 
//   FaTwitter, 
//   FaInstagram, 
//   FaLinkedin,
//   FaWhatsapp
// } from 'react-icons/fa';
// import { CONTACT_INFO } from './../../Contacts/ContactInfo';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   // Format phone number for tel: link
//   const formatPhoneLink = (phone) => {
//     return phone.replace(/\D/g, '');
//   };

//   // Social media components
//   const socialLinks = [
//     { icon: <FaFacebook />, url: CONTACT_INFO.social.facebook },
//     { icon: <FaTwitter />, url: CONTACT_INFO.social.twitter },
//     { icon: <FaInstagram />, url: CONTACT_INFO.social.instagram },
//     { icon: <FaLinkedin />, url: CONTACT_INFO.social.linkedin },
//     { icon: <FaWhatsapp />, url: `https://wa.me/${formatPhoneLink(CONTACT_INFO.phone)}` }
//   ];

//   // Quick links
//   const quickLinks = [
//     { name: "Home", path: "/" },
//     { name: "Products", path: "/products" },
//     { name: "Services", path: "/services" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact", path: "/contact" }
//   ];

//   // Business hours
//   const businessHours = [
//     { day: "Monday - Friday", hours: CONTACT_INFO.hours.weekdays },
//     { day: "Saturday", hours: CONTACT_INFO.hours.saturday },
//     { day: "Sunday", hours: CONTACT_INFO.hours.sunday }
//   ];

//   return (
//     <footer className="bg-gray-900 text-gray-300 pt-12 pb-8 px-4">
//       <div className="container mx-auto max-w-7xl">
//         {/* Main Footer Content */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
//           {/* Pharmacy Info */}
//           <div className="space-y-4">
//             <h2 className="text-2xl font-bold text-white">
//               <span className="text-green-500">Zaitoon</span> Medicals
//             </h2>
//             <p className="text-gray-400">
//               Your trusted healthcare partner in Guntakal, providing quality medicines and wellness products.
//             </p>
//             <div className="flex space-x-4 pt-2">
//               {socialLinks.map((social, index) => (
//                 <a 
//                   key={index}
//                   href={social.url} 
//                   target="_blank" 
//                   rel="noopener noreferrer"
//                   className="text-gray-400 hover:text-green-500 text-xl transition-colors"
//                   aria-label={`Follow us on ${social.icon.type.name.replace('Fa', '')}`}
//                 >
//                   {social.icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
//             <ul className="space-y-3">
//               <li className="flex items-start">
//                 <FaMapMarkerAlt className="mt-1 mr-3 text-green-500 flex-shrink-0" />
//                 <div>
//                   <p>{CONTACT_INFO.address.street}</p>
//                   <p>{CONTACT_INFO.address.city}, {CONTACT_INFO.address.state} - {CONTACT_INFO.address.zip}</p>
//                 </div>
//               </li>
//               <li className="flex items-center">
//                 <FaPhone className="mr-3 text-green-500" />
//                 <a 
//                   href={`tel:${formatPhoneLink(CONTACT_INFO.phone)}`}
//                   className="hover:text-green-500 transition-colors"
//                 >
//                   {CONTACT_INFO.formattedPhone}
//                 </a>
//               </li>
//               <li className="flex items-center">
//                 <FaEnvelope className="mr-3 text-green-500" />
//                 <a 
//                   href={`mailto:${CONTACT_INFO.email}`}
//                   className="hover:text-green-500 transition-colors"
//                 >
//                   {CONTACT_INFO.email}
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Business Hours */}
//           <div>
//             <h3 className="text-lg font-semibold text-white mb-4">Business Hours</h3>
//             <ul className="space-y-2">
//               {businessHours.map((time, index) => (
//                 <li key={index} className="flex justify-between">
//                   <span className="text-gray-400">{time.day}</span>
//                   <span>{time.hours}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               {quickLinks.map((link, index) => (
//                 <li key={index}>
//                   <a 
//                     href={link.path} 
//                     className="text-gray-400 hover:text-green-500 transition-colors"
//                   >
//                     {link.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Copyright and Legal */}
//         <div className="border-t border-gray-800 pt-6">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <p className="text-sm text-gray-500 mb-3 md:mb-0">
//               © {currentYear} Zaitoon Medicals. All rights reserved.
//             </p>
//             <div className="flex space-x-6">
//               <a href="/privacy" className="text-sm text-gray-500 hover:text-green-500 transition-colors">
//                 Privacy Policy
//               </a>
//               <a href="/terms" className="text-sm text-gray-500 hover:text-green-500 transition-colors">
//                 Terms of Service
//               </a>
//               <a href="/sitemap" className="text-sm text-gray-500 hover:text-green-500 transition-colors">
//                 Sitemap
//               </a>
//             </div>
//           </div>
//           <div className="mt-3 text-center md:text-left">
//             <p className="text-xs text-gray-600">
//               *This is for informational purposes only. Consult your healthcare provider for medical advice.
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;