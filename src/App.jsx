// Updated App.js - Wrap with CartProvider after AuthProvider
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from './components/AuthContext';
import { CartProvider } from './components/CartContext.jsx';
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
import Cart from "./Pages/Cart";
import ProductPage from "./Pages/ProductPage.jsx";
// import TopHeader from "./components/CartContext.jsx"; // New - Place in Layout or here

function App() 
{
  return (
    <AuthProvider>
      <CartProvider>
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
              <Route path="cart" element={<Cart />} />
              <Route path="product" element={<ProductPage />} />
              {/* <Route path="store-finder" element={<StoreFinderPage />} /> */} {/* Add route for store finder */}
            </Route>
          </Routes>
        </ErrorBoundary>
      </CartProvider>
    </AuthProvider>
  );
}
// import TopHeader from "./components/Navbar/CartContext.js"; // New - Place in Layout or here

export default App;