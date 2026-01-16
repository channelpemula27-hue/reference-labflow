import React, { useState } from 'react';

const REASONS = [
  {
    title: "Imagination",
    text: "We’re not interested in recreating the wheel — reworking tired old layouts, copying competitor sites or reusing commercial templates. We bring a fresh pair of eyes to every project.",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/653be1cc2f7b4511e2f98720_Group%20648.webp"
  },
  {
    title: "Vision",
    text: "We’re experts at taking the ideas you’ve developed, the story behind your brand and the personality of your team, and developing them into a clear and cogent brand vision.",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/653be1cc5084e0e97e3999cb_Group%20647.webp"
  },
  {
    title: "Efficiency",
    text: "We don’t cut corners, but we do round them off. That means eliminating those frustrating wait times between mockups, responding to your emails promptly, working in parallel teams.",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/653be1ccd9256f7be1b830ed_Group%20650.webp"
  }
];

const WhyUs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % REASONS.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + REASONS.length) % REASONS.length);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="mb-12">
           <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Why work <span className="gradient-text">with us?</span>
          </h2>
        </div>

        <div className="relative bg-slate-50 rounded-[2.5rem] p-8 lg:p-16 min-h-[500px] flex items-center">
            {/* Content */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{REASONS[activeIndex].title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 min-h-[100px]">
                  {REASONS[activeIndex].text}
                </p>
                <a href="#" className="inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-full font-medium text-sm hover:opacity-80 transition-opacity">
                  Learn more
                </a>
              </div>
              <div className="flex justify-center items-center">
                <img 
                   key={activeIndex}
                   src={REASONS[activeIndex].image} 
                   alt={REASONS[activeIndex].title} 
                   className="max-h-[350px] object-contain animate-fadeIn"
                />
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-8 right-8 flex gap-4 z-20">
              <button onClick={prevSlide} className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
              <button onClick={nextSlide} className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default WhyUs;