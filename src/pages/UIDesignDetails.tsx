import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const UIDesignDetails = () => {
  // State for flipper boxes
  const [flippedSections, setFlippedSections] = useState({
    keyPrinciples: false,
    evolvingTrends: false,
    designingDelight: false
  });

  // State for animation
  const [isVisible, setIsVisible] = useState(false);

  // Trigger animation on component mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Function to toggle flip state
  const toggleFlip = (section: string) => {
    setFlippedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof flippedSections]
    }));
  };

  // Key Principles data
  const keyPrinciples = [
    "Clarity and simplicity are vital, reducing cognitive load and making interactions straightforward for everyone.",
    "Consistency in layout, color, typography, and interaction patterns builds a familiar and stable environment for users.",
    "A strong visual hierarchy guides users' attention, prioritizing information so tasks are logically sequenced and easy to accomplish.",
    "Feedback mechanisms like visual cues or subtle animations help users understand the outcome of their actions, ensuring clarity and confidence during navigation.",
    "Accessibility ensures interfaces are usable by all, including people with disabilities, through readable fonts, high contrast, and compatibility with assistive technologies.",
    "Responsive design adapts layouts and experiences fluidly across devices and screen sizes."
  ];

  // Evolving Trends data
  const evolvingTrends = [
    "Personalization powered by AI tools is redefining app and web interfaces, allowing experiences to adapt in real time to individual users' needs and behaviors.",
    "Immersive technologies such as Augmented Reality (AR) and Virtual Reality (VR) are gaining ground, challenging designers to create 3D spatial interactions that are natural and engaging.",
    "Inclusive design remains a priority, ensuring digital spaces are welcoming and functional for all people, regardless of ability or circumstance.",
    "Voice and gesture-based interfaces are increasingly common, reducing reliance on conventional buttons and text inputs for many scenarios.",
    "Speed, performance, and sustainability are being emphasized as users expect fast, resource-light, and ecologically mindful experiences."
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
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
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
            UX/UI Design Principles
          </motion.h1>
          
          <div className="max-w-4xl mx-auto bg-black bg-opacity-50 rounded-3xl p-8 mb-16 backdrop-filter backdrop-blur-lg border border-neon-cyan/30">
            <motion.p 
              className="font-bold mb-8 text-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              UX/UI design for app and web experiences centers on creating digital products that are visually appealing, intuitive, and highly functional for users. The process involves deeply understanding user needs, establishing clear structures, and continuously iterating based on real feedback to ensure a delightful, accessible, and efficient experience across devices and contexts.
            </motion.p>
            
            {/* Flipper Box for Key Principles */}
            <motion.div 
              className="w-full h-64 perspective-1200 mb-16 rounded-3xl shadow-2xl cursor-pointer transition-all duration-300 hover:shadow-[0_2px_64px_0_#00ffe7]"
              style={{ 
                background: 'rgba(255,255,255, 0.1)',
                boxShadow: '0 8px 32px 0 rgba(31,38,135,0.37)'
              }}
              onClick={() => toggleFlip('keyPrinciples')}
              whileHover={{ 
                y: -10,
                boxShadow: '0 12px 40px 0 rgba(31,38,135,0.5)',
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div 
                className="w-full h-full transition-transform duration-700 preserve-3d relative rounded-3xl"
                style={{ 
                  transformStyle: 'preserve-3d',
                  transform: flippedSections.keyPrinciples ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
              >
                {/* Front of Key Principles Flipper */}
                <motion.div 
                  className="absolute w-full h-full rounded-3xl backface-hidden flex items-center justify-center"
                  style={{ 
                    background: 'rgba(8,24,48, 0.62)',
                    boxShadow: '0 2px 10px #00ffe7 inset',
                    color: '#ffffff',
                    fontSize: '1.4rem',
                    fontWeight: 'bold',
                    letterSpacing: '1px'
                  }}
                  initial={false}
                  animate={{ 
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ 
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }}
                >
                  Key Principles of UX/UI Design
                </motion.div>
                
                {/* Back of Key Principles Flipper */}
                <motion.div 
                  className="absolute w-full h-full rounded-3xl backface-hidden p-6 overflow-y-auto"
                  style={{ 
                    background: 'linear-gradient(135deg, #2dffb6 20%, #07b0ff 100%)',
                    transform: 'rotateY(180deg)',
                    fontSize: '1.1rem',
                    color: '#161A26',
                    boxShadow: '0 0 24px #49fae3'
                  }}
                  initial={false}
                  animate={{ 
                    opacity: [0, 1],
                  }}
                  transition={{ 
                    opacity: { duration: 0.5 }
                  }}
                >
                  <h3 className="font-bold text-xl mb-4">Key Principles of UX/UI Design</h3>
                  <ul className="text-left list-disc pl-5 space-y-2">
                    {keyPrinciples.map((principle, index) => (
                      <motion.li
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        {principle}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Flipper Box for Evolving Trends */}
            <motion.div 
              className="w-full h-64 perspective-1200 mb-16 rounded-3xl shadow-2xl cursor-pointer transition-all duration-300 hover:shadow-[0_2px_64px_0_#00ffe7]"
              style={{ 
                background: 'rgba(255,255,255, 0.1)',
                boxShadow: '0 8px 32px 0 rgba(31,38,135,0.37)'
              }}
              onClick={() => toggleFlip('evolvingTrends')}
              whileHover={{ 
                y: -10,
                boxShadow: '0 12px 40px 0 rgba(31,38,135,0.5)',
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div 
                className="w-full h-full transition-transform duration-700 preserve-3d relative rounded-3xl"
                style={{ 
                  transformStyle: 'preserve-3d',
                  transform: flippedSections.evolvingTrends ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
              >
                {/* Front of Evolving Trends Flipper */}
                <motion.div 
                  className="absolute w-full h-full rounded-3xl backface-hidden flex items-center justify-center"
                  style={{ 
                    background: 'rgba(8,24,48, 0.62)',
                    boxShadow: '0 2px 10px #00ffe7 inset',
                    color: '#ffffff',
                    fontSize: '1.4rem',
                    fontWeight: 'bold',
                    letterSpacing: '1px'
                  }}
                  initial={false}
                  animate={{ 
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ 
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }}
                >
                  Evolving Trends and Future-Readiness
                </motion.div>
                
                {/* Back of Evolving Trends Flipper */}
                <motion.div 
                  className="absolute w-full h-full rounded-3xl backface-hidden p-6 overflow-y-auto"
                  style={{ 
                    background: 'linear-gradient(135deg, #2dffb6 20%, #07b0ff 100%)',
                    transform: 'rotateY(180deg)',
                    fontSize: '1.1rem',
                    color: '#161A26',
                    boxShadow: '0 0 24px #49fae3'
                  }}
                  initial={false}
                  animate={{ 
                    opacity: [0, 1],
                  }}
                  transition={{ 
                    opacity: { duration: 0.5 }
                  }}
                >
                  <h3 className="font-bold text-xl mb-4">Evolving Trends and Future-Readiness</h3>
                  <ul className="text-left list-disc pl-5 space-y-2">
                    {evolvingTrends.map((trend, index) => (
                      <motion.li
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        {trend}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Flipper Box for Designing for Delight */}
            <motion.div 
              className="w-full h-64 perspective-1200 mb-16 rounded-3xl shadow-2xl cursor-pointer transition-all duration-300 hover:shadow-[0_2px_64px_0_#00ffe7]"
              style={{ 
                background: 'rgba(255,255,255, 0.1)',
                boxShadow: '0 8px 32px 0 rgba(31,38,135,0.37)'
              }}
              onClick={() => toggleFlip('designingDelight')}
              whileHover={{ 
                y: -10,
                boxShadow: '0 12px 40px 0 rgba(31,38,135,0.5)',
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div 
                className="w-full h-full transition-transform duration-700 preserve-3d relative rounded-3xl"
                style={{ 
                  transformStyle: 'preserve-3d',
                  transform: flippedSections.designingDelight ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
              >
                {/* Front of Designing for Delight Flipper */}
                <motion.div 
                  className="absolute w-full h-full rounded-3xl backface-hidden flex items-center justify-center"
                  style={{ 
                    background: 'rgba(8,24,48, 0.62)',
                    boxShadow: '0 2px 10px #00ffe7 inset',
                    color: '#ffffff',
                    fontSize: '1.4rem',
                    fontWeight: 'bold',
                    letterSpacing: '1px'
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: 1,
                    boxShadow: [
                      '0 2px 10px #00ffe7 inset',
                      '0 2px 20px #00ffe7 inset',
                      '0 2px 10px #00ffe7 inset'
                    ]
                  }}
                  transition={{ 
                    opacity: { duration: 0.5 },
                    boxShadow: {
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: '0 4px 20px #00ffe7',
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.h3
                    initial={{ y: 20 }}
                    animate={{ 
                      y: 0,
                      textShadow: [
                        '0 0 5px #00ffe7',
                        '0 0 15px #00ffe7',
                        '0 0 5px #00ffe7'
                      ]
                    }}
                    transition={{ 
                      y: { duration: 0.5 },
                      textShadow: {
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }
                    }}
                  >
                    Designing for Delight
                  </motion.h3>
                </motion.div>
                
                {/* Back of Designing for Delight Flipper */}
                <motion.div 
                  className="absolute w-full h-full rounded-3xl backface-hidden p-6 overflow-y-auto"
                  style={{ 
                    background: 'linear-gradient(135deg, #2dffb6 20%, #07b0ff 100%)',
                    transform: 'rotateY(180deg)',
                    fontSize: '1.1rem',
                    color: '#161A26',
                    boxShadow: '0 0 24px #49fae3'
                  }}
                  initial={false}
                  animate={{ 
                    opacity: [0, 1],
                    background: [
                      'linear-gradient(135deg, #2dffb6 20%, #07b0ff 100%)',
                      'linear-gradient(135deg, #07b0ff 20%, #2dffb6 100%)',
                      'linear-gradient(135deg, #2dffb6 20%, #07b0ff 100%)'
                    ]
                  }}
                  transition={{ 
                    opacity: { duration: 0.5 },
                    background: {
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }}
                >
                  <motion.h3 
                    className="font-bold text-xl mb-4"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ 
                      x: 0,
                      opacity: 1,
                      color: ['#161A26', '#0d0f1a', '#161A26']
                    }}
                    transition={{ 
                      x: { duration: 0.5 },
                      opacity: { duration: 0.5 },
                      color: {
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }
                    }}
                  >
                    Designing for Delight
                  </motion.h3>
                  <motion.p
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    A modern UX/UI journey blends function and beauty, using color psychology, micro-interactions, meaningful motion, and strategic whitespace to evoke emotion, delight users, and support brand identity without sacrificing clarity or usability.
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.h2 
              className="font-bold text-2xl mt-12 mb-6 text-neon-cyan"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Conclusion
            </motion.h2>
            <motion.p
              className="text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Crafting positive app and web experiences in 2025 involves grounding each design decision in empathy, accessibility, and research, paired with the smart integration of emerging technologies and timeless UI principles. This combination sets the foundation for engaging, efficient, and futuristic user journeys.
            </motion.p>
            
            <motion.div 
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link 
                to="/ui-ux-magic"
                className="inline-block cyber-button-primary"
              >
                Experience the Magic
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

export default UIDesignDetails;