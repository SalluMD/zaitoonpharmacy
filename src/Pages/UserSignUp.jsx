import { useState } from 'react';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaUser, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt, FaHeart, FaMedal, FaShieldAlt, FaCheckCircle, FaUserPlus, FaGlobe, FaCalendarAlt, FaVenusMars } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

// Brand colors
const brandColors = {
  primary: '#f9fafb',  // Indigo
  secondary: '#f9fafb', // Emerald
  accent: '#EC4899'    // Pink
};

// Validation schema
const userSchema = yup.object().shape(
  {
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[0-9]/, "Password requires a number")
      .matches(/[a-z]/, "Password requires a lowercase letter")
      .matches(/[A-Z]/, "Password requires an uppercase letter")
      .required("Password is required"),
    confirmPassword: yup.string()
      .oneOf([yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
    phone: yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),
    gender: yup.string().required("Gender is required"),
    address: yup.string().required("Address is required"),
    city: yup.string().required("City is required"),
    state: yup.string().required("State is required"),
    zip: yup.string().required("ZIP code is required"),
    country: yup.string().required("Country is required"),
    birthDate: yup.date()
      .required("Birth date is required")
      .max(new Date(), "Birth date cannot be in the future"),
    terms: yup.bool().oneOf([true], "You must accept the terms and conditions")
  });


