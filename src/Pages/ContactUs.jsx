import React, { Fragment, useState } from 'react';
import {
    FaPhone, FaMapMarkerAlt, FaEnvelope, FaPaperPlane,
    FaClock, FaUser, FaCommentAlt, FaCheckCircle
} from 'react-icons/fa';
import { MdEmail, MdSupportAgent } from 'react-icons/md';
import Tooltip from '../components/Navbar/Tooltip';
import Navbar from '../components/Navbar/Navbar';
import { CONTACT_INFO } from '../Contacts/ContactInfo';
import Footer from '../components/Footer/Footer';
import { FaBook } from 'react-icons/fa';
import MedicalPattern from './../assets/images/logo/medical-pattern.png';
import { handleFormSubmission } from '../components/utils/errorHandler';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const [status, setStatus] = useState({ message: '', type: '' });
    const [activeTab, setActiveTab] = useState('form');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const submitFunction = async () => {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Failed to send message. Please try again later.');
            }

            return { message: 'Message sent successfully! We will contact you soon.' };
        };

        const result = await handleFormSubmission(
            submitFunction,
            (isSubmitting) => {
                if (isSubmitting) {
                    setStatus({ message: 'Sending your message...', type: 'pending' });
                }
            },
            (errors) => {
                if (errors.form) {
                    setStatus({ message: errors.form, type: 'error' });
                }
            },
            (successMessage) => {
                if (successMessage) {
                    setStatus({ message: successMessage, type: 'success' });
                    setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: '',
                        message: ''
                    });
                }
            }
        );
    };

    const faqs = [
        {
            question: "What are your business hours?",
            answer: "We're available Monday to Friday from 8:00 AM to 8:00 PM, and Saturdays from 9:00 AM to 6:00 PM."
        },
        {
            question: "How quickly can I expect a response to my inquiry?",
            answer: "We typically respond within 24 hours during business days."
        },
        {
            question: "Do you offer emergency services?",
            answer: "Yes, we have 24/7 emergency support for urgent medical inquiries."
        }
    ];

    const contactMethods = [
        {
            icon: <FaPhone className="text-2xl text-green-500" />,
            title: "Phone Support",
            description: "Speak directly with our support team",
            value: CONTACT_INFO.phone,
            action: "Call Now",
            phoneNumber: CONTACT_INFO.phone.replace(/\D/g, '')
        },
        {
            icon: <MdEmail className="text-2xl text-green-500" />,
            title: "Email Us",
            description: "Send us an email anytime",
            value: CONTACT_INFO.email,
            action: "Send Email",
            email: CONTACT_INFO.email
        },
        {
            icon: <FaMapMarkerAlt className="text-2xl text-purple-500" />,
            title: "Visit Us",
            description: "Come see us in person",
            value: `${CONTACT_INFO.address.street}, ${CONTACT_INFO.address.city}`,
            action: "Get Directions",
            location: "https://maps.app.goo.gl/WP21r5H4yBFoNKE58"
        },
        {
            icon: <MdSupportAgent className="text-2xl text-orange-500" />,
            title: "Live Chat",
            description: "Chat with us in real-time",
            value: "Available 9AM-5PM",
            action: "Start Chat",
            whatsappNumber: CONTACT_INFO.phone.replace(/\D/g, '')
        }
    ];
    
    const handleNavigationButton = (method) => {
        switch(method.title) {
            case "Phone Support": 
                window.location.href = `tel:${method.phoneNumber}`;
                break;
            case "Email Us": 
                window.location.href = `mailto:${method.email}`;
                break;
            case "Visit Us": 
                window.open(method.location, "_blank");
                break;
            case "Live Chat": 
                window.open(`https://wa.me/${method.whatsappNumber}`, "_blank");
                break;
            default: 
                window.alert("Invalid method selected.");
                break;
        }
    }

    return (
        <Fragment>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-green-700 to-green-900 text-white py-20 px-4">
                <div className={`absolute inset-0 opacity-10 bg-[url(${MedicalPattern})]`}></div>
                <div className="container mx-auto text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Zaitoon Medicals</h1>
                    <p className="text-xl max-w-3xl mx-auto mb-8">
                        We're here to help with all your healthcare needs. Reach out to us through any of these channels.
                    </p>
                </div>
            </section>

            {/* Contact Methods Grid */}
            <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex flex-col h-full">
                    <div className="flex items-center mb-4">
                        <div className="mr-4">
                            {method.icon}
                        </div>
                        <h3 className="text-xl font-semibold">{method.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4 flex-grow">{method.description}</p>
                    <p className="font-medium mb-4">{method.value}</p>
                    <button 
                        onClick={() => handleNavigationButton(method)}
                        className="mt-auto bg-green-100 hover:bg-green-200 px-4 py-2 rounded-full text-green-600 font-medium hover:shadow-md transition-all duration-300 flex items-center justify-center w-full"
                    >
                        {method.action} <FaPaperPlane className="ml-2" />
                    </button>
                </div>
            ))}
        </div>
    </div>
