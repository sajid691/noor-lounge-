import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { Button } from './ui/Button';
import { FadeIn } from './ui/FadeIn';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-brand-dark border-t border-stone-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <FadeIn direction="right">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-2">Visit Noor Lounge</h2>
            <p className="text-stone-400 mb-10">We look forward to serving you.</p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Address</h4>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    Hotel & Spa Riverfront, Radisson Collection,<br />
                    Rajbagh, Srinagar, Jammu and Kashmir – 190008
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Phone</h4>
                  <a href="tel:+919796000822" className="text-stone-400 text-sm hover:text-white transition-colors">
                    +91 97960 00822
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Opening Hours</h4>
                  <p className="text-stone-400 text-sm">
                    Open Daily: Closes at 11:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Button 
                onClick={() => window.open('https://maps.google.com/?q=Noor+Lounge+Srinagar+Radisson', '_blank')}
                className="gap-2"
              >
                <Navigation size={18} />
                Get Directions
              </Button>
            </div>
          </FadeIn>

          {/* Map Embed */}
          <FadeIn direction="left" delay={200} className="h-full min-h-[400px] w-full bg-stone-900 rounded-sm overflow-hidden relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.1873087268846!2d74.8080!3d34.0750!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18f0000000001%3A0x1234567890abcdef!2sRadisson%20Collection%20Hotel%20%26%20Spa%2C%20Riverfront%20Srinagar!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) brightness(0.8)' }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Noor Lounge Location"
              className="absolute inset-0"
            ></iframe>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};