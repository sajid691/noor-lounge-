import React from 'react';
import { Button } from './ui/Button';
import { FadeIn } from './ui/FadeIn';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Noor Lounge Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/40" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <FadeIn direction="up">
          <p className="text-brand-gold tracking-[0.2em] uppercase text-sm md:text-base font-medium mb-4">
            Welcome to Radisson Collection
          </p>
        </FadeIn>
        
        <FadeIn direction="up" delay={200}>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Experience Luxury <br />
            <span className="italic text-brand-gold">Dining at Noor</span>
          </h1>
        </FadeIn>

        <FadeIn direction="up" delay={400}>
          <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            A refined multi-cuisine restaurant and bakery offering an elegant ambiance and exquisite flavors in the heart of Srinagar.
          </p>
        </FadeIn>

        <FadeIn direction="up" delay={600} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
            View Our Menu
          </Button>
          <Button variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Reserve A Table
          </Button>
        </FadeIn>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent"></div>
      </div>
    </section>
  );
};