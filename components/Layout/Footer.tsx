import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { COMPANY_NAME, NAV_ITEMS } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="text-3xl font-['Oswald'] font-bold text-white uppercase tracking-tighter block mb-6">
              <span className="text-orange-500">YABA</span> Gym
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Your local fitness destination. We are dedicated to helping you achieve your fitness goals in a supportive and professional environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 hover:text-orange-500 transition-colors text-sm uppercase">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Waiver</a></li>
            </ul>
          </div>

           <div className="col-span-1">
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Get the latest fitness tips and gym updates.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-zinc-900 border border-zinc-700 text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-orange-500 text-sm"
              />
              <button className="bg-orange-500 text-white px-4 py-2 rounded-r-md hover:bg-orange-600 transition-colors text-sm font-bold uppercase">
                Go
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs mt-2 md:mt-0">
            Designed for High Performance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;