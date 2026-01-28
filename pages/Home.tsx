
import React from 'react';
import { SERVICES } from '../constants';
import { AdPlaceholder } from '../components/AdPlaceholder';

export const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 transform translate-x-20 hidden lg:block"></div>
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse">
              Ranked Top in Local Pack 3
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-slate-900">
              Transforming <span className="gradient-text">Visions</span> Into Digital Dominance.
            </h1>
            <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
              We provide 360° digital marketing, world-class web development, and ironclad cloud security. Experience the DigiRise advantage.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/#/contact" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl">
                Start My Project
              </a>
              <a href="#services" className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
                View Services
              </a>
            </div>
          </div>
          <div className="hidden lg:block">
            <img src="https://picsum.photos/800/600" alt="Digital Agency" className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700" />
          </div>
        </div>
      </section>

      {/* Trust Banner & Ad */}
      <div className="container mx-auto px-6">
        <AdPlaceholder type="leaderboard" className="mb-12" />
        <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale items-center py-8 border-y border-slate-100">
          {['TECH-CRUNCH', 'FORBES', 'WIRED', 'BLOOMBERG', 'THE VERGE'].map(brand => (
            <span key={brand} className="text-xl font-black">{brand}</span>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <section id="services" className="container mx-auto px-6 py-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold mb-6">Our 360° Expertise</h2>
          <p className="text-slate-600 text-lg">We combine technology with marketing psychology to deliver unmatched business results.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map(service => (
            <a href={`/#/service/${service.id}`} key={service.id} className="group p-10 bg-white rounded-3xl shadow-lg shadow-slate-100 border border-slate-100 hover:border-blue-300 transition-all hover:-translate-y-2">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.shortDesc}</p>
              <div className="flex items-center text-blue-600 font-bold gap-2">
                Explore Landing Page 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </a>
          ))}
          <div className="p-10 flex flex-col justify-center border-2 border-dashed border-slate-200 rounded-3xl">
             <h3 className="text-xl font-bold text-slate-400 mb-4">Custom Solutions?</h3>
             <p className="text-slate-400 mb-6">Need a unique strategy for your specific business niche?</p>
             <a href="/#/contact" className="text-blue-600 font-bold underline">Talk to our experts</a>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-slate-900 py-24 px-6 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          {/* Animated pattern placeholder */}
          <div className="grid grid-cols-12 gap-4 h-full w-full">
            {Array.from({length: 48}).map((_, i) => (
              <div key={i} className="border border-white/20 h-20"></div>
            ))}
          </div>
        </div>
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Projects Done', value: '1.2k+' },
              { label: 'Client Success', value: '98%' },
              { label: 'Google Ranking', value: '#1' },
              { label: 'Security Score', value: 'A+' }
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-black mb-2 gradient-text">{stat.value}</div>
                <div className="text-slate-400 text-sm font-medium tracking-widest uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliate/Programmatic Ad Space */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          <div className="lg:col-span-3">
             <div className="bg-blue-600 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center gap-12">
               <div className="flex-grow">
                 <h2 className="text-3xl font-bold mb-4">Ready to rise above the noise?</h2>
                 <p className="text-blue-100 text-lg opacity-90">Book a free audit of your current digital strategy today.</p>
               </div>
               <a href="/#/contact" className="bg-white text-blue-600 px-10 py-4 rounded-xl font-black hover:bg-slate-100 transition-all whitespace-nowrap shadow-xl">
                 Schedule Audit
               </a>
             </div>
          </div>
          <div className="space-y-6">
            <AdPlaceholder type="sidebar" />
          </div>
        </div>
      </section>
    </div>
  );
};
