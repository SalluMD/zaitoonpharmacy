import { useState } from 'react';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { 
  FaUser, 
  FaHospital,
  FaPills,
  FaShieldAlt,
  FaCheckCircle
} from "react-icons/fa";
import { motion } from "framer-motion";

// Brand colors
const brandColors = {
  primary: '#4F46E5',  // Indigo
  secondary: '#10B981', // Emerald
  accent: '#F59E0B'    // Amber
};

// Validation schema
const pharmacySchema = yup.object().shape({
  pharmacyName: yup.string().required("Pharmacy name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[0-9]/, "Password requires a number")
    .matches(/[a-z]/, "Password requires a lowercase letter")
    .matches(/[A-Z]/, "Password requires an uppercase letter")
    .matches(/[^\w]/, "Password requires a symbol")
    .required("Password is required"),
  confirmPassword: yup.string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Please confirm your password"),
  phone: yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  address: yup.string().required("Address is required"),
  licenseNumber: yup.string().required("License number is required"),
  terms: yup.bool().oneOf([true], "You must accept the terms and conditions")
});

const PharmacySignUp = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset 
  } = useForm({
    resolver: yupResolver(pharmacySchema)
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsSubmitting(false);
    setShowSuccess(true);
    reset();
    setTimeout(() => setShowSuccess(false), 5000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Brand Header */}
      <div className="text-center mb-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="flex justify-center mb-4"
        >
          <div className={`p-3 rounded-full bg-gradient-to-r ${brandColors.primary} to-${brandColors.secondary} shadow-lg`}>
            <FaPills className="text-white text-3xl" />
          </div>
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          <span className={`text-${brandColors.primary}`}>Pharma</span>
          <span className={`text-${brandColors.secondary}`}>Care</span> Pro
        </h1>
        <p className="text-gray-600 max-w-md mx-auto">
          Join the premier network of trusted pharmacies delivering exceptional care
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 flex items-center"
        >
          <FaCheckCircle className="text-green-500 text-xl mr-3" />
          <div>
            <h3 className="font-medium text-green-800">Registration Successful!</h3>
            <p className="text-sm text-green-600">Welcome to PharmaCare Pro Network</p>
          </div>
        </motion.div>
      )}

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="md:flex">
          {/* Brand Info Section */}
          <div className="md:w-1/3 bg-gradient-to-b from-indigo-600 to-blue-500 p-8 text-white hidden md:block">
            <motion.div variants={itemVariants}>
              <h2 className="text-xl font-bold mb-6">Why Join PharmaCare Pro?</h2>
              <ul className="space-y-5">
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaShieldAlt className="text-white" />
                  </div>
                  <span>Verified pharmacy network</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaHospital className="text-white" />
                  </div>
                  <span>Exclusive wholesale deals</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaPills className="text-white" />
                  </div>
                  <span>Advanced inventory tools</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaUser className="text-white" />
                  </div>
                  <span>24/7 professional support</span>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12">
              <div className="bg-white bg-opacity-10 p-4 rounded-lg">
                <p className="text-sm italic">"Joining PharmaCare Pro transformed our pharmacy operations and increased our customer base by 40%"</p>
                <p className="mt-2 text-sm font-medium">- MedLife Pharmacy, Mumbai</p>
              </div>
            </motion.div>
          </div>

          {/* Form Section */}
          <div className="md:w-2/3 p-8">
            <motion.h2 variants={itemVariants} className="text-2xl font-bold text-gray-800 mb-6">
              Pharmacy Registration
            </motion.h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <motion.div variants={itemVariants}>
                <label htmlFor="pharmacyName" className="block text-sm font-medium text-gray-700 mb-1">
                  Pharmacy Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaHospital className="text-gray-400" />
                  </div>
                  <input
                    id="pharmacyName"
                    type="text"
                    {...register("pharmacyName")}
                    className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.pharmacyName ? "border-red-500" : "border-gray-300"}`}
                    placeholder="MedLife Pharmacy"
                  />
                </div>
                {errors.pharmacyName && (
                  <p className="mt-1 text-sm text-red-600">{errors.pharmacyName.message}</p>
                )}
              </motion.div>

              {/* Other form fields with similar motion.div structure */}

              <motion.div variants={itemVariants} className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full ${isSubmitting ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'} text-white font-medium py-3 px-4 rounded-lg transition duration-200 flex justify-center items-center`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    "Register Your Pharmacy"
                  )}
                </button>
              </motion.div>
            </form>

            <motion.div variants={itemVariants} className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <a href="#" className="text-indigo-600 hover:text-indigo-500 font-medium">
                  Sign in to your dashboard
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Brand Features Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-7xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 px-4"
      >
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaShieldAlt className="text-indigo-600 text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">Trusted Network</h3>
          <p className="text-gray-600 text-sm">Verified pharmacies only with license validation</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaPills className="text-green-600 text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">Inventory Tools</h3>
          <p className="text-gray-600 text-sm">Advanced management for your medicines</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaUser className="text-amber-600 text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">Customer Growth</h3>
          <p className="text-gray-600 text-sm">Get discovered by more patients</p>
        </div>
      </motion.div>
    </div>
  );
};

export default PharmacySignUp;