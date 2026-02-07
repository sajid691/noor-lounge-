import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-stone-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h2 className="font-serif text-2xl text-white tracking-wide">NOOR <span className="text-brand-gold text-sm font-sans tracking-widest">Lounge</span></h2>
            <p className="text-stone-500 text-xs mt-2 uppercase tracking-wider">Inside Radisson Collection, Srinagar</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-stone-500 hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-stone-500 hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-stone-500 hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-stone-600 text-sm">
              &copy; {new Date().getFullYear()} Noor Lounge. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};