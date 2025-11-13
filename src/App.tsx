import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import LocomotiveScroll from 'locomotive-scroll';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Services from './pages/Services';
import About from './pages/About';
import Branding from './pages/Branding';
import UIDesign from './pages/UIDesign';
import UIDesignDetails from './pages/UIDesignDetails';
import UIUXMagic from './pages/UIUXMagic';
import Immersive3DInterfaces from './pages/Immersive3DInterfaces';
import AIPoweredPersonalization from './pages/AIPoweredPersonalization';
import SeamlessInteractions from './pages/SeamlessInteractions';
import Packaging from './pages/Packaging';
import DigitalMarketing from './pages/DigitalMarketing';
import HolographicIdentity from './pages/HolographicIdentity';
import FuturisticDesign from './pages/FuturisticDesign';
import ImmersiveExperience from './pages/ImmersiveExperience';
import FinanceIntelligence from './pages/FinanceIntelligence';
import Consulting from './pages/Consulting';
import useRippleEffect from './hooks/useRippleEffect';

// Initialize smooth scrolling
const useSmoothScroll = () => {
  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return;
    
    let scroll: any = null;
    let resizeTimeout: any = null;
    
    // Dynamically import LocomotiveScroll to avoid SSR issues
    import('locomotive-scroll').then((locomotiveModule) => {
      const LocomotiveScroll = locomotiveModule.default;
      
      // Check if we're on a mobile device
      const isMobile = window.innerWidth <= 768;
      
      // Create config object
      const config: any = {
        el: document.querySelector('[data-scroll-container]') as HTMLElement,
        smooth: !isMobile, // Only enable smooth scrolling on desktop
        smartphone: {
          smooth: false,
          breakpoint: 768
        },
        tablet: {
          smooth: false,
          breakpoint: 1024
        },
        lerp: isMobile ? 0.1 : 0.07, // Adjust lerp based on device
        multiplier: isMobile ? 0.7 : 0.8, // Reduce scroll speed multiplier on mobile
        class: 'is-revealed',
        reloadOnContextChange: true // Reload when context changes
      };
      
      scroll = new LocomotiveScroll(config);
      
      // Store the scroll instance on the container for later access
      const scrollContainer = document.querySelector('[data-scroll-container]');
      if (scrollContainer) {
        (scrollContainer as any).locomotiveScrollInstance = scroll;
      }
      
      // Update scroll on route changes
      const handleRouteChange = () => {
        setTimeout(() => {
          if (scroll) {
            scroll.update();
          }
        }, 100);
      };
      
      // Listen for route changes
      window.addEventListener('load', handleRouteChange);
      
      // Handle window resize with debounce
      const handleResize = () => {
        // Clear the previous timeout
        if (resizeTimeout) {
          clearTimeout(resizeTimeout);
        }
        
        // Set a new timeout
        resizeTimeout = setTimeout(() => {
          if (scroll) {
            // Check if device type changed
            const newIsMobile = window.innerWidth <= 768;
            if (newIsMobile !== isMobile) {
              // Device type changed, reinitialize scroll
              scroll.destroy();
              
              // Create new config object
              const newConfig: any = {
                el: document.querySelector('[data-scroll-container]') as HTMLElement,
                smooth: !newIsMobile,
                smartphone: {
                  smooth: false,
                  breakpoint: 768
                },
                tablet: {
                  smooth: false,
                  breakpoint: 1024
                },
                lerp: newIsMobile ? 0.1 : 0.07,
                multiplier: newIsMobile ? 0.7 : 0.8,
                class: 'is-revealed',
                reloadOnContextChange: true
              };
              
              scroll = new LocomotiveScroll(newConfig);
              
              // Update the stored instance
              if (scrollContainer) {
                (scrollContainer as any).locomotiveScrollInstance = scroll;
              }
            } else {
              // Just update the existing scroll
              scroll.update();
            }
          }
        }, 150); // Debounce for 150ms
      };
      
      window.addEventListener('resize', handleResize);
    });
    
    return () => {
      if (scroll) {
        scroll.destroy();
      }
      // Clean up the reference
      const scrollContainer = document.querySelector('[data-scroll-container]');
      if (scrollContainer) {
        delete (scrollContainer as any).locomotiveScrollInstance;
      }
      
      // Clear resize timeout if it exists
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }
      
      window.removeEventListener('load', () => {});
      window.removeEventListener('resize', () => {});
    };
  }, []);
};

