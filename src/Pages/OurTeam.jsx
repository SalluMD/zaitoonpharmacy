import React from "react";
import { 
  FaEnvelope, 
  FaLinkedin, 
  FaGraduationCap, 
  FaClock,
  FaLanguage,
  FaAward,
  FaStethoscope,
  FaCalendarAlt,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";
import teamMembers from "../components/Data/OurTeam";

const OurTeam = () => {
    return (
        <Fragment>
            {/* Hero Section */}
            <section className="relative py-28 bg-gradient-to-br from-green-900 to-green-700 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('/images/medical-pattern.png')]"></div>
                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Healthcare Experts</h1>
                    <p className="text-xl max-w-3xl mx-auto mb-8">
                        Our multidisciplinary team combines decades of experience with compassionate care
                    </p>
                    <div className="flex justify-center space-x-4">
                        <button className="bg-white text-green-700 hover:bg-green-50 font-medium py-2 px-6 rounded-full transition">
                            Book Consultation
                        </button>
                        <button className="border-2 border-white text-white hover:bg-white hover:text-green-700 font-medium py-2 px-6 rounded-full transition">
                            Meet The Team
                        </button>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="p-6 bg-green-50 rounded-xl">
                            <div className="text-3xl font-bold text-green-700 mb-2">50+</div>
                            <div className="text-gray-600">Years Combined Experience</div>
                        </div>
                        <div className="p-6 bg-green-50 rounded-xl">
                            <div className="text-3xl font-bold text-green-700 mb-2">10K+</div>
                            <div className="text-gray-600">Patients Treated</div>
                        </div>
                        <div className="p-6 bg-green-50 rounded-xl">
                            <div className="text-3xl font-bold text-green-700 mb-2">15+</div>
                            <div className="text-gray-600">Medical Specialties</div>
                        </div>
                        <div className="p-6 bg-green-50 rounded-xl">
                            <div className="text-3xl font-bold text-green-700 mb-2">5+</div>
                            <div className="text-gray-600">Languages Spoken</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Healthcare Professionals</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Each team member is carefully selected for their expertise, compassion, and commitment to excellence
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {teamMembers.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                            >
                                <div className="relative">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <span className="absolute top-4 right-4 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                        {member.badge}
                                    </span>
                                </div>
                                
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                                    <p className="text-green-600 font-medium mb-3">{member.role}</p>
                                    
                                    <div className="space-y-3 mb-4">
                                        <div className="flex items-start text-sm text-gray-600">
                                            <FaGraduationCap className="mt-1 mr-2 text-green-500 flex-shrink-0" />
                                            <span>
                                                <strong>Education:</strong> {member.qualification}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-start text-sm text-gray-600">
                                            <FaClock className="mt-1 mr-2 text-green-500 flex-shrink-0" />
                                            <span>
                                                <strong>Experience:</strong> {member.experience} overall, {member.experienceAtCenter} at our center
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-start text-sm text-gray-600">
                                            <FaLanguage className="mt-1 mr-2 text-green-500 flex-shrink-0" />
                                            <span>
                                                <strong>Languages:</strong> {member.languages.join(', ')}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="mb-5">
                                        <h4 className="text-sm font-semibold text-gray-700 mb-2">About Dr. {member.name.split(' ')[0]}</h4>
                                        <p className="text-gray-600 text-sm">{member.bio}</p>
                                    </div>
                                    
                                    <div className="border-t border-gray-100 pt-4 mb-4">
                                        <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Clinical Focus</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {member.specializations.map((spec, i) => (
                                                <span key={i} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    {member.awards && (
                                        <div className="border-t border-gray-100 pt-4 mb-4">
                                            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Awards & Recognition</h4>
                                            <ul className="text-xs text-gray-600 space-y-1">
                                                {member.awards.map((award, i) => (
                                                    <li key={i} className="flex items-start">
                                                        <FaAward className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                                        {award}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    
                                    <div className="flex justify-center space-x-6 mt-6">
                                        <a 
                                            href={`mailto:${member.email}`} 
                                            className="text-gray-400 hover:text-green-600 transition-colors"
                                            aria-label={`Email ${member.name}`}
                                            data-tooltip="Send Email"
                                        >
                                            <FaEnvelope className="text-lg" />
                                        </a>
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-green-600 transition-colors"
                                            aria-label={`${member.name}'s LinkedIn`}
                                            data-tooltip="LinkedIn Profile"
                                        >
                                            <FaLinkedin className="text-lg" />
                                        </a>
                                        <a
                                            href={`tel:${member.phone}`}
                                            className="text-gray-400 hover:text-green-600 transition-colors"
                                            aria-label={`Call ${member.name}`}
                                            data-tooltip="Direct Phone"
                                        >
                                            <FaPhoneAlt className="text-lg" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Appointment Section */}
            <section className="py-16 bg-green-600 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center">
                        <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                            <h2 className="text-3xl font-bold mb-4">Schedule an Appointment</h2>
                            <p className="text-green-100 mb-6">
                                Our team is ready to provide personalized care tailored to your health needs.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <FaCalendarAlt className="text-xl mr-4 mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold">Flexible Scheduling</h4>
                                        <p className="text-green-100 text-sm">Weekday, evening and weekend appointments available</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <FaStethoscope className="text-xl mr-4 mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold">Comprehensive Care</h4>
                                        <p className="text-green-100 text-sm">Preventive, diagnostic and treatment services</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <FaMapMarkerAlt className="text-xl mr-4 mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold">Convenient Location</h4>
                                        <p className="text-green-100 text-sm">Easy access with ample parking</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 bg-white rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Contact Our Team</h3>
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 mb-1">Full Name</label>
                                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-1">Contact Number</label>
                                    <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-1">Preferred Doctor</label>
                                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                        <option value="">Any Available Doctor</option>
                                        {teamMembers.map((member, index) => (
                                            <option key={index} value={member.name}>Dr. {member.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition">
                                    Request Appointment
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </Fragment>
    );
};

export default OurTeam;