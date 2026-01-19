import React from 'react';
import { Mic } from 'lucide-react';
import Button from '../UI/Button';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenVoice: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenVoice }) => {
  return (
    <div className="relative min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Gym Interior" 
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <div className="inline-block mb-4 px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full">
            <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-widest">
              #1 Rated Gym in Downtown
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-['Oswald'] font-bold text-white leading-tight mb-6 uppercase">
            Build Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">Legacy</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
            Stop waiting for the perfect moment. Join YABA Gym today and access professional equipment, expert trainers, and a community that pushes you forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={onOpenBooking} icon className="h-14 px-8 text-lg">
              Book a Free Session
            </Button>
            <Button variant="outline" className="h-14 px-8 text-lg flex items-center gap-2" onClick={onOpenVoice}>
              <Mic className="w-5 h-5" />
              AI Voice Support
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-8 text-gray-400 text-sm font-medium uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Open 24/7
            </div>
            <div>•</div>
            <div>Free Parking</div>
            <div>•</div>
            <div>No Hidden Fees</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;