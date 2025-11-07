import { Routes, Route } from "react-router-dom";
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ProductsPage from "./Pages/ProductsPage";
import OurService from "./Pages/OurService";
import ContactUs from "./Pages/ContactUs";
import OurTeam from "./Pages/OurTeam";
import UserSignUp from "./Pages/UserSignUp";
import PharmacySignUp from "./Pages/PharmacySignUp";
import LoginPage from "./Pages/LoginPage";
import BookingService from "./Pages/BookingService";
import AdminDashboard from "./DashBoard/Dpages/AdminDashboard";

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Admin Dashboard - No Layout */}
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        
        {/* Public Routes - With Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="our-service" element={<OurService />} />
          <Route path="contact-us" element={<ContactUs />} />
          <Route path="our-team" element={<OurTeam />} />
          <Route path="booking-service" element={<BookingService />} />
          <Route path="usersignup" element={<UserSignUp />} />
          <Route path="PharmacySignUp" element={<PharmacySignUp />} />
          <Route path="login" element={<LoginPage />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
