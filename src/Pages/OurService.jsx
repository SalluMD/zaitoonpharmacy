import React from 'react';
import Tooltip from './../components/Navbar/Tooltip';
import { Link } from 'react-router-dom';
import Navbar from './../components/Navbar/Navbar';
import Footer from './../components/Footer/Footer';
import { FaBook } from 'react-icons/fa';
import {
    FaPrescriptionBottleAlt, FaHeartbeat, FaAmbulance,
    FaFlask, FaUserMd, FaCalendarAlt, FaProcedures, FaMicroscope,
    FaBaby, FaWheelchair, FaRegHospital, FaQuoteLeft, FaStar
} from 'react-icons/fa';
import { GiMedicinePills, GiHealthNormal, GiStethoscope } from 'react-icons/gi';
import { MdHealthAndSafety, MdVaccines, MdElderly, MdSports } from 'react-icons/md';
import { IoMdNutrition } from 'react-icons/io';
import ourTeam from './../components/Data/OurTeam';


const OurServices = () => {
    const services = [
        {
            id: 1,
            icon: <FaPrescriptionBottleAlt className="text-4xl text-green-500" />,
            title: "Pharmacy Services",
            description: "Full-service pharmacy with prescription fulfillment, medication synchronization, and automatic refills.",
            details: [
                "Prescription dispensing for all medications",
                "Specialty pharmacy services",
                "Compounding medications",
                "Medication therapy management",
                "Immunization services"
            ],
            benefits: [
                "Free medication delivery within 10km",
                "24/7 emergency prescription service",
                "Personalized medication packaging"
            ]
        },
        {
            id: 2,
            icon: <FaUserMd className="text-4xl text-green-500" />,
            title: "Doctor Consultation",
            description: "In-house and telehealth consultations with experienced physicians.",
            details: [
                "General health checkups",
                "Chronic disease management",
                "Pediatric consultations",
                "Women's health services",
                "Mental health counseling"
            ],
            benefits: [
                "Same-day appointments available",
                "Extended evening and weekend hours",
                "Electronic health records integration"
            ]
        },
        {
            id: 3,
            icon: <MdVaccines className="text-4xl text-purple-500" />,
            title: "Vaccination Clinic",
            description: "Complete immunization services for all age groups.",
            details: [
                "Routine childhood vaccinations",
                "Travel vaccines",
                "Flu shots",
                "COVID-19 vaccines",
                "Shingles and pneumonia vaccines"
            ],
            benefits: [
                "Vaccine reminder system",
                "Corporate vaccination programs",
                "Home vaccination services for elderly"
            ]
        },
        {
            id: 4,
            icon: <GiMedicinePills className="text-4xl text-red-500" />,
            title: "Chronic Disease Management",
            description: "Comprehensive programs for diabetes, hypertension, and other chronic conditions.",
            details: [
                "Personalized treatment plans",
                "Regular health monitoring",
                "Nutritional counseling",
                "Medication adherence programs",
                "Remote patient monitoring"
            ],
            benefits: [
                "Dedicated care coordinators",
                "Monthly health progress reports",
                "Support groups and education sessions"
            ]
        },
        {
            id: 5,
            icon: <FaFlask className="text-4xl text-yellow-500" />,
            title: "Diagnostic Services",
            description: "On-site laboratory testing for accurate diagnostics.",
            details: [
                "Blood tests and pathology",
                "Urinalysis",
                "ECG services",
                "Basic radiology",
                "Allergy testing"
            ],
            benefits: [
                "Same-day results for most tests",
                "Home sample collection",
                "Online results portal"
            ]
        },
        {
            id: 6,
            icon: <FaAmbulance className="text-4xl text-orange-500" />,
            title: "Emergency Medical Services",
            description: "24/7 emergency care and ambulance services.",
            details: [
                "Emergency first aid",
                "Ambulance with paramedics",
                "Emergency medication access",
                "Trauma care",
                "Coordination with hospitals"
            ],
            benefits: [
                "5-minute response time in local area",
                "Direct admission to partner hospitals",
                "Family notification system"
            ]
        }
    ];

    const stats = [
        { value: "10,000+", label: "Patients Served" },
        { value: "24/7", label: "Emergency Support" },
        { value: "98%", label: "Customer Satisfaction" },
        { value: "50+", label: "Healthcare Professionals" }
    ];

    return (
        <>
            <div className="bg-gray-50">
                {/* Hero Section */}
                <section className="relative bg-gradient-to-r from-green-600 to-teal-600 text-white py-20 px-4">
                    <div className="container mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Healthcare Services</h1>
                        <p className="text-xl max-w-3xl mx-auto mb-8">
                            Comprehensive medical care designed around your needs
                        </p>
                        <button className="bg-white text-green-600 hover:bg-green-50 font-bold py-3 px-8 rounded-full transition duration-300">
                            Book an Appointment
                        </button>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-12 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {stats.map((stat, index) => (
                                <div key={index} className="p-6">
                                    <p className="text-4xl font-bold text-green-600 mb-2">{stat.value}</p>
                                    <p className="text-gray-600">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Comprehensive Services</h2>
                            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {services.map((service) => (
                                <div key={service.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                    <div className="p-6">
                                        <div className="flex items-center mb-4">
                                            <div className="mr-4">
                                                {service.icon}
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-800">{service.title}</h3>
                                        </div>
                                        <p className="text-gray-600 mb-6">{service.description}</p>

                                        <div className="mb-6">
                                            <h4 className="font-semibold text-gray-800 mb-2">Service Includes:</h4>
                                            <ul className="space-y-2">
                                                {service.details.map((detail, idx) => (
                                                    <li key={idx} className="flex items-start">
                                                        <span className="text-green-500 mr-2">✓</span>
                                                        <span className="text-gray-600">{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="bg-green-50 p-4 rounded-lg">
                                            <h4 className="font-semibold text-green-800 mb-2">Special Benefits:</h4>
                                            <ul className="space-y-2">
                                                {service.benefits.map((benefit, idx) => (
                                                    <li key={idx} className="flex items-start">
                                                        <span className="text-green-500 mr-2">•</span>
                                                        <span className="text-green-700">{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 px-6 py-4">
                                        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded transition duration-300">
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 bg-gradient-to-r from-green-700 to-green-900 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-6">Ready to Experience Exceptional Care?</h2>
                        <p className="text-xl mb-8 max-w-3xl mx-auto">
                            Our team is dedicated to providing personalized healthcare solutions tailored to your needs.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button className="bg-white text-green-600 hover:bg-green-50 font-bold py-3 px-8 rounded-full transition duration-300">
                                Book an Appointment
                            </button>
                            <button className="border-2 border-white text-white hover:bg-white hover:text-green-600 font-bold py-3 px-8 rounded-full transition duration-300">
                                Call Now: (123) 456-7890
                            </button>
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                {/* <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">What Our Patients Say</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto mb-4">Hear what our patients say about their experiences</p>
                            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    quote: "The pharmacy team went above and beyond to help manage my medications. Truly exceptional service!",
                                    author: "Sarah Johnson",
                                    role: "Diabetes Patient"
                                },
                                {
                                    quote: "The doctors take time to listen and explain everything clearly. Best healthcare experience I've had.",
                                    author: "Michael Chen",
                                    role: "Hypertension Patient"
                                },
                                {
                                    quote: "Emergency services saved my father's life with their quick response. Forever grateful to the team.",
                                    author: "Priya Patel",
                                    role: "Family Member"
                                }
                            ].map((testimonial, index) => (
                                <div key={index} className="bg-gray-50 p-8 rounded-lg">
                                    <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                                    <p className="text-gray-700 italic mb-6">"{testimonial.quote}"</p>
                                    <div>
                                        <p className="font-semibold text-gray-900">{testimonial.author}</p>
                                        <p className="text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section> */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Patient Testimonials</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto mb-4">Hear what our patients say about their experiences</p>
                            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    quote: "The care I received was exceptional. The doctors took time to listen to my concerns and explained everything clearly.",
                                    author: "Sarah Johnson",
                                    role: "Diabetes Patient",
                                    rating: 5
                                },
                                {
                                    quote: "The pharmacy team helped simplify my complex medication regimen. I'm so grateful for their expertise.",
                                    author: "Michael Chen",
                                    role: "Senior Patient",
                                    rating: 5
                                },
                                {
                                    quote: "The emergency services saved my husband's life. Their quick response and professionalism were remarkable.",
                                    author: "Priya Patel",
                                    role: "Family Member",
                                    rating: 5
                                }
                            ].map((testimonial, index) => (
                                <div key={index} className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                                    <FaQuoteLeft className="text-gray-300 text-2xl mb-4" />
                                    <p className="text-gray-700 italic mb-6">"{testimonial.quote}"</p>
                                    <div className="flex mb-3">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <FaStar key={i} className="text-yellow-400" />
                                        ))}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{testimonial.author}</p>
                                        <p className="text-gray-500 text-sm">{testimonial.role}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team Preview Section */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Specialists</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Our board-certified healthcare professionals
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {ourTeam.map((member, index) => (
                                <div key={index} className="text-center">
                                    <div className="bg-white p-1 rounded-full inline-block mb-4">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
                                        />
                                    </div>
                                    <h3 className="font-bold text-lg">{member.name}</h3>
                                    <p className="text-blue-600 text-sm">{member.qualification}</p>
                                    <p className="text-sm">{member.role}</p>
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-full transition duration-300">
                                View Full Team
                            </button>
                        </div>
                    </div>
                </section>

                {/* Health Resources Section */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Health Resources</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Educational materials to support your wellness journey
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "Diabetes Management Guide",
                                    type: "PDF Download",
                                    icon: <FaBook className="text-blue-500 text-2xl" />
                                },
                                {
                                    title: "Heart Healthy Recipes",
                                    type: "Recipe Book",
                                    icon: <IoMdNutrition className="text-green-500 text-2xl" />
                                },
                                {
                                    title: "Exercise for Seniors",
                                    type: "Video Series",
                                    icon: <MdSports className="text-red-500 text-2xl" />
                                }
                            ].map((resource, index) => (
                                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-center mb-4">
                                        <div className="mr-4">
                                            {resource.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold">{resource.title}</h3>
                                            <p className="text-gray-500 text-sm">{resource.type}</p>
                                        </div>
                                    </div>
                                    <button className="text-blue-600 text-sm font-medium hover:underline">
                                        Download Resource
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default OurServices;