import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ListofProducts from '../Data/ListOfProducts'; // Import for suggestions
import { 
  FaPills, FaUserMd, FaCalendarAlt, FaTimes, FaSyringe, FaUser, 
  FaStethoscope, FaBell, FaShippingFast, FaPhoneAlt, FaSearch 
} from 'react-icons/fa';
import { GiMedicinePills, GiHealthNormal } from 'react-icons/gi';

const servicesData = {
  heroServices: [
    { 
      icon: <FaSyringe className="text-2xl text-green-600" />,
      title: "Vaccination Booking",
      desc: "Schedule flu shots & immunizations",
      color: "bg-blue-50"
    },
    { 
      icon: <GiHealthNormal className="text-2xl text-green-600" />,
      title: "Health Checkups",
      desc: "Blood pressure, glucose tests",
      color: "bg-purple-50"
    },
    { 
      icon: <FaBell className="text-2xl text-green-600" />,
      title: "Medicine Reminders",
      desc: "Never miss a dose",
      color: "bg-amber-50"
    },
    { 
      icon: <GiHealthNormal className="text-2xl text-green-600" />,
      title: "Lab Tests",
      desc: "At-home sample collection",
      color: "bg-rose-50"
    }
  ],
  bookingServices: [
    { id: 1, icon: FaSyringe, title: "Vaccination", color: "bg-blue-100", text: "text-blue-600" },
    { id: 2, icon: FaPills, title: "Prescription", color: "bg-purple-100", text: "text-purple-600" },
    { id: 3, icon: FaStethoscope, title: "Consultation", color: "bg-orange-100", text: "text-orange-600" },
    { id: 4, icon: FaUser, title: "Check-up", color: "bg-pink-100", text: "text-pink-600" }
  ]
};

const timeSlots = [
  "9:00 AM - 9:30 AM",
  "10:00 AM - 10:30 AM",
  "2:00 PM - 2:30 PM",
  "4:00 PM - 4:30 PM"
];

