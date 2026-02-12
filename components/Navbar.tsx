import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Features', 'Service', 'Exercise'];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-900/95 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-lime-400 rounded-sm flex items-center justify-center">
                <span className="text-black font-bold text-lg">G</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">
                Gym_<span className="text-lime-400">Junkies</span>
            </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-gray-300 hover:text-lime-400 transition-colors uppercase tracking-wider">
              {link}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 rounded-full border border-lime-400 text-lime-400 font-semibold hover:bg-lime-400 hover:text-black transition-all">
                Contact Us
            </button>
            <button className="px-6 py-2 rounded-full bg-lime-400 text-black font-bold hover:bg-lime-300 transition-all shadow-[0_0_15px_rgba(163,230,53,0.4)]">
                Get Started
            </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-dark-900 border-b border-white/10 py-4 px-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-white font-medium hover:text-lime-400" onClick={() => setMobileMenuOpen(false)}>
                  {link}
                </a>
              ))}
          </div>
      )}
    </nav>
  );
};

export default Navbar;