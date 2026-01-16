import React from 'react';
import { BRANDS } from '../constants';

const Brands: React.FC = () => {
  return (
    <section className="py-20 bg-white">
       <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by leading <span className="gradient-text">brands.</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We’re proud to have worked with some of the most innovative, creative and inventive brands around.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center opacity-70">
            {BRANDS.map((brand, idx) => (
              <img 
                key={idx} 
                src={brand.logo} 
                alt={brand.name} 
                className="max-h-12 md:max-h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              />
            ))}
          </div>
       </div>
    </section>
  );
};

export default Brands;