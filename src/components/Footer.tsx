import React from 'react';
import { Facebook, Twitter, Instagram, Github, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
                S
              </div>
              <span className="text-xl font-bold dark:text-white">
                Stude<span className="text-blue-600">stay</span>
              </span>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
              Simplifying the student housing search since 2026. Find your next home without the brokerage hassle.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Instagram, Github, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-zinc-50 dark:bg-zinc-900 text-zinc-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-zinc-900 dark:text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'Find Rooms', 'Saved Rooms', 'Login', 'Signup'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors transform hover:translate-x-1 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-zinc-900 dark:text-white font-semibold mb-6">Categories</h3>
            <ul className="space-y-4">
              {['Single Rooms', 'Double Sharing', 'Girls PG', 'Boys PG', 'Studio Apartments'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors transform hover:translate-x-1 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-zinc-900 dark:text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-zinc-500 dark:text-zinc-400">
                <Mail size={18} className="text-blue-600" />
                <span>support@studestay.com</span>
              </li>
              <li className="flex items-center space-x-3 text-zinc-500 dark:text-zinc-400">
                <Phone size={18} className="text-blue-600" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-3 text-zinc-500 dark:text-zinc-400">
                <MapPin size={18} className="text-blue-600 flex-shrink-0 mt-1" />
                <span>Level 5, Technology Park, Okhla Phase III, New Delhi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500 dark:text-zinc-500">
          <p>© 2026 Studestay Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
