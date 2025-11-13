import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';

const SeamlessInteractions = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const rippleControls = useAnimation();
  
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

  // Create ripple effect
  const createRipple = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      rippleControls.start({
        scale: [0, 2],
        opacity: [0.7, 0],
        x: x - 50,
        y: y - 50,
        transition: { duration: 0.6 }
      });
    }
  };

  // Highlights data
  const highlights = [
    {
      title: "Gesture Recognition",
      description: "Intuitive touch and motion-based interactions",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
        </svg>
      )
    },
    {
      title: "Haptic Feedback",
      description: "Tactile responses that simulate physical touch",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Fluid Animations",
      description: "Smooth transitions that mirror natural motion",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: "Context Awareness",
      description: "Interfaces that adapt to user context and intent",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: "Intuitive Navigation",
      description: "Effortless pathways that feel natural to users",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )
    }
  ];

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 relative overflow-hidden"
      onClick={createRipple}
    >
      {/* Animated background waves */}
      <div className="absolute inset-0 z-0">
        {/* Gradient waves */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle at ${20 + i * 15}% ${30 + i * 10}%, rgba(0, 255, 255, 0.3), transparent 70%)`,
              }}
              animate={{
                x: [0, mousePosition.x * 20, 0],
                y: [0, mousePosition.y * 20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </div>
        
        {/* Flowing particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              background: `radial-gradient(circle, rgba(138, 43, 226, 0.8), transparent)`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, mousePosition.x * 30, 0],
              y: [0, mousePosition.y * 30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Ripple effect */}
        <motion.div
          className="absolute w-24 h-24 rounded-full bg-neon-cyan/30"
          animate={rippleControls}
        />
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
                    className="text-4xl md:text-5xl font-orbitron font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    Seamless Interactions
                  </motion.h1>
                  
                  <motion.p 
                    className="text-xl text-gray-300 mb-8 max-w-2xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    Intuitive gestures that feel natural and effortless. Our interfaces respond to touch with subtle vibrations and motion cues, creating a tactile connection between user and digital experience. Through carefully crafted animations and haptic feedback, we bridge the gap between the physical and digital worlds, making every interaction feel <span className="text-neon-cyan font-bold">fluid</span>, <span className="text-neon-cyan font-bold">responsive</span>, and emotionally engaging.
                  </motion.p>
                </div>
                
                {/* Highlights grid */}
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  {highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      className="p-5 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300 group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      whileHover={{ 
                        y: -5,
                        boxShadow: '0 10px 25px rgba(0, 255, 255, 0.1)'
                      }}
                    >
                      <div className="flex items-start">
                        <div className="mr-4 mt-1 text-neon-cyan flex-shrink-0 group-hover:text-electric-blue transition-colors duration-300">
                          {highlight.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-neon-cyan mb-2 group-hover:text-electric-blue transition-colors duration-300">{highlight.title}</h3>
                          <p className="text-gray-400 text-sm">{highlight.description}</p>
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
                {/* Interactive touch visualization */}
                <div className="relative w-full h-96 rounded-2xl overflow-hidden border border-neon-cyan/30 bg-gray-900/30 backdrop-blur-sm">
                  {/* Central touch point */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'radial-gradient(circle, rgba(0, 255, 255, 0.8), rgba(138, 43, 226, 0.4))',
                      boxShadow: '0 0 30px rgba(0, 255, 255, 0.7)',
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Ripple circles */}
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-neon-cyan/50"
                      style={{
                        width: `${80 + i * 40}px`,
                        height: `${80 + i * 40}px`,
                      }}
                      animate={{
                        scale: [0, 1],
                        opacity: [0.7, 0],
                      }}
                      transition={{
                        duration: 2 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                  
                  {/* Floating gesture indicators */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-lg"
                      style={{
                        width: '40px',
                        height: '40px',
                        background: 'rgba(138, 43, 226, 0.3)',
                        border: '1px solid rgba(0, 255, 255, 0.5)',
                        top: `${20 + (i * 12)}%`,
                        left: `${15 + (i * 10)}%`,
                        boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
                      }}
                      animate={{
                        x: [0, mousePosition.x * 20, 0],
                        y: [0, mousePosition.y * 20, 0],
                        rotate: [0, 10, 0],
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                  
                  {/* Haptic feedback visualization */}
                  <motion.div
                    className="absolute bottom-10 right-10 w-16 h-16 rounded-full bg-neon-cyan/20 flex items-center justify-center"
                    whileHover={{ 
                      scale: 1.2,
                      boxShadow: '0 0 20px rgba(0, 255, 255, 0.8)'
                    }}
                    whileTap={{ 
                      scale: 0.9,
                      boxShadow: '0 0 30px rgba(0, 255, 255, 1)'
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm">
          <p>Seamless Interactions • Saktrix Creative Agency</p>
        </footer>
      </div>
    </div>
  );
};

export default SeamlessInteractions;