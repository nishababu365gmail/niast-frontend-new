import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/niast-logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Niast Logo" className="h-[52px] w-auto" />
          <span className="text-2xl font-semibold tracking-tight text-slate-900">
            Niast
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-700">
          <Link className="hover:text-brand transition" to="/">Home</Link>
          <Link className="hover:text-brand transition" to="/courses">Courses</Link>
          <Link className="hover:text-brand transition" to="/about">About</Link>
          <Link className="hover:text-brand transition" to="/contact">Contact</Link>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-700 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-current"></span>
            <span className="block w-6 h-0.5 bg-current"></span>
            <span className="block w-6 h-0.5 bg-current"></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-slate-200"
          >
            <nav className="flex flex-col px-6 py-4 gap-4 text-slate-700 font-medium">
              <Link onClick={() => setOpen(false)} to="/" className="hover:text-brand">
                Home
              </Link>
              <Link onClick={() => setOpen(false)} to="/courses" className="hover:text-brand">
                Courses
              </Link>
              <Link onClick={() => setOpen(false)} to="/about" className="hover:text-brand">
                About
              </Link>
              <Link onClick={() => setOpen(false)} to="/contact" className="hover:text-brand">
                Contact
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
