import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as THREE from 'three';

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

// Floating 3D card component
const ServiceCard = ({ 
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.3 }
      }}
      whileInView={{ 
        y: [0, -10, 0],
      }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        y: {
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
          delay: index * 0.2
        }
      }}
      className="relative glass-card group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-violet-purple/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8 h-full flex flex-col">
        <div className="mb-6 text-neon-cyan group-hover:text-electric-blue transition-colors duration-300">
          {icon}
        </div>
        <h3 className="heading-sm text-neon-cyan mb-4 group-hover:text-electric-blue transition-colors duration-300">
          {title}
        </h3>
        <p className="body-text-sm text-gray-300 flex-grow">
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

// Floating badge component
const FloatingBadge = ({ text, index }: { text: string; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
      whileHover={{ 
        y: -5,
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      className="glass-badge"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-violet-purple/10 rounded-full blur-md opacity-50"></div>
      <div className="relative bg-cyber-dark/60 backdrop-blur-sm border border-neon-cyan/20 rounded-full px-4 py-2">
        <span className="text-sm font-space-grotesk text-neon-cyan">
          {text}
        </span>
      </div>
    </motion.div>
  );
};

const Services = () => {
  // Service data
  const services = [
    {
      title: "Brand Identity & Strategy",
      description: "We craft timeless brand systems — defining your logo, tone, and visual DNA.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
    },
    {
      title: "Next-Gen Interface Design",
      description: "Immersive and intuitive digital experiences for web & mobile.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v12h16V6H4zm4 2h2v2H8V7zm0 4h2v2H8v-2zm0 4h2v2H8v-2zm4-8h2v2h-2V7zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2zm4-8h2v2h-2V7zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2z" />
        </svg>
      )
    },
    {
      title: "Product Packaging & Concept",
      description: "Bold, minimal, and futuristic packaging design that stands out.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h16V5H4zm4 2h2v2H8V7zm0 4h2v2H8v-2zm0 4h2v2H8v-2zm4-8h2v2h-2V7zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2zm4-8h2v2h-2V7zm0 4h2v2h-2v-2zm0 4h2v2h-2v-2z" />
        </svg>
      )
    },
    {
      title: "Growth & Performance Marketing",
      description: "AI-powered campaigns, SEO, and ads that elevate your digital presence.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-2.29-2.333A17.9 17.9 0 0 1 8.027 13H4.062a8.008 8.008 0 0 0 5.648 6.667zM10.03 13c.151 2.439.848 4.73 1.97 6.752A15.905 15.905 0 0 0 13.97 13h-3.94zm9.908 0h-3.965a17.9 17.9 0 0 1-1.683 6.667A8.008 8.008 0 0 0 19.938 13zM4.062 11h3.965A17.9 17.9 0 0 1 9.71 4.333 8.008 8.008 0 0 0 4.062 11zm5.969 0h3.938A15.905 15.905 0 0 0 12 4.248 15.905 15.905 0 0 0 10.03 11zm4.259-6.667A17.9 17.9 0 0 1 15.973 11h3.965a8.008 8.008 0 0 0-5.648-6.667z" />
        </svg>
      )
    },
    {
      title: "Finance Intelligence",
      description: "Transforming brand value into measurable financial growth through data-driven creativity.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    },
    {
      title: "Creative & Growth Consulting",
      description: "Design-forward consulting that aligns product, finance, and marketing for measurable growth.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      )
    }
  ];

  // Additional badges
  const badges = [
    "3D Visuals & Animation",
    "AI Branding Systems",
    "AR/VR Brand Experience"
  ];

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleBackground />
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
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              viewport={{ once: false }}
              transition={{
                duration: 0.7,
                backgroundPosition: {
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }
              }}
            >
              Our Expertise
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-description"
            >
              Innovative, immersive, and intelligently designed experiences.
            </motion.p>
          </div>

          {/* Core Concept Section */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass-card bg-cyber-dark/80 backdrop-blur-lg border border-neon-cyan/30 rounded-2xl p-8 md:p-12"
            >
              <h2 className="heading-md text-neon-cyan mb-6 text-center">
                Beyond Interfaces — Into Living Systems
              </h2>
              <p className="body-text mb-8 text-center max-w-4xl mx-auto">
                Saktrix creates digital design systems that breathe, respond, and evolve with your audience.
                Each interaction, color shift, and transition is crafted to make your brand feel alive across every platform.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                  <div className="text-2xl text-neon-cyan">🌐</div>
                  <div>
                    <h3 className="heading-sm text-neon-cyan mb-2">Adaptive Ecosystem</h3>
                    <p className="body-text-sm">Dynamic design that evolves with user behavior and platform context.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                  <div className="text-2xl text-neon-cyan">🔄</div>
                  <div>
                    <h3 className="heading-sm text-neon-cyan mb-2">Fluid Interactivity</h3>
                    <p className="body-text-sm">Every scroll, hover, and gesture triggers meaningful animation.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                  <div className="text-2xl text-neon-cyan">🧠</div>
                  <div>
                    <h3 className="heading-sm text-neon-cyan mb-2">Responsive Intelligence</h3>
                    <p className="body-text-sm">Designs that learn, adapt, and anticipate user needs.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                  <div className="text-2xl text-neon-cyan">✨</div>
                  <div>
                    <h3 className="heading-sm text-neon-cyan mb-2">Cinematic Motion</h3>
                    <p className="body-text-sm">Micro-animations and transitions inspired by real-world movement.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                  <div className="text-2xl text-neon-cyan">🔮</div>
                  <div>
                    <h3 className="heading-sm text-neon-cyan mb-2">Evolving Visual Identity</h3>
                    <p className="body-text-sm">A living brand that grows and transforms with your story.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                  <div className="text-2xl text-neon-cyan">🌈</div>
                  <div>
                    <h3 className="heading-sm text-neon-cyan mb-2">Multi-Sensory Experience</h3>
                    <p className="body-text-sm">Combine visuals, motion, and sound for total immersion.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {services.map((service, index) => (
              <div key={index}>
                {service.title === "Next-Gen Interface Design" ? (
                  <Link to="/ui-design">
                    <ServiceCard 
                      title={service.title}
                      description={service.description}
                      icon={service.icon}
                      index={index}
                    />
                  </Link>
                ) : service.title === "Brand Identity & Strategy" ? (
                  <Link to="/branding">
                    <ServiceCard 
                      title={service.title}
                      description={service.description}
                      icon={service.icon}
                      index={index}
                    />
                  </Link>
                ) : service.title === "Product Packaging & Concept" ? (
                  <Link to="/packaging">
                    <ServiceCard 
                      title={service.title}
                      description={service.description}
                      icon={service.icon}
                      index={index}
                    />
                  </Link>
                ) : service.title === "Growth & Performance Marketing" ? (
                  <Link to="/digital-marketing">
                    <ServiceCard 
                      title={service.title}
                      description={service.description}
                      icon={service.icon}
                      index={index}
                    />
                  </Link>
                ) : service.title === "Finance Intelligence" ? (
                  <Link to="/finance-intelligence">
                    <ServiceCard 
                      title={service.title}
                      description={service.description}
                      icon={service.icon}
                      index={index}
                    />
                  </Link>
                ) : service.title === "Creative & Growth Consulting" ? (
                  <Link to="/consulting">
                    <ServiceCard 
                      title={service.title}
                      description={service.description}
                      icon={service.icon}
                      index={index}
                    />
                  </Link>
                ) : (
                  <ServiceCard 
                    title={service.title}
                    description={service.description}
                    icon={service.icon}
                    index={index}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Floating Badges */}
          <div className="flex flex-wrap justify-center gap-4">
            {badges.map((badge, index) => (
              <FloatingBadge key={index} text={badge} index={index} />
            ))}
          </div>

          {/* Call-to-Action Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="mt-20 mb-16 text-center"
          >
            <h2 className="heading-md text-neon-cyan mb-6">
              Ready to Create Your Immersive World?
            </h2>
            <p className="body-text mb-8 max-w-3xl mx-auto">
              Let's craft experiences that move people — not just pixels.<br />
              Together, we'll design systems that live, evolve, and inspire across every digital touchpoint.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-magenta-pink to-violet-purple rounded-lg blur opacity-75 animate-pulse"></div>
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
                className="relative glass-card bg-cyber-dark/30 backdrop-blur-lg border border-neon-cyan/30 rounded-lg px-8 py-4 text-lg font-orbitron font-bold text-neon-cyan hover:text-electric-blue transition-all duration-300 overflow-hidden group"
              >
                <span className="relative z-10 flex items-center">
                  🌐 Contact Us
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/20 via-magenta-pink/20 to-violet-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>
            </motion.div>
          </motion.div>

          {/* Footer Tagline */}
          <div className="mt-24 text-center">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="body-text-lg italic text-gray-400 max-w-2xl mx-auto"
            >
              "Design isn't just what you see — it's what you feel in every pixel."
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="text-neon-cyan font-orbitron mt-4"
            >
              — Saktrix Creative Agency
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;