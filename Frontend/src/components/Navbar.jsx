import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Wrench } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Work Orders", path: "/orders" },
  { name: "AI Assistant", path: "/ai" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-teal-400 font-semibold"
        : "text-slate-300 hover:text-white"
    }`;

  return (
    <header className="bg-slate-950 border-b border-slate-800">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="bg-teal-500 p-2 rounded-xl">
            <Wrench className="text-white" size={22} />
          </div>

          <span className="text-xl font-bold text-white">
            KarigarFlow <span className="text-teal-400">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Login Button */}
        <Link
          to="/login"
          className="hidden md:block bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          Login
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block ${
                  isActive ? "text-teal-400" : "text-slate-300"
                }`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/login"
            className="block text-center bg-teal-500 text-white py-2 rounded-lg"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;