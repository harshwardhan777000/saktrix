import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const Immersive3DInterfaces = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Handle mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Key features data
  const features = [
    {
      title: "Spatial Depth",
      description: "Multi-layered interfaces that create a sense of depth and dimension",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
        </svg>
      )
    },
    {
      title: "Dynamic Motion",
      description: "Fluid animations that respond to user interactions in real-time",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Holographic Elements",
      description: "Semi-transparent components with glowing edges and light effects",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    },
    {
      title: "Intuitive Gestures",
      description: "Natural interactions that feel effortless and responsive",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
      )
    },
    {
      title: "Adaptive Layouts",
      description: "Interfaces that intelligently adjust to different contexts and devices",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      )
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        {/* Floating spheres */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              background: `radial-gradient(circle, rgba(0, 255, 255, 0.8), transparent)`,
              width: `${Math.random() * 100 + 20}px`,
              height: `${Math.random() * 100 + 20}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: mousePosition.x * (i % 3) * 20,
              y: mousePosition.y * (i % 3) * 20,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
        
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Back button */}
        <div className="container mx-auto px-6 py-8">
          <Link 
            to="/ui-ux-magic" 
            className="inline-flex items-center text-neon-cyan hover:text-electric-blue transition-colors duration-300 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to The Magic of UI/UX
          </Link>
        </div>

        <div className="container mx-auto px-6 py-12 flex-grow flex flex-col justify-center">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left side - Content */}
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div>
                  <motion.h1 
                    className="text-4xl md:text-5xl font-orbitron font-bold mb-6 text-neon-cyan"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileInView={{ 
                      textShadow: [
                        '0 0 10px rgba(0,255,255,0.5)',
                        '0 0 20px rgba(0,255,255,0.8)',
                        '0 0 10px rgba(0,255,255,0.5)'
                      ]
                    }}
                    viewport={{ once: false }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    Immersive 3D Interfaces
                  </motion.h1>
                  
                  <motion.p 
                    className="text-xl text-gray-300 mb-8 max-w-2xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    Spatial design transforms flat screens into dynamic environments where depth, motion, and interaction create a sense of presence. By leveraging 3D elements, layered compositions, and responsive animations, we craft interfaces that feel alive and responsive to user intent.
                  </motion.p>
                </div>
                
                {/* Features list */}
                <motion.div 
                  className="space-y-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  {features.map((feature, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start p-4 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      whileHover={{ 
                        y: -5,
                        boxShadow: '0 10px 25px rgba(0, 255, 255, 0.1)'
                      }}
                    >
                      <div className="mr-4 mt-1 text-neon-cyan flex-shrink-0">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-neon-cyan mb-1">{feature.title}</h3>
                        <p className="text-gray-400">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
                
                {/* CTA Button - Removed as per user request */}
              </motion.div>
              
              {/* Right side - Visual elements */}
              <motion.div 
                className="relative h-full flex items-center justify-center"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {/* 3D Elements Container */}
                <div className="relative w-full h-96">
                  {/* Central sphere */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      width: '150px',
                      height: '150px',
                      background: 'radial-gradient(circle, rgba(0, 255, 255, 0.8), rgba(138, 43, 226, 0.4))',
                      boxShadow: '0 0 30px rgba(0, 255, 255, 0.7)',
                    }}
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Floating geometric shapes */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-lg"
                      style={{
                        width: `${Math.random() * 40 + 20}px`,
                        height: `${Math.random() * 40 + 20}px`,
                        background: `rgba(${i % 2 ? '0, 255, 255' : '138, 43, 226'}, 0.3)`,
                        border: `1px solid rgba(${i % 2 ? '0, 255, 255' : '138, 43, 226'}, 0.7)`,
                        top: `${20 + (i * 10)}%`,
                        left: `${10 + (i * 10)}%`,
                        boxShadow: `0 0 15px rgba(${i % 2 ? '0, 255, 255' : '138, 43, 226'}, 0.5)`,
                      }}
                      animate={{
                        x: mousePosition.x * (i % 3) * 30,
                        y: mousePosition.y * (i % 3) * 30,
                        rotate: [0, 90, 180, 270, 360],
                      }}
                      transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                  
                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `
                      linear-gradient(90deg, transparent 49%, rgba(0, 255, 255, 0.3) 50%, transparent 51%),
                      linear-gradient(transparent 49%, rgba(0, 255, 255, 0.3) 50%, transparent 51%)
                    `,
                    backgroundSize: '40px 40px',
                  }}></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Additional Get in touch section at the bottom */}
        <div className="container mx-auto px-6 py-12">
          <motion.div 
            className="text-center py-12 rounded-2xl bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-neon-cyan/30 hover:border-neon-cyan/60 transition-all duration-300 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.2 }}
            whileHover={{ 
              y: -5,
              boxShadow: '0 10px 30px rgba(0, 255, 255, 0.2)'
            }}
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                // Check if LocomotiveScroll is available
                const scrollContainer = document.querySelector('[data-scroll-container]');
                const scrollInstance = scrollContainer ? (scrollContainer as any).locomotiveScrollInstance : null;
                
                if (scrollInstance) {
                  // Use LocomotiveScroll to scroll to the element
                  const offsetTop = contactSection.offsetTop;
                  scrollInstance.scrollTo(offsetTop, { duration: 1000 });
                } else {
                  // Fallback to native scroll
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              } else {
                // Fallback to navigate to the homepage contact section
                window.location.href = '/#contact';
              }
            }}
          >
            <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4">Ready to Create Something Amazing?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">Let's discuss how our immersive 3D interfaces can transform your digital presence.</p>
            <button className="cyber-button-primary px-8 py-3 text-lg">
              Get in touch
            </button>
          </motion.div>
        </div>
        
        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm">
          <p>Immersive 3D Interfaces • Saktrix Creative Agency</p>
        </footer>
      </div>
    </div>
  );
};

export default Immersive3DInterfaces;