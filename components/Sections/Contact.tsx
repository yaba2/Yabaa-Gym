import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../UI/Button';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE } from '../../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate submission
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-2">Visit Us</h2>
            <h3 className="text-4xl font-['Oswald'] font-bold text-white uppercase mb-8">Get In Touch</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-orange-500 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="text-white font-bold uppercase mb-1">Location</h4>
                  <p className="text-gray-400">{COMPANY_ADDRESS}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-orange-500 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="text-white font-bold uppercase mb-1">Phone</h4>
                  <p className="text-gray-400">{COMPANY_PHONE}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-orange-500 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="text-white font-bold uppercase mb-1">Email</h4>
                  <p className="text-gray-400">{COMPANY_EMAIL}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-orange-500 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="ml-6">
                  <h4 className="text-white font-bold uppercase mb-1">Staffed Hours</h4>
                  <p className="text-gray-400">Mon-Fri: 5:00 AM – 11:00 PM</p>
                  <p className="text-gray-400">Sat-Sun: 7:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-zinc-900 rounded-xl overflow-hidden relative grayscale opacity-80 hover:opacity-100 transition-opacity">
              <iframe 
                width="100%" 
                height="100%" 
                title="map"
                frameBorder="0" 
                scrolling="no" 
                marginHeight={0} 
                marginWidth={0} 
                src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=123%20Fitness%20Bakaro%2C%20Downtown%20District+(YABAA%20Gym)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                className="filter invert contrast-125 hue-rotate-180"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-zinc-900 p-8 md:p-12 rounded-2xl border border-zinc-800">
            <h3 className="text-2xl font-['Oswald'] font-bold text-white uppercase mb-6">Send Us A Message</h3>
            
            {status === 'success' ? (
              <div className="bg-green-500/10 border border-green-500 text-green-500 p-6 rounded-lg text-center">
                <h4 className="font-bold text-xl mb-2">Message Sent!</h4>
                <p>We'll get back to you shortly.</p>
                <button onClick={() => setStatus('idle')} className="mt-4 text-sm underline">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">How can we help?</label>
                  <textarea 
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="I'm interested in personal training..."
                  ></textarea>
                </div>
                <Button 
                  type="submit" 
                  fullWidth 
                  disabled={status === 'submitting'}
                  className={status === 'submitting' ? 'opacity-75 cursor-not-allowed' : ''}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;