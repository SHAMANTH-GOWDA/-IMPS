import React from 'react';
import { motion } from 'framer-motion';

// Use same assets for variety
import img1 from '../assets/hero_bg.jpg';
import img2 from '../assets/about_bg.jpg';
import img3 from '../assets/intro_img.png';
import img4 from '../assets/learning_activity.png';
import img5 from '../assets/play_activity.png';

import pa1 from '../assets/play_area_1.png';
import pa2 from '../assets/play_area_2.png';
import pa3 from '../assets/play_area_3.png';
import pa4 from '../assets/play_area_4.jpg';
import pa5 from '../assets/play_area_5.jpg';

import pk1 from '../assets/parents_kids_1.png';
import pk2 from '../assets/parents_kids_2.png';
import pk3 from '../assets/parents_kids_3.jpg';

const CategoryRow = ({ title, images }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 px-6 md:px-12">
        <h3 className="text-2xl font-playful font-black text-gray-800">{title}</h3>
        <div className="h-1 flex-1 bg-gradient-to-r from-brand-yellow/30 to-transparent rounded-full" />
      </div>
      
      <motion.div 
        className="flex gap-6 overflow-x-auto pb-8 px-6 md:px-12 hide-scrollbar cursor-grab active:cursor-grabbing"
        whileTap={{ cursor: "grabbing" }}
      >
        {images.map((img, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10, scale: 1.02 }}
            className="min-w-[300px] md:min-w-[400px] h-[250px] md:h-[300px] rounded-[32px] overflow-hidden shadow-lg border-4 border-white shrink-0 bg-gray-100"
          >
            <img src={img} className="w-full h-full object-cover" alt={`${title} ${i}`} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-soft-gradient-yellow bg-grid-pattern overflow-hidden scroll-mt-20">
      <div className="container mx-auto text-center mb-16 px-6">
        <h2 className="text-4xl lg:text-5xl font-playful font-black text-gray-800 mb-4">
          Our <span className="text-brand-blue">Colorful</span> Gallery
        </h2>
        <p className="text-gray-500 font-rounded font-bold uppercase tracking-widest text-xs">
          Capturing small moments and big smiles
        </p>
      </div>

      <div className="space-y-16">
        <CategoryRow 
          title="Our School" 
          images={[img1, img3, img1, img3]} 
        />
        <CategoryRow 
          title="Play Area" 
          images={[pa1, pa2, pa3, pa4, pa5]} 
        />
        <CategoryRow 
          title="Parents & Kids" 
          images={[pk1, pk2, pk3]} 
        />
      </div>
    </section>
  );
};

export default Gallery;
