import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Text } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as THREE from 'three';

// Professional particle background component with enhanced visuals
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

// Floating holographic logo component
const HolographicLogo = () => {
  const logoRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (logoRef.current) {
      logoRef.current.rotation.y += delta * 0.5;
      logoRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <group ref={logoRef} position={[0, 0, 0]}>
      {/* Main logo structure */}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color="#00FFFF" 
          emissive="#00FFFF" 
          emissiveIntensity={0.5} 
          metalness={0.8}
          roughness={0.2}
          transparent={true}
          opacity={0.9}
        />
      </mesh>
      
      {/* Glow effect */}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial 
          color="#00FFFF" 
          emissive="#00FFFF" 
          emissiveIntensity={0.3} 
          metalness={0}
          roughness={1}
          transparent={true}
          opacity={0.3}
        />
      </mesh>
      
      {/* Inner core */}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial 
          color="#8A2BE2" 
          emissive="#8A2BE2" 
          emissiveIntensity={0.3} 
          metalness={0.9}
          roughness={0.1}
          transparent={true}
          opacity={0.7}
        />
      </mesh>
      
      {/* Floating particles around logo */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const x = Math.cos(angle) * 1.8;
        const y = Math.sin(angle * 2) * 0.5;
        const z = Math.sin(angle) * 1.8;
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial 
              color="#FF00FF" 
              emissive="#FF00FF" 
              emissiveIntensity={0.8}
              transparent={true}
              opacity={0.8}
            />
          </mesh>
        );
      })}
      
      <Text
        position={[0, -2, 0]}
        color="#00FFFF"
        fontSize={0.5}
        maxWidth={10}
        lineHeight={1}
        letterSpacing={0.1}
        textAlign="center"
        font="https://fonts.gstatic.com/s/raleway/v14/1Ptrg8zYS_SKggPNwK4vaqI.woff"
        anchorX="center"
        anchorY="middle"
      >
        SAKTRIX
      </Text>
    </group>
  );
};

// Designer hands component
const DesignerHands = () => {
  const leftHandRef = useRef<THREE.Mesh>(null);
  const rightHandRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (leftHandRef.current) {
      leftHandRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.2;
      leftHandRef.current.position.x = -1.5 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
      leftHandRef.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
    
    if (rightHandRef.current) {
      rightHandRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2 + 1) * 0.2;
      rightHandRef.current.position.x = 1.5 + Math.sin(state.clock.elapsedTime * 1.5 + 1) * 0.1;
      rightHandRef.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 2 + 1) * 0.05;
    }
  });

  return (
    <group position={[0, -1, 0]}>
      {/* Left hand */}
      <mesh ref={leftHandRef} position={[-1.5, -0.5, 0]} rotation={[0, 0, 0.3]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#00BFFF" 
          emissive="#00BFFF" 
          emissiveIntensity={0.2}
          transparent={true}
          opacity={0.7}
        />
      </mesh>
      
      {/* Right hand */}
      <mesh ref={rightHandRef} position={[1.5, -0.5, 0]} rotation={[0, 0, -0.3]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#00BFFF" 
          emissive="#00BFFF" 
          emissiveIntensity={0.2}
          transparent={true}
          opacity={0.7}
        />
      </mesh>
    </group>
  );
};

const Branding = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden" style={{ overscrollBehavior: 'none' }}>
      {/* Animated Background - Fixed positioning to cover entire page */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          <ParticleBackground />
          <HolographicLogo />
          <DesignerHands />
        </Canvas>
      </div>

      {/* Glowing table surface */}
      <div className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-4xl h-32 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 rounded-3xl blur-xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 pt-20 pb-20">
        <div className="container mx-auto px-6">
          {/* Back button */}
          <div className="mb-12">
            <Link 
              to="/" 
              className="inline-flex items-center text-neon-cyan hover:text-electric-blue transition-colors duration-300 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Home
            </Link>
          </div>

          {/* Hero Section */}
          <div className="text-center mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="heading-xl mb-6"
              whileInView={{ 
                scale: [1, 1.02, 1],
                textShadow: [
                  '0 0 10px rgba(0,255,255,0.5)',
                  '0 0 20px rgba(0,255,255,0.8)',
                  '0 0 10px rgba(0,255,255,0.5)'
                ]
              }}
              viewport={{ once: false }}
              transition={{
                duration: 0.8,
                delay: 0,
                scale: {
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                },
                textShadow: {
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }
              }}
            >
              Brand Identity & Strategy
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="section-description"
            >
              Crafting timeless brand systems that define your visual DNA.
            </motion.p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
            >
              <div className="text-neon-cyan text-3xl mb-4">💡</div>
              <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">Holographic Identity</h3>
              <p className="text-gray-300 font-poppins">
                Create immersive brand experiences that exist in both physical and digital realms.
              </p>
              <Link 
                to="/holographic-identity"
                className="inline-block mt-4 text-neon-cyan hover:text-neon-purple transition-colors duration-300 font-poppins font-bold"
              >
                Explore More →
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
            >
              <div className="text-neon-cyan text-3xl mb-4">🪩</div>
              <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">Futuristic Design</h3>
              <p className="text-gray-300 font-poppins">
                Clean, premium, and cinematic visuals that stand out in the digital landscape.
              </p>
              <Link 
                to="/futuristic-design"
                className="inline-block mt-4 text-neon-cyan hover:text-neon-purple transition-colors duration-300 font-poppins font-bold"
              >
                Explore More →
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
            >
              <div className="text-neon-cyan text-3xl mb-4">✨</div>
              <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">Immersive Experience</h3>
              <p className="text-gray-300 font-poppins">
                Design systems that adapt and evolve with your brand's digital presence.
              </p>
              <Link 
                to="/immersive-experience"
                className="inline-block mt-4 text-neon-cyan hover:text-neon-purple transition-colors duration-300 font-poppins font-bold"
              >
                Explore More →
              </Link>
            </motion.div>
          </div>

          {/* Call to Action */}
          
          {/* Spacer to ensure full page height */}
          <div className="h-40"></div>
        </div>
      </div>
    </div>
  );
};

export default Branding;