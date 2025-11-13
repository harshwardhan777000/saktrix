import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const UIUXMagic = () => {
  const [activeDemo, setActiveDemo] = useState(0);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number}>>([]);

  // Create floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1
    }));
    setParticles(newParticles);
  }, []);

  // Demo data
  const demos = [
    {
      title: "Immersive 3D Interfaces",
      description: "Spatial design elements that create depth and engagement",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12h6v10" />
        </svg>
      )
    },
    {
      title: "AI-Powered Personalization",
      description: "Adaptive interfaces that learn from user behavior",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: "Seamless Interactions",
      description: "Intuitive gestures and haptic feedback",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      )
    }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative overflow-hidden"
      style={{ 
        backgroundImage: "url('https://user-gen-media-assets.s3.amazonaws.com/seedream_images/bf45dc97-5893-47ab-af57-1dbe8dbf03b8.png')",
        fontFamily: "'Montserrat', sans-serif",
        color: '#fff'
      }}
    >
      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-neon-cyan opacity-20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="min-h-screen bg-black bg-opacity-70">
        {/* Back button */}
        <div className="container mx-auto px-6 py-8">
          <Link 
            to="/ui-design" 
            className="inline-flex items-center text-neon-cyan hover:text-electric-blue transition-colors duration-300 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to UI/UX Design
          </Link>
        </div>

        <div className="container mx-auto px-6 py-12">
          {/* Animated heading */}
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6 text-center"
            style={{ 
              fontFamily: "'Orbitron', sans-serif",
              letterSpacing: '2px',
              textShadow: '0 4px 24px #04f4f4, 0 1px 2px #440088'
            }}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8,
              opacity: { duration: 1 },
              y: { duration: 0.8, ease: "easeOut" }
            }}
            whileInView={{ 
              textShadow: [
                '0 4px 24px #04f4f4, 0 1px 2px #440088',
                '0 4px 30px #04f4f4, 0 1px 5px #440088',
                '0 4px 24px #04f4f4, 0 1px 2px #440088'
              ]
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            The Magic of UI/UX
          </motion.h1>
          
          <motion.p 
            className="text-xl max-w-3xl mx-auto text-center mb-16 text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover the cutting-edge principles and techniques that make digital experiences truly magical
          </motion.p>

          <div className="max-w-6xl mx-auto">
            {/* Interactive Demo Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
              <motion.div 
                className="bg-black bg-opacity-50 rounded-3xl p-8 backdrop-filter backdrop-blur-lg border border-neon-cyan/30"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="text-2xl font-bold mb-6 text-neon-cyan" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  Interactive Showcase
                </h2>
                
                <div className="space-y-6">
                  {demos.map((demo, index) => (
                    <motion.div
                      key={index}
                      className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                        activeDemo === index 
                          ? 'bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan' 
                          : 'bg-gray-900/50 hover:bg-gray-800/50'
                      }`}
                      onClick={() => setActiveDemo(index)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start">
                        <div className="mr-4 mt-1 text-neon-cyan">
                          {demo.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg mb-2">{demo.title}</h3>
                          <p className="text-gray-400">{demo.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-black bg-opacity-50 rounded-3xl p-8 backdrop-filter backdrop-blur-lg border border-neon-cyan/30 flex items-center justify-center"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="text-center">
                  <div className="mb-6">
                    <div className="inline-block p-6 rounded-2xl bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan">
                      {demos[activeDemo].icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-neon-cyan">{demos[activeDemo].title}</h3>
                  <p className="text-gray-300 max-w-md">{demos[activeDemo].description}</p>
                  
                  {activeDemo === 0 ? (
                    <Link to="/immersive-3d-interfaces">
                      <motion.div 
                        className="mt-8 inline-block px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-bold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Try It Out
                      </motion.div>
                    </Link>
                  ) : activeDemo === 1 ? (
                    <Link to="/ai-powered-personalization">
                      <motion.div 
                        className="mt-8 inline-block px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-bold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Try It Out
                      </motion.div>
                    </Link>
                  ) : activeDemo === 2 ? (
                    <Link to="/seamless-interactions">
                      <motion.div 
                        className="mt-8 inline-block px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-bold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Try It Out
                      </motion.div>
                    </Link>
                  ) : (
                    <motion.div 
                      className="mt-8 inline-block px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-bold"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Try It Out
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
            
            {/* Principles Section */}
            <div className="bg-black bg-opacity-50 rounded-3xl p-8 mb-16 backdrop-filter backdrop-blur-lg border border-neon-cyan/30">
              <motion.h2 
                className="text-3xl font-bold mb-12 text-center text-neon-cyan"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Core Principles of Magical UX
              </motion.h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Emotional Connection",
                    description: "Designs that evoke positive emotions and create lasting memories",
                    color: "from-cyan-500 to-blue-500"
                  },
                  {
                    title: "Intuitive Flow",
                    description: "Seamless journeys that feel natural and effortless",
                    color: "from-purple-500 to-pink-500"
                  },
                  {
                    title: "Meaningful Animation",
                    description: "Motion that guides attention and provides feedback",
                    color: "from-green-500 to-teal-500"
                  }
                ].map((principle, index) => (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-br rounded-2xl p-6 text-center"
                    style={{ 
                      background: `linear-gradient(135deg, rgba(100, 200, 255, 0.1), rgba(150, 100, 255, 0.1))`,
                      border: '1px solid rgba(100, 200, 255, 0.3)'
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      y: -10,
                      boxShadow: '0 10px 25px rgba(100, 200, 255, 0.3)',
                      transition: { duration: 0.3 }
                    }}
                  >
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 bg-gradient-to-br ${principle.color}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4">{principle.title}</h3>
                    <p className="text-gray-300">{principle.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Call to Action */}
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button 
                className="cyber-button-primary text-lg px-8 py-4 mb-8"
                onClick={() => {
                  // Scroll to the contact section on the home page
                  window.location.href = '/#contact';
                }}
              >
                Start Now
              </button>
              <h2 className="text-3xl font-bold mb-6 text-neon-cyan" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Ready to Create Magic?
              </h2>
              <p className="text-xl max-w-2xl mx-auto mb-8 text-gray-300">
                Explore our comprehensive guide to UX/UI principles and transform your digital experiences
              </p>
              <Link 
                to="/ui-design-details"
                className="inline-block cyber-button-primary text-lg px-8 py-4 mr-4"
              >
                Dive Into UX/UI Principles
              </Link>
              <Link 
                to="/ui-design"
                className="inline-block cyber-button-primary text-lg px-8 py-4"
              >
                Back to UI/UX Design
              </Link>
            </motion.div>
          </div>
        </div>

        <footer 
          className="w-full text-center py-7 mt-auto"
          style={{ 
            background: 'rgba(10,34,64,0.90)',
            color: '#bafaf3',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '1.1rem',
            letterSpacing: '2px',
            borderTop: '2px solid #16F2D4',
            boxShadow: '0 -2px 16px #05f0d3'
          }}
        >
          <div className="mb-2">Designed with <span style={{ color: '#45f5ff' }}>futuristic vision</span> & powered by UI/UX principles</div>
          <div>
            <a href="#" className="mx-4 text-cyan-300 hover:text-cyan-100 transition-colors duration-300 font-bold">Home</a>
            <a href="#" className="mx-4 text-cyan-300 hover:text-cyan-100 transition-colors duration-300 font-bold">Gallery</a>
            <a href="#" className="mx-4 text-cyan-300 hover:text-cyan-100 transition-colors duration-300 font-bold">Contact</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default UIUXMagic;