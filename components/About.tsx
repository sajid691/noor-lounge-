import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-charcoal overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <FadeIn direction="right">
              <div className="w-16 h-[2px] bg-brand-gold mb-6"></div>
              <h2 className="font-serif text-3xl md:text-5xl text-white mb-8 leading-tight">
                A Symphony of <br />
                <span className="text-brand-gold italic">Taste & Elegance</span>
              </h2>
              <p className="text-stone-400 text-lg leading-relaxed mb-6">
                Noor Lounge is a refined multi-cuisine restaurant and bakery located inside the prestigious 
                <span className="text-white font-medium"> Radisson Collection Hotel & Spa, Riverfront Srinagar</span>.
              </p>
              <p className="text-stone-400 text-lg leading-relaxed mb-8">
                Known for its elegant ambiance, delicious food, and warm hospitality, Noor Lounge offers a perfect dining experience for families, couples, and travelers seeking the finest culinary delights in the valley. Whether you are craving authentic local flavors or international classics, our chefs craft every dish with passion.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div>
                  <h3 className="font-serif text-4xl text-brand-gold mb-2">596+</h3>
                  <p className="text-sm uppercase tracking-widest text-stone-500">Happy Reviews</p>
                </div>
                <div>
                  <h3 className="font-serif text-4xl text-brand-gold mb-2">4.4★</h3>
                  <p className="text-sm uppercase tracking-widest text-stone-500">Google Rating</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-1/2 relative">
            <FadeIn direction="left" delay={200}>
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-full h-full border-2 border-brand-gold/30 z-0 hidden md:block"></div>
                <img 
                  src="https://picsum.photos/600/700" 
                  alt="Fine Dining Atmosphere" 
                  className="relative z-10 w-full h-auto object-cover shadow-2xl"
                />
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};