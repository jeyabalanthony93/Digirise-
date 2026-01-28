
import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="gradient-text">Digi</span>Rise
        </a>
        <nav className="hidden md:flex space-x-8">
          {NAV_LINKS.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-blue-600 transition-colors uppercase tracking-wider">
              {link.name}
            </a>
          ))}
        </nav>
        <a href="/#/contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          Get Started
        </a>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 py-16 px-6">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-white text-2xl font-bold mb-6">DigiRise</h2>
          <p className="text-sm leading-relaxed mb-6">
            Leading the charge in digital innovation. We transform brands with 360-degree digital marketing and cutting-edge tech solutions.
          </p>
          <div className="flex space-x-4">
            {/* Social Icons Placeholder */}
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors cursor-pointer"></div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-6">Our Services</h3>
          <ul className="space-y-4 text-sm">
            {NAV_LINKS.slice(1, 6).map(link => (
              <li key={link.name}><a href={link.href} className="hover:text-blue-400 transition-colors">{link.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm">
            <li><a href="/#/about" className="hover:text-blue-400 transition-colors">About Us</a></li>
            <li><a href="/#/careers" className="hover:text-blue-400 transition-colors">Careers</a></li>
            <li><a href="/#/blog" className="hover:text-blue-400 transition-colors">Digital Insights</a></li>
            <li><a href="/#/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-6">Stay Connected</h3>
          <p className="text-sm mb-4">Get the latest digital trends in your inbox.</p>
          <form className="flex">
            <input type="email" placeholder="Email address" className="bg-slate-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-blue-500 text-sm outline-none" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg font-bold">→</button>
          </form>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} DigiRise Innovations. All Rights Reserved. Optimized for Local Pack 3 Search.</p>
      </div>
    </div>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-grow pt-20">
      {children}
    </main>
    <Footer />
  </div>
);