export default function HealthcareServices() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientInfo, setPatientInfo] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [errors, setErrors] = useState({});

  // Filter suggestions based on search term (name or description)
  const suggestions = ListofProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 5); // Limit to top 5

  // Validation and state management functions
  const validateStep = () => {
    const newErrors = {};
    
    if (activeStep === 1 && !selectedService) {
      newErrors.service = 'Please select a service';
    }
    
    if (activeStep === 2) {
      if (!selectedDate) newErrors.date = 'Please select a date';
      if (!selectedTime) newErrors.time = 'Please select a time slot';
    }
    
    if (activeStep === 3) {
      if (!patientInfo.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!/^\S+@\S+\.\S+$/.test(patientInfo.email)) newErrors.email = 'Invalid email address';
      if (!/^\d{10,}$/.test(patientInfo.phone)) newErrors.phone = 'Invalid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (!validateStep()) return;
    setActiveStep(prev => Math.min(prev + 1, 3));
  };

  const handlePrevStep = () => {
    setActiveStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (!validateStep()) return;
    
    console.log({
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      patientInfo
    });

    // Reset form
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
    setPatientInfo({ fullName: '', email: '', phone: '' });
    setActiveStep(1);
    setIsModalOpen(false);
  };

  const handlePatientInfoChange = (e) => {
    setPatientInfo({
      ...patientInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowSuggestions(value.trim().length > 0 && suggestions.length > 0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
      setSearchTerm(''); // Clear after search
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (product) => {
    // Navigate directly to products with search for this item, or to a detail page if you have one
    navigate(`/products?search=${encodeURIComponent(product.name)}`);
    setSearchTerm('');
    setShowSuggestions(false);
  };

  const handleBlur = () => {
    // Delay hiding suggestions to allow clicking
    setTimeout(() => setShowSuggestions(false), 200);
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 overflow-hidden">
        <GiMedicinePills className="absolute -left-20 top-1/4 text-green-100 text-9xl rotate-45 hidden lg:block" />
        <GiMedicinePills className="absolute right-10 bottom-1/4 text-blue-100 text-7xl -rotate-15 hidden lg:block" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full mb-6">
                <FaPills className="mr-2" />
                <span className="text-sm font-semibold">Trusted Since 2022</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                Complete <span className="text-green-600">Healthcare</span> <br />At Your Fingertips
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Your one-stop solution for medicines, health services, and expert care - delivered with compassion.
              </p>

              {/* Medicine Search Bar with Suggestions */}
              <form onSubmit={handleSearch} className="max-w-md mx-auto lg:mx-0 mb-6 relative">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for medicines..."
                    className="w-full pl-10 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all duration-300"
                    value={searchTerm}
                    onChange={handleSearchInputChange}
                    onFocus={() => setShowSuggestions(searchTerm.trim().length > 0)}
                    onBlur={handleBlur}
                  />
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-colors duration-300"
                    aria-label="Search"
                  >
                    <FaSearch className="text-sm" />
                  </button>
                </div>

                {/* Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-200 z-10 max-h-60 overflow-y-auto">
                    {suggestions.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleSuggestionClick(product)}
                        className="w-full text-left p-3 hover:bg-green-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center gap-3"
                      >
                        <img 
                          src={product.image_url} 
                          alt={product.name} 
                          className="w-8 h-8 object-contain rounded"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-900 truncate">{product.name}</p>
                          <p className="text-xs text-gray-500 truncate">{product.description}</p>
                          <p className="text-xs font-semibold text-blue-600">₹{product.price}</p>
                        </div>
                      </button>
                    ))}
                    {suggestions.length === 5 && (
                      <button
                        onClick={handleSearch}
                        className="w-full text-left p-3 text-sm text-gray-500 hover:bg-green-50 transition-colors"
                      >
                        See all results for "{searchTerm}"
                      </button>
                    )}
                  </div>
                )}
              </form>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <button 
                  onClick={() => navigate('products')}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FaPills />
                  Order Medicines
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="border-2 border-green-600 text-green-600 hover:bg-green-50 font-bold py-3 px-8 rounded-full transition duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FaCalendarAlt />
                  Book Services
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80" 
                alt="Pharmacist services" 
                className="rounded-xl shadow-2xl w-full border-8 border-white"
              />
              
              <div className="absolute -top-5 -right-5 bg-red-500 text-white p-3 rounded-full shadow-lg animate-bounce">
                <div className="text-center text-xs sm:text-sm">
                  <p className="font-bold">20% OFF</p>
                  <p>First Order</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="mt-20">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">
              Our Healthcare Services
            </h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Beyond medicines - comprehensive care for your entire family
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {servicesData.heroServices.map((service, index) => (
                <div 
                  key={index} 
                  className={`${service.color} p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 hover:-translate-y-2`}
                >
                  <div className="flex justify-center mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-center text-gray-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-center text-sm">{service.desc}</p>
                  <button className="mt-4 mx-auto block text-green-600 hover:text-green-700 text-sm font-semibold">
                    Learn more →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Additional CTAs */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <FaPills className="text-green-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Prescription Upload</h3>
                  <p className="text-gray-600">Get your medicines without visiting store</p>
                </div>
              </div>
              <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                Upload Now
              </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <FaUserMd className="text-blue-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Doctor Consultation</h3>
                  <p className="text-gray-600">Talk to our healthcare experts</p>
                </div>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full relative shadow-2xl border border-green-50">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <FaCalendarAlt className="text-green-600 text-xl" />
                  </div>
                  <span>Pharmacy Service Booking</span>
                </h2>
                <p className="text-gray-500 mt-1">Schedule your health services in 3 simple steps</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-50"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="flex mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex-1">
                  <div className={`w-8 h-8 rounded-full ${activeStep >= step ? 'bg-green-600 text-white' : 'bg-gray-200'} 
                    flex items-center justify-center font-bold text-sm transition-colors`}>
                    {step}
                  </div>
                  {step < 3 && <div className={`h-1 mt-3 ${activeStep > step ? 'bg-green-600' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>

            {/* Step Content */}
            <div className="mb-6 min-h-[400px]">
              {activeStep === 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {servicesData.bookingServices.map((service) => (
                    <button 
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedService?.id === service.id 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-gray-200 hover:border-green-300'
                      } ${service.color} hover:shadow-md`}
                    >
                      <service.icon className={`text-2xl mb-2 ${service.text}`} />
                      <h3 className="font-semibold text-gray-900">{service.title}</h3>
                      <p className="text-sm text-gray-500">30 min session</p>
                    </button>
                  ))}
                  {errors.service && <p className="col-span-2 text-red-500 text-sm">{errors.service}</p>}
                </div>
              )}

              {activeStep === 2 && (
                <div className="bg-gray-50 p-4 rounded-xl space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200"
                        min={new Date().toISOString().split('T')[0]}
                      />
                      <FaCalendarAlt className="absolute right-3 top-3 text-gray-400" />
                    </div>
                    {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot</label>
                    <select 
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full p-3 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    >
                      <option value="">Select a time slot</option>
                      {timeSlots.map((time, index) => (
                        <option key={index} value={time}>{time}</option>
                      ))}
                    </select>
                    {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-gray-900 flex items-center gap-2">
                    <FaUser className="text-green-600" />
                    Patient Information
                  </h3>
                  
                  <div>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={patientInfo.fullName}
                      onChange={handlePatientInfoChange}
                      className="w-full p-3 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                    {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={patientInfo.email}
                      onChange={handlePatientInfoChange}
                      className="w-full p-3 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={patientInfo.phone}
                      onChange={handlePatientInfoChange}
                      className="w-full p-3 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between gap-4">
              {activeStep > 1 && (
                <button
                  onClick={handlePrevStep}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all"
                >
                  Back
                </button>
              )}
              
              {activeStep < 3 ? (
                <button
                  onClick={handleNextStep}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all ml-auto"
                >
                  Next Step
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all w-full"
                >
                  <FaCalendarAlt className="inline mr-2" />
                  Confirm Appointment
                  <span className="text-sm font-normal ml-2">(24/7 Support)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}




      
    </div>
  );
}