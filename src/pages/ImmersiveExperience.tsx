import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as THREE from 'three';

// Particle background component
const ParticleBackground = (props: any) => {
  const ref = React.useRef<THREE.Points>(null);
  const [sphere] = React.useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));
  
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00FFFF"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const ImmersiveExperience = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          <ParticleBackground />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-20 pt-20 pb-20 min-h-screen">
        <div className="container mx-auto px-6">
          {/* Back button */}
          <div className="mb-12">
            <Link 
              to="/branding" 
              className="inline-flex items-center text-neon-cyan hover:text-electric-blue transition-colors duration-300 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Branding
            </Link>
          </div>

          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-5xl font-orbitron font-bold mb-6 bg-gradient-to-r from-neon-cyan via-electric-blue to-neon-cyan bg-clip-text text-transparent"
            >
              Immersive Experience
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl font-poppins text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Creating design systems that evolve and adapt — blending real-time interaction, smooth motion, and storytelling to form memorable digital experiences.
            </motion.p>
          </div>

          {/* Philosophy Section */}
          <motion.div 
            className="max-w-4xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div 
              className="absolute inset-0 z-0"
              style={{
                background: 'linear-gradient(135deg, #00ffff, #8A2BE2, #FF69B4)',
                opacity: 0.1,
                filter: 'blur(40px)'
              }}
            ></div>
            
            <div className="relative z-10">
              <motion.h2 
                className="text-3xl font-orbitron font-bold mb-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                The Saktrix Philosophy
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                At Saktrix, we believe that the future of digital design lies in creating systems that are not static, but alive. Our approach to immersive experiences is rooted in the understanding that design should respond, adapt, and evolve with its users.
              </motion.p>
              
              <motion.p
                className="text-lg font-poppins text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                We craft digital ecosystems where every interaction tells a story, where motion is purposeful, and where technology serves human emotion. Our design systems are built to be fluid, responsive, and perpetually engaging.
              </motion.p>
            </div>
          </motion.div>

          {/* Core Principles */}
          <div className="max-w-6xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="text-3xl font-orbitron font-bold text-neon-cyan mb-12 text-center"
            >
              Core Principles of Adaptive Design
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Real-Time Responsiveness",
                  description: "Design systems that react instantly to user input, environmental changes, and contextual data to create truly personalized experiences.",
                  icon: "⚡"
                },
                {
                  title: "Seamless Motion",
                  description: "Fluid animations and transitions that guide users naturally through interfaces without jarring interruptions or delays.",
                  icon: "🌀"
                },
                {
                  title: "Narrative Integration",
                  description: "Every interaction contributes to a larger story, creating emotional connections that make digital experiences memorable.",
                  icon: "📖"
                },
                {
                  title: "Adaptive Interfaces",
                  description: "Interfaces that learn from user behavior and automatically adjust to optimize for individual preferences and needs.",
                  icon: "🔄"
                },
                {
                  title: "Sensorial Engagement",
                  description: "Multi-sensory experiences that combine visual, auditory, and haptic feedback to create fully immersive interactions.",
                  icon: "🎧"
                },
                {
                  title: "Future-Proof Architecture",
                  description: "Scalable design systems built with flexibility to accommodate emerging technologies and interaction paradigms.",
                  icon: "🚀"
                }
              ].map((principle, index) => (
                <motion.div
                  key={index}
                  className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                  whileHover={{
                    y: -10,
                    boxShadow: '0 10px 30px rgba(100, 200, 255, 0.3)',
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="text-3xl mb-4">{principle.icon}</div>
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">{principle.title}</h3>
                  <p className="text-gray-300 font-poppins">{principle.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Design System Evolution */}
          <motion.div 
            className="max-w-4xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.0 }}
          >
            <div 
              className="absolute inset-0 z-0"
              style={{
                background: 'linear-gradient(135deg, #00ffff, #8A2BE2, #FF69B4)',
                opacity: 0.1,
                filter: 'blur(40px)'
              }}
            ></div>
            
            <div className="relative z-10">
              <motion.h2 
                className="text-3xl md:text-4xl font-orbitron font-bold mb-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.2 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                The Evolution of Design Systems
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-8 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.4 }}
              >
                Our approach to creating adaptive design systems represents a fundamental shift from static interfaces to living, breathing digital ecosystems.
              </motion.p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                {[
                  {
                    title: "Static Interfaces",
                    description: "Traditional designs are fixed and unchanging, offering the same experience to every user regardless of context or behavior.",
                    icon: "📱"
                  },
                  {
                    title: "Adaptive Systems",
                    description: "Our designs respond to user input, environmental factors, and data to create personalized, context-aware experiences.",
                    icon: "🎛️"
                  },
                  {
                    title: "Evolutionary Ecosystems",
                    description: "The most advanced systems learn from interactions and continuously evolve to better serve user needs over time.",
                    icon: "🧬"
                  }
                ].map((stage, index) => (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center text-center p-6 rounded-xl bg-cyber-dark/30 border border-neon-cyan/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.6 + index * 0.2 }}
                  >
                    <div className="text-4xl mb-4">{stage.icon}</div>
                    <h3 className="text-lg font-orbitron font-bold text-neon-cyan mb-3">{stage.title}</h3>
                    <p className="text-gray-300 font-poppins">{stage.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interactive Experience */}
          <motion.div 
            className="max-w-6xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 3.2 }}
          >
            <div 
              className="absolute inset-0 z-0"
              style={{
                background: 'linear-gradient(135deg, #00ffff, #8A2BE2, #FF69B4)',
                opacity: 0.1,
                filter: 'blur(40px)'
              }}
            ></div>
            
            <div className="relative z-10">
              <motion.h2 
                className="text-3xl md:text-4xl font-orbitron font-bold mb-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.4 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Creating Memorable Digital Experiences
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-12 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.6 }}
              >
                Our immersive experiences combine cutting-edge technology with human-centered design to create digital interactions that users remember and return to.
              </motion.p>
              
              {/* Experience Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 3.8 }}
                >
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-4">Real-Time Interaction</h3>
                  <p className="text-gray-300 font-poppins mb-4">
                    Every click, scroll, and gesture triggers immediate visual and auditory feedback, creating a responsive environment that feels alive.
                  </p>
                  <ul className="text-gray-300 font-poppins space-y-2">
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Instant visual responses to user actions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Context-aware interface adaptations</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Dynamic content personalization</span>
                    </li>
                  </ul>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 4.0 }}
                >
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-4">Smooth Motion Design</h3>
                  <p className="text-gray-300 font-poppins mb-4">
                    Carefully choreographed animations guide users through experiences with elegance and purpose, never feeling gratuitous or distracting.
                  </p>
                  <ul className="text-gray-300 font-poppins space-y-2">
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Physics-based motion for natural movement</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Staggered animations for visual rhythm</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Micro-interactions that delight and inform</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
              
              {/* Storytelling Integration */}
              <motion.div 
                className="mt-12 p-6 rounded-2xl border border-neon-cyan/20 bg-cyber-dark/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 4.2 }}
              >
                <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-4 text-center">Narrative-Driven Design</h3>
                <p className="text-gray-300 font-poppins text-center max-w-3xl mx-auto">
                  We embed storytelling into every aspect of our designs, ensuring that each interaction contributes to a larger narrative that resonates with users on an emotional level.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            className="max-w-4xl mx-auto mb-20 p-8 rounded-3xl text-center relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 4.4 }}
            whileHover={{
              boxShadow: '0 0 25px rgba(100, 200, 255, 0.5)',
              transition: { duration: 0.3 }
            }}
          >
            <div 
              className="absolute inset-0 z-0"
              style={{
                background: 'linear-gradient(135deg, #00ffff, #8A2BE2, #FF69B4)',
                opacity: 0.2,
                filter: 'blur(30px)'
              }}
            ></div>
            
            <div className="relative z-10">
              <motion.h2 
                className="text-3xl md:text-4xl font-orbitron font-bold mb-6"
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 4.6 }}
              >
                Ready to Create the Future?
              </motion.h2>
              
              <motion.p
                className="text-xl font-poppins text-gray-300 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 4.8 }}
              >
                Partner with Saktrix to build immersive digital experiences that adapt, evolve, and leave a lasting impression.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 5.0 }}
              >
                <button 
                  onClick={() => {
                    // Scroll to the contact section on the home page with Locomotive Scroll support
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
                      // If not on homepage, navigate to it and scroll to contact
                      window.location.href = '/#contact';
                    }
                  }}
                  className="cyber-button-primary inline-block"
                >
                  Contact Us
                </button>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Spacer */}
          <div className="h-20"></div>
        </div>
      </div>
    </div>
  );
};

export default ImmersiveExperience;