const UserSignUp = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(userSchema)
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setServerError(''); // Reset previous errors

    try {
      const response = await fetch("http://localhost:1080/customer/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Read the raw response text (NOT JSON yet)
      const text = await response.text();

      // Try parsing only if JSON format
      let result;
      try {
        result = JSON.parse(text);
      } catch {
        result = { message: text }; // fallback when backend sends plain text
      }

      console.log("Server Response:", result);

      if (response.ok) {
        alert(result.message || "Registered successfully!");
        navigate("/login");
      } else {
        alert(result.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to register. Please try again.");
    }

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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-green-500 py-12 px-4 sm:px-6 lg:px-8">
      {/* Brand Header */}
      <div className="text-center mb-8">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="flex justify-center mb-4">
          <div className={`p-3 bg-green-500 rounded-full bg-gradient-to-r ${brandColors.primary} to-${brandColors.accent} shadow-lg`}>
            <FaHeart className="text-red-500 text-3xl" />
          </div>
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          <span className={`text-${brandColors.primary}`}>Pharma</span>
          <span className={`text-${brandColors.accent}`}>Care</span> Patient
        </h1>
        <p className="text-gray-600 max-w-md mx-auto">
          Join our health community for personalized care and pharmacy services
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 flex items-center max-w-md mx-auto"
        >
          <FaCheckCircle className="text-green-500 text-xl mr-3" />
          <div>
            <h3 className="font-medium text-green-800">Registration Successful!</h3>
            <p className="text-sm text-green-600">Welcome to PharmaCare Patient Portal</p>
          </div>
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="md:flex">
          {/* Benefits Section */}
          <div className="md:w-1/3 bg-gradient-to-b from-green-600 to-green-50 p-8 text-white hidden md:block">
            <motion.div variants={itemVariants}>
              <h2 className="text-xl font-bold mb-6">Patient Benefits</h2>
              <ul className="space-y-5">
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaHeart className="text-green-500" />
                  </div>
                  <span>Personalized medication management</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaMedal className="text-green-500" />
                  </div>
                  <span>Exclusive health rewards program</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaShieldAlt className="text-green-500" />
                  </div>
                  <span>Secure health records</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white bg-opacity-20 p-1 rounded-full mr-3">
                    <FaUser className="text-green-500" />
                  </div>
                  <span>24/7 pharmacist consultations</span>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12">
              <div className="bg-green-50 bg-opacity-10 p-4 rounded-lg">
                <p className="text-green-500 text-sm italic">"This service saved me hours at the pharmacy and helped me manage my family's medications better"</p>
                <p className="text-green-500 mt-2 text-sm font-medium">- Priya K., Regular User</p>
              </div>
            </motion.div>
          </div>

          {/* Form Section */}
          <div className="md:w-2/3 p-8">
            <motion.h2 variants={itemVariants} className="text-2xl font-bold text-gray-800 mb-6">
              Create Your Account
            </motion.h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="text-gray-400" />
                    </div>
                    <input
                      {...register("firstName")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.firstName ? "border-red-500" : "border-gray-300"
                        }`}
                      placeholder="John"
                    />
                  </div>
                  {errors.firstName && (
                    <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="text-gray-400" />
                    </div>
                    <input
                      {...register("lastName")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.lastName ? "border-red-500" : "border-gray-300"
                        }`}
                      placeholder="Doe"
                    />
                  </div>
                  {errors.lastName && (
                    <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                  )}
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    {...register("email")}
                    className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaLock className="text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      {...register("password")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.password ? "border-red-500" : "border-gray-300"
                        }`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-3 text-gray-400 hover:text-indigo-500"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaLock className="text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      {...register("confirmPassword")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.confirmPassword ? "border-red-500" : "border-gray-300"
                        }`}
                      placeholder="••••••••"
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
                  )}
                </motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaPhone className="text-gray-400" />
                    </div>
                    <input
                      {...register("phone")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.phone ? "border-red-500" : "border-gray-300"
                        }`}
                      placeholder="1234567890"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaVenusMars className="text-gray-400" />
                    </div>
                    <select
                      {...register("gender")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.gender ? "border-red-500" : "border-gray-300"
                        }`}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  {errors.gender && (
                    <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
                  )}
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaMapMarkerAlt className="text-gray-400" />
                  </div>
                  <input
                    {...register("address")}
                    className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.address ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="123 Main St"
                  />
                </div>
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
                )}
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("city")}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.city ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="New York"
                  />
                  {errors.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("state")}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.state ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="NY"
                  />
                  {errors.state && (
                    <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("zip")}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.zip ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="10001"
                  />
                  {errors.zip && (
                    <p className="mt-1 text-sm text-red-600">{errors.zip.message}</p>
                  )}
                </motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaGlobe className="text-gray-400" />
                    </div>
                    <select
                      {...register("country")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.country ? "border-red-500" : "border-gray-300"
                        }`}
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                    </select>
                  </div>
                  {errors.country && (
                    <p className="mt-1 text-sm text-red-600">{errors.country.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Birth Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaCalendarAlt className="text-gray-400" />
                    </div>
                    <input
                      type="date"
                      {...register("birthDate")}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.birthDate ? "border-red-500" : "border-gray-300"
                        }`}
                    />
                  </div>
                  {errors.birthDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.birthDate.message}</p>
                  )}
                </motion.div>

              </div>

              {/* Terms and Submit Button... */}
              <motion.div variants={itemVariants} className="pt-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="terms"
                    {...register("terms")}
                    className={`h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 ${errors.terms ? "border-red-500" : ""
                      }`}
                  />
                  <label
                    htmlFor="terms"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    I agree to the{' '}
                    <a
                      href="#"
                      className="text-indigo-600 hover:text-indigo-500 underline"
                    >
                      Terms and Conditions
                    </a>
                    <span className="text-red-500">*</span>
                  </label>
                </div>
                {errors.terms && (
                  <p className="mt-1 text-sm text-red-600">{errors.terms.message}</p>
                )}
              </motion.div>

              {/* Add this inside your form component */}
              {serverError && (
                <motion.div
                  variants={itemVariants}
                  className="text-red-500 text-sm text-center p-3 bg-red-50 rounded-lg"
                >
                  ⚠️ {serverError}
                </motion.div>
              )}

              <motion.div variants={itemVariants}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 cursor-pointer text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 
               focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-200 
               disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  whilehover={{ scale: 1.02 }}
                  whiletap={{ scale: 0.98 }}
                >
                  {isSubmitting ? 'Submitting...' : 'Create Account'}
                </button>
              </motion.div>
            </form>

            <motion.div variants={itemVariants} className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-indigo-600 hover:text-indigo-500 font-medium">
                  Sign in to your patient portal
                </Link>
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Features Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-7xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 px-4"
      >
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaHeart className="text-indigo-600 text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">Medication Management</h3>
          <p className="text-gray-600 text-sm">Track prescriptions and get refill reminders</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaMedal className="text-pink-600 text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">Health Rewards</h3>
          <p className="text-gray-600 text-sm">Earn points for healthy behaviors</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaShieldAlt className="text-purple-600 text-xl" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">Secure Records</h3>
          <p className="text-gray-600 text-sm">Your health data is always protected</p>
        </div>
      </motion.div>
    </div>
  );
};

export default UserSignUp;
