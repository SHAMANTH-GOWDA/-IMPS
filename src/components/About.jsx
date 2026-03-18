import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutBg from '../assets/about_bg.jpg';
import { BookOpen, Palette, PlayCircle, Heart, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeatureCard = ({ icon: Icon, label, color }) => {
  return (
    <div className="flex flex-col items-center gap-3 p-6 rounded-[32px] bg-white border-2 border-transparent hover:border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
        <Icon size={28} />
      </div>
      <span className="font-rounded font-black text-gray-700 text-sm tracking-wide">{label}</span>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef();
  const contentRef = useRef();

  useEffect(() => {
    gsap.fromTo(contentRef.current, 
      { opacity: 0, scale: 0.9, y: 30 },
      { 
        opacity: 1, 
        scale: 1,
        y: 0, 
        duration: 1.2, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 px-6 bg-soft-gradient-blue bg-dot-pattern overflow-hidden scroll-mt-20">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left: Interactive Image Layout */}
        <div className="flex-1 relative order-2 lg:order-1">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-yellow/30 rounded-full blur-3xl animate-pulse-slow" />
          <div className="relative rounded-[48px] overflow-hidden shadow-2xl border-8 border-white bg-white">
            <img 
              src={aboutBg} 
              alt="I Master School Life" 
              className="w-full h-[550px] object-cover"
            />
            {/* Playful Overlay Info */}
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-3xl shadow-lg border border-white/50">
               <p className="font-rounded font-bold text-gray-800 text-center italic">
                 "Our school nurtures young minds with carefully designed classroom learning, play, and creativity."
               </p>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div ref={contentRef} className="flex-1 space-y-10 order-1 lg:order-2">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-6xl font-playful font-black text-gray-800 leading-tight">
              A Fun Place for <br />
              <span className="text-brand-blue">Learning</span> & <span className="text-brand-pink">Growth</span>
            </h2>
            <div className="h-2 w-24 bg-brand-yellow rounded-full" />
          </div>
          
          <div className="space-y-6 text-lg text-gray-600 font-rounded font-medium leading-relaxed">
            <p>
              I Master Pre School provides a warm and inspiring environment where every child feels safe to explore. 
              We focus on academic excellence combined with a strong emphasis on social development and structured fun.
            </p>
            <p>
              Our curriculum is designed to balance child-led play with guided instructional learning, 
              ensuring that children are well-prepared for their primary schooling years while enjoying their childhood.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard icon={BookOpen} label="Academics" color="bg-brand-blue" />
            <FeatureCard icon={PlayCircle} label="Structured Play" color="bg-brand-green" />
            <FeatureCard icon={Palette} label="Creative Arts" color="bg-brand-pink" />
            <FeatureCard icon={Heart} label="Social Skills" color="bg-brand-orange" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
