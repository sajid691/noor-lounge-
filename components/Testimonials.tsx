import React from 'react';
import { Star, Quote } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';
import { Review } from '../types';

const REVIEWS: Review[] = [
  {
    name: "Adnan M.",
    rating: 5,
    text: "An absolute gem inside Radisson. The ambience is top-notch, and the bakery items are fresh and delicious. Perfect for a quiet family dinner.",
    source: "Google Review"
  },
  {
    name: "Sarah K.",
    rating: 5,
    text: "The best multi-cuisine experience in Srinagar. The staff was incredibly polite and the continental dishes were prepared to perfection.",
    source: "Google Review"
  },
  {
    name: "Rahul V.",
    rating: 4,
    text: "Great coffee and pastries. A very upscale environment to relax. The drive-through option is also super convenient.",
    source: "Google Review"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-brand-charcoal relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">Guest Reviews</h2>
          <div className="flex items-center justify-center gap-2 text-brand-gold">
            <span className="text-2xl font-bold">4.4</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4].map(i => <Star key={i} size={20} fill="currentColor" />)}
              <Star size={20} fill="currentColor" className="opacity-50" />
            </div>
            <span className="text-stone-400 text-sm ml-2">(596 Reviews)</span>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <FadeIn key={index} delay={index * 100} className="bg-brand-dark p-8 border border-stone-800 relative group hover:border-brand-gold/50 transition-colors">
              <Quote className="absolute top-6 right-6 text-stone-700 w-8 h-8 group-hover:text-brand-gold transition-colors" />
              <div className="flex gap-1 mb-4 text-brand-gold">
                 {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                 ))}
              </div>
              <p className="text-stone-300 mb-6 italic leading-relaxed">"{review.text}"</p>
              <div>
                <h4 className="font-serif text-lg text-white">{review.name}</h4>
                <span className="text-xs uppercase text-stone-500">{review.source}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};