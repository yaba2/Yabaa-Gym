import React, { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Services from './components/Sections/Services';
import WhyUs from './components/Sections/About'; 
import Pricing from './components/Sections/Pricing';
import Testimonials from './components/Sections/Testimonials';
import Contact from './components/Sections/Contact';
import Footer from './components/Layout/Footer';
import Modal from './components/UI/Modal';
import Button from './components/UI/Button';
import VoiceAssistantModal from './components/Features/VoiceAssistantModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep(2);
    // Simulate API call
    setTimeout(() => {
      setBookingStep(3);
    }, 1500);
  };

  const resetBooking = () => {
    setIsBookingOpen(false);
    setTimeout(() => setBookingStep(1), 300);
  }

  return (
    <div className="bg-zinc-950 min-h-screen text-gray-100 font-sans selection:bg-orange-500 selection:text-white">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      
      <main>
        <Hero 
          onOpenBooking={() => setIsBookingOpen(true)} 
          onOpenVoice={() => setIsVoiceOpen(true)}
        />
        <About />
        <Services />
        <Pricing onOpenBooking={() => setIsBookingOpen(true)} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* Voice Assistant Modal */}
      <VoiceAssistantModal 
        isOpen={isVoiceOpen} 
        onClose={() => setIsVoiceOpen(false)} 
      />

      {/* Booking Modal */}
      <Modal 
        isOpen={isBookingOpen} 
        onClose={resetBooking}
        title="Claim Your Free Session"
      >
        {bookingStep === 1 && (
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <p className="text-gray-300 text-sm mb-4">
              Enter your details below to book your complimentary training session and facility tour.
            </p>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
              <input type="text" required className="w-full bg-zinc-950 border border-zinc-700 rounded p-3 text-white outline-none focus:border-orange-500 transition-colors" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label>
              <input type="tel" required className="w-full bg-zinc-950 border border-zinc-700 rounded p-3 text-white outline-none focus:border-orange-500 transition-colors" placeholder="(555) 000-0000" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
              <input type="email" required className="w-full bg-zinc-950 border border-zinc-700 rounded p-3 text-white outline-none focus:border-orange-500 transition-colors" placeholder="you@email.com" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Goal</label>
              <select className="w-full bg-zinc-950 border border-zinc-700 rounded p-3 text-white outline-none focus:border-orange-500 transition-colors">
                <option>Weight Loss</option>
                <option>Muscle Gain</option>
                <option>General Fitness</option>
                <option>Cardio / Endurance</option>
              </select>
            </div>
            <Button type="submit" fullWidth className="mt-4">
              Book Now
            </Button>
            <p className="text-xs text-center text-gray-500 mt-2">
              Limited spots available this week. No credit card required.
            </p>
          </form>
        )}

        {bookingStep === 2 && (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white font-bold">Confirming availability...</p>
          </div>
        )}

        {bookingStep === 3 && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-['Oswald'] font-bold text-white uppercase mb-2">You're Booked!</h3>
            <p className="text-gray-400 mb-6">
              One of our staff members will call you shortly to confirm your time slot.
            </p>
            <Button onClick={resetBooking} fullWidth>
              Close
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default App;