import React from 'react';
import { Star, MapPin, Clock, Car } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const FEATURES = [
  {
    icon: Star,
    title: "Highly Rated",
    description: "Rated 4.4 stars by over 596 satisfied guests for our food and service."
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Located inside the luxurious Radisson Collection Hotel, Riverfront Srinagar."
  },
  {
    icon: Car,
    title: "Convenience",
    description: "Offering both elegant dine-in experiences and quick drive-through service."
  },
  {
    icon: Clock,
    title: "Open Daily",
    description: "Serving you every day until 11:00 PM with consistent quality."
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-stone-900/50 border-y border-stone-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {FEATURES.map((feature, index) => (
            <FadeIn key={index} delay={index * 100} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-brand-dark border border-stone-800 rounded-full flex items-center justify-center group-hover:border-brand-gold transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-xl text-white mb-3">{feature.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed px-4">
                {feature.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};