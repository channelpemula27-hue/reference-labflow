import React from 'react';
import { ASSETS } from '../constants';

const CTA: React.FC = () => {
  return (
    <section className="py-20 lg:py-32 bg-white flex justify-center px-4">
       <div className="w-full max-w-4xl bg-slate-50 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-lg border border-slate-100">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900">
            Let's get to <span className="gradient-text">work.</span>
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-lg mx-auto">
            We’re ready to get started on your next creative project. All you need to do is hit the button below.
          </p>
          <a href="#" className="inline-block bg-white border-2 border-black text-black px-8 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-colors">
            Talk to us
          </a>
          
          <img src={ASSETS.heroGraphic} className="absolute -bottom-10 -right-10 w-48 opacity-10 pointer-events-none" alt="" />
       </div>
    </section>
  );
};

export default CTA;