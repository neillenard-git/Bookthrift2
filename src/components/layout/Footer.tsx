import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { LogoIcon } from '../LogoIcon';

export const Footer: React.FC = () => {
  return (
    <footer id="contact-us" className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <LogoIcon className="w-8 h-8" />
              <span className="text-xl font-display font-bold text-white">Bookthrift</span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Making premium travel accessible to everyone through smart technology and global partnerships.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><button className="hover:text-emerald-500 transition-colors">About Us</button></li>
              <li><button className="hover:text-emerald-500 transition-colors">Services</button></li>
              <li><button className="hover:text-emerald-500 transition-colors">Why Choose Us</button></li>
              <li><button className="hover:text-emerald-500 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><button className="hover:text-emerald-500 transition-colors">Flight Booking</button></li>
              <li><button className="hover:text-emerald-500 transition-colors">Hotel Reservations</button></li>
              <li><button className="hover:text-emerald-500 transition-colors">Car Rentals</button></li>
              <li><button className="hover:text-emerald-500 transition-colors">Tour Packages</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Subscribe for exclusive travel tips and deals.</p>
            <div className="relative">
              <input type="email" placeholder="Your email" className="w-full bg-slate-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 outline-none" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 Bookthrift. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <button className="hover:text-slate-300 transition-colors">Privacy Policy</button>
            <button className="hover:text-slate-300 transition-colors">Terms of Service</button>
            <button className="hover:text-slate-300 transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
