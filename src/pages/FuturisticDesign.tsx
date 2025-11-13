import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Text } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as THREE from 'three';

// Particle background component
const ParticleBackground = (props: any) => {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = React.useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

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

// Futuristic Design 3D Component
const FuturisticDesignModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
    }
    
    if (coreRef.current) {
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      coreRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    
    if (outerRef.current) {
      outerRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
      outerRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.6) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Core design structure */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <torusKnotGeometry args={[0.8, 0.2, 128, 32]} />
        <meshStandardMaterial 
          color="#00FFFF" 
          emissive="#00FFFF" 
          emissiveIntensity={0.6} 
          metalness={0.9}
          roughness={0.1}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      
      {/* Outer design shell */}
      <mesh ref={outerRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial 
          color="#8A2BE2" 
          emissive="#8A2BE2" 
          emissiveIntensity={0.3} 
          metalness={0.5}
          roughness={0.3}
          transparent={true}
          opacity={0.2}
          wireframe={true}
        />
      </mesh>
      
      {/* Design particles */}
      {[...Array(30)].map((_, i) => {
        const angle1 = (i / 30) * Math.PI * 2;
        const angle2 = (i / 15) * Math.PI * 2;
        const radius = 1.8 + Math.sin(i * 0.5) * 0.4;
        const x = Math.cos(angle1) * Math.sin(angle2) * radius;
        const y = Math.sin(angle1) * Math.sin(angle2) * radius;
        const z = Math.cos(angle2) * radius;
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial 
              color="#FF00FF" 
              emissive="#FF00FF" 
              emissiveIntensity={0.8}
              transparent={true}
              opacity={0.7}
            />
          </mesh>
        );
      })}
      
      {/* Floating text */}
      <Text
        position={[0, -2.5, 0]}
        color="#00FFFF"
        fontSize={0.4}
        maxWidth={10}
        lineHeight={1}
        letterSpacing={0.1}
        textAlign="center"
        font="https://fonts.gstatic.com/s/raleway/v14/1Ptrg8zYS_SKggPNwK4vaqI.woff"
        anchorX="center"
        anchorY="middle"
      >
        FUTURISTIC DESIGN
      </Text>
    </group>
  );
};