// 3D Saktrix Logo Component
const SaktrixLogo3D = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Rotate the logo slowly
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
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
      
      {/* Floating particles around logo */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const x = Math.cos(angle) * 1.5;
        const y = Math.sin(angle * 2) * 0.5;
        const z = Math.sin(angle) * 1.5;
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial 
              color="#FF00FF" 
              emissive="#FF00FF" 
              emissiveIntensity={0.8}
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

// Floating Particle Background
const ParticleBackground = () => {
  return (
    <Stars
      radius={100}
      depth={50}
      count={5000}
      factor={4}
      saturation={0}
      fade
    />
  );
};

// Service Card Component
const ServiceCard = ({ title, description }: { title: string; description: string }) => {
  // Map titles to routes
  const getRoute = (title: string) => {
    switch(title) {
      case "Branding": return "/branding";
      case "UI/UX Design": return "/ui-design";
      case "Packaging": return "/packaging";
      case "Digital Marketing": return "/digital-marketing";
      case "Finance Intelligence": return "/finance-intelligence";
      case "Creative & Growth Consulting": return "/consulting";
      default: return "/";
    }
  };
  
  return (
    <Link to={getRoute(title)} className="cyber-card group float-animation block">
      <h3 className="text-xl font-space-grotesk font-bold text-neon-cyan mb-3 group-hover:text-neon-purple transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-300">{description}</p>
    </Link>
  );
};

// Portfolio Item Component
const PortfolioItem = ({ title, category, image }: { title: string; category: string; image: string }) => {
  const [imageSrc, setImageSrc] = useState(image);
  const [hasError, setHasError] = useState(false);

  // Preload the image to ensure it exists
  useEffect(() => {
    const img = new Image();
    img.src = image;
    img.onload = () => {
      setImageSrc(image);
      setHasError(false);
    };
    img.onerror = () => {
      console.log(`Failed to load image: ${image}`);
      setHasError(true);
      setImageSrc('');
    };
  }, [image]);

  // Determine if this portfolio item should link to a specific page
  const getPortfolioLink = () => {
    if (title === "Nexus Branding") {
      return "/branding";
    } else if (title === "EcoFlow App") {
      return "/ui-design";
    } else if (title === "Quantum Pack") {
      return "/packaging";
    } else if (title === "Stellar Campaign") {
      return "/digital-marketing";
    } else if (title === "Finance Intelligence") {
      return "/finance-intelligence";
    } else if (title === "Creative & Growth Consulting") {
      return "/consulting";
    }
    return null;
  };

  const portfolioLink = getPortfolioLink();

  // If there's a link, wrap the content in a Link component
  if (portfolioLink) {
    return (
      <Link to={portfolioLink} className="cyber-card portfolio-item aspect-square flex flex-col justify-end group float-animation relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        {/* Portfolio Image */}
        {!hasError && imageSrc ? (
          <img 
            src={imageSrc} 
            alt={title} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          // Fallback content when image fails to load
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-neon-cyan/30 rounded-full flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-neon-cyan text-sm font-space-grotesk">{title}</p>
            </div>
          </div>
        )}
        <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pb-4 transform translate-y-4 group-hover:translate-y-0">
          <h3 className="text-lg font-space-grotesk font-bold text-neon-cyan">{title}</h3>
          <p className="text-neon-purple text-sm">{category}</p>
        </div>
      </Link>
    );
  }

  // If no link, render as a regular div
  return (
    <div className="cyber-card portfolio-item aspect-square flex flex-col justify-end group float-animation relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      {/* Portfolio Image */}
      {!hasError && imageSrc ? (
        <img 
          src={imageSrc} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        // Fallback content when image fails to load
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-neon-cyan/30 rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-neon-cyan text-sm font-space-grotesk">{title}</p>
          </div>
        </div>
      )}
      <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pb-4 transform translate-y-4 group-hover:translate-y-0">
        <h3 className="text-lg font-space-grotesk font-bold text-neon-cyan">{title}</h3>
        <p className="text-neon-purple text-sm">{category}</p>
      </div>
    </div>
  );
};

// Scroll to Top Component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top when pathname changes
    window.scrollTo(0, 0);
    
    // Also scroll the locomotive scroll container if it exists
    const scrollContainer = document.querySelector('[data-scroll-container]');
    if (scrollContainer) {
      // Reset locomotive scroll position
      scrollContainer.scrollTop = 0;
      
      // If LocomotiveScroll instance is available, update it
      const scrollInstance = (scrollContainer as any).locomotiveScrollInstance;
      if (scrollInstance) {
        // Use LocomotiveScroll's scrollTo method
        scrollInstance.scrollTo(0, { duration: 0 });
        // Update the scroll instance
        setTimeout(() => {
          scrollInstance.update();
        }, 100);
      }
    }
    
    // Dispatch scroll event to trigger any scroll-based animations
    window.dispatchEvent(new Event('scroll'));
  }, [pathname]);

  return null;
};

