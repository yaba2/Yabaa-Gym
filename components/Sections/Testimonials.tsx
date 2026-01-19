import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-2">Success Stories</h2>
            <h3 className="text-4xl md:text-5xl font-['Oswald'] font-bold text-white uppercase leading-tight">
              Real People. <br/>Real Results.
            </h3>
          </div>
          <div className="hidden md:flex gap-2">
            {/* Optional Arrows could go here */}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div key={idx} className="bg-zinc-950 p-8 rounded-xl border border-zinc-800 relative">
              <Quote className="absolute top-8 right-8 w-10 h-10 text-zinc-800" />
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-orange-500"
                />
                <div className="ml-4">
                  <h4 className="text-white font-bold font-['Oswald'] uppercase tracking-wide">{testimonial.name}</h4>
                  <p className="text-orange-500 text-xs uppercase font-bold">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;