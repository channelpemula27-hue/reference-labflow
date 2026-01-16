import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
         <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">
              What our clients think of <span className="gradient-text">Phunk.</span>
            </h2>
            <p className="text-slate-600">
              We’re honest about our skills and abilities — and we’re delighted that our clients agree.
            </p>
         </div>

         <div className="relative">
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x no-scrollbar">
              {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="min-w-[300px] md:min-w-[400px] bg-white p-8 rounded-2xl shadow-sm snap-start border border-slate-100">
                   <div className="flex items-center gap-4 mb-6">
                      <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-slate-900">{t.name}</div>
                        <div className="text-sm text-slate-500">{t.role}</div>
                      </div>
                   </div>
                   <p className="text-slate-700 italic leading-relaxed">"{t.quote}"</p>
                </div>
              ))}
            </div>
         </div>
      </div>
    </section>
  );
};

export default Testimonials;