// New Custom Cursor Component
const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const outerCursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if it's a touch device
    const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchDevice);
    
    // Hide cursor on touch devices
    if (touchDevice) {
      setIsVisible(false);
      return;
    }

    // Always show cursor on non-touch devices
    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current && outerCursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        outerCursorRef.current.style.left = `${e.clientX}px`;
        outerCursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check for interactive elements
      if (target.closest('button, a, .cyber-card, .cyber-button, input, textarea, select, .portfolio-item, .nav-link, .cyber-card *, .cyber-button-primary, form, .cyber-glow, .hover-element, [href], [tabindex], [onclick], .flipper, .perspective-1200')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseOut = () => {
      setIsHovering(false);
    };

    // Mouse enter and leave events for the entire document
    document.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    
    // Hide cursor when leaving window
    const hideCursor = () => setIsVisible(false);
    const showCursor = () => setIsVisible(true);
    
    document.addEventListener('mouseleave', hideCursor);
    document.addEventListener('mouseenter', showCursor);

    // Ensure cursor is visible on all pages
    const ensureCursorVisible = () => {
      if (cursorRef.current) {
        cursorRef.current.style.display = 'block';
      }
      if (outerCursorRef.current) {
        outerCursorRef.current.style.display = 'block';
      }
    };

    // Call immediately and on route changes
    ensureCursorVisible();
    
    // Set up a MutationObserver to detect DOM changes
    const observer = new MutationObserver(ensureCursorVisible);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mouseleave', hideCursor);
      document.removeEventListener('mouseenter', showCursor);
      observer.disconnect();
    };
  }, []);

  // Don't render cursor on touch devices
  if (isTouchDevice) {
    return null;
  }

  return (
    <>
      <div 
        ref={cursorRef}
        className={`fixed top-0 left-0 w-5 h-5 border-2 border-neon-cyan rounded-full pointer-events-none z-[10000] transform -translate-x-1/2 -translate-y-1/2 transition-all duration-100 ${
          isHovering ? 'scale-150 bg-neon-cyan/20' : ''
        } ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ display: 'block' }}
      />
      {/* Outer ring for enhanced visibility */}
      <div 
        ref={outerCursorRef}
        className={`fixed top-0 left-0 w-10 h-10 border border-neon-cyan/30 rounded-full pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
          isHovering ? 'scale-0 opacity-0' : 'opacity-70'
        } ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ display: 'block' }}
      />
    </>
  );
};

