import React from 'react';
import { Helmet } from 'react-helmet';
import medicalTeam from './../assets/images/logo/Medical-team.jpeg';
import pharmacyInterior from './../assets/images/logo/pharmacy-interior.jpg';
import teamMeeting from './../assets/images/logo/pharmacist-consultations.png';
import deliveryService from './../assets/images/logo/Delivery-hand-over.jpg';
import teamMembers from './../components/Data/OurTeam';
import Footer from '../components/Footer/Footer';
import { FaHeart, FaCheckCircle, FaLightbulb, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const AboutPage = () => {
  return (
    <div className="about-page font-sans">
      <Helmet>
        <title>About Us - Zaitoon Medicals</title>
        <meta name="description" content="Learn about Zaitoon Medicals - our mission, values, history, and commitment to providing quality healthcare products and services." />
      </Helmet>

      {/* Hero Section with Gradient Background */}
      <section className="hero-section bg-gradient-to-r from-green-700 to-green-900 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fadeIn">About Zaitoon Medicals</h1>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            Your trusted healthcare partner delivering excellence since 2022
          </p>
          <div className="flex justify-center space-x-4">
            <a href="#mission" className="bg-white text-green-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition duration-300">
              Our Mission
            </a>
            <a href="#team" className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-green-800 transition duration-300">
              Meet Our Team
            </a>
          </div>
        </div>
      </section>

      {/* Mission Section with Stats */}
      <section id="mission" className="mission-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <span className="text-green-600 font-semibold mb-2 block">WHO WE ARE</span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Committed to Your Health and Wellness</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Founded in 2022, Zaitoon Medicals has grown from a single neighborhood pharmacy to a regional healthcare leader with 12 locations serving over 50,000 customers annually. Our journey has been guided by an unwavering commitment to quality care and community health.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-3xl font-bold text-green-700 mb-2">12+</h3>
                  <p className="text-gray-600">Locations</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-3xl font-bold text-green-700 mb-2">50K+</h3>
                  <p className="text-gray-600">Customers Served</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-3xl font-bold text-green-700 mb-2">24/7</h3>
                  <p className="text-gray-600">Online Support</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-3xl font-bold text-green-700 mb-2">100+</h3>
                  <p className="text-gray-600">Healthcare Products</p>
                </div>
              </div>
              
              <a href="/locations" className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300">
                Find a Location Near You
              </a>
            </div>
            <div className="lg:w-1/2">
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={pharmacyInterior}
                  alt="Zaitoon Medicals pharmacy interior"
                  className="w-full h-auto"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <p className="text-white text-lg">Our flagship location in downtown, featuring a modern patient-centered design</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline Section */}
      <section className="history-section bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-green-600 font-semibold mb-2 block">OUR JOURNEY</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Building a Legacy of Care</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              From humble beginnings to becoming a healthcare leader, our growth has always been driven by patient needs
            </p>
          </div>

          <div className="timeline max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 w-1 bg-green-200 h-full -ml-0.5"></div>
            
            {/* Timeline items */}
            {[
              {
                year: "2022",
                title: "Foundation",
                content: "Zaitoon Medicals was founded with a single pharmacy focused on personalized patient care and community health education.",
                image: ""
              },
              {
                year: "2023",
                title: "First Expansion",
                content: "Opened three additional locations and launched our home delivery service, making medications more accessible to elderly and homebound patients.",
                image: deliveryService
              },
              {
                year: "2024",
                title: "Digital Transformation",
                content: "Introduced our e-commerce platform with medication reminders and virtual consultations, revolutionizing how patients access healthcare.",
                image: ""
              },
              {
                year: "2025",
                title: "Present Day",
                content: "Now operating 12 locations with specialized services including chronic disease management programs and wellness clinics.",
                image: teamMeeting
              }
            ].map((item, index) => (
              <div 
                key={index} 
                className={`timeline-item mb-16 relative ${index % 2 === 0 ? 'pr-10 md:pr-0 md:pl-10 text-left md:text-right' : 'pl-10'}`}
              >
                <div className={`flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                  <div className={`max-w-md ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="timeline-year bg-green-600 text-white py-2 px-6 rounded-full inline-block mb-4 relative z-10">
                      {item.year}
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
                      <p className="text-gray-600 mb-4">{item.content}</p>
                      {item.image && (
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-green-600 font-semibold mb-2 block">OUR TEAM</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Healthcare Professionals</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Dedicated experts committed to your health and wellbeing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2 h-full flex flex-col">
                  <div className="relative overflow-hidden h-64">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <p className="text-white text-sm">{member.bio}</p>
                    </div>
                  </div>
                  <div className="p-6 flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-green-600 font-medium mb-3">{member.role}</p>
                    {/* <div className="flex space-x-2">
                      {member.specialties.map((specialty, i) => (
                        <span key={i} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                          {specialty}
                        </span>
                      ))}
                    </div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <a 
              href="/careers" 
              className="inline-block border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-medium py-3 px-8 rounded-lg transition duration-300"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section bg-gradient-to-br from-green-800 to-green-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-green-300 font-semibold mb-2 block">OUR VALUES</span>
            <h2 className="text-4xl font-bold mb-4">The Principles That Guide Us</h2>
            <p className="text-green-100 max-w-2xl mx-auto text-lg">
              These core values shape every decision we make and every interaction we have
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <FaHeart className="mx-auto" size={40} />,
                title: "Compassionate Care",
                description: "We treat every patient with dignity, empathy, and respect, understanding that healthcare is deeply personal."
              },
              {
                icon: <FaCheckCircle className="mx-auto" size={40} />,
                title: "Uncompromising Integrity",
                description: "We adhere to the highest ethical standards in all our practices, from medication sourcing to patient consultations."
              },
              {
                icon: <FaLightbulb className="mx-auto" size={40} />,
                title: "Innovative Solutions",
                description: "We continuously seek better ways to serve our community through technology and service improvements."
              },
              {
                icon: <FaMapMarkerAlt className="mx-auto" size={40} />,
                title: "Community Focus",
                description: "We're not just a pharmacy - we're active participants in the health and wellbeing of our neighborhoods."
              },
              {
                icon: <FaClock className="mx-auto" size={40} />,
                title: "Reliable Service",
                description: "Patients can count on us for consistent, accurate, and timely service when they need it most."
              },
              {
                icon: <FaEnvelope className="mx-auto" size={40} />,
                title: "Open Communication",
                description: "We believe in transparent, clear communication about medications, health, and wellness."
              }
            ].map((value, index) => (
              <div key={index} className="bg-green-900/30 p-8 rounded-xl backdrop-blur-sm border border-green-800/30 hover:border-green-500/50 transition-all duration-300">
                <div className="text-green-300 mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-green-100">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact Section */}
      <section className="community-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <img
                src={medicalTeam}
                alt="Zaitoon Medicals community health event"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div className="lg:w-1/2">
              <span className="text-green-600 font-semibold mb-2 block">COMMUNITY IMPACT</span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Beyond the Pharmacy Counter</h2>
              <p className="text-gray-600 mb-6 text-lg">
                At Zaitoon Medicals, we believe our responsibility extends beyond dispensing medications. We're committed to creating healthier communities through education, outreach, and partnerships.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <FaHeart className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Free Health Screenings</h4>
                    <p className="text-gray-600">Monthly blood pressure, glucose, and cholesterol checks at all locations</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <FaHeart className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Health Education Workshops</h4>
                    <p className="text-gray-600">Quarterly seminars on diabetes management, heart health, and medication safety</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <FaHeart className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">School Partnership Program</h4>
                    <p className="text-gray-600">Providing first aid training and supplies to local schools</p>
                  </div>
                </div>
              </div>
              
              <a href="/community" className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300">
                Learn About Our Community Programs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience the Zaitoon Difference?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
            Whether you're a patient, healthcare provider, or potential partner, we'd love to connect with you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/contact"
              className="bg-green-600 hover:bg-green-700 text-white font-medium py-4 px-8 rounded-lg transition duration-300 text-lg"
            >
              Contact Our Team
            </a>
            <a
              href="/locations"
              className="bg-transparent hover:bg-gray-800 text-white font-medium py-4 px-8 rounded-lg border-2 border-white transition duration-300 text-lg"
            >
              Find a Location
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;