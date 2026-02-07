import React from 'react';
import { FadeIn } from './ui/FadeIn';

const IMAGES = [
  { src: 'https://picsum.photos/800/600?random=10', alt: 'Restaurant Interior' },
  { src: 'https://picsum.photos/600/800?random=11', alt: 'Plating Detail' },
  { src: 'https://picsum.photos/800/600?random=12', alt: 'Fresh Bakery Items' },
  { src: 'https://picsum.photos/800/800?random=13', alt: 'Specialty Drink' },
  { src: 'https://picsum.photos/600/800?random=14', alt: 'Dining Area' },
  { src: 'https://picsum.photos/800/600?random=15', alt: 'Chef Creation' },
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-brand-dark">
      <div className="container mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-medium">Visual Journey</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white mt-4">The Noor Experience</h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Simple Masonry Layout Hack using columns */}
          <div className="flex flex-col gap-4">
            <FadeIn delay={0}>
              <img src={IMAGES[0].src} alt={IMAGES[0].alt} className="w-full h-auto rounded-sm hover:opacity-80 transition-opacity" />
            </FadeIn>
            <FadeIn delay={100}>
              <img src={IMAGES[3].src} alt={IMAGES[3].alt} className="w-full h-auto rounded-sm hover:opacity-80 transition-opacity" />
            </FadeIn>
          </div>
          <div className="flex flex-col gap-4">
            <FadeIn delay={200}>
              <img src={IMAGES[1].src} alt={IMAGES[1].alt} className="w-full h-auto rounded-sm hover:opacity-80 transition-opacity" />
            </FadeIn>
            <FadeIn delay={300}>
               <img src={IMAGES[4].src} alt={IMAGES[4].alt} className="w-full h-auto rounded-sm hover:opacity-80 transition-opacity" />
            </FadeIn>
          </div>
          <div className="flex flex-col gap-4">
            <FadeIn delay={400}>
               <img src={IMAGES[2].src} alt={IMAGES[2].alt} className="w-full h-auto rounded-sm hover:opacity-80 transition-opacity" />
            </FadeIn>
             <FadeIn delay={500}>
               <img src={IMAGES[5].src} alt={IMAGES[5].alt} className="w-full h-auto rounded-sm hover:opacity-80 transition-opacity" />
             </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};