const App = () => {
  const logoRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [showHeader, setShowHeader] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { createRipple } = useRippleEffect();

  // Initialize smooth scrolling
  useSmoothScroll();

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Initial animation sequence
    if (heroRef.current) {
      // Show fixed header immediately
      setShowHeader(true);
      // Fade in hero content
      gsap.to(heroRef.current, {
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      });
    }
  }, []);

  // Services data
  const services = [
    {
      title: "Branding",
      description: "Logo design, identity, brand strategy"
    },
    {
      title: "UI/UX Design",
      description: "Web & App experiences"
    },
    {
      title: "Packaging",
      description: "3D mockups & sustainable designs"
    },
    {
      title: "Digital Marketing",
      description: "Campaigns, social media, performance ads"
    },
    {
      title: "Finance Intelligence",
      description: "Transforming brand value into measurable financial growth through data-driven creativity"
    },
    {
      title: "Creative & Growth Consulting",
      description: "Design-forward consulting that aligns product, finance, and marketing for measurable growth"
    }
  ];

  // Navigation items data
  const navItems = [
    { id: "services", title: "Services" },
    { id: "work", title: "Work" },
    { id: "about", title: "About Us" }
  ];

  // Portfolio data with full paths
  const portfolioItems = [
    { title: "Nexus Branding", category: "Branding", image: "/images/portfolio/nexus-branding.svg" },
    { title: "EcoFlow App", category: "UI/UX", image: "/images/portfolio/ecoflow-app.svg" },
    { title: "Quantum Pack", category: "Packaging", image: "/images/portfolio/quantum-pack.svg" },
    { title: "Stellar Campaign", category: "Marketing", image: "/images/portfolio/stellar-campaign.svg" },
    { title: "Finance Intelligence", category: "Finance", image: "/images/portfolio/finance-intelligence.svg" },
    { title: "Creative & Growth Consulting", category: "Consulting", image: "/images/portfolio/creative-growth-consulting.svg" }
  ];

  return (
    <div data-scroll-container className="relative w-full bg-cyber-black overflow-x-hidden bg-gradient-to-br from-cyber-black via-cyber-dark to-neon-purple/5" style={{ overscrollBehavior: 'none' }}>
      {/* Prevent overscroll on mobile devices */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        pointerEvents: 'none',
        zIndex: -1
      }}></div>
      
      {/* Scroll to Top */}
      <ScrollToTop />
      
      {/* New Custom Cursor */}
      <CustomCursor />
      
      {/* Loading Screen - Simplified */}
      {isLoading && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-cyber-black">
          <div className="relative z-10 text-4xl md:text-6xl font-orbitron font-bold text-neon-cyan animate-pulse">
            {/* SAKTRIX */}
          </div>
        </div>
      )}
      
      <Routes>
        <Route path="/" element={
          <>
            {/* Main Content - Always visible */}
            <div>
              {/* Horizontal Navigation Section - Top right side */}
              <section className="py-4 px-6 bg-cyber-dark border-b border-neon-cyan/10">
                <div className="max-w-6xl mx-auto">
                  <div className="flex justify-end">
                    <div className="flex space-x-12"> {/* Adjusted spacing for better alignment */}
                      {navItems.map((item, index) => (
                        item.id === "services" ? (
                          <Link 
                            key={index}
                            to="/services"
                            className="text-lg font-space-grotesk text-gray-300 hover:text-neon-cyan transition-colors duration-300 flex items-center group nav-link"
                            onClick={() => {
                              // Reset scroll position when navigating to a new page
                              setTimeout(() => {
                                // If LocomotiveScroll instance is available, scroll to top
                                const scrollContainer = document.querySelector('[data-scroll-container]');
                                const scrollInstance = scrollContainer ? (scrollContainer as any).locomotiveScrollInstance : null;
                                if (scrollInstance) {
                                  scrollInstance.scrollTo(0, { duration: 0 });
                                } else {
                                  window.scrollTo({ top: 0, behavior: 'auto' });
                                }
                              }, 100);
                            }}
                          >
                            <span className="group-hover:text-neon-cyan">{item.title}</span>
                          </Link>
                        ) : item.id === "about" ? (
                          <Link 
                            key={index}
                            to="/about"
                            className="text-lg font-space-grotesk text-gray-300 hover:text-neon-cyan transition-colors duration-300 flex items-center group nav-link"
                            onClick={() => {
                              // Reset scroll position when navigating to a new page
                              setTimeout(() => {
                                // If LocomotiveScroll instance is available, scroll to top
                                const scrollContainer = document.querySelector('[data-scroll-container]');
                                const scrollInstance = scrollContainer ? (scrollContainer as any).locomotiveScrollInstance : null;
                                if (scrollInstance) {
                                  scrollInstance.scrollTo(0, { duration: 0 });
                                } else {
                                  window.scrollTo({ top: 0, behavior: 'auto' });
                                }
                              }, 100);
                            }}
                          >
                            <span className="group-hover:text-neon-cyan">{item.title}</span>
                          </Link>
                        ) : (
                          <a 
                            key={index}
                            href={`#${item.id}`}
                            className="text-lg font-space-grotesk text-gray-300 hover:text-neon-cyan transition-colors duration-300 flex items-center group nav-link"
                            onClick={(e) => {
                              e.preventDefault();
                              const targetElement = document.getElementById(item.id);
                              if (targetElement) {
                                // If LocomotiveScroll instance is available, scroll to element
                                const scrollContainer = document.querySelector('[data-scroll-container]');
                                const scrollInstance = scrollContainer ? (scrollContainer as any).locomotiveScrollInstance : null;
                                if (scrollInstance) {
                                  // Get element position relative to scroll container
                                  const offsetTop = targetElement.offsetTop;
                                  scrollInstance.scrollTo(offsetTop, { duration: 1000, offset: -80 }); // Offset for fixed header
                                } else {
                                  // Add offset for fixed header
                                  const offsetTop = targetElement.offsetTop - 80;
                                  window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                                }
                              }
                            }}
                          >
                            <span className="group-hover:text-neon-cyan">{item.title}</span>
                          </a>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Hero Section */}
              <div className="relative w-full h-screen">
                {/* Animated Background */}
                <div className="absolute inset-0 z-0">
                  <Canvas>
                    <ParticleBackground />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
                    <SaktrixLogo3D />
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

                {/* Hero Content */}
                <motion.div 
                  ref={heroRef}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 transition-opacity duration-1000"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                >
                  <div className="text-center mt-32 float-animation">
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      {/* Add animated elements here if needed */}
                    </div>
                  </div>
                </motion.div>

                {/* Fixed Header Logo */}
                <motion.div 
                  className={`fixed top-6 left-6 z-30 text-2xl font-orbitron font-bold text-neon-cyan drop-shadow-[0_0_5px_rgba(0,255,255,0.7)] transition-opacity duration-500 ${showHeader ? 'opacity-100' : 'opacity-0'}`}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  whileHover={{ 
                    scale: 1.1,
                    textShadow: '0 0 10px rgba(0,255,255,0.8)'
                  }}
                >
                  SAKTRIX
                </motion.div>
              </div>

              {/* About Section */}
              <motion.section 
                className="py-16 px-6 max-w-6xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <div className="text-center mb-10">
                  <motion.h2 
                    className="heading-lg text-neon-cyan mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false, amount: 0.2 }}
                  >
                    ABOUT US
                  </motion.h2>
                  <motion.div 
                    className="w-24 h-1 bg-neon-purple mx-auto mb-8"
                    initial={{ width: 0 }}
                    whileInView={{ width: 96 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: false, amount: 0.2 }}
                  ></motion.div>
                  <motion.p 
                    className="section-description"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: false, amount: 0.2 }}
                  >
                    A creative agency specializing in Branding, UI/UX Design, Packaging, Digital Marketing, Finance Intelligence, and Creative & Growth Consulting.
                  </motion.p>
                </div>
              </motion.section>

              {/* Services Section */}
              <motion.section 
                className="py-16 px-6 bg-cyber-dark"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <div className="max-w-6xl mx-auto">
                  <div className="text-center mb-10">
                    <motion.h2 
                      className="heading-lg text-neon-cyan mb-4"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      viewport={{ once: false, amount: 0.2 }}
                    >
                      OUR SERVICES
                    </motion.h2>
                    <motion.div 
                      className="w-24 h-1 bg-neon-purple mx-auto mb-8"
                      initial={{ width: 0 }}
                      whileInView={{ width: 96 }}
                      transition={{ duration: 0.8 }}
                      viewport={{ once: false, amount: 0.2 }}
                    ></motion.div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                      <motion.div
                        key={index}
                        className="float-animation"
                        style={{ animationDelay: `${index * 0.2}s` }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        whileHover={{ y: -10 }}
                      >
                        <ServiceCard title={service.title} description={service.description} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.section>

              {/* Portfolio Section */}
              <motion.section 
                id="work"
                className="py-16 px-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <div className="max-w-6xl mx-auto">
                  <div className="text-center mb-10">
                    <motion.h2 
                      className="heading-lg text-neon-cyan mb-4"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      viewport={{ once: false, amount: 0.2 }}
                    >
                      OUR WORK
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
                    {portfolioItems.map((item, index) => (
                      <motion.div
                        key={index}
                        className="float-animation"
                        style={{ animationDelay: `${index * 0.2}s` }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        whileHover={{ y: -10 }}
                      >
                        <PortfolioItem title={item.title} category={item.category} image={item.image} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.section>

              {/* Process Section */}
              
              {/* Futuristic About + Footer Section */}
              <section className="relative py-16 px-6 bg-gradient-to-b from-cyber-black via-cyber-dark to-violet-900/20 overflow-hidden">
                {/* Moving particles background */}
                <div className="absolute inset-0 z-0">
                  <Canvas>
                    <ParticleBackground />
                    <ambientLight intensity={0.1} />
                  </Canvas>
                </div>
                
                {/* Wireframe grid overlay */}
                <div className="absolute inset-0 z-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                  }}></div>
                </div>
                
                <div className="relative z-10 max-w-6xl mx-auto">
                  {/* Animated Saktrix Logo */}
                  <div className="flex justify-center mb-12">
                    <div className="relative w-24 h-24">
                      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                        <SaktrixLogo3D />
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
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
                  </div>
                  
                  {/* About Description */}
                  <div className="text-center mb-16">
                    <h2 className="heading-md text-neon-cyan mb-6">ABOUT SAKTRIX</h2>
                    <p className="body-text max-w-3xl mx-auto mb-8">
                      We are a creative tech brand pushing the boundaries of digital innovation. 
                      At Saktrix, we blend cutting-edge technology with artistic vision to craft 
                      immersive experiences that captivate and inspire. Our multidisciplinary team 
                      of designers, developers, and strategists work together to transform ideas 
                      into extraordinary digital realities.
                    </p>
                    
                    {/* Philosophy Section */}
                    <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-cyan/20 rounded-2xl p-8 mb-12">
                      <h3 className="heading-sm text-neon-cyan mb-6">OUR PHILOSOPHY</h3>
                      <p className="text-gray-300 font-poppins mb-6">
                        We believe in the power of design and technology to create meaningful connections. 
                        Our approach combines artistic excellence with technological innovation to deliver 
                        solutions that are not only visually stunning but also functionally superior.
                      </p>
                      
                      {/* Bullet Points with Icons */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="flex items-start">
                          <div className="mt-1 mr-4 text-neon-cyan">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div className="text-left">
                            <h4 className="font-orbitron text-neon-cyan font-bold mb-1">Innovation First</h4>
                            <p className="text-gray-400 text-sm">Pioneering new approaches to digital experiences</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <div className="mt-1 mr-4 text-neon-cyan">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div className="text-left">
                            <h4 className="font-orbitron text-neon-cyan font-bold mb-1">Human-Centric</h4>
                            <p className="text-gray-400 text-sm">Designing with empathy and user experience in mind</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <div className="mt-1 mr-4 text-neon-cyan">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <div className="text-left">
                            <h4 className="font-orbitron text-neon-cyan font-bold mb-1">Quality Obsessed</h4>
                            <p className="text-gray-400 text-sm">Attention to detail in every pixel and interaction</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <div className="mt-1 mr-4 text-neon-cyan">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div className="text-left">
                            <h4 className="font-orbitron text-neon-cyan font-bold mb-1">Future Focused</h4>
                            <p className="text-gray-400 text-sm">Anticipating trends and preparing for tomorrow</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Three Columns: Quick Links, Contact, Socials */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-10">
                    {/* Quick Links */}
                    <div>
                      <h4 className="heading-sm text-neon-cyan mb-6">QUICK LINKS</h4>
                      <ul className="space-y-3">
                        {[
                          { name: 'Services', link: '/services' },
                          { name: 'Portfolio', link: '/#work' },
                          { name: 'About Us', link: '/about' },
                          { name: 'Careers', link: '#' },
                          { name: 'Blog', link: '#' }
                        ].map((item, index) => (
                          <li key={index}>
                            {item.link === '/#work' ? (
                              <a 
                                href={item.link}
                                className="text-gray-400 hover:text-neon-cyan transition-all duration-300 hover:underline hover:decoration-neon-cyan"
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (item.link === '/#work') {
                                    const workSection = document.getElementById('work');
                                    if (workSection) {
                                      // Check if LocomotiveScroll is available
                                      const scrollContainer = document.querySelector('[data-scroll-container]');
                                      const scrollInstance = scrollContainer ? (scrollContainer as any).locomotiveScrollInstance : null;
                                                                  
                                      if (scrollInstance) {
                                        // Use LocomotiveScroll to scroll to the element
                                        const offsetTop = workSection.offsetTop;
                                        scrollInstance.scrollTo(offsetTop, { duration: 1000 });
                                      } else {
                                        // Fallback to native scroll
                                        workSection.scrollIntoView({ behavior: 'smooth' });
                                      }
                                    }
                                  } else {
                                    window.location.href = item.link;
                                  }
                                }}
                              >
                                {item.name}
                              </a>
                            ) : (
                              <Link 
                                to={item.link}
                                className="text-gray-400 hover:text-neon-cyan transition-all duration-300 hover:underline hover:decoration-neon-cyan"
                              >
                                {item.name}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Contact */}
                    <div id="contact">
                      <h4 className="heading-sm text-neon-cyan mb-6">CONTACT</h4>
                      <ul className="space-y-3 text-gray-400">
                        <li className="hover:text-neon-cyan transition-all duration-300">Infosaktrix@gmail.com</li>
                        <li className="hover:text-neon-cyan transition-all duration-300">Working Days: Monday to Friday</li>
                        <li className="hover:text-neon-cyan transition-all duration-300">Timings: 10:00 AM – 6:00 PM</li>
                      </ul>
                    </div>
                    
                    {/* Socials */}
                    <div>
                      <h4 className="heading-sm text-neon-cyan mb-6">CONNECT</h4>
                      <div className="flex space-x-4">
                        {[
                          { name: 'X (Twitter)', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z', link: '#' },
                          { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.259-.014 3.668-.072 4.948-.196 4.358-2.618 6.78-6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z', link: 'https://www.instagram.com/saktrix_india?igsh=MnB0M3gxdXd5M21m' },
                          { name: 'LinkedIn', icon: 'M20.447 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', link: '#' },
                          { name: 'GitHub', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.822-1.604-2.665-.305-5.467-1.334-5.479-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z', link: '#' }
                        ].map((social, index) => (
                          <a 
                            key={index}
                            href={social.link} 
                            target={social.link !== '#' ? "_blank" : undefined}
                            rel={social.link !== '#' ? "noopener noreferrer" : undefined}
                            className="w-10 h-10 rounded-full border border-neon-cyan/30 flex items-center justify-center text-neon-cyan hover:bg-neon-cyan hover:text-cyber-black transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/50"
                            title={social.name}
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d={social.icon} />
                            </svg>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Copyright */}
                  <div className="text-center">
                    <p className="text-gray-500 font-poppins text-sm">
                      © {new Date().getFullYear()} Saktrix. All rights reserved. Crafted with passion in the digital realm.
                    </p>
                  </div>
                </div>
              </section>

              {/* Footer */}
              <footer className="py-6 px-6 border-t border-neon-cyan/10">
                <div className="max-w-6xl mx-auto text-center">
                  <p className="text-gray-400 font-poppins">
                    © 2025 Saktrix • Smart Tech • Stronger India
                  </p>
                </div>
              </footer>
            </div>
          </>
        } />
        <Route path="/services" element={<Services />} />
        <Route path="/branding" element={<Branding />} />
        <Route path="/ui-design" element={<UIDesign />} />
        <Route path="/ui-design-details" element={<UIDesignDetails />} />
        <Route path="/ui-ux-magic" element={<UIUXMagic />} />
        <Route path="/about" element={<About />} />
        <Route path="/packaging" element={<Packaging />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/holographic-identity" element={<HolographicIdentity />} />
        <Route path="/futuristic-design" element={<FuturisticDesign />} />
        <Route path="/immersive-experience" element={<ImmersiveExperience />} />
        <Route path="/finance-intelligence" element={<FinanceIntelligence />} />
        <Route path="/consulting" element={<Consulting />} />
        <Route path="/immersive-3d-interfaces" element={<Immersive3DInterfaces />} />
        <Route path="/ai-powered-personalization" element={<AIPoweredPersonalization />} />
        <Route path="/seamless-interactions" element={<SeamlessInteractions />} />

      </Routes>
    </div>
  );
};

export default App;