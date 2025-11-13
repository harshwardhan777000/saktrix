import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, OrbitControls } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import gsap from 'gsap';

// Particle background component for nebula effect
const NebulaBackground = (props: any) => {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = React.useState(() => random.inSphere(new Float32Array(8000), { radius: 1.5 }));
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15;
      ref.current.rotation.y -= delta / 20;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#8A2BE2"
          size={0.008}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
};

// 3D Saktrix Logo Component
const SaktrixLogo3D = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });
  
  return (
    <group position={[0, 0, 0]}>
      {/* Main logo structure */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color="#00FFFF" 
          emissive="#00FFFF" 
          emissiveIntensity={0.5} 
          metalness={0.8}
          roughness={0.2}
          wireframe={false}
        />
      </mesh>
      
      {/* Glow effect */}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.1, 0]} />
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
        />
      </mesh>
    </group>
  );
};

// Floating stat card component
const StatCard = ({ 
  title, 
  value, 
  icon,
  index 
}: { 
  title: string; 
  value: string; 
  icon: React.ReactNode;
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (cardRef.current) {
      // Add floating animation
      gsap.to(cardRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: index * 0.2
      });
    }
  }, [index]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
      whileHover={{ 
        y: -15,
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      className="relative glass-card group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-violet-purple/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6 h-full flex flex-col">
        <div className="mb-4 text-neon-cyan group-hover:text-electric-blue transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-2 group-hover:text-electric-blue transition-colors duration-300">
          {value}
        </h3>
        <p className="text-gray-300 font-poppins text-sm">
          {title}
        </p>
      </div>
    </motion.div>
  );
};

// Core value card component with 3D effects
const ValueCard = ({ 
  title, 
  description, 
  icon,
  index,
  type
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode;
  index: number;
  type: string;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (cardRef.current) {
      // Add floating animation
      gsap.to(cardRef.current, {
        y: -5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: index * 0.3
      });
    }
  }, [index]);

  // Special effects based on value type
  const getSpecialEffect = () => {
    switch(type) {
      case 'innovation':
        return 'hover:animate-pulse';
      case 'intelligence':
        return 'hover:animate-pulse';
      case 'emotion':
        return 'hover:animate-pulse';
      case 'precision':
        return 'hover:animate-spin';
      case 'impact':
        return 'hover:animate-ping';
      default:
        return '';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        y: -15,
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      whileInView={{ 
        rotate: [0, 2, -2, 0],
      }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: 1.5 + index * 0.2,
        rotate: {
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          delay: index * 0.5
        }
      }}
      className={`relative glass-card group ${getSpecialEffect()}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-violet-purple/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6 h-full flex flex-col">
        <div className="mb-4 text-neon-cyan group-hover:text-electric-blue transition-colors duration-300">
          {icon}
        </div>
        <h3 className="heading-sm text-neon-cyan mb-3 group-hover:text-electric-blue transition-colors duration-300">
          {title}
        </h3>
        <p className="body-text-sm text-gray-300 flex-grow">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const About = () => {
  // Stats data
  // Core values data
  const values = [
    {
      title: "INNOVATION",
      description: "Design Beyond Boundaries. We experiment, evolve, and break the mold to create new visual languages that define the future.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
        </svg>
      ),
      type: "innovation"
    },
    {
      title: "INTELLIGENCE",
      description: "Powered by Human + AI Creativity. Every design blends human imagination with intelligent systems — art meets algorithm.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
        </svg>
      ),
      type: "intelligence"
    },
    {
      title: "EMOTION",
      description: "Every Pixel Tells a Story. We design experiences that move people — visuals that connect hearts, not just screens.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-3.5-6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
        </svg>
      ),
      type: "emotion"
    },
    {
      title: "PRECISION",
      description: "Crafted to Perfection. Every curve, color, and component is shaped with purpose.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
        </svg>
      ),
      type: "precision"
    },
    {
      title: "IMPACT",
      description: "Design That Moves the World. Our designs inspire awareness and action — because creativity should make a difference.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
        </svg>
      ),
      type: "impact"
    }
  ];
  
  // Cursor ref
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Apply parallax effect to background and update cursor position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update cursor position
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        cursorRef.current.style.display = 'block'; // Ensure cursor is visible
      }
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .glass-card, .cyber-button')) {
        setIsHovering(true);
      }
    };
    
    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .glass-card, .cyber-button')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden">
      {/* Custom Cursor */}
      <div 
        ref={cursorRef}
        className={`cursor ${isHovering ? 'hover' : ''}`}
        style={{ display: 'none' }} // Initially hidden, shown on mouse move
      />
      
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <NebulaBackground />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 pt-20 pb-20">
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

          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="heading-xl bg-gradient-to-r from-neon-cyan via-electric-blue to-neon-cyan bg-clip-text text-transparent floating-text"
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
              We Design the Future.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="section-description"
            >
              We are a futuristic design studio crafting experiences that merge art, technology, and emotion.
              From branding to digital ecosystems, we shape how the world experiences your story.
            </motion.p>
          </div>

          {/* Main Body Text */}
          <div className="max-w-4xl mx-auto mb-20">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="body-text text-center"
            >
              At Saktrix, we don't just design — we invent.
              We merge advanced design systems, <span className="text-neon-cyan font-bold shimmer-text">AI-powered creativity</span>, and human emotion to craft digital experiences that <span className="text-neon-cyan font-bold shimmer-text">inspire</span>.
              Our mission is to redefine what's possible in branding and <span className="text-neon-cyan font-bold shimmer-text">digital design</span> — creating visuals that live beyond the screen.
            </motion.p>
          </div>



          {/* Core Values */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="heading-lg text-neon-cyan mb-4"
              >
                What Powers Saktrix
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.3 }}
                className="body-text max-w-2xl mx-auto mb-8"
              >
                Our work is guided by principles that fuse creativity, technology, and emotion into one living experience.
              </motion.p>
              <div className="w-24 h-1 bg-neon-purple mx-auto"></div>
            </div>
            
            {/* Value Cards in a grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                  whileHover={{ 
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                  className="relative"
                >
                  <ValueCard 
                    title={value.title}
                    description={value.description}
                    icon={value.icon}
                    index={index}
                    type={value.type}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Closing Quote */}
          <div className="text-center mt-32">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 3 }}
              className="mb-6"
            >
              <div className="text-6xl font-orbitron font-bold text-neon-cyan mb-4 floating-text">
                SAKTRIX
              </div>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 3.2 }}
              className="text-2xl font-poppins italic text-gray-300 max-w-2xl mx-auto mb-4"
            >
              "We don't design for today — we design for what's next."
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 3.4 }}
              className="text-neon-cyan font-orbitron"
            >
              — Saktrix Creative Studio
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3.6 }}
              className="mt-8"
            >
              <button
                className="cyber-button-primary text-lg px-8 py-4"
                onClick={() => {
                  // Scroll to the contact section on the home page
                  window.location.href = '/#contact';
                }}
              >
                Start Today
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;