import React, { useRef, useEffect } from 'react';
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

// Holographic Identity 3D Component
const HolographicIdentityModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
    
    if (coreRef.current) {
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3;
      coreRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.2;
    }
    
    if (outerRef.current) {
      outerRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.2;
      outerRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.2) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Core identity structure */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial 
          color="#00FFFF" 
          emissive="#00FFFF" 
          emissiveIntensity={0.7} 
          metalness={0.9}
          roughness={0.1}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      
      {/* Outer holographic shell */}
      <mesh ref={outerRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial 
          color="#8A2BE2" 
          emissive="#8A2BE2" 
          emissiveIntensity={0.4} 
          metalness={0.3}
          roughness={0.2}
          transparent={true}
          opacity={0.3}
          wireframe={true}
        />
      </mesh>
      
      {/* Holographic particles */}
      {[...Array(20)].map((_, i) => {
        const angle1 = (i / 20) * Math.PI * 2;
        const angle2 = (i / 10) * Math.PI * 2;
        const radius = 1.8 + Math.sin(i) * 0.3;
        const x = Math.cos(angle1) * Math.sin(angle2) * radius;
        const y = Math.sin(angle1) * Math.sin(angle2) * radius;
        const z = Math.cos(angle2) * radius;
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial 
              color="#FF00FF" 
              emissive="#FF00FF" 
              emissiveIntensity={1}
              transparent={true}
              opacity={0.9}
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
        HOLOGRAPHIC IDENTITY
      </Text>
    </group>
  );
};

// Interactive Storytelling Component
const InteractiveStorytelling = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  
  const steps = [
    {
      title: "Physical Realm",
      description: "Tangible brand experiences through innovative materials and design",
      icon: "🏛️"
    },
    {
      title: "Digital Bridge",
      description: "Seamless transition between physical and digital brand touchpoints",
      icon: "🌉"
    },
    {
      title: "Holographic Presence",
      description: "Immersive 3D brand experiences that exist in virtual spaces",
      icon: "🌀"
    },
    {
      title: "Interactive Evolution",
      description: "Dynamic brand identity that adapts to user interactions",
      icon: "🔄"
    }
  ];

  return (
    <div className="glass-card border border-neon-cyan/30 rounded-2xl p-8 backdrop-blur-lg bg-cyber-dark/30">
      <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-6 text-center">
        Interactive Storytelling
      </h3>
      
      <div className="flex flex-col md:flex-row items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div 
            key={index}
            className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
              activeStep === index ? 'scale-110' : 'opacity-70'
            }`}
            onClick={() => setActiveStep(index)}
          >
            <div className="text-3xl mb-2">{step.icon}</div>
            <div className={`w-3 h-3 rounded-full mb-2 ${
              activeStep === index ? 'bg-neon-cyan' : 'bg-gray-600'
            }`}></div>
          </div>
        ))}
      </div>
      
      <div className="text-center">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h4 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">
            {steps[activeStep].title}
          </h4>
          <p className="text-gray-300 font-poppins">
            {steps[activeStep].description}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const HolographicIdentity = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden" style={{ overscrollBehavior: 'none' }}>
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          <ParticleBackground />
          <HolographicIdentityModel />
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
              Holographic Identity
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl font-poppins text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Building brand identities that transcend physical boundaries and exist in both tangible and digital realms
            </motion.p>
          </div>

          {/* Key Concepts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
            >
              <div className="text-neon-cyan text-4xl mb-4">🌌</div>
              <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">Multi-Dimensional Presence</h3>
              <p className="text-gray-300 font-poppins mb-4">
                Your brand identity extends beyond traditional logos and color schemes. We create holographic identities that exist in physical spaces, digital environments, and virtual realities.
              </p>
              <ul className="text-gray-300 font-poppins space-y-2">
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-2">•</span>
                  <span>3D brand assets for AR/VR experiences</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-2">•</span>
                  <span>Holographic projections for events and installations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-2">•</span>
                  <span>Interactive brand experiences</span>
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30"
            >
              <div className="text-neon-cyan text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">Seamless Integration</h3>
              <p className="text-gray-300 font-poppins mb-4">
                We ensure your holographic identity maintains consistency across all touchpoints while adapting to different mediums and contexts.
              </p>
              <ul className="text-gray-300 font-poppins space-y-2">
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-2">•</span>
                  <span>Unified visual language across platforms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-2">•</span>
                  <span>Dynamic brand elements that respond to context</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-2">•</span>
                  <span>Real-time brand adaptation capabilities</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Interactive Storytelling */}
          <div className="max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              <InteractiveStorytelling />
            </motion.div>
          </div>

          {/* Benefits */}
          <div className="max-w-6xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="text-3xl font-orbitron font-bold text-neon-cyan mb-12 text-center"
            >
              The Future of Brand Identity
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Immersive Engagement",
                  description: "Create deeper connections with audiences through interactive 3D experiences",
                  icon: "👁️"
                },
                {
                  title: "Future-Proof Branding",
                  description: "Stay ahead of trends with cutting-edge holographic brand elements",
                  icon: "🚀"
                },
                {
                  title: "Enhanced Recognition",
                  description: "Distinctive 3D identities that stand out in crowded digital spaces",
                  icon: "✨"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.2 + index * 0.2 }}
                  className="glass-card border border-neon-cyan/30 rounded-2xl p-6 backdrop-blur-lg bg-cyber-dark/30 text-center"
                >
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-orbitron font-bold text-neon-cyan mb-3">{benefit.title}</h3>
                  <p className="text-gray-300 font-poppins">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Core Concept Section */}
          <motion.div 
            className="max-w-4xl mx-auto mb-20 p-8 rounded-3xl relative overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.8 }}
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
                transition={{ duration: 0.5, delay: 2.0 }}
                style={{
                  background: 'linear-gradient(90deg, #00ffff, #8A2BE2, #FF69B4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Beyond Logos — Into Living Experiences
              </motion.h2>
              
              <motion.p
                className="text-lg font-poppins text-gray-300 mb-8 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.2 }}
              >
                At Saktrix, we craft holographic identities that blur the line between tangible design and digital presence.
                Your brand doesn't just exist — it evolves, responds, and interacts across all realities.
              </motion.p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                {[
                  {
                    icon: "🌐",
                    title: "Dual-Realm Design",
                    description: "Seamlessly connect physical branding with digital interfaces."
                  },
                  {
                    icon: "✨",
                    title: "Holographic Visual Systems",
                    description: "Futuristic, iridescent visuals that reflect light, depth, and motion."
                  },
                  {
                    icon: "🧠",
                    title: "Sensory Branding",
                    description: "Combine sound, motion, and color psychology for emotional impact."
                  },
                  {
                    icon: "🪩",
                    title: "Adaptive Identities",
                    description: "Your brand evolves across environments — web, AR, VR, or print."
                  },
                  {
                    icon: "🔮",
                    title: "Future-Proof Storytelling",
                    description: "Designed to grow with emerging tech — from Metaverse to mixed reality."
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start p-4 rounded-xl bg-cyber-dark/30 border border-neon-cyan/20"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 2.4 + index * 0.1 }}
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

          {/* Call to Action */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.8 }}
            >
              <a 
                href="/"
                className="cyber-button-primary inline-block"
                onClick={(e) => {
                  e.preventDefault();
                  // Navigate to homepage and scroll to contact section
                  window.location.href = '/#contact';
                }}
              >
                Contact Us
              </a>
            </motion.div>
          </div>

          {/* Spacer */}
          <div className="h-40"></div>
        </div>
      </div>
    </div>
  );
};

export default HolographicIdentity;