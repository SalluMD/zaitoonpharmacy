// Layout.jsx
import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Tooltip from "./Navbar/Tooltip";
import TopHeader from "./HeaderBars/TopHeader";

const Layout = () => {
  const location = useLocation();

  // Hide navbar and footer on these routes
  const hideNavbarRoutes = ["/login", "/usersignup", "/PharmacySignUp"];

  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {!shouldHideNavbar && <TopHeader />}
      {!shouldHideNavbar && <Tooltip />}
      {!shouldHideNavbar && <Navbar />}
      
      <main className="flex-grow">
        <Outlet />
      </main>

      {!shouldHideNavbar && <Footer />}
    </div>
  );
};

export default Layout;
