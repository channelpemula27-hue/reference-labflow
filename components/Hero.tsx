import React from 'react';
import { ASSETS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block bg-slate-100 rounded-full px-4 py-2 mb-6">
            <span className="text-slate-600 font-medium text-sm tracking-wide">Introducing Phunk Creative</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] font-bold tracking-tight text-slate-900 mb-8">
            <span className="text-slate-300">Your brand, built</span> <br />
            <span className="gradient-text">better</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-10 leading-relaxed">
            We transform your brand vision into tangible web, graphic and video experiences that stop prospective clients in their tracks.
          </p>
          
          <a href="#" className="inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform duration-300">
            Launch a project
          </a>
        </div>
      </div>

      {/* Background Graphic Elements */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0 overflow-hidden">
         {/* Top Right Shape */}
         <img src={ASSETS.heroGraphic} alt="" className="absolute top-[-10%] right-[-10%] w-[50%] md:w-[40%] opacity-20 lg:opacity-100" />
         
         {/* Grid Pattern */}
         <img src={ASSETS.heroPattern} alt="" className="absolute top-[20%] right-[10%] opacity-30 w-[600px]" />
         
         {/* Stars */}
         <img src={ASSETS.heroStars} alt="" className="absolute top-[15%] right-[25%] w-24 animate-pulse" />

         {/* Gradient Blob */}
         <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-gradient-to-br from-phunk-cyan/20 to-phunk-blue/20 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;