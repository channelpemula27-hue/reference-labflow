import React from 'react';
import { ASSETS } from '../constants';

const Intro: React.FC = () => {
  return (
    <section className="py-20 lg:py-32 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
             <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
               We’re <span className="gradient-text">Phunk.</span> <br/>
               Pleased to meet you.
             </h2>
             <p className="text-slate-600 text-lg leading-relaxed mb-6">
               Phunk is a full-service digital marketing agency based out of Saltaire, in West Yorkshire, UK. Our niche is storytelling — taking your raw ideas and vision and translating them into a clear brand narrative, expressed through design, video, copy and UX.
             </p>
             <p className="text-slate-600 text-lg leading-relaxed mb-8">
               If you’re looking for a forward-thinking team of creatives to build a brand identity that stands out from the crowd, then you’re exactly where you need to be.
             </p>
             <a href="#" className="inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-slate-800 transition-colors">
               Hire us
             </a>
          </div>
          <div className="order-1 lg:order-2 relative flex justify-center">
             <div className="relative w-full max-w-[500px] aspect-square">
               <div className="absolute inset-0 bg-gradient-to-tr from-phunk-cyan/10 to-phunk-blue/10 rounded-full blur-2xl"></div>
               <img src={ASSETS.robot} alt="Phunk Robot" className="relative z-10 w-full h-full object-contain drop-shadow-2xl" />
             </div>
          </div>
        </div>
      </div>
      
      {/* Background Blur */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-50 -z-10"></div>
    </section>
  );
};

export default Intro;