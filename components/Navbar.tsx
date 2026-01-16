import React, { useState, useEffect } from 'react';
import { ASSETS } from '../constants';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <a href="/" onClick={(e) => handleNavClick(e, 'home')} className={`w-32 lg:w-40 text-black transition-colors ${isScrolled ? 'text-black' : 'text-black'}`}>
          {ASSETS.logo}
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 xl:space-x-12 font-medium text-lg text-slate-800">
          <a href="/" onClick={(e) => handleNavClick(e, 'home')} className={`hover:text-phunk-cyan transition-colors ${currentPage === 'home' ? 'text-phunk-cyan' : ''}`}>Home</a>
          <a href="/about" onClick={(e) => handleNavClick(e, 'about')} className={`hover:text-phunk-cyan transition-colors ${currentPage === 'about' ? 'text-phunk-cyan' : ''}`}>About Us</a>
          <div className="group relative">
            <a href="/services" onClick={(e) => handleNavClick(e, 'services')} className={`hover:text-phunk-cyan transition-colors flex items-center gap-1 ${currentPage === 'services' ? 'text-phunk-cyan' : ''}`}>
              Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </a>
            <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
               <a href="#" className="block p-3 hover:bg-slate-50 rounded-lg text-base">Web Design</a>
               <a href="#" className="block p-3 hover:bg-slate-50 rounded-lg text-base">Graphic Design</a>
               <a href="#" className="block p-3 hover:bg-slate-50 rounded-lg text-base">Software Development</a>
            </div>
          </div>
          <a href="#" className="hover:text-phunk-cyan transition-colors">Work</a>
          <a href="#" className="hover:text-phunk-cyan transition-colors">News</a>
          <a href="/contact" onClick={(e) => handleNavClick(e, 'contact')} className="bg-black text-white px-6 py-2 rounded-full hover:bg-phunk-cyan hover:text-white transition-all duration-300">
            Talk to us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-black z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <div className="flex items-center gap-2 font-medium">
              Menu
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </div>
          )}
        </button>

        {/* Mobile Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center text-center space-y-8 p-6">
             <a href="/" onClick={(e) => handleNavClick(e, 'home')} className="text-2xl font-bold">Home</a>
             <a href="/about" onClick={(e) => handleNavClick(e, 'about')} className="text-2xl font-bold">About Us</a>
             <a href="/services" onClick={(e) => handleNavClick(e, 'services')} className="text-2xl font-bold">Services</a>
             <a href="#" className="text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>Work</a>
             <a href="#" className="text-2xl font-bold" onClick={() => setIsMenuOpen(false)}>News</a>
             <a href="/contact" className="bg-black text-white px-8 py-4 rounded-full text-xl" onClick={(e) => handleNavClick(e, 'contact')}>Talk to us</a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;