import React from 'react';
import { Utensils, Coffee, Wine, Croissant } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const CATEGORIES = [
  {
    id: 1,
    title: 'Indian Cuisine',
    description: 'Authentic spices and traditional recipes from the heart of India.',
    icon: Utensils,
    image: 'https://picsum.photos/500/350?random=1'
  },
  {
    id: 2,
    title: 'Continental',
    description: 'Classic European dishes prepared with modern techniques.',
    icon: Wine,
    image: 'https://picsum.photos/500/350?random=2'
  },
  {
    id: 3,
    title: 'Bakery & Desserts',
    description: 'Freshly baked breads, pastries, and decadent desserts.',
    icon: Croissant,
    image: 'https://picsum.photos/500/350?random=3'
  },
  {
    id: 4,
    title: 'Beverages',
    description: 'Refreshing mocktails, artisan coffees, and exotic teas.',
    icon: Coffee,
    image: 'https://picsum.photos/500/350?random=4'
  }
];

export const MenuHighlights: React.FC = () => {
  return (
    <section id="menu" className="py-20 md:py-32 bg-brand-dark">
      <div className="container mx-auto px-6">
        <FadeIn className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-medium">Culinary Excellence</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white mt-4 mb-6">Our Menu Highlights</h2>
          <p className="text-stone-400">
            From the aromatic spices of India to delicate continental flavors and artisanal bakery items, 
            our menu is curated to delight every palate.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => (
            <FadeIn key={category.id} delay={index * 100} direction="up">
              <div className="group relative h-[400px] overflow-hidden cursor-pointer">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={category.image} 
                    alt={category.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-75" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end items-center text-center">
                  <div className="mb-4 transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                    <category.icon className="w-10 h-10 text-brand-gold mx-auto mb-4" />
                    <h3 className="font-serif text-2xl text-white mb-2">{category.title}</h3>
                    <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="text-stone-300 text-sm opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="mt-16 text-center">
             <a 
              href="#contact" 
              className="inline-block border-b border-brand-gold text-brand-gold pb-1 hover:text-white hover:border-white transition-colors uppercase tracking-widest text-sm"
             >
                Download Full Menu (PDF)
             </a>
        </div>
      </div>
    </section>
  );
};