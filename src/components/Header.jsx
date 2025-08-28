// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Community", path: "/community" },
    { name: "Conversation", path: "/conversation" },
    { name: "Conferences", path: "/conferences" },
   
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1C1E3C] backdrop-blur-md shadow-lg"
          : "bg-[#1C1E3C] shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <img
            src="\images\RLI PRIMARY WHITE LOGO.png"
            alt="Site Logo"
            className="h-10 md:h-14 w-auto object-contain"
          />
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-base font-medium text-white hover:text-[#A88200] transition ${
                  isActive ? " offset-4" : ""
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          {/* Register Button */}
          <NavLink
            to="/donation"
            className="bg-[#A88200] text-white px-5 py-2 rounded-md text-lg font-semibold hover:bg-[#B89B5E]/70 transition"
          >
            Register
          </NavLink>
          {/* Login Button */}
          <NavLink
            to="/login"
            className="bg-white text-[#1C1E3C] px-5 py-2 rounded-md text-lg font-semibold border border-[#A88200] hover:bg-gray-100 transition"
          >
            Login
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#B89B5E]"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="md:hidden px-4 pb-4 animate-slideDown">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `text-base font-medium text-white hover:text-[#B89B5E]/70 transition py-2 ${
                    isActive ? "font-bold underline" : ""
                  }`
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
            {/* Register Button (Mobile) */}
            <NavLink
              to="/donation"
              className="bg-[#A88200] text-white px-5 py-2 rounded-md text-lg font-semibold text-center hover:bg-[#B89B5E]/70"
              onClick={() => setMenuOpen(false)}
            >
              Register
            </NavLink>
            {/* Login Button (Mobile) */}
            <NavLink
              to="/login"
              className="bg-white text-[#1C1E3C] px-5 py-2 rounded-md text-lg font-semibold text-center border border-[#A88200] hover:bg-gray-100"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
