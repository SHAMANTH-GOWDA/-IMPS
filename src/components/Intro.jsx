import React, { useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, PerspectiveCamera, Sphere, Box, Torus } from '@react-three/drei';
import gsap from 'gsap';

const GeometricBackground = () => {
  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={[-2, 1, 0]}>
        <Box args={[0.5, 0.5, 0.5]}>
          <meshStandardMaterial color="#7DD3FC" roughness={0.3} />
        </Box>
      </Float>
      <Float speed={2.5} rotationIntensity={1} floatIntensity={1.5} position={[2, -1, 0]}>
        <Sphere args={[0.3, 32, 32]}>
          <meshStandardMaterial color="#FDE047" />
        </Sphere>
      </Float>
      <Float speed={3} rotationIntensity={1} floatIntensity={2} position={[0, -2, -1]}>
        <Torus args={[0.4, 0.1, 16, 100]}>
          <meshStandardMaterial color="#F9A8D4" />
        </Torus>
      </Float>
    </>
  );
};



const Intro = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (document.querySelector('.intro-layer')) {
        gsap.to(".intro-layer", {
          opacity: 0,
          y: -100,
          duration: 0.6,
          ease: "power2.inOut",
          onComplete: onFinish
        });
      } else {
        onFinish();
      }
    }, 2500);

    const failsafe = setTimeout(onFinish, 4000);

    return () => {
      clearTimeout(timer);
      clearTimeout(failsafe);
    };
  }, [onFinish]);

  return (
    <div className="intro-layer fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-[#FFF9F0] to-[#F0F9FF] overflow-hidden">
      <div className="relative w-full h-full">
        <Canvas dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={1} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <Suspense fallback={null}>
            <GeometricBackground />
            <Float speed={5} rotationIntensity={0.5} floatIntensity={1}>
              <Text
                fontSize={0.8}
                color="#334155"
                anchorX="center"
                anchorY="middle"
              >
                IMPS
                <meshStandardMaterial metalness={0.1} roughness={0.5} />
              </Text>
            </Float>
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute top-[75%] left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <h2 className="text-gray-700 text-3xl font-playful font-black drop-shadow-sm tracking-widest uppercase mb-2">
          I Master Pre School
        </h2>
        <p className="text-gray-500 font-rounded font-semibold tracking-wide">
          Where Every Child Learns, Plays, and Grows with Joy!
        </p>
        <div className="w-24 h-1.5 bg-brand-yellow mx-auto rounded-full mt-4" />
      </div>
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onFinish();
        }}
        className="absolute bottom-10 right-10 px-6 py-3 bg-brand-blue text-white rounded-full text-sm font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all z-[110]"
      >
        Skip Intro & Enter Site
      </button>
    </div>
  );
};

export default Intro;
