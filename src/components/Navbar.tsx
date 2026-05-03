import { motion } from "motion/react";
import { Menu, X, Instagram, Phone } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-4 left-4 right-4 z-50 bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl shadow-sm border border-blue-50 flex justify-between items-center max-w-7xl mx-auto">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded-full"></div>
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900 italic">
          Fitwith<span className="text-emerald-600 font-extrabold">SNEHA</span>
        </span>
      </div>
      
      <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="hover:text-emerald-600 transition-colors"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <a 
          href="https://wa.me/919531626105" 
          target="_blank" 
          className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-emerald-200"
          id="header-cta-whatsapp"
        >
          Book Consultation
        </a>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-600"
            id="mobile-menu-toggle"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 right-0 md:hidden bg-white/95 backdrop-blur-lg border border-blue-50 py-4 px-4 space-y-1 rounded-2xl shadow-xl"
          id="mobile-menu"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 text-sm font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
