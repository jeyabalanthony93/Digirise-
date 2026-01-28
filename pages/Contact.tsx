
import React from 'react';
import { ContactForm } from '../components/ContactForm';

export const Contact: React.FC = () => {
  return (
    <div className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-black mb-6">Let's Create <span className="gradient-text">Impact</span></h1>
          <p className="text-xl text-slate-600">Our team is ready to scale your digital presence. Get in touch for a bespoke consultation.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-3xl mb-4">📍</div>
                <h4 className="font-bold text-lg mb-2">Global HQ</h4>
                <p className="text-slate-600 text-sm">123 Innovation Drive, Tech City, Silicon Valley</p>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-3xl mb-4">📞</div>
                <h4 className="font-bold text-lg mb-2">Direct Line</h4>
                <p className="text-slate-600 text-sm">+1 (888) DIGI-RISE</p>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-3xl mb-4">✉️</div>
                <h4 className="font-bold text-lg mb-2">Email Us</h4>
                <p className="text-slate-600 text-sm">hello@digirise.tech</p>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-3xl mb-4">💼</div>
                <h4 className="font-bold text-lg mb-2">Career Dept.</h4>
                <p className="text-slate-600 text-sm">careers@digirise.tech</p>
              </div>
            </div>

            <div className="bg-slate-200 rounded-3xl h-80 w-full overflow-hidden flex items-center justify-center text-slate-500 font-bold relative">
              {/* Fake Interactive Map */}
              <img src="https://picsum.photos/800/400?grayscale" className="absolute w-full h-full object-cover opacity-50" alt="Map" />
              <div className="relative z-10 bg-white px-6 py-3 rounded-full shadow-lg text-blue-600 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></div>
                Visit our Local Pack 3 Headquarters
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 md:p-8 rounded-[40px] border border-slate-200">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};