</section>

            {/* Contact Form and Info Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Contact Form */}
                        <div className="lg:w-1/2">
                            <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                                <div className="flex border-b border-gray-200">
                                    <button
                                        className={`flex-1 py-4 px-6 font-medium ${activeTab === 'form' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}
                                        onClick={() => setActiveTab('form')}
                                    >
                                        Send Message
                                    </button>
                                    <button
                                        className={`flex-1 py-4 px-6 font-medium ${activeTab === 'faq' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}
                                        onClick={() => setActiveTab('faq')}
                                    >
                                        FAQs
                                    </button>
                                </div>

                                {activeTab === 'form' ? (
                                    <div className="p-8">
                                        <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send Us a Message</h3>
                                        <form onSubmit={handleSubmit}>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
                                                        Full Name <span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="relative">
                                                        <FaUser className="absolute left-3 top-3 text-gray-400" />
                                                        <input
                                                            type="text"
                                                            id="name"
                                                            value={formData.name}
                                                            onChange={handleChange}
                                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                                            placeholder="John Doe"
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
                                                            Email <span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="relative">
                                                            <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                                                            <input
                                                                type="email"
                                                                id="email"
                                                                value={formData.email}
                                                                onChange={handleChange}
                                                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                                                placeholder="you@example.com"
                                                                required
                                                            />
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label className="block text-gray-700 font-medium mb-2" htmlFor="phone">
                                                            Phone Number
                                                        </label>
                                                        <div className="relative">
                                                            <FaPhone className="absolute left-3 top-3 text-gray-400" />
                                                            <input
                                                                type="tel"
                                                                id="phone"
                                                                value={formData.phone}
                                                                onChange={handleChange}
                                                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                                                placeholder="+91 1234567890"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-gray-700 font-medium mb-2" htmlFor="subject">
                                                        Subject <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        id="subject"
                                                        value={formData.subject}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                                        required
                                                    >
                                                        <option value="">Select a subject</option>
                                                        <option value="General Inquiry">General Inquiry</option>
                                                        <option value="Appointment">Appointment</option>
                                                        <option value="Prescription">Prescription</option>
                                                        <option value="Feedback">Feedback</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </div>

                                                <div>
                                                    <label className="block text-gray-700 font-medium mb-2" htmlFor="message">
                                                        Your Message <span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="relative">
                                                        <FaCommentAlt className="absolute left-3 top-3 text-gray-400" />
                                                        <textarea
                                                            id="message"
                                                            rows="5"
                                                            value={formData.message}
                                                            onChange={handleChange}
                                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                                            placeholder="How can we help you?"
                                                            required
                                                        ></textarea>
                                                    </div>
                                                </div>

                                                {status.message && (
                                                    <div className={`p-3 rounded-lg ${status.type === 'success' ? 'bg-green-100 text-green-800' : status.type === 'error' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                                        {status.message}
                                                    </div>
                                                )}

                                                <div>
                                                    <button
                                                        type="submit"
                                                        className="w-full bg-green-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 flex items-center justify-center"
                                                        disabled={status.type === 'pending'}
                                                    >
                                                        {status.type === 'pending' ? (
                                                            <>
                                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                </svg>
                                                                Sending...
                                                            </>
                                                        ) : (
                                                            <>
                                                                Send Message <FaPaperPlane className="ml-2" />
                                                            </>
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                ) : (
                                    <div className="p-8">
                                        <h3 className="text-2xl font-semibold text-gray-800 mb-6">Frequently Asked Questions</h3>
                                        <div className="space-y-6">
                                            {faqs.map((faq, index) => (
                                                <div key={index} className="border-b border-gray-200 pb-6">
                                                    <h4 className="text-lg font-medium text-gray-800 mb-2">{faq.question}</h4>
                                                    <p className="text-gray-600">{faq.answer}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="lg:w-1/2">
                            <div className="bg-green-50 rounded-xl p-8 h-full">
                                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Our Contact Information</h3>

                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <FaMapMarkerAlt className="text-green-600 text-xl mt-1 mr-4" />
                                        <div>
                                            <h4 className="font-medium text-gray-800 mb-1">Address</h4>
                                            <p className="text-gray-600">{CONTACT_INFO.address.street}</p>
                                            <p className="text-gray-600">{CONTACT_INFO.address.city}, {CONTACT_INFO.address.state} - {CONTACT_INFO.address.zip}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <FaPhone className="text-green-600 text-xl mr-4" />
                                        <div>
                                            <h4 className="font-medium text-gray-800 mb-1">Phone</h4>
                                            <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`} className="text-gray-600 hover:text-green-600 transition-colors">
                                                {CONTACT_INFO.formattedPhone}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <FaEnvelope className="text-green-600 text-xl mr-4" />
                                        <div>
                                            <h4 className="font-medium text-gray-800 mb-1">Email</h4>
                                            <a href={`mailto:${CONTACT_INFO.email}`} className="text-gray-600 hover:text-green-600 transition-colors">
                                                {CONTACT_INFO.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <FaClock className="text-green-600 text-xl mt-1 mr-4" />
                                        <div>
                                            <h4 className="font-medium text-gray-800 mb-1">Business Hours</h4>
                                            <p className="text-gray-600">Monday - Friday: {CONTACT_INFO.hours.weekdays}</p>
                                            <p className="text-gray-600">Saturday: {CONTACT_INFO.hours.saturday}</p>
                                            <p className="text-gray-600">Sunday: {CONTACT_INFO.hours.sunday}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h4 className="font-medium text-gray-800 mb-4">Emergency Contact</h4>
                                    <p className="text-gray-600 mb-4">For urgent medical needs outside business hours:</p>
                                    <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`} className="inline-block bg-red-600 text-white font-medium py-2 px-6 rounded-lg hover:bg-red-700 transition-colors">
                                        Emergency: {CONTACT_INFO.formattedPhone}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="bg-gray-100 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">Our Location</h2>
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="h-96 w-full">
                            {/* Embedded Google Map */}
                            <iframe
                                title="Zaitoon Medicals Location"
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d962.7363042881626!2d77.379264!3d15.161353000000002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb14bce576a5265%3A0xd2514fd38a94a25a!2sZaitoon%20medical%20shop!5e0!3m2!1sen!2sus!4v1745086970322!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Zaitoon Medicals</h3>
                            <p className="text-gray-600 mb-4">{CONTACT_INFO.address.street}, {CONTACT_INFO.address.city}</p>
                            <a
                                href="https://maps.app.goo.gl/zh1XemAWmhMUsr3t9"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-green-600 hover:text-green-800 font-medium"
                            >
                                Get Directions <FaPaperPlane className="ml-2" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </Fragment>
    );
};

export default ContactUs;