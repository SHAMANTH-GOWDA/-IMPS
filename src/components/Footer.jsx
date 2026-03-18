import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t-8 border-brand-yellow/30 pt-24 pb-12 px-6 overflow-hidden relative">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-playful font-black text-gray-800">
               IMPS <span className="text-brand-yellow">Kunigal</span>
            </h2>
            <p className="text-gray-500 font-rounded font-medium leading-relaxed">
              Providing a joyful and safe environment for children to learn and grow since 2015. 
              Our focus is always on the child's happiness and developmental journey.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center hover:scale-110 transition-transform"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-xl bg-brand-blue/80 text-white flex items-center justify-center hover:scale-110 transition-transform"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-xl bg-brand-blue/60 text-white flex items-center justify-center hover:scale-110 transition-transform"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-playful font-black text-gray-800 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 font-rounded font-bold text-gray-500">
               <li><a href="#" className="hover:text-brand-pink transition-colors">Home</a></li>
               <li><a href="#" className="hover:text-brand-pink transition-colors">About School</a></li>
               <li><a href="#" className="hover:text-brand-pink transition-colors">Activities</a></li>
               <li><a href="#" className="hover:text-brand-pink transition-colors">Gallary</a></li>
               <li><a href="#" className="hover:text-brand-pink transition-colors">Admissions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-playful font-black text-gray-800 uppercase tracking-widest">Connect</h4>
            <ul className="space-y-4 font-rounded font-bold text-gray-500">
               <li className="flex items-center gap-3">
                  <Phone size={18} className="text-brand-green" />
                  <span>+91-9449368682</span>
               </li>
               <li className="flex items-center gap-3">
                  <Mail size={18} className="text-brand-blue" />
                  <span>info@imaster.com</span>
               </li>
               <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-brand-yellow shrink-0" />
                  <span>Vidyanagar, Kunigal, Tumkur, Karnataka 572130</span>
               </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-6">
            <h4 className="text-lg font-playful font-black text-gray-800 uppercase tracking-widest">Join Us</h4>
            <div className="p-6 bg-brand-pink/5 rounded-3xl border-2 border-brand-pink/10 space-y-4">
               <p className="text-sm font-rounded font-bold text-gray-600 italic">
                 "Watching your child grow with a big smile is our greatest reward."
               </p>
               <button className="w-full py-3 bg-brand-pink text-white rounded-xl font-rounded font-black shadow-md border-b-4 border-brand-pink-dark active:border-b-0 active:translate-y-1 transition-all">
                  Visit Us Today
               </button>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400 font-rounded font-bold text-sm">
           <p>© 2026 I Master Pre School. All rights reserved.</p>
           <div className="flex items-center gap-2">
              <span>Made with</span>
              <Heart size={16} className="text-brand-red fill-current" />
              <span>for happy children.</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