// Design Principles Component
const DesignPrinciples = () => {
  const principles = [
    {
      title: "Minimalist Elegance",
      description: "Clean lines and intentional whitespace create visual breathing room",
      icon: "⚪"
    },
    {
      title: "Depth & Dimension",
      description: "Layered elements with subtle shadows for a three-dimensional feel",
      icon: "🔷"
    },
    {
      title: "Light & Motion",
      description: "Dynamic lighting and smooth animations enhance user engagement",
      icon: "💡"
    },
    {
      title: "Premium Materials",
      description: "Glass, metal, and holographic textures for a high-end aesthetic",
      icon: "🪞"
    },
    {
      title: "Cinematic Flow",
      description: "Seamless transitions that guide users through immersive experiences",
      icon: "🎬"
    },
    {
      title: "Adaptive Interfaces",
      description: "Designs that respond intelligently to user context and behavior",
      icon: "🔄"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {principles.map((principle, index) => (
        <motion.div
          key={index}
          className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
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
  );
};

const FuturisticDesign = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [ripples, setRipples] = useState<{x: number, y: number, id: number}[]>([]);
  
  const handleRipple = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      x,
      y,
      id: Date.now()
    };
    
    setRipples([...ripples, newRipple]);
    
    // Remove ripple after animation completes
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
  };

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden" style={{ overscrollBehavior: 'none' }}>
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          <ParticleBackground />
          <FuturisticDesignModel />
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
              Futuristic Design
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl font-poppins text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Blending minimalism, depth, light, and animation to create a premium feel that visually immerses the user
            </motion.p>
          </div>

          {/* Design Philosophy */}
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
                Design Philosophy
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                At Saktrix, our futuristic design approach transcends traditional aesthetics. We craft experiences that feel both familiar and revolutionary, combining the elegance of minimalism with the innovation of emerging technologies.
              </motion.p>
              
              <motion.p
                className="text-lg font-poppins text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                Our designs are not just visually striking — they are purposeful, intuitive, and emotionally resonant. We believe that the future of design lies in the seamless integration of form and function, where every element serves both aesthetic and practical purposes.
              </motion.p>
            </div>
          </motion.div>

          {/* Concept Section */}
          <motion.div 
            className="max-w-4xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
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
                transition={{ duration: 0.5, delay: 1.4 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Design That Lives in the Future
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-8 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              >
                Saktrix builds identities that feel like tomorrow.
                We combine technology, creativity, and storytelling to create interfaces and visuals that move — not just visually, but emotionally.
              </motion.p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                {[
                  {
                    icon: "🌌",
                    title: "Cinematic Minimalism",
                    description: "Every detail, shadow, and highlight crafted for visual harmony."
                  },
                  {
                    icon: "🔮",
                    title: "High-Tech Aesthetic",
                    description: "Inspired by motion graphics, AR, and futuristic architecture."
                  },
                  {
                    icon: "✨",
                    title: "Immersive Interactions",
                    description: "Smooth scrolls, light reflections, and depth transitions that feel alive."
                  },
                  {
                    icon: "💠",
                    title: "Visual Storytelling",
                    description: "Your brand is presented like a scene — not a layout."
                  },
                  {
                    icon: "⚙️",
                    title: "Smart Design Systems",
                    description: "Adaptive, responsive, and optimized for every device and reality."
                  },
                  {
                    icon: "🌈",
                    title: "Iridescent Color Depth",
                    description: "Layers of light and gradient that create dynamic, glowing visual energy."
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start p-4 rounded-xl bg-cyber-dark/30 border border-neon-cyan/20"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.8 + index * 0.1 }}
                    whileHover={{
                      y: -5,
                      boxShadow: '0 10px 25px rgba(100, 200, 255, 0.2)',
                      transition: { duration: 0.3 }
                    }}
                  >
                    <div className="text-2xl mr-4 mt-1">{feature.icon}</div>
                    <div>
                      <h3 className="text-lg font-orbitron font-bold text-neon-cyan mb-2">{feature.title}</h3>
                      <p className="text-gray-300 font-poppins">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Design Principles */}
          <div className="max-w-6xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 2.4 }}
              className="text-3xl font-orbitron font-bold text-neon-cyan mb-12 text-center"
            >
              Core Principles
            </motion.h2>
            
            <DesignPrinciples />
          </div>

          {/* Experience Section */}
          <motion.div 
            className="max-w-6xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.6 }}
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
                transition={{ duration: 0.5, delay: 2.8 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Built for the New Digital Era
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-12 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.0 }}
              >
                Your brand's presence should feel like an experience — something audiences remember and interact with.
                Through futuristic visuals and real-time design systems, we turn your digital touchpoints into cinematic stories.
              </motion.p>
              
              {/* Mockup Screens with Parallax Effect */}
              <div className="relative h-96 mt-16">
                {/* Background Layer with Slow Parallax */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(138, 43, 226, 0.1), rgba(255, 105, 180, 0.1))',
                    borderRadius: '2rem',
                    border: '1px solid rgba(100, 200, 255, 0.2)',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.7, y: 0 }}
                  transition={{ duration: 1, delay: 3.2 }}
                  whileInView={{ 
                    y: [-5, 5, -5],
                  }}
                  viewport={{ once: false, amount: 0.2 }}
                >
                  {/* Holographic Grid */}
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)
                      `,
                      backgroundSize: '30px 30px',
                    }}
                  ></div>
                </motion.div>
                
                {/* Foreground Layer with Fast Parallax */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 3.6 }}
                  whileInView={{ 
                    y: [-15, 15, -15],
                  }}
                  viewport={{ once: false, amount: 0.2 }}
                >
                  {/* Floating 3D Interface Element */}
                  <div 
                    className="w-32 h-32 rounded-xl relative"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.2), rgba(138, 43, 226, 0.2))',
                      border: '1px solid rgba(100, 200, 255, 0.7)',
                      boxShadow: '0 0 30px rgba(0, 255, 255, 0.7)',
                      transform: 'rotateX(45deg) rotateZ(15deg)',
                    }}
                  >
                    {/* Holographic Grid Overlay */}
                    <div 
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(255, 105, 180, 0.5) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255, 105, 180, 0.5) 1px, transparent 1px)
                        `,
                        backgroundSize: '15px 15px',
                      }}
                    ></div>
                    
                    {/* Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-300 to-purple-400 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* CTA Section */}
              <motion.div 
                className="mt-16 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 4.0 }}
              >
                <Link 
                  to="/services" 
                  className="cyber-button-primary inline-flex items-center px-6 py-3 rounded-full text-lg font-bold"
                  onClick={(e) => {
                    e.preventDefault();
                    // Scroll to services section on homepage
                    const targetElement = document.getElementById('services');
                    if (targetElement) {
                      targetElement.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      // If not on homepage, navigate to homepage services section
                      window.location.href = '/#services';
                    }
                  }}
                >
                  Explore Our Services
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Immersive Experience */}
          <motion.div 
            className="max-w-4xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 3.8 }}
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
                transition={{ duration: 0.5, delay: 4.0 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Immersive Experience
              </motion.h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 4.2 }}
                >
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-4">Visual Depth</h3>
                  <p className="text-gray-300 font-poppins mb-4">
                    We create layers of visual interest through strategic use of shadows, gradients, and transparency. Each element exists in its own spatial plane, contributing to a sense of depth that draws users into the experience.
                  </p>
                  <ul className="text-gray-300 font-poppins space-y-2">
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Multi-layered interfaces with parallax effects</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Glass-morphism and frosted glass effects</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Dynamic lighting that responds to user interaction</span>
                    </li>
                  </ul>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 4.4 }}
                >
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-4">Fluid Motion</h3>
                  <p className="text-gray-300 font-poppins mb-4">
                    Animation is not just decoration — it's a language. Our motion design creates a seamless narrative flow that guides users naturally through complex interactions.
                  </p>
                  <ul className="text-gray-300 font-poppins space-y-2">
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Micro-interactions that provide tactile feedback</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Physics-based animations for natural movement</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-neon-cyan mr-2">•</span>
                      <span>Staggered animations that create rhythm and pacing</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
              
              {/* Link to Immersive Experience page */}
              <motion.div 
                className="mt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 4.6 }}
              >
                <Link 
                  to="/immersive-experience"
                  className="cyber-button-primary inline-block"
                >
                  Explore Our Immersive Design Philosophy
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Spacer */}
          <div className="h-40"></div>
        </div>
      </div>
    </div>
  );
};

export default FuturisticDesign;