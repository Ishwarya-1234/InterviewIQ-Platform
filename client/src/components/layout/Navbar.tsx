import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Community", href: "#testimonials" },
  { label: "Testimonials", href: "#testimonials" },
];

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-purple-600 ${className}`}
      aria-hidden="true"
    >
      {/* Minimal 'I' bar */}
      <span className="absolute left-1/2 top-[22%] bottom-[22%] w-[3px] -translate-x-1/2 rounded-full bg-white" />
      {/* Minimal 'Q' dot */}
      <span className="absolute right-[26%] bottom-[26%] h-[3px] w-[3px] rounded-full bg-white" />
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-secondary/70 backdrop-blur-xl border-b border-border-default shadow-lg shadow-black/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 sm:px-8 h-16">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <BrandMark className="w-9 h-9 shadow-glow-indigo group-hover:shadow-glow-purple transition-shadow duration-300" />
          <span className="text-lg font-bold tracking-tight text-text-primary">
            Interview
            <span className="text-accent-400">IQ</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Login
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

export default Navbar;
