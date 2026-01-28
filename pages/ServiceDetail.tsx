
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { SERVICES } from '../constants';
import { ContactForm } from '../components/ContactForm';
import { AdPlaceholder } from '../components/AdPlaceholder';

export const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = SERVICES.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) return <div className="p-20 text-center">Service not found.</div>;

  return (
    <div className="pb-24">
      {/* Dynamic SEO Head Title would happen here */}
      <div className="bg-slate-50 py-20 px-6 border-b border-slate-200">
        <div className="container mx-auto">
          <div className="max-w-4xl">
            <div className="text-6xl mb-6">{service.icon}</div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-slate-900">{service.title}</h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">{service.longDesc}</p>
            <div className="flex flex-wrap gap-2">
              {service.keywords.map(kw => (
                <span key={kw} className="bg-white px-4 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-tighter">
                  #{kw.replace(/\s+/g, '')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            {/* Features & Benefits */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-blue-600">★</span> Key Features
                </h3>
                <ul className="space-y-4">
                  {service.features.map(f => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="text-green-500 font-bold mt-1">✓</span>
                      <span className="text-slate-700 font-medium">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-blue-600">📈</span> Business Impact
                </h3>
                <ul className="space-y-4">
                  {service.benefits.map(b => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold mt-1">→</span>
                      <span className="text-slate-700 font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* In-content Ad */}
            <AdPlaceholder type="content" />

            {/* Detailed SEO Rich Content */}
            <article className="prose prose-slate max-w-none">
              <h2 className="text-3xl font-bold mb-4">Why {service.title} Matters in {new Date().getFullYear()}</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                In today's hyper-competitive digital landscape, simple solutions are no longer enough. 
                Whether you are targeting local customers or global markets, your {service.title} must be 
                architected for performance and searchability. Our team uses semantic search optimization 
                and behavior analytics to ensure that every {service.title.toLowerCase()} project we undertake 
                directly contributes to your bottom line.
              </p>
              <h3 className="text-2xl font-bold mt-8 mb-4">Our Methodology</h3>
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                We follow a rigorous three-step process: Research, Execution, and Iteration. 
                By staying up-to-date with Google's latest algorithms and digital security standards, 
                we ensure your business remains ahead of the curve.
              </p>
              <div className="bg-slate-100 rounded-3xl p-8 border border-slate-200 italic text-slate-700">
                "DigiRise didn't just build us a website; they built us a lead generation engine that paid for itself within two months." 
                <br/>— CTO, FinTech Global
              </div>
            </article>
          </div>

          <aside className="space-y-8 sticky top-24">
            <div className="bg-white p-2 rounded-3xl shadow-2xl shadow-blue-100 border border-slate-100">
              <div className="bg-slate-900 rounded-2xl p-6 text-white text-center">
                <h4 className="text-xl font-bold mb-2">Request Quote</h4>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Service: {service.title}</p>
              </div>
              <div className="p-6">
                <ContactForm />
              </div>
            </div>
            <AdPlaceholder type="sidebar" />
          </aside>
        </div>
      </div>
    </div>
  );
};
