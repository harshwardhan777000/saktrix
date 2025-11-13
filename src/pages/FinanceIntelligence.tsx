import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// Floating 3D Data Visuals Component
const FloatingDataVisuals = () => {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  // Generate initial particle positions
  const particlePositions = React.useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Rotate the entire group slowly
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.1;
    }
    
    // Animate particles
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < positions.length; i += 3) {
        // Gentle floating motion
        positions[i] += Math.sin(time + i) * 0.005;
        positions[i + 1] += Math.cos(time + i) * 0.005;
        positions[i + 2] += Math.sin(time * 0.7 + i) * 0.005;
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  return (
    <group ref={groupRef}>
      {/* Floating bar charts */}
      <mesh position={[-3, 2, -2]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.5, 2, 0.1]} />
        <meshStandardMaterial
          color="#00FFFF"
          metalness={0.7}
          roughness={0.3}
          emissive="#00FFFF"
          emissiveIntensity={0.5}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      <mesh position={[-1, 1.5, 1]}>
        <boxGeometry args={[0.5, 1.5, 0.1]} />
        <meshStandardMaterial
          color="#8A2BE2"
          metalness={0.7}
          roughness={0.3}
          emissive="#8A2BE2"
          emissiveIntensity={0.5}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      <mesh position={[2, 1, -1]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.5, 2, 0.1]} />
        <meshStandardMaterial
          color="#FF00FF"
          metalness={0.7}
          roughness={0.3}
          emissive="#FF00FF"
          emissiveIntensity={0.5}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      
      {/* Floating coins */}
      <mesh position={[3, -1, 2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
          emissive="#FFD700"
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[-2, -2, -1]} rotation={[Math.PI / 4, 0, 0.5]}>
        <cylinderGeometry args={[0.2, 0.2, 0.05, 32]} />
        <meshStandardMaterial
          color="#C0C0C0"
          metalness={0.8}
          roughness={0.2}
          emissive="#C0C0C0"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Data streams */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([
              -4, 0, 0,
              -2, 1, 1,
              0, 0.5, -1,
              2, 1.5, 0,
              4, 1, 1
            ]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial 
          color="#00FFFF" 
          linewidth={2} 
          transparent={true}
          opacity={0.7}
        />
      </line>
      
      {/* Glowing particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00FFFF"
          size={0.05}
          transparent={true}
          opacity={0.8}
          sizeAttenuation={true}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

// Central Hologram Sphere Component
const HologramSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (meshRef.current) {
      // Gentle rotation
      meshRef.current.rotation.y = time * 0.3;
      meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
      
      // Pulsing effect
      const scale = 1 + Math.sin(time * 2) * 0.05;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });
  
  return (
    <group position={[0, 0, 0]}>
      {/* Main sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#00FFFF"
          metalness={0.8}
          roughness={0.2}
          emissive="#00FFFF"
          emissiveIntensity={0.5}
          transparent={true}
          opacity={0.7}
        />
      </mesh>
      
      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial
          color="#00FFFF"
          emissive="#00FFFF"
          emissiveIntensity={0.3}
          transparent={true}
          opacity={0.3}
          wireframe={true}
        />
      </mesh>
      
      {/* Inner core */}
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial
          color="#8A2BE2"
          metalness={0.9}
          roughness={0.1}
          emissive="#8A2BE2"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
};

// Flipper Box Component
const FlipperBox = ({ icon, title, frontText, backContent }: { 
  icon: string; 
  title: string; 
  frontText: string;
  backContent: string;
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleFlip = () => {
    // Clear any existing timeout
    if (flipTimeoutRef.current) {
      clearTimeout(flipTimeoutRef.current);
    }
    
    // Set new timeout to flip back after 5 seconds
    flipTimeoutRef.current = setTimeout(() => {
      setIsFlipped(false);
    }, 5000);
    
    setIsFlipped(!isFlipped);
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) {
        clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flipper-container">
      <motion.div 
        className={`glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl h-48 cursor-pointer relative flipper-card ${isFlipped ? 'flipped' : ''}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        whileHover={{ y: -5, borderColor: "#00FFFF" }}
      >
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center p-6 backface-hidden"
        >
          <div className="text-3xl mb-3 text-neon-cyan">{icon}</div>
          <h4 className="text-xl font-orbitron font-bold text-neon-cyan mb-2 text-center">{title}</h4>
          <p className="text-gray-300 font-poppins text-center text-sm">{frontText}</p>
        </div>
        
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center p-6 backface-hidden"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div className="text-3xl mb-3 text-neon-cyan">{icon}</div>
          <h4 className="text-xl font-orbitron font-bold text-neon-cyan mb-2 text-center">{title}</h4>
          <p className="text-gray-300 font-poppins text-center text-sm">{backContent}</p>
        </div>
        
        <div 
          className="absolute inset-0"
          onClick={handleFlip}
        ></div>
      </motion.div>
    </div>
  );
};

// Hero Section Component
const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Set up scroll-based animations with GSAP
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        const scrollPercent = Math.min(scrollY / 500, 1);
        
        // Move elements upward as user scrolls
        gsap.to(heroRef.current.querySelectorAll('.floating-element'), {
          y: -scrollY * 0.3,
          duration: 0.1,
          overwrite: true
        });
        
        // Pulse numbers effect
        if (scrollPercent > 0.1) {
          gsap.to(heroRef.current.querySelectorAll('.pulse-element'), {
            opacity: 0.8 + Math.sin(Date.now() * 0.01) * 0.2,
            duration: 0.5,
            repeat: -1,
            yoyo: true
          });
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div ref={heroRef} className="relative w-full h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-cyber-dark via-violet-900/20 to-neon-cyan/20"></div>
      </div>
      
      {/* 3D Canvas for floating visuals */}
      <div className="absolute inset-0 z-10">
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          
          <FloatingDataVisuals />
          <HologramSphere />
          
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="floating-element"
        >
          <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-6 bg-gradient-to-r from-neon-cyan via-neon-cyan to-neon-purple bg-clip-text text-transparent">
            Finance Intelligence
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="floating-element max-w-3xl"
        >
          <p className="text-xl md:text-2xl font-poppins text-gray-300 mb-4 pulse-element">
            Where creativity meets capital.
          </p>
          <p className="text-lg md:text-xl font-poppins text-gray-300 pulse-element">
            Empower your brand with clarity, value, and data-driven growth.
          </p>
        </motion.div>
      </div>
      
      {/* Neon light trail for section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50"></div>
    </div>
  );
};

const FinanceIntelligence = () => {
  // Core services data
  const services = [
    {
      icon: "💼",
      title: "Brand Valuation",
      description: "Measure your brand's worth through global valuation models."
    },
    {
      icon: "🧠",
      title: "Financial Strategy",
      description: "Build smart financial frameworks aligned with creative growth."
    },
    {
      icon: "💰",
      title: "Startup Finance Setup",
      description: "Simplify budgeting, forecasting, and investor readiness."
    },
    {
      icon: "📊",
      title: "Business Growth Analytics",
      description: "Track ROI and data insights in real time."
    },
    {
      icon: "🪙",
      title: "Intellectual Property Valuation",
      description: "Turn creative assets into measurable capital."
    },
    {
      icon: "💻",
      title: "Investor Deck Design",
      description: "Visually powerful, financially grounded pitch decks."
    }
  ];

  // Case studies data
  const caseStudies = [
    {
      id: 1,
      brand: "Nexus",
      industry: "Technology",
      value: "$2.4M",
      growth: "142%",
      logo: "/images/case-studies/nexus.svg",
      color: "from-neon-cyan to-neon-purple"
    },
    {
      id: 2,
      brand: "EcoFlow",
      industry: "Sustainability",
      value: "$1.8M",
      growth: "96%",
      logo: "/images/case-studies/ecoflow.svg",
      color: "from-neon-green to-neon-cyan"
    },
    {
      id: 3,
      brand: "Quantum",
      industry: "Finance",
      value: "$4.2M",
      growth: "210%",
      logo: "/images/case-studies/quantum.svg",
      color: "from-neon-purple to-neon-pink"
    },
    {
      id: 4,
      brand: "Stellar",
      industry: "Retail",
      value: "$3.1M",
      growth: "178%",
      logo: "/images/case-studies/stellar.svg",
      color: "from-neon-yellow to-neon-orange"
    }
  ];

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Transforming brand value section */}
      <div className="relative z-10 py-20 bg-gradient-to-b from-cyber-black to-cyber-dark">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl font-poppins text-gray-300 max-w-3xl mx-auto"
              viewport={{ once: true }}
            >
              Transforming brand value into measurable financial growth through data-driven creativity.
            </motion.p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8"
              viewport={{ once: true }}
            >
              <div className="text-4xl mb-6 text-neon-cyan">💰</div>
              <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4">Brand Valuation</h3>
              <p className="text-gray-300 font-poppins">
                Measure your brand's worth through advanced valuation models that connect creative assets to financial value.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8"
              viewport={{ once: true }}
            >
              <div className="text-4xl mb-6 text-neon-cyan">📈</div>
              <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4">Growth Analytics</h3>
              <p className="text-gray-300 font-poppins">
                Track ROI and data insights in real time, showing exactly how design choices translate to business outcomes.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8"
              viewport={{ once: true }}
            >
              <div className="text-4xl mb-6 text-neon-cyan">🔮</div>
              <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4">Forecasting</h3>
              <p className="text-gray-300 font-poppins">
                AI-powered predictions of market expansion opportunities based on brand strength and consumer behavior.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-center mb-16"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-neon-cyan mb-6">
              Ready to Unlock Your Brand's Financial Potential?
            </h2>
            <p className="text-lg font-poppins text-gray-300 mb-8 max-w-3xl mx-auto">
              Let's connect your creative vision with quantifiable financial results.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cyber-button-primary"
              onClick={() => {
                window.location.href = '/#contact';
              }}
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6 bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Design Your Financial Future
              </h2>
              <p className="text-lg font-poppins text-gray-300 mb-6">
                At Saktrix, finance isn't about spreadsheets — it's about strategy.
              </p>
              <p className="text-lg font-poppins text-gray-300 mb-6">
                We combine creative innovation and financial intelligence to help brands measure, scale, and sustain their value.
              </p>
              <p className="text-lg font-poppins text-gray-300">
                From startup projections to brand equity tracking, we bring numbers to life through futuristic design systems.
              </p>
            </motion.div>
            
            {/* Animated Holographic Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              <div className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6">
                {/* Dashboard Header */}
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan">Financial Dashboard</h3>
                  <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse"></div>
                </div>
                
                {/* Data Panels Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Revenue Panel */}
                  <motion.div 
                    className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4"
                    whileHover={{ y: -5, borderColor: "#00FFFF" }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-orbitron text-neon-cyan text-sm">Revenue</h4>
                      <span className="text-neon-cyan text-xs">↑ 12%</span>
                    </div>
                    <p className="text-2xl font-orbitron text-white">$1.2M</p>
                    <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-neon-cyan rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "75%" }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </motion.div>
                  
                  {/* ROI Panel */}
                  <motion.div 
                    className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4"
                    whileHover={{ y: -5, borderColor: "#00FFFF" }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-orbitron text-neon-cyan text-sm">ROI</h4>
                      <span className="text-neon-purple text-xs">↑ 8%</span>
                    </div>
                    <p className="text-2xl font-orbitron text-white">3.2x</p>
                    <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-neon-purple rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "60%" }}
                        transition={{ duration: 1, delay: 0.7 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </motion.div>
                  
                  {/* Valuation Panel */}
                  <motion.div 
                    className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4"
                    whileHover={{ y: -5, borderColor: "#00FFFF" }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-orbitron text-neon-cyan text-sm">Valuation</h4>
                      <span className="text-neon-cyan text-xs">↑ 15%</span>
                    </div>
                    <p className="text-2xl font-orbitron text-white">$8.4M</p>
                    <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-neon-cyan rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        transition={{ duration: 1, delay: 0.9 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </motion.div>
                  
                  {/* Growth Panel */}
                  <motion.div 
                    className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4"
                    whileHover={{ y: -5, borderColor: "#00FFFF" }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-orbitron text-neon-cyan text-sm">Growth</h4>
                      <span className="text-neon-purple text-xs">↑ 22%</span>
                    </div>
                    <p className="text-2xl font-orbitron text-white">42%</p>
                    <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-neon-purple rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "42%" }}
                        transition={{ duration: 1, delay: 1.1 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Animated Graph */}
                <div className="mt-6 h-32 relative">
                  <div className="absolute inset-0 flex items-end">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 mx-0.5 bg-gradient-to-t from-neon-cyan to-neon-purple rounded-t"
                        initial={{ height: "10%" }}
                        whileInView={{ height: `${Math.random() * 60 + 20}%` }}
                        transition={{ duration: 0.5, delay: 1.3 + i * 0.05 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    ))}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-neon-cyan text-sm font-orbitron opacity-70">
                      LIVE DATA FEED
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      

      
      {/* Core Services Section */}
      <div className="relative z-10 py-20 bg-gradient-to-b from-cyber-black to-cyber-dark">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-orbitron font-bold mb-4 bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              Our Financial Ecosystem
            </motion.h2>
            <motion.p 
              className="text-xl font-poppins text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              From valuation to strategy — every solution crafted to make your brand future-ready.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8 h-full"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 0 20px rgba(0,255,255,0.5)",
                  borderColor: "#00FFFF"
                }}
                viewport={{ once: true }}
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 font-poppins">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Why Choose Saktrix Finance Section with Flipper Boxes */}
      <div className="relative z-10 py-20 bg-gradient-to-b from-cyber-black to-cyber-dark">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-orbitron font-bold mb-4 bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              Why Choose Saktrix Finance
            </motion.h2>
            <motion.h3 
              className="text-3xl md:text-4xl font-orbitron font-bold mb-6 text-neon-cyan"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              The Fusion of Logic and Imagination
            </motion.h3>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Flipper Box 1 */}
              <FlipperBox 
                icon="⚡"
                title="Data with Design"
                frontText="We visualize complex finance with creative clarity."
                backContent="Our team transforms raw financial data into visually compelling insights that drive decision-making. We blend artistic design with analytical rigor to create dashboards that tell your brand's story."
              />
              
              {/* Flipper Box 2 */}
              <FlipperBox 
                icon="🌐"
                title="Smart Systems"
                frontText="Real-time insights, dashboards, and analytics built for scalability."
                backContent="We build intelligent financial systems that adapt to your brand's growth. Our platforms provide real-time visibility into performance metrics, enabling proactive decision-making and strategic planning."
              />
              
              {/* Flipper Box 3 */}
              <FlipperBox 
                icon="💼"
                title="Investor-Ready"
                frontText="Present your brand's worth with professional precision."
                backContent="We prepare comprehensive investor packages that showcase your brand's value proposition. Our materials highlight financial strengths, growth potential, and competitive advantages with professional-grade presentations."
              />
              
              {/* Flipper Box 4 */}
              <FlipperBox 
                icon="🔮"
                title="Futuristic Approach"
                frontText="Finance that adapts to evolving digital realities."
                backContent="Our methodologies incorporate emerging technologies and trends to future-proof your financial strategy. We anticipate market shifts and prepare your brand for tomorrow's challenges and opportunities."
              />
              
              {/* Flipper Box 5 */}
              <FlipperBox 
                icon="🧠"
                title="Strategic Vision"
                frontText="Every number backed by insight, not guesswork."
                backContent="We go beyond data to uncover actionable insights that inform strategic decisions. Our analysis connects financial metrics to broader business objectives, ensuring every investment drives meaningful results."
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 pt-10 pb-20">
        <div className="container mx-auto px-6">
          {/* Back button - moved to top of content */}
          <div className="mb-12">
            <Link 
              to="/services" 
              className="inline-flex items-center text-neon-cyan hover:text-neon-cyan transition-colors duration-300 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Services
            </Link>
          </div>


        </div>
      </div>
      
      {/* Call to Action Section */}
      <motion.section 
        className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-cyber-dark to-cyber-black"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            className="text-4xl md:text-5xl font-orbitron font-bold mb-6 bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(90deg, #00FFFF, #8A2BE2, #FF00FF)',
              backgroundSize: '200% 200%',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
          >
            Ready to Value the Future?
          </motion.h2>
          
          <motion.p 
            className="text-xl font-poppins text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false, amount: 0.2 }}
          >
            Let's turn creativity into measurable success.
            Build, grow, and protect your brand's financial identity with Saktrix.
          </motion.p>
          
          <motion.div
            className="relative inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <a 
              href="/#contact" 
              className="cyber-button-primary relative overflow-hidden group px-8 py-4 text-lg font-bold rounded-xl inline-block pulse-animation"
              style={{
                background: 'linear-gradient(90deg, #00FFFF, #8A2BE2, #FF00FF)',
                backgroundSize: '200% 200%',
                animation: 'gradientShift 3s ease-in-out infinite'
              }}
              onMouseEnter={(e) => {
                // Create ripple effect
                const button = e.currentTarget;
                const ripple = document.createElement('span');
                const diameter = Math.max(button.clientWidth, button.clientHeight);
                const radius = diameter / 2;
                
                ripple.style.width = ripple.style.height = `${diameter}px`;
                ripple.style.left = `${e.clientX - button.getBoundingClientRect().left - radius}px`;
                ripple.style.top = `${e.clientY - button.getBoundingClientRect().top - radius}px`;
                ripple.classList.add('absolute', 'rounded-full', 'bg-white/30');
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                
                button.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                  if (ripple.parentNode === button) {
                    button.removeChild(ripple);
                  }
                }, 600);
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Begin Your Financial Journey
              </span>
              {/* Glow effect */}
              <span 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                style={{
                  background: 'linear-gradient(90deg, #00FFFF, #8A2BE2, #FF00FF)',
                  backgroundSize: '200% 200%',
                  filter: 'blur(15px)',
                  zIndex: -1,
                  animation: 'gradientShift 3s ease-in-out infinite'
                }}
              ></span>
              {/* Background lighting expansion effect */}
              <span 
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-all duration-500 rounded-xl"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0,255,255,0.8) 0%, rgba(138,43,226,0.4) 50%, rgba(255,0,255,0.1) 100%)',
                  transform: 'scale(1)',
                  transition: 'transform 0.5s ease, opacity 0.5s ease'
                }}
              ></span>
            </a>
          </motion.div>
        </div>
        
        {/* Animated background particles */}
        <div className="absolute inset-0 z-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                background: 'linear-gradient(90deg, #00FFFF, #8A2BE2, #FF00FF)',
                width: `${Math.random() * 20 + 5}px`,
                height: `${Math.random() * 20 + 5}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, (Math.random() - 0.5) * 20, 0],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default FinanceIntelligence;