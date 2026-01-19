import React from 'react';
import { SERVICES } from '../../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-2">Our Programs</h2>
          <h3 className="text-4xl md:text-5xl font-['Oswald'] font-bold text-white uppercase">Train Your Way</h3>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            From solo workouts to high-energy group classes, we have the right program to fit your lifestyle and fitness level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <div 
              key={idx} 
              className="group bg-zinc-950 p-8 rounded-xl border border-zinc-800 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-zinc-800 rounded-lg flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <service.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-['Oswald'] font-bold text-white uppercase mb-3">{service.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;