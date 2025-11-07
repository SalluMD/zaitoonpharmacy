// src/components/Sidebar.jsx
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Calendar,
  CreditCard,
  FileText,
  Bell,
  Settings,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";

const menuItems = [
  {
    title: "Dashboard",
    icon: <LayoutDashboard size={18} />,
    link: "/admin",
  },
  {
    title: "Doctor",
    icon: <Stethoscope size={18} />,
    subMenu: [
      { title: "Add Doctor", link: "/admin/doctor/add" },
      { title: "Doctor List", link: "/admin/doctor/list" },
    ],
  },
  {
    title: "Patient",
    icon: <Users size={18} />,
    subMenu: [
      { title: "Add Patient", link: "/admin/patient/add" },
      { title: "Patient List", link: "/admin/patient/list" },
    ],
  },
  {
    title: "Department",
    icon: <Settings size={18} />,
    subMenu: [
      { title: "Add Department", link: "/admin/department/add" },
      { title: "Department List", link: "/admin/department/list" },
    ],
  },
  {
    title: "Doctor Schedule",
    icon: <Calendar size={18} />,
    subMenu: [
      { title: "Add Schedule", link: "/admin/schedule/add" },
      { title: "Schedule List", link: "/admin/schedule/list" },
    ],
  },
  {
    title: "Appointment",
    icon: <Calendar size={18} />,
    subMenu: [
      { title: "Add Appointment", link: "/admin/appointment/add" },
      { title: "Appointment List", link: "/admin/appointment/list" },
    ],
  },
  {
    title: "Payment",
    icon: <CreditCard size={18} />,
    subMenu: [
      { title: "Add Payment", link: "/admin/payment/add" },
      { title: "Payment List", link: "/admin/payment/list" },
      { title: "Payment Invoice", link: "/admin/payment/invoice" },
    ],
  },
  {
    title: "Report",
    icon: <FileText size={18} />,
    subMenu: [
      { title: "Patient Wise Report", link: "/admin/report/patient" },
      { title: "Doctor Wise Report", link: "/admin/report/doctor" },
      { title: "Total Report", link: "/admin/report/total" },
    ],
  },
  {
    title: "Human Resource",
    icon: <Users size={18} />,
    subMenu: [
      { title: "Add Employee", link: "/admin/hr/add-employee" },
      { title: "Employee List", link: "/admin/hr/employee-list" },
      { title: "Add Nurse", link: "/admin/hr/add-nurse" },
      { title: "Nurse List", link: "/admin/hr/nurse-list" },
      { title: "Add Pharmacist", link: "/admin/hr/add-pharmacist" },
      { title: "Pharmacist List", link: "/admin/hr/pharmacist-list" },
      { title: "Add Representative", link: "/admin/hr/add-representative" },
      { title: "Representative List", link: "/admin/hr/representative-list" },
    ],
  },
];

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (title) => {
    setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <aside className="bg-[#006881] text-white w-64 h-screen flex flex-col fixed left-0 top-0">
      {/* Logo / Admin Info */}
      <div className="flex items-center justify-center flex-col py-6 border-b border-white/20 flex-shrink-0">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4320/4320343.png"
          alt="Admin Avatar"
          className="w-16 h-16 rounded-full border-2 border-white mb-2"
        />
        <h1 className="font-semibold text-lg">Admin Panel</h1>
        <p className="text-xs text-white/70">Pharmacy Dashboard</p>
      </div>

      {/* Scrollable Menu */}
      <nav className="flex-1 overflow-y-auto p-3 custom-scrollbar">
        {menuItems.map((item, idx) => (
          <div key={idx} className="mb-1">
            {item.subMenu ? (
              <>
                <button
                  onClick={() => toggleMenu(item.title)}
                  className="w-full flex justify-between items-center px-3 py-2 hover:bg-[#005369] rounded transition"
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.title}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transform transition ${
                      openMenus[item.title] ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openMenus[item.title] && (
                  <div className="ml-8 mt-1 flex flex-col gap-1">
                    {item.subMenu.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        to={sub.link}
                        className="block px-2 py-1 text-sm hover:bg-[#005369] rounded"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                to={item.link}
                className="flex items-center gap-2 px-3 py-2 hover:bg-[#005369] rounded"
              >
                {item.icon}
                {item.title}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/20 text-sm flex-shrink-0">
        <div className="flex items-center gap-2">
          <Bell size={16} />
          Notifications
        </div>
      </div>
    </aside>
  );
}
