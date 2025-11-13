import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const UIDesign = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTrendsFlipped, setIsTrendsFlipped] = useState(false);
  
  // Define UX/UI principles data
  const uxPrinciples = [
    {
      title: "User Centered",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: "from-cyan-400 to-blue-500"
    },
    {
      title: "Simplicity",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      color: "from-purple-400 to-pink-500"
    },
    {
      title: "Consistency",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      color: "from-green-400 to-teal-500"
    },
    {
      title: "Accessibility",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "Feedback",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      color: "from-red-400 to-pink-500"
    }
  ];

  // Define Evolving Trends data
  const evolvingTrends = [
    {
      title: "AI Personalization",
      description: "Adaptive interfaces that learn from user behavior",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      color: "from-purple-400 to-pink-500"
    },
    {
      title: "Immersive Tech",
      description: "AR/VR experiences that blend digital and physical worlds",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      ),
      color: "from-cyan-400 to-blue-500"
    },
    {
      title: "Voice & Gesture",
      description: "Natural interfaces that go beyond touch and click",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      ),
      color: "from-green-400 to-teal-500"
    },
    {
      title: "Sustainability",
      description: "Eco-friendly design for a greener digital future",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      color: "from-yellow-400 to-orange-500"
    }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: "url('https://user-gen-media-assets.s3.amazonaws.com/seedream_images/bf45dc97-5893-47ab-af57-1dbe8dbf03b8.png')",
        fontFamily: "'Montserrat', sans-serif",
        color: '#fff'
      }}
    >
      <div className="min-h-screen bg-black bg-opacity-70">
        {/* Back button */}
        <motion.div 
          className="container mx-auto px-6 py-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center text-neon-cyan hover:text-electric-blue transition-colors duration-300 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Home
          </Link>
        </motion.div>

        <div className="container mx-auto px-6 py-12 flex flex-col items-center">
          <motion.h1 
            className="heading-xl text-center"
            style={{ 
              fontFamily: "'Orbitron', sans-serif",
              letterSpacing: '2px',
              textShadow: '0 4px 24px #04f4f4, 0 1px 2px #440088'
            }}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ 
              textShadow: [
                '0 4px 24px #04f4f4, 0 1px 2px #440088',
                '0 4px 30px #04f4f4, 0 1px 5px #440088',
                '0 4px 24px #04f4f4, 0 1px 2px #440088'
              ]
            }}
            viewport={{ once: false }}
            transition={{
              duration: 0.8,
              y: { duration: 0.8 },
              textShadow: {
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse"
              }
            }}
          >
            Futuristic UI / UX Experience
          </motion.h1>
          
          {/* Flipper Box for Principles */}
          <div className="relative mb-6">
            <motion.div 
              className="relative w-80 h-56 perspective-1200 cursor-pointer"
              style={{ 
                transformStyle: 'preserve-3d',
              }}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* Front Face */}
              <motion.div 
                className="absolute w-full h-full rounded-3xl backdrop-filter backdrop-blur-lg border border-opacity-30 flex flex-col items-center justify-center p-6"
                style={{ 
                  background: 'rgba(15, 23, 42, 0.45)',
                  borderColor: 'rgba(100, 200, 255, 0.3)',
                  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  zIndex: isFlipped ? -1 : 10
                }}
                animate={{
                  background: [
                    'rgba(15, 23, 42, 0.45)',
                    'rgba(25, 33, 62, 0.75)',
                    'rgba(15, 23, 42, 0.45)'
                  ],
                  boxShadow: [
                    '0 8px 32px rgba(31, 38, 135, 0.37)',
                    '0 12px 40px rgba(31, 38, 135, 0.5), 0 0 30px rgba(0, 255, 231, 0.6)',
                    '0 8px 32px rgba(31, 38, 135, 0.37)'
                  ]
                }}
                transition={{
                  background: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  },
                  boxShadow: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }
                }}
              >
                {/* Glowing icon placeholder */}
                <motion.div 
                  className="w-16 h-16 mb-4 rounded-full flex items-center justify-center"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 255, 231, 0.4) 0%, rgba(15, 23, 42, 0.2) 70%)',
                    boxShadow: '0 0 15px rgba(0, 255, 231, 0.6)'
                  }}
                  animate={{
                    boxShadow: [
                      '0 0 15px rgba(0, 255, 231, 0.6)',
                      '0 0 30px rgba(0, 255, 231, 1)',
                      '0 0 20px rgba(0, 255, 231, 0.8)'
                    ],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.div>
                
                {/* Bold text with glow effect */}
                <motion.h3 
                  className="text-2xl font-bold text-center"
                  style={{
                    color: '#ffffff',
                    textShadow: '0 0 10px rgba(0, 255, 231, 0.8)',
                    fontFamily: "'Orbitron', sans-serif",
                    letterSpacing: '1px'
                  }}
                  animate={{
                    textShadow: [
                      '0 0 10px rgba(0, 255, 231, 0.8)',
                      '0 0 25px rgba(0, 255, 231, 1)',
                      '0 0 15px rgba(0, 255, 231, 0.9)'
                    ],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  Discover UX/UI Magic!
                </motion.h3>
                
                {/* Subtle gradient line */}
                <motion.div 
                  className="w-24 h-1 mt-4 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, rgba(0, 255, 231, 0.4), rgba(100, 200, 255, 0.4))'
                  }}
                  animate={{
                    background: [
                      'linear-gradient(90deg, rgba(0, 255, 231, 0.4), rgba(100, 200, 255, 0.4))',
                      'linear-gradient(90deg, rgba(0, 255, 231, 0.8), rgba(100, 200, 255, 0.8))',
                      'linear-gradient(90deg, rgba(0, 255, 231, 0.4), rgba(100, 200, 255, 0.4))'
                    ],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                ></motion.div>
              </motion.div>
              
              {/* Back Face - UX/UI Principles Infographic */}
              <motion.div 
                className="absolute w-full h-full rounded-3xl backdrop-filter backdrop-blur-lg border border-opacity-30 p-4"
                style={{ 
                  background: 'rgba(15, 23, 42, 0.65)',
                  borderColor: 'rgba(150, 100, 255, 0.4)',
                  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  zIndex: isFlipped ? 10 : -1
                }}
                animate={{
                  background: [
                    'rgba(15, 23, 42, 0.65)',
                    'rgba(25, 33, 62, 0.85)',
                    'rgba(15, 23, 42, 0.65)'
                  ],
                  boxShadow: [
                    '0 8px 32px rgba(31, 38, 135, 0.37)',
                    '0 12px 40px rgba(31, 38, 135, 0.5), 0 0 35px rgba(150, 100, 255, 0.7)',
                    '0 8px 32px rgba(31, 38, 135, 0.37)'
                  ]
                }}
                transition={{
                  background: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  },
                  boxShadow: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }
                }}
              >
                {/* Header with animation */}
                <motion.div className="text-center mb-3"
                  animate={{
                    textShadow: [
                      '0 0 4px rgba(100, 200, 255, 0.5)',
                      '0 0 15px rgba(100, 200, 255, 1)',
                      '0 0 4px rgba(100, 200, 255, 0.5)'
                    ],
                    scale: [1, 1.03, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <h3 className="text-lg font-bold" style={{ color: '#a0e0ff' }}>
                    UX/UI Principles
                  </h3>
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-1"></div>
                </motion.div>
                
                {/* Principles Grid with animations */}
                <div className="grid grid-cols-2 gap-3 h-[calc(100%-2rem)]">
                  {uxPrinciples.map((principle, index) => (
                    <motion.div
                      key={index}
                      className="rounded-lg p-3 flex flex-col items-center justify-center text-center"
                      style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        border: '1px solid rgba(100, 200, 255, 0.4)'
                      }}
                      whileHover={{ 
                        background: `linear-gradient(135deg, rgba(100, 200, 255, 0.5), rgba(150, 100, 255, 0.5))`,
                        scale: 1.05,
                        boxShadow: '0 0 20px rgba(100, 200, 255, 0.8)',
                        transition: { duration: 0.2 }
                      }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        boxShadow: [
                          '0 0 5px rgba(100, 200, 255, 0.5)',
                          '0 0 20px rgba(100, 200, 255, 1)',
                          '0 0 5px rgba(100, 200, 255, 0.5)'
                        ],
                        scale: [1, 1.03, 1]
                      }}
                      transition={{ 
                        delay: index * 0.1,
                        boxShadow: {
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.2
                        }
                      }}
                    >
                      <motion.div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${principle.color} mb-2`}
                        animate={{
                          boxShadow: [
                            '0 0 8px rgba(100, 200, 255, 0.7)',
                            '0 0 25px rgba(100, 200, 255, 1)',
                            '0 0 8px rgba(100, 200, 255, 0.7)'
                          ],
                          scale: [1, 1.15, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.2
                        }}
                      >
                        <div className="text-white" style={{ transform: 'scale(1.2)' }}>
                          {principle.icon}
                        </div>
                      </motion.div>
                      <motion.div 
                        className="text-sm font-bold" 
                        style={{ color: '#ffffff', textShadow: '0 0 4px rgba(255, 255, 255, 0.7)' }}
                        whileHover={{
                          textShadow: '0 0 10px rgba(255, 255, 255, 1)',
                          transition: { duration: 0.2 }
                        }}
                        animate={{
                          textShadow: [
                            '0 0 4px rgba(255, 255, 255, 0.7)',
                            '0 0 12px rgba(255, 255, 255, 1)',
                            '0 0 4px rgba(255, 255, 255, 0.7)'
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.3
                        }}
                      >
                        {principle.title}
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Flipper Box for Evolving Trends */}
          <div className="relative mb-8">
            <motion.div 
              className="relative w-80 h-56 perspective-1200 cursor-pointer"
              style={{ 
                transformStyle: 'preserve-3d',
              }}
              animate={{ rotateY: isTrendsFlipped ? 180 : 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              onClick={() => setIsTrendsFlipped(!isTrendsFlipped)}
            >
              {/* Front Face */}
              <motion.div 
                className="absolute w-full h-full rounded-3xl backdrop-filter backdrop-blur-lg border border-opacity-30 flex flex-col items-center justify-center p-6"
                style={{ 
                  background: 'rgba(15, 23, 42, 0.45)',
                  borderColor: 'rgba(100, 200, 255, 0.3)',
                  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  zIndex: isTrendsFlipped ? -1 : 10
                }}
                animate={{
                  background: [
                    'rgba(15, 23, 42, 0.45)',
                    'rgba(25, 33, 62, 0.75)',
                    'rgba(15, 23, 42, 0.45)'
                  ],
                  boxShadow: [
                    '0 8px 32px rgba(31, 38, 135, 0.37)',
                    '0 12px 40px rgba(31, 38, 135, 0.5), 0 0 30px rgba(0, 255, 231, 0.6)',
                    '0 8px 32px rgba(31, 38, 135, 0.37)'
                  ]
                }}
                transition={{
                  background: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  },
                  boxShadow: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }
                }}
              >
                {/* Glowing icon placeholder */}
                <motion.div 
                  className="w-16 h-16 mb-4 rounded-full flex items-center justify-center"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 255, 231, 0.4) 0%, rgba(15, 23, 42, 0.2) 70%)',
                    boxShadow: '0 0 15px rgba(0, 255, 231, 0.6)'
                  }}
                  animate={{
                    boxShadow: [
                      '0 0 15px rgba(0, 255, 231, 0.6)',
                      '0 0 30px rgba(0, 255, 231, 1)',
                      '0 0 20px rgba(0, 255, 231, 0.8)'
                    ],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293a1 1 0 00-1.414 0l-1 1a1 1 0 000 1.414l1.586 1.586a1 1 0 001.414 0l1-1a1 1 0 000-1.414L3.707 3.293zm14-.002a1 1 0 00-1.414 0l-1.586 1.586a1 1 0 000 1.414l1 1a1 1 0 001.414 0l1.586-1.586a1 1 0 000-1.414l-1-1z" clipRule="evenodd" />
                  </svg>
                </motion.div>
                
                {/* Bold text with glow effect */}
                <motion.h3 
                  className="text-2xl font-bold text-center"
                  style={{
                    color: '#ffffff',
                    textShadow: '0 0 10px rgba(0, 255, 231, 0.8)',
                    fontFamily: "'Orbitron', sans-serif",
                    letterSpacing: '1px'
                  }}
                  animate={{
                    textShadow: [
                      '0 0 10px rgba(0, 255, 231, 0.8)',
                      '0 0 25px rgba(0, 255, 231, 1)',
                      '0 0 15px rgba(0, 255, 231, 0.9)'
                    ],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  Evolving Trends
                </motion.h3>
                
                {/* Subtle gradient line */}
                <motion.div 
                  className="w-24 h-1 mt-4 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, rgba(0, 255, 231, 0.4), rgba(100, 200, 255, 0.4))'
                  }}
                  animate={{
                    background: [
                      'linear-gradient(90deg, rgba(0, 255, 231, 0.4), rgba(100, 200, 255, 0.4))',
                      'linear-gradient(90deg, rgba(0, 255, 231, 0.8), rgba(100, 200, 255, 0.8))',
                      'linear-gradient(90deg, rgba(0, 255, 231, 0.4), rgba(100, 200, 255, 0.4))'
                    ],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                ></motion.div>
              </motion.div>
              
              {/* Back Face - Evolving Trends Infographic */}
              <motion.div 
                className="absolute w-full h-full rounded-3xl backdrop-filter backdrop-blur-lg border border-opacity-30 p-4"
                style={{ 
                  background: 'rgba(15, 23, 42, 0.65)',
                  borderColor: 'rgba(150, 100, 255, 0.4)',
                  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  zIndex: isTrendsFlipped ? 10 : -1
                }}
                animate={{
                  background: [
                    'rgba(15, 23, 42, 0.65)',
                    'rgba(25, 33, 62, 0.85)',
                    'rgba(15, 23, 42, 0.65)'
                  ],
                  boxShadow: [
                    '0 8px 32px rgba(31, 38, 135, 0.37)',
                    '0 12px 40px rgba(31, 38, 135, 0.5), 0 0 35px rgba(150, 100, 255, 0.7)',
                    '0 8px 32px rgba(31, 38, 135, 0.37)'
                  ]
                }}
                transition={{
                  background: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  },
                  boxShadow: {
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }
                }}
              >
                {/* Header with animation */}
                <motion.div className="text-center mb-3"
                  animate={{
                    textShadow: [
                      '0 0 4px rgba(100, 200, 255, 0.5)',
                      '0 0 15px rgba(100, 200, 255, 1)',
                      '0 0 4px rgba(100, 200, 255, 0.5)'
                    ],
                    scale: [1, 1.03, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <h3 className="text-lg font-bold" style={{ color: '#a0e0ff' }}>
                    Future-Readiness
                  </h3>
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-1"></div>
                </motion.div>
                
                {/* Trends Grid with animations */}
                <div className="grid grid-cols-2 gap-3 h-[calc(100%-2rem)]">
                  {evolvingTrends.map((trend, index) => (
                    <motion.div
                      key={index}
                      className="rounded-lg p-3 flex flex-col items-center justify-center text-center"
                      style={{
                        background: 'rgba(30, 41, 59, 0.6)',
                        border: '1px solid rgba(100, 200, 255, 0.4)'
                      }}
                      whileHover={{ 
                        background: `linear-gradient(135deg, rgba(100, 200, 255, 0.5), rgba(150, 100, 255, 0.5))`,
                        scale: 1.05,
                        boxShadow: '0 0 20px rgba(100, 200, 255, 0.8)',
                        transition: { duration: 0.2 }
                      }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        boxShadow: [
                          '0 0 5px rgba(100, 200, 255, 0.5)',
                          '0 0 20px rgba(100, 200, 255, 1)',
                          '0 0 5px rgba(100, 200, 255, 0.5)'
                        ],
                        scale: [1, 1.03, 1]
                      }}
                      transition={{ 
                        delay: index * 0.1,
                        boxShadow: {
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.2
                        }
                      }}
                    >
                      <motion.div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${trend.color} mb-2`}
                        animate={{
                          boxShadow: [
                            '0 0 8px rgba(100, 200, 255, 0.7)',
                            '0 0 25px rgba(100, 200, 255, 1)',
                            '0 0 8px rgba(100, 200, 255, 0.7)'
                          ],
                          scale: [1, 1.15, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.2
                        }}
                      >
                        <div className="text-white" style={{ transform: 'scale(1.2)' }}>
                          {trend.icon}
                        </div>
                      </motion.div>
                      <motion.div 
                        className="text-sm font-bold" 
                        style={{ color: '#ffffff', textShadow: '0 0 4px rgba(255, 255, 255, 0.7)' }}
                        whileHover={{
                          textShadow: '0 0 10px rgba(255, 255, 255, 1)',
                          transition: { duration: 0.2 }
                        }}
                        animate={{
                          textShadow: [
                            '0 0 4px rgba(255, 255, 255, 0.7)',
                            '0 0 12px rgba(255, 255, 255, 1)',
                            '0 0 4px rgba(255, 255, 255, 0.7)'
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.3
                        }}
                      >
                        {trend.title}
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Additional Content Section */}
          <motion.div 
            className="w-full max-w-4xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-black bg-opacity-50 rounded-3xl p-8 backdrop-filter backdrop-blur-lg border border-neon-cyan/30">
              <h2 className="text-2xl font-bold mb-6 text-neon-cyan" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                The Magic of Modern UI/UX
              </h2>
              <p className="mb-6 text-gray-300">
                In the digital realm of 2025, UI/UX design transcends mere aesthetics. It's about crafting immersive experiences that blend cutting-edge technology with human-centered design principles. Our approach combines:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <div className="mr-4 mt-1 text-neon-cyan">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Immersive 3D Interfaces</h3>
                    <p className="text-gray-400">Spatial design elements that create depth and engagement, making digital experiences feel tangible.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 mt-1 text-neon-cyan">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">AI-Powered Personalization</h3>
                    <p className="text-gray-400">Adaptive interfaces that learn from user behavior to deliver customized experiences.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 mt-1 text-neon-cyan">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Seamless Interactions</h3>
                    <p className="text-gray-400">Intuitive gestures, voice commands, and haptic feedback that feel natural and effortless.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 mt-1 text-neon-cyan">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Ethical Design</h3>
                    <p className="text-gray-400">Creating experiences that respect user privacy and promote digital wellbeing.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Link 
                  to="/ui-design-details"
                  className="inline-block cyber-button-primary mr-4"
                >
                  Explore UX/UI Principles in Depth
                </Link>
                <Link 
                  to="/ui-ux-magic"
                  className="inline-block cyber-button-primary"
                >
                  Experience the Magic
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.footer 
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div 
            className="mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            Designed with <span style={{ color: '#45f5ff' }}>futuristic vision</span> & powered by UI/UX principles
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <Link to="/" className="mx-4 text-cyan-300 hover:text-cyan-100 transition-colors duration-300 font-bold">Home</Link>
            <a href="#contact" className="mx-4 text-cyan-300 hover:text-cyan-100 transition-colors duration-300 font-bold">Contact</a>
          </motion.div>
        </motion.footer>
      </div>

      <style>
        {`
        .perspective-1200 {
          perspective: 1200px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        `}
      </style>
    </div>
  );
};

export default UIDesign;