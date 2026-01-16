import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            <span className="gradient-text">Laser-focused</span> <br/>
            on 3 key aspects of design.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className={`group relative bg-white rounded-3xl p-8 lg:p-12 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col ${index === 2 ? 'lg:flex-row items-center' : 'lg:flex-row items-stretch'}`}
            >
              <div className={`flex-1 flex flex-col justify-center z-10 ${index % 2 !== 0 && index !== 2 ? 'lg:order-2 lg:pl-12' : 'lg:pr-12'}`}>
                <div className="text-6xl font-bold text-slate-100 mb-4">{service.number}</div>
                <h3 className="text-3xl font-bold mb-4 group-hover:text-phunk-blue transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
              </div>

              <div className={`flex-1 relative rounded-2xl overflow-hidden min-h-[300px] ${index % 2 !== 0 && index !== 2 ? 'lg:order-1' : ''}`}>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute bottom-6 right-6 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg group-hover:bg-black group-hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
             <a href="#" className="inline-flex items-center justify-center border-2 border-black text-black px-8 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-colors">
               Work with us
             </a>
        </div>
      </div>
    </section>
  );
};

export default Services;