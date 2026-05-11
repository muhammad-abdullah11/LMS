import { useContext, useState, useRef } from "react";
import { authContext } from "../../Contexts/AuthContext";
import axios from "axios";
import { FiLogOut, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { Toaster, toast } from 'react-hot-toast';

function Header() {
  const navLinks = ["Campuses", "Contact", "Help", "E-library", "Reports"];
  const [showLogoutBtn, setShowLogoutBtn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { user, logout } = useContext(authContext);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    try {
      await axios.post("/api/v1/auth/user/logout");
      toast.success("Logged out successfully");

      logout(); 

      setTimeout(() => {
        window.location.href = "/"; 
      }, 1000);
    } catch (error) {
      console.error(error);
      logout();
      window.location.href = "/";
    }
  };

  return (
    <header className="relative">
      <Toaster position="top-right" />

      {/* Top Bar */}
      <div className="bg-[#2b4e84] font-[Arial] text-white flex justify-between px-3 sm:px-4 md:px-6 h-10 sm:h-12 items-center border-b border-b-white">
        <h2 className="font-bold hidden md:block text-[#e1c340] text-lg truncate pr-2">
          NATIONAL UNIVERSITY OF MODERN LANGUAGES
        </h2>
        <h2 className="font-bold md:hidden text-[#e1c340] text-xs sm:text-sm md:text-base lg:text-xl truncate pr-2">
          NUML
        </h2>
        <div className="flex gap-2 sm:gap-3 items-center relative flex-shrink-0" ref={dropdownRef}>
          <h4 className="p-0 font-black text-xs sm:text-sm lg:text-base hidden md:block">
            {user ? user?.fullName : "You are not logged in"}
          </h4>
          {user?.profilePic && (
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => setShowLogoutBtn(!showLogoutBtn)}
            >
              <img
                src={user?.profilePic}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                alt="profile"
              />
              <FiChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
            </div>
          )}
          {showLogoutBtn && (
            <div className="absolute top-10 sm:top-12 right-0 z-50">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-red-600 bg-white text-red-600 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300 shadow-md whitespace-nowrap text-sm"
              >
                <FiLogOut size={16} className="sm:w-[18px] sm:h-[18px]" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#3e65a0] text-white flex justify-between px-3 sm:px-4 md:px-6 items-center h-16 sm:h-20 md:h-24 lg:h-28">
        <div className="flex-shrink-0">
          <img
            src="https://lms3.numl.edu.pk/pluginfile.php/1/theme_eguru/logo/1751457339/logo%20numlresize.png"
            alt="NUML Logo"
            className="h-10 sm:h-12 md:h-16 lg:h-20 w-auto"
          />
        </div>

        {/* Desktop Navigation - Exactly as your original */}
        <nav className="hidden lg:flex items-center justify-center space-x-9 pr-6">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href="#"
              className="text-base hover:bg-white hover:px-3 hover:rounded-xs hover:py-2 hover:text-black transition-all duration-300 cursor-pointer"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Mobile/Tablet Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 hover:bg-white/10 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile/Tablet Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#3e65a0] border-t border-white/20 absolute top-full left-0 right-0 z-40 shadow-lg">
          <nav className="flex flex-col px-4 py-3 space-y-1">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="text-white text-base px-4 py-3 hover:bg-white/10 rounded-md transition-all duration-200 cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;