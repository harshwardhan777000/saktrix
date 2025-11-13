import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, OrbitControls } from '@react-three/drei';
import * as random from 'maath/random';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import gsap from 'gsap';

// Particle background component
const ParticleBackground = (props: any) => {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = React.useState(() => {
    const positions = new Float32Array(5000 * 3);
    if (random && typeof random.inSphere === 'function') {
      return random.inSphere(positions, { radius: 1.5 });
    } else {
      // Fallback implementation
      for (let i = 0; i < positions.length; i++) {
        positions[i] = (Math.random() - 0.5) * 3;
      }
      return positions;
    }
  });
  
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

// Floating 3D Strategy Tile component
const StrategyTile = ({ 
  title, 
  description, 
  icon,
  index 
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode;
  index: number;
}) => {
  const tileRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (tileRef.current) {
      // Add slight rotation on mouse move
      const handleMouseMove = (e: MouseEvent) => {
        if (tileRef.current) {
          const rect = tileRef.current.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / 20;
          const rotateY = (centerX - x) / 20;
          
          gsap.to(tileRef.current, {
            rotationX: rotateX,
            rotationY: rotateY,
            duration: 0.5
          });
        }
      };
      
      const handleMouseLeave = () => {
        if (tileRef.current) {
          gsap.to(tileRef.current, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5
          });
        }
      };
      
      tileRef.current.addEventListener('mousemove', handleMouseMove);
      tileRef.current.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        if (tileRef.current) {
          tileRef.current.removeEventListener('mousemove', handleMouseMove);
          tileRef.current.removeEventListener('mouseleave', handleMouseLeave);
        }
      };
    }
  }, []);

  return (
    <motion.div
      ref={tileRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.3 }
      }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1
      }}
      className="relative glass-card group perspective-1000"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-violet-purple/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8 h-full flex flex-col">
        <div className="mb-6 text-neon-cyan group-hover:text-electric-blue transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4 group-hover:text-electric-blue transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-300 font-poppins flex-grow">
          {description}
        </p>
        <div className="mt-6 flex justify-end">
          <span className="text-neon-cyan group-hover:text-electric-blue transition-colors duration-300">
            →
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// Package Card component with hover effect
const PackageCard = ({ 
  title, 
  description, 
  deliverables,
  index 
}: { 
  title: string; 
  description: string; 
  deliverables: string[];
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.3 }
      }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1
      }}
      className="relative glass-card group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-violet-purple/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8 h-full flex flex-col">
        <h3 className="text-2xl font-orbitron font-bold text-neon-cyan mb-4 group-hover:text-electric-blue transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-300 font-poppins mb-6 flex-grow">
          {description}
        </p>
        <div className="mt-4">
          <h4 className="text-neon-cyan font-orbitron font-bold mb-2">Includes:</h4>
          <ul className="space-y-2">
            {deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-neon-cyan mr-2">•</span>
                <span className="text-gray-300 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6">
          <button 
            className="cyber-button-primary w-full"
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
          >
            Contact for Pricing
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Holographic Dashboard component
const HolographicDashboard = () => {
  return (
    <div className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-orbitron font-bold text-neon-cyan">Performance Metrics</h3>
        <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse"></div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-orbitron text-neon-cyan text-sm">CAC</h4>
            <span className="text-neon-cyan text-xs">↓ 12%</span>
          </div>
          <p className="text-2xl font-orbitron text-white">$84</p>
          <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-neon-cyan rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "75%" }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
            ></motion.div>
          </div>
        </div>
        
        <div className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-orbitron text-neon-cyan text-sm">LTV</h4>
            <span className="text-neon-purple text-xs">↑ 8%</span>
          </div>
          <p className="text-2xl font-orbitron text-white">$320</p>
          <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-neon-purple rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "60%" }}
              transition={{ duration: 1, delay: 0.7 }}
              viewport={{ once: true }}
            ></motion.div>
          </div>
        </div>
        
        <div className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-orbitron text-neon-cyan text-sm">Conversion</h4>
            <span className="text-neon-cyan text-xs">↑ 15%</span>
          </div>
          <p className="text-2xl font-orbitron text-white">3.2%</p>
          <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-neon-cyan rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "85%" }}
              transition={{ duration: 1, delay: 0.9 }}
              viewport={{ once: true }}
            ></motion.div>
          </div>
        </div>
        
        <div className="glass-card bg-cyber-dark/60 border border-neon-cyan/20 rounded-xl p-4">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-orbitron text-neon-cyan text-sm">NPS</h4>
            <span className="text-neon-purple text-xs">↑ 22%</span>
          </div>
          <p className="text-2xl font-orbitron text-white">64</p>
          <div className="mt-2 h-1 bg-cyber-dark rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-neon-purple rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "42%" }}
              transition={{ duration: 1, delay: 1.1 }}
              viewport={{ once: true }}
            ></motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Consulting = () => {
  // Core offerings data
  const coreOfferings = [
    {
      title: "Strategy & Roadmapping",
      description: "Market positioning, competitive analysis, and product/feature roadmaps.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    },
    {
      title: "Go-to-Market Strategy",
      description: "Pricing, channels, launch plans, and campaign blueprints.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )
    },
    {
      title: "Brand + Finance Alignment",
      description: "Connect creative investments to revenue models and ROI.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    },
    {
      title: "Investor & Funding Advisory",
      description: "Valuation prep, investor decks, pitch coaching, and due-diligence support.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    },
    {
      title: "Product & UX Strategy",
      description: "Prioritization, user research readiness, MVP planning.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    },
    {
      title: "Operational Design",
      description: "Team structures, OKRs, KPI frameworks, and process playbooks.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    }
  ];

  // Package data
  const packages = [
    {
      title: "Sprint (4 weeks)",
      description: "Quick strategy + action plan",
      deliverables: [
        "Market scan",
        "2 strategic workshops",
        "8–10 page tactical playbook",
        "1 investor slide template",
        "4-week execution roadmap"
      ]
    },
    {
      title: "Scale (12 weeks)",
      description: "Strategy + implementation support",
      deliverables: [
        "Everything in Sprint",
        "GTM plan",
        "Pricing model",
        "Analytics plan",
        "2 execution sprints",
        "GTM kit, analytics dashboard spec, investor deck"
      ]
    },
    {
      title: "Partnership (Ongoing retainer)",
      description: "Continuous strategy & fractional C-suite",
      deliverables: [
        "Monthly strategy calls",
        "KPI tracking",
        "Product prioritization",
        "Investor support",
        "Campaign reviews",
        "Rolling roadmap + monthly performance reports"
      ]
    }
  ];

  // Selling points
  const sellingPoints = [
    "🧭 Strategy rooted in measurable outcomes — not buzzwords.",
    "🔗 Creative + Financial alignment = smarter growth decisions.",
    "⚡ Rapid, tactical roadmaps for launch and scale.",
    "💬 Investor-ready narrative and visuals that close meetings.",
    "📊 Data-first recommendations with KPIs and dashboards."
  ];

  // Onboarding steps
  const onboardingSteps = [
    "Intro + alignment call (30 to 45 min)",
    "Discovery workshop + data request (research phase)",
    "Strategy sprint (2–3 workshops)",
    "Deliverable creation & review",
    "Handover + implementation support"
  ];

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleBackground />
          <OrbitControls 
            enableZoom={false} 
            autoRotate 
            autoRotateSpeed={0.5} 
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 pt-20 pb-20">
        <div className="container mx-auto px-6">
          {/* Back button */}
          <div className="mb-12">
            <Link 
              to="/services" 
              className="inline-flex items-center text-neon-cyan hover:text-electric-blue transition-colors duration-300 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Services
            </Link>
          </div>

          {/* Hero Section */}
          <div className="text-center mb-20">
            <motion.h1 
              className="text-5xl md:text-7xl font-orbitron font-bold mb-6 bg-gradient-to-r from-neon-cyan via-neon-cyan to-neon-purple bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Creative & Growth Consulting
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl font-poppins text-gray-300 mb-6 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Turn vision into strategy. Expert guidance to scale your brand, product, and finances.
            </motion.p>
            
            <motion.p 
              className="text-lg font-poppins text-gray-300 mb-10 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Design-forward consulting that aligns product, finance, and marketing for measurable growth.
            </motion.p>
            
            <motion.p 
              className="text-lg font-poppins text-gray-300 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              We pair creative craft with strategic thinking — from GTM and monetization to investor readiness and operational playbooks. Practical, future-proof advice that turns brand ideas into scalable business outcomes.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <a 
                href="/#contact" 
                className="cyber-button-primary inline-block"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = '/#contact';
                }}
              >
                Contact Us
              </a>
            </motion.div>
          </div>

          {/* Why Consulting at Saktrix */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <motion.h2 
                className="text-4xl font-orbitron font-bold text-neon-cyan mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                Why Consulting at Saktrix
              </motion.h2>
              <motion.div 
                className="w-24 h-1 bg-neon-purple mx-auto mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              ></motion.div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
              {sellingPoints.map((point, index) => (
                <motion.div
                  key={index}
                  className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  whileHover={{ y: -5 }}
                >
                  <p className="text-gray-300 font-poppins">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Core Offerings */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <motion.h2 
                className="text-4xl font-orbitron font-bold text-neon-cyan mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                Core Offerings
              </motion.h2>
              <motion.div 
                className="w-24 h-1 bg-neon-purple mx-auto mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              ></motion.div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreOfferings.map((offering, index) => (
                <StrategyTile 
                  key={index}
                  title={offering.title}
                  description={offering.description}
                  icon={offering.icon}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Packages */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <motion.h2 
                className="text-4xl font-orbitron font-bold text-neon-cyan mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                Service Packages
              </motion.h2>
              <motion.div 
                className="w-24 h-1 bg-neon-purple mx-auto mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              ></motion.div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <PackageCard 
                  key={index}
                  title={pkg.title}
                  description={pkg.description}
                  deliverables={pkg.deliverables}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* How We Work - Onboarding Flow */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <motion.h2 
                className="text-4xl font-orbitron font-bold text-neon-cyan mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                How We Work
              </motion.h2>
              <motion.div 
                className="w-24 h-1 bg-neon-purple mx-auto mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              ></motion.div>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-neon-cyan/30"></div>
                
                {/* Steps */}
                <div className="space-y-12 pl-12">
                  {onboardingSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      className="relative"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: false, amount: 0.2 }}
                    >
                      {/* Step number */}
                      <div className="absolute -left-12 top-0 w-8 h-8 rounded-full bg-neon-cyan flex items-center justify-center text-cyber-black font-bold">
                        {index + 1}
                      </div>
                      <div className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-6">
                        <p className="text-gray-300 font-poppins">{step}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mb-20">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <div className="text-5xl mb-6">❝</div>
                <p className="text-xl font-poppins text-gray-300 mb-6">
                  "Saktrix helped us align product design with revenue strategy — our conversion rate improved 36% in three months."
                </p>
                <p className="text-neon-cyan font-orbitron">— Client, Founder</p>
              </motion.div>
            </div>
          </div>

          {/* CTA Section */}
          <motion.section 
            className="py-20 px-6 relative overflow-hidden bg-gradient-to-br from-cyber-dark to-cyber-black rounded-3xl"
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
                Ready to Transform Your Strategy?
              </motion.h2>
              
              <motion.p 
                className="text-xl font-poppins text-gray-300 mb-10 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                Let's turn your creative vision into measurable business outcomes.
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
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = '/#contact';
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Contact Us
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
      </div>
    </div>
  );
};

export default Consulting;