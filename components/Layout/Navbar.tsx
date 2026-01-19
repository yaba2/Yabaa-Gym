import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, COMPANY_NAME, COMPANY_PHONE } from '../../constants';
import Button from '../UI/Button';

interface NavbarProps {
  onOpenBooking: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="text-2xl font-['Oswald'] font-bold text-white uppercase tracking-tighter">
              <span className="text-orange-500">YABA</span> Gym
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-gray-300 hover:text-orange-500 transition-colors uppercase tracking-wide"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-4 pl-4 border-l border-zinc-700">
              <a href={`tel:${COMPANY_PHONE}`} className="flex items-center text-white hover:text-orange-500 transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-['Oswald'] font-bold tracking-wide">{COMPANY_PHONE}</span>
              </a>
              <Button onClick={onOpenBooking} className="!py-2 !px-4 text-sm">
                Join Now
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <a href={`tel:${COMPANY_PHONE}`} className="mr-4 text-white p-2">
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-zinc-900 border-b border-zinc-700 shadow-xl transition-all duration-300 transform origin-top ${
          isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-6 space-y-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block text-base font-medium text-gray-300 hover:text-orange-500 hover:bg-zinc-800 px-4 py-3 rounded-md transition-colors uppercase"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-zinc-700 px-4">
            <Button fullWidth onClick={() => {
              setIsOpen(false);
              onOpenBooking();
            }}>
              Book Free Session
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;