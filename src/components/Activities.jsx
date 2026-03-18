import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, PlayCircle, Palette, Users, Heart } from 'lucide-react';

import imgLearning from '../assets/learning_activity.png';
import imgPlay from '../assets/play_activity.png';
import imgCreative from '../assets/about_bg.jpg';
import imgSocial from '../assets/parents_kids_1.png';
import imgPhysical from '../assets/parents_kids_2.png';

const activities = [
  {
    title: "Learning & Education",
    desc: "A curriculum based on curiosity and discovery, preparing little minds for a big future.",
    icon: <BookOpen className="w-8 h-8" />,
    img: imgLearning,
    color: "bg-brand-blue"
  },
  {
    title: "Play Area",
    desc: "Safe and vibrant spaces where children learn the most important lessons through play.",
    icon: <PlayCircle className="w-8 h-8" />,
    img: imgPlay,
    color: "bg-brand-yellow"
  },
  {
    title: "Creative Activities",
    desc: "Nurturing expression through drawing, music, and dance in our dedicated art studios.",
    icon: <Palette className="w-8 h-8" />,
    img: imgCreative,
    color: "bg-brand-pink"
  },
  {
    title: "Social & Group Activities",
    desc: "Building confidence and friendship through collaborative projects and team activities.",
    icon: <Users className="w-8 h-8" />,
    img: imgSocial,
    color: "bg-brand-purple"
  },
  {
    title: "Physical Activities",
    desc: "Developing gross motor skills and healthy habits through joyful physical exercises.",
    icon: <Heart className="w-8 h-8" />,
    img: imgPhysical,
    color: "bg-green-400"
  }
];

const ActivityCard = ({ activity, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.6 }}
    whileHover={{ y: -15, scale: 1.02 }}
    className="group relative bg-white rounded-[40px] overflow-hidden shadow-xl border border-gray-100 flex flex-col"
  >
    <div className="h-72 overflow-hidden relative">
      <img 
        src={activity.img} 
        alt={activity.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className={`absolute top-6 right-6 w-14 h-14 ${activity.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
        {activity.icon}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    
    <div className="p-8 flex-1 flex flex-col">
      <h3 className="text-2xl font-playful font-black text-gray-800 mb-4">{activity.title}</h3>
      <p className="text-gray-600 font-rounded font-medium leading-relaxed mb-6">
        {activity.desc}
      </p>
      
      <div className="mt-auto pt-4 flex items-center gap-2 text-brand-blue font-black font-rounded opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
        <span>Explore Program</span>
        <div className="h-0.5 w-10 bg-brand-blue rounded-full" />
      </div>
    </div>
  </motion.div>
);

const Activities = () => {
  return (
    <section id="activities" className="py-24 bg-dot-pattern scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl lg:text-7xl font-playful font-black text-gray-800 mb-8 leading-tight">
              Activities <span className="text-brand-yellow drop-shadow-sm">Provided</span> in School
            </h2>
            <div className="h-2 w-48 bg-brand-blue mx-auto rounded-full mb-8" />
            <p className="text-gray-500 font-rounded font-bold uppercase tracking-[0.3em] text-sm">
              Nurturing every dimension of your child's growth
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {activities.map((activity, index) => (
            <div key={index} className={index >= 3 ? "lg:col-span-1 lg:max-w-md lg:mx-auto lg:w-full" : ""}>
              <ActivityCard activity={activity} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
