import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// 3D Eco-friendly Box Component with rotation
const EcoBox: React.FC<{ position: [number, number, number]; color: string }> = ({ position, color }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Rotate the box continuously
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.x += delta * 0.2;
    }
  });
  
  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.3}
          roughness={0.4}
          transparent={true}
          opacity={0.9}
        />
      </mesh>
      
      {/* Glow effect */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.55, 1.55, 1.55]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={0.5} 
          transparent={true}
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

// Floating Particle Component
const FloatingParticle: React.FC<{ position: [number, number, number]; color: string }> = ({ position, color }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.8}
        transparent={true}
        opacity={0.7}
      />
    </mesh>
  );
};

// 3D Scene with Eco Boxes and Particles
const PackagingScene: React.FC = () => {
  return (
    <>
      {/* Eco-friendly boxes */}
      <EcoBox position={[-2, 0, 0]} color="#00FFFF" />
      <EcoBox position={[0, 1, -1]} color="#8A2BE2" />
      <EcoBox position={[2, -0.5, 0]} color="#00FF7F" />
      
      {/* Floating particles representing natural elements */}
      <FloatingParticle position={[-3, 2, -2]} color="#00FFFF" />
      <FloatingParticle position={[3, -1, -1]} color="#8A2BE2" />
      <FloatingParticle position={[0, 3, -3]} color="#00FF7F" />
      <FloatingParticle position={[-2, -2, 1]} color="#00FFFF" />
      <FloatingParticle position={[2, 2, 2]} color="#8A2BE2" />
      
      {/* Ambient and directional lights */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00FFFF" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8A2BE2" />
      
      <OrbitControls 
        enableZoom={true} 
        enablePan={true}
        enableRotate={true}
        autoRotate={false}
      />
    </>
  );
};

const Packaging = () => {
  const navigate = useNavigate();
  
  // Function to handle scrolling to contact section
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Check if we're already on the home page
    if (window.location.pathname === '/') {
      // We're on the home page, scroll to the contact section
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
      }
    } else {
      // We're on a different page, navigate to home page first
      navigate('/');
      // Then scroll to the contact section after a short delay
      setTimeout(() => {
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
        }
      }, 500); // Delay to ensure page navigation completes
    }
  };

  // Sustainability features data
  const features = [
    {
      title: "Recyclable Materials",
      description: "Our packaging uses 100% recyclable materials that can be reused multiple times without losing quality.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: "Bio-based Components",
      description: "Incorporating plant-based polymers and organic materials to reduce environmental impact.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 104 0 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Minimalist Design",
      description: "Reducing packaging waste through efficient design that uses only essential materials.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: "Carbon Neutral",
      description: "All packaging processes are carbon neutral with offset programs for transportation and production.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: "url('https://user-gen-media-assets.s3.amazonaws.com/seedream_images/bf45dc97-5893-47ab-af57-1dbe8dbf03b8.png')",
        fontFamily: "'Montserrat', sans-serif",
        color: '#fff',
        overscrollBehavior: 'none'
      }}
    >
      <div className="min-h-screen bg-black bg-opacity-70" style={{ overscrollBehavior: 'none' }}>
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
            className="heading-xl text-center mb-6"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Product Packaging & Concept
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="section-description text-center mb-16"
          >
            Bold, minimal, and futuristic packaging design that stands out on shelves and tells your brand story.
          </motion.p>
          
          {/* 3D Packaging Showcase */}
          <div className="relative w-full h-96 md:h-[500px] mb-16 rounded-3xl overflow-hidden backdrop-filter backdrop-blur-lg border border-neon-cyan/30">
            <div className="absolute inset-0 z-0">
              <Canvas>
                <PackagingScene />
              </Canvas>
            </div>
            
            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-black/30 to-cyber-dark/20 backdrop-blur-sm"></div>
            
            {/* Overlay text */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <motion.div 
                className="text-center p-8 rounded-2xl bg-black/30 backdrop-blur-lg border border-neon-cyan/30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <h2 className="text-3xl font-bold mb-4 text-neon-cyan" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  Interactive 3D Packaging
                </h2>
                <p className="text-lg max-w-2xl">
                  Explore our sustainable packaging solutions from every angle. 
                  Rotate, zoom, and interact with our eco-friendly designs.
                </p>
              </motion.div>
            </div>
          </div>
          
          {/* Call to Action - Moved here */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a 
              href="/"
              onClick={scrollToContact}
              className="cyber-button-primary inline-block"
            >
              Request a Custom Packaging Solution
            </a>
          </motion.div>
          
          {/* Sustainability Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="cyber-card group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-violet-purple/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6 h-full flex flex-col">
                  {/* Glowing icon */}
                  <motion.div 
                    className="mb-4 text-neon-cyan group-hover:text-electric-blue transition-colors duration-300"
                    animate={{
                      textShadow: [
                        '0 0 4px rgba(0, 255, 255, 0.5)',
                        '0 0 20px rgba(0, 255, 255, 1)',
                        '0 0 4px rgba(0, 255, 255, 0.5)'
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3 group-hover:text-electric-blue transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 font-poppins flex-grow">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Innovation Highlights */}
          <motion.div 
            className="w-full max-w-4xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-black bg-opacity-50 rounded-3xl p-8 backdrop-filter backdrop-blur-lg border border-neon-cyan/30">
              <h2 className="text-2xl font-bold mb-6 text-neon-cyan text-center" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Innovation in Sustainable Packaging
              </h2>
              
              <div className="space-y-6">
                {[
                  "Our packaging utilizes bio-based polymers derived from renewable resources like corn starch and sugarcane, reducing dependency on fossil fuels.",
                  "Smart design minimizes material usage by 40% without compromising structural integrity or product protection.",
                  "Water-based inks and adhesives eliminate harmful chemicals, making our packaging fully recyclable and compostable.",
                  "QR codes on packaging provide consumers with detailed lifecycle information and recycling instructions."
                ].map((point, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <div className="mr-4 mt-1 text-neon-cyan">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-gray-300">{point}</p>
                  </motion.div>
                ))}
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
            Sustainable Packaging Solutions by <span style={{ color: '#45f5ff' }}>Saktrix</span>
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
    </div>
  );
};

export default Packaging;