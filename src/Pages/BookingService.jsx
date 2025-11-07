import { useState } from 'react';
import { FaCalendarAlt, FaTimes, FaSyringe, FaUser, FaPills, FaStethoscope } from 'react-icons/fa';

const services = [
  { id: 1, icon: FaSyringe, title: "Vaccination", color: "bg-blue-100", text: "text-blue-600" },
  { id: 2, icon: FaPills, title: "Prescription", color: "bg-purple-100", text: "text-purple-600" },
  { id: 3, icon: FaStethoscope, title: "Consultation", color: "bg-orange-100", text: "text-orange-600" },
  { id: 4, icon: FaUser, title: "Check-up", color: "bg-pink-100", text: "text-pink-600" }
];

const timeSlots = [
  "9:00 AM - 9:30 AM",
  "10:00 AM - 10:30 AM",
  "2:00 PM - 2:30 PM",
  "4:00 PM - 4:30 PM"
];

export default function BookingService() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientInfo, setPatientInfo] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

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
    
    // Submit logic here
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
    setIsOpen(false);
  };

  const handlePatientInfoChange = (e) => {
    setPatientInfo({
      ...patientInfo,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-green-200 text-sm sm:text-base"
      >
        <FaCalendarAlt className="text-white" />
        Schedule Service
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full relative shadow-2xl border border-green-50">
            {/* Header */}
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
                onClick={() => setIsOpen(false)}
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
              {/* Step 1 - Service Selection */}
              {activeStep === 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {services.map((service) => (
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
                  {errors.service && (
                    <p className="col-span-2 text-red-500 text-sm">{errors.service}</p>
                  )}
                </div>
              )}

              {/* Step 2 - Date/Time Selection */}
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
                    {errors.date && (
                      <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                    )}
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
                    {errors.time && (
                      <p className="text-red-500 text-sm mt-1">{errors.time}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3 - Patient Info */}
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
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                    )}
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
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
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
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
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
    </>
  );
}