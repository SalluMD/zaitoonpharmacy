import React from 'react';
import pharmacistconsultations from './../../assets/images/logo/pharmacist-consultations.png'
import { 
  FaVial,
  FaSyringe,
  FaPrescriptionBottleAlt,
  FaHeartbeat,
  FaBaby,
  FaCapsules
} from 'react-icons/fa';

export default function EnhancedHealthcareServices() {
  // Specialized pharmacy services
  const specializedServices = [
    {
      icon: <FaSyringe className="text-green-600 text-3xl" />,
      title: "Vaccination Clinic",
      description: "Flu shots, travel vaccines, and immunizations",
      highlights: ["COVID-19 vaccines", "Pediatric immunizations", "Travel health consultations"],
      bgColor: "bg-blue-50"
    },
    {
      icon: <FaVial className="text-green-600 text-3xl" />,
      title: "Health Screenings",
      description: "On-site diagnostic testing",
      highlights: ["Blood pressure checks", "Cholesterol panels", "Glucose testing"],
      bgColor: "bg-purple-50"
    },
    {
      icon: <FaPrescriptionBottleAlt className="text-green-600 text-3xl" />,
      title: "Medication Therapy Management",
      description: "Personalized medication reviews",
      highlights: ["Polypharmacy solutions", "Dosage optimization", "Adverse effect monitoring"],
      bgColor: "bg-amber-50"
    },
    {
      icon: <FaHeartbeat className="text-green-600 text-3xl" />,
      title: "Chronic Disease Management",
      description: "Specialized care programs",
      highlights: ["Diabetes support", "Hypertension care", "Asthma/COPD plans"],
      bgColor: "bg-rose-50"
    },
    {
      icon: <FaBaby className="text-green-600 text-3xl" />,
      title: "Pediatric Compounding",
      description: "Customized children's medications",
      highlights: ["Flavor masking", "Allergy-safe formulas", "Liquid/drop alternatives"],
      bgColor: "bg-teal-50"
    },
    {
      icon: <FaCapsules className="text-green-600 text-3xl" />,
      title: "Geriatric Care",
      description: "Elderly-focused pharmacy services",
      highlights: ["Medication synchronization", "Compliance packaging", "Home delivery"],
      bgColor: "bg-indigo-50"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Specialized <span className="text-green-600">Pharmacy Services</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Beyond traditional prescriptions - expert care tailored to your unique health needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specializedServices.map((service, index) => (
            <div 
              key={index} 
              className={`${service.bgColor} p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-all h-full`}
            >
              <div className="flex items-start gap-5">
                <div className="bg-white p-3 rounded-full shadow-sm">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <ul className="space-y-2 mb-5">
                    {service.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-4 h-4 text-green-500 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button className="mt-2 text-green-600 font-medium text-sm flex items-center gap-1 hover:text-green-700">
                Schedule consultation <span>→</span>
              </button>
            </div>
          ))}
        </div>

        {/* Service Features */}
        <div className="mt-20 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Why Choose Our Pharmacy Services?
              </h3>
              <ul className="space-y-4">
                {[
                  "Board-certified clinical pharmacists",
                  "Same-day prescription compounding",
                  "HIPAA-compliant telehealth consultations",
                  "Coordination with your physicians",
                  "Emergency after-hours service"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden mb-4">
                <img 
                  src={pharmacistconsultations} 
                  alt="Pharmacist consulting patient" 
                  className="object-cover w-full h-full"
                  loading="lazy"
                />
              </div>
              <p className="text-gray-600 italic text-center">
                "Our pharmacists average 12+ years of clinical experience"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}