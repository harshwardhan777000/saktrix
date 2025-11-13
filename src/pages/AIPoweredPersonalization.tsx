import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AIPoweredPersonalization = () => {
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

  // Feature cards data
  const features = [
    {
      title: "Behavioral Learning",
      description: "AI algorithms that continuously adapt to user preferences and interactions",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: "Predictive Analytics",
      description: "Anticipate user needs with intelligent data-driven insights",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Dynamic Content",
      description: "Personalized content delivery that evolves with user engagement",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "Context Awareness",
      description: "Interfaces that respond to environment, time, and user context",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Adaptive Layouts",
      description: "UI that reshapes itself based on individual user patterns",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      )
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        {/* Neural network lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          
          {/* Animated neural connections */}
          {[...Array(15)].map((_, i) => (
            <motion.line
              key={i}
              x1={`${10 + (i * 6)}%`}
              y1={`${15 + (i * 5)}%`}
              x2={`${20 + (i * 5)}%`}
              y2={`${25 + (i * 4)}%`}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ 
                duration: 3 + Math.random() * 2, 
                repeat: Infinity,
                repeatType: "reverse",
                delay: Math.random() * 2
              }}
            />
          ))}
        </svg>
        
        {/* Floating data particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-30"
            style={{
              background: `radial-gradient(circle, rgba(0, 255, 255, 0.8), transparent)`,
              width: `${Math.random() * 15 + 5}px`,
              height: `${Math.random() * 15 + 5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, mousePosition.x * 30, 0],
              y: [0, mousePosition.y * 30, 0],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 2,
            }}
          />
        ))}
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
                    className="text-4xl md:text-5xl font-orbitron font-bold mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">
                      AI-Powered
                    </span> Personalization
                  </motion.h1>
                  
                  <motion.p 
                    className="text-xl text-gray-300 mb-8 max-w-2xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    Adaptive interfaces that learn from user behavior to create <span className="text-neon-cyan font-bold glow-text">personalized</span> experiences. Our <span className="text-neon-cyan font-bold glow-text">AI</span> systems continuously analyze interactions, preferences, and patterns to deliver interfaces that evolve with each user. Through machine learning algorithms and behavioral analytics, we craft <span className="text-neon-cyan font-bold glow-text">adaptive</span> designs that anticipate needs and respond intelligently.
                  </motion.p>
                </div>
                
                {/* Features grid */}
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="p-5 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      whileHover={{ 
                        y: -5,
                        boxShadow: '0 10px 25px rgba(0, 255, 255, 0.1)'
                      }}
                    >
                      <div className="flex items-start">
                        <div className="mr-4 mt-1 text-neon-cyan flex-shrink-0">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-neon-cyan mb-2">{feature.title}</h3>
                          <p className="text-gray-400 text-sm">{feature.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
                
                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  <button 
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
                    className="cyber-button-primary text-lg px-8 py-4 inline-block"
                  >
                    Get in touch
                  </button>
                </motion.div>
              </motion.div>
              
              {/* Right side - Visual elements */}
              <motion.div 
                className="relative h-full flex items-center justify-center"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {/* Neural network visualization */}
                <div className="relative w-full h-96 rounded-2xl overflow-hidden border border-neon-cyan/30 bg-gray-900/30 backdrop-blur-sm">
                  {/* Central brain/core */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      width: '80px',
                      height: '80px',
                      background: 'radial-gradient(circle, rgba(0, 255, 255, 0.8), rgba(138, 43, 226, 0.4))',
                      boxShadow: '0 0 30px rgba(0, 255, 255, 0.7)',
                    }}
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Orbiting nodes */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        width: '20px',
                        height: '20px',
                        background: 'rgba(0, 255, 255, 0.6)',
                        boxShadow: '0 0 15px rgba(0, 255, 255, 0.8)',
                        transformOrigin: '0px 100px',
                      }}
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 10 + i * 2,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                  ))}
                  
                  {/* Connecting lines */}
                  <svg className="absolute inset-0 w-full h-full">
                    <defs>
                      <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    
                    {/* Animated connections */}
                    {[...Array(12)].map((_, i) => (
                      <motion.line
                        key={i}
                        x1="50%"
                        y1="50%"
                        x2={`${30 + (i * 5)}%`}
                        y2={`${20 + (i * 6)}%`}
                        stroke="url(#connectionGradient)"
                        strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ 
                          duration: 2 + Math.random() * 2, 
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: Math.random() * 1
                        }}
                      />
                    ))}
                  </svg>
                  
                  {/* Data particles flowing */}
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full"
                      style={{
                        width: '8px',
                        height: '8px',
                        background: 'rgba(138, 43, 226, 0.8)',
                        top: '50%',
                        left: '50%',
                      }}
                      animate={{
                        x: [0, Math.sin(i) * 100],
                        y: [0, Math.cos(i) * 100],
                        opacity: [1, 0],
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm">
          <p>AI-Powered Personalization • Saktrix Creative Agency</p>
        </footer>
      </div>
      
      {/* Custom styles for glow effect */}
      <style>
        {`
        .glow-text {
          text-shadow: 0 0 5px rgba(0, 255, 255, 0.7);
        }
        `}
      </style>
    </div>
  );
};

export default AIPoweredPersonalization;