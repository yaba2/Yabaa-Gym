import React from 'react';
import { FEATURES } from '../../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-2">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-['Oswald'] font-bold text-white mb-6 uppercase leading-tight">
              More Than Just A Gym. <br/> We Are A <span className="text-orange-500">Community</span>.
            </h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Founded on the belief that fitness should be accessible to everyone, YABA Gym provides a welcoming environment for beginners and pro athletes alike. We don't just sell memberships; we provide the tools, guidance, and support you need to transform your life.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Whether you're looking to lose weight, build muscle, or just stay active, our 10,000 sq ft facility has everything you need to crush your goals.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 p-2 bg-zinc-800 rounded-lg text-orange-500 mr-4">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-sm mb-1">{feature.title}</h4>
                    <p className="text-gray-500 text-sm leading-snug">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-orange-500 z-10"></div>
            <div className="relative z-0 grid grid-cols-2 gap-4">
               <img 
                src="https://picsum.photos/400/500?random=10" 
                alt="Trainer helping client" 
                className="w-full h-64 object-cover rounded-lg shadow-lg filter grayscale hover:grayscale-0 transition-all duration-500"
              />
               <img 
                src="https://picsum.photos/400/500?random=11" 
                alt="Weights area" 
                className="w-full h-64 object-cover rounded-lg shadow-lg filter grayscale hover:grayscale-0 transition-all duration-500 mt-12"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-orange-500 z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;