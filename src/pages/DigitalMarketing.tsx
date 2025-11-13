import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Text } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import * as THREE from 'three';

// Particle background component
const ParticleBackground = (props: any) => {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = React.useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));
  
  useFrame((_state, delta) => {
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

// Digital Marketing 3D Component
const DigitalMarketingModel = () => {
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
      {/* Core marketing structure */}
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
      
      {/* Outer marketing shell */}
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
      
      {/* Marketing particles */}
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
        DIGITAL MARKETING
      </Text>
    </group>
  );
};

const DigitalMarketing = () => {
  // Add missing state and controls
  const headingControls = useAnimation();
  const [activeService, setActiveService] = useState<number | null>(null);
  
  // Define missing data arrays
  const stats = [
    { value: "320%", label: "Avg. ROAS Increase" },
    { value: "280%", label: "Brand Recognition Boost" },
    { value: "75%", label: "Lower Acquisition Costs" },
    { value: "200%", label: "Repeat Customer Growth" },
    { value: "150%", label: "Social Engagement" },
    { value: "45%", label: "Reduced Churn Rate" }
  ];

  const services = [
    {
      icon: "🔍",
      title: "SEO Optimization",
      description: "Boost organic visibility and rankings with our data-driven SEO strategies.",
      details: "Our comprehensive SEO approach includes technical optimization, content strategy, and link building to improve your search engine rankings.",
      benefits: [
        "Higher search rankings",
        "Increased organic traffic",
        "Improved user experience",
        "Long-term sustainable growth"
      ]
    },
    {
      icon: "📱",
      title: "Social Media Marketing",
      description: "Engage audiences and build communities across all major social platforms.",
      details: "We create compelling content strategies tailored to each platform to maximize engagement and drive conversions.",
      benefits: [
        "Increased brand awareness",
        "Higher engagement rates",
        "Targeted audience reach",
        "Enhanced customer loyalty"
      ]
    },
    {
      icon: "🎯",
      title: "PPC Advertising",
      description: "Drive instant traffic and conversions with precisely targeted paid campaigns.",
      details: "Our PPC experts optimize every dollar spent through strategic bidding, compelling ad copy, and continuous campaign refinement.",
      benefits: [
        "Immediate visibility",
        "Precise targeting",
        "Measurable ROI",
        "Flexible budget control"
      ]
    },
    {
      icon: "📧",
      title: "Email Marketing",
      description: "Nurture leads and retain customers with personalized email campaigns.",
      details: "From welcome series to re-engagement campaigns, we create automated workflows that drive results.",
      benefits: [
        "Higher conversion rates",
        "Improved customer retention",
        "Personalized experiences",
        "Cost-effective marketing"
      ]
    },
    {
      icon: "📊",
      title: "Analytics & Insights",
      description: "Unlock the power of data with comprehensive analytics and reporting.",
      details: "We transform raw data into actionable insights that guide strategic decisions and optimize performance.",
      benefits: [
        "Data-driven decisions",
        "Performance optimization",
        "ROI measurement",
        "Competitive intelligence"
      ]
    },
    {
      icon: "🎨",
      title: "Content Marketing",
      description: "Tell your story and establish thought leadership with compelling content.",
      details: "Our content strategists create valuable, relevant content that attracts and retains your target audience.",
      benefits: [
        "Established authority",
        "Improved SEO",
        "Stronger customer relationships",
        "Increased brand loyalty"
      ]
    }
  ];

  const benefits = [
    "Increased Online Visibility",
    "Higher Conversion Rates",
    "Reduced Marketing Costs",
    "Enhanced Brand Authority",
    "Data-Driven Decision Making",
    "Scalable Growth Strategies"
  ];

  const approachSteps = [
    {
      icon: "🔬",
      title: "Research & Discovery",
      description: "Deep dive into your market, audience, and competition to uncover opportunities."
    },
    {
      icon: "🚀",
      title: "Strategy Development",
      description: "Craft a customized roadmap aligned with your business objectives and KPIs."
    },
    {
      icon: "⚙️",
      title: "Implementation",
      description: "Execute campaigns with precision across all digital touchpoints."
    },
    {
      icon: "📈",
      title: "Optimization & Growth",
      description: "Continuously refine strategies based on performance data for maximum ROI."
    }
  ];

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Animate heading
    headingControls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    });
  }, [headingControls]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-black via-gray-900 to-neon-purple/10 relative overflow-hidden" style={{ overscrollBehavior: 'none' }}>
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
          <ParticleBackground />
          <DigitalMarketingModel />
        </Canvas>
      </div>

      <div className="container mx-auto px-6 py-8 relative z-10">
        <motion.div 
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
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10 flex flex-col items-center">
        <motion.h1 
          animate={headingControls}
          className="heading-xl text-center mb-6"
        >
          Growth & Performance Marketing
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="section-description text-center mb-16"
        >
          AI-powered campaigns, SEO, and ads that elevate your digital presence and drive measurable results.
        </motion.p>

        {/* Introduction Section */}
        <motion.div 
          className="mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-8 border border-neon-cyan/20">
            <h2 className="text-2xl font-bold mb-6 text-neon-cyan font-orbitron">
              Transform Your Digital Presence
            </h2>
            <p className="text-gray-300 mb-4">
              In today's hyper-connected world, digital marketing isn't just about visibility—it's about creating meaningful connections that drive growth. 
              Our cutting-edge strategies combine data-driven insights with creative innovation to position your brand at the forefront of the digital landscape.
            </p>
            <p className="text-gray-300">
              We don't just run campaigns; we craft digital ecosystems that resonate with your audience, convert visitors into customers, 
              and transform your business objectives into measurable success stories.
            </p>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-neon-cyan/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 10px 25px -5px rgba(0, 255, 255, 0.2)'
                }}
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-neon-cyan mb-2"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Services grid */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Our Digital Marketing Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 10px 25px -5px rgba(0, 255, 255, 0.2), 0 10px 10px -5px rgba(138, 43, 226, 0.1)'
                }}
                onMouseEnter={() => setActiveService(index)}
                onMouseLeave={() => setActiveService(null)}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-neon-cyan">{service.title}</h3>
                <p className="text-gray-300 mb-4">{service.description}</p>
                {activeService === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-gray-400 mb-3">{service.details}</p>
                    <ul className="space-y-1">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center text-xs text-gray-400">
                          <svg className="w-4 h-4 mr-2 text-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Why Choose Our Digital Marketing Services?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Data-Driven Strategies",
                description: "We base every decision on actionable insights and performance metrics.",
                icon: "📊"
              },
              {
                title: "Industry Expertise",
                description: "Our team brings years of experience across diverse sectors.",
                icon: "🎓"
              },
              {
                title: "Cutting-Edge Technology",
                description: "We leverage the latest tools and platforms for optimal results.",
                icon: "💻"
              },
              {
                title: "Transparent Reporting",
                description: "Full visibility into campaign performance and ROI.",
                icon: "📈"
              },
              {
                title: "Custom Solutions",
                description: "Tailored strategies that align with your unique business goals.",
                icon: "⚙️"
              },
              {
                title: "Continuous Optimization",
                description: "We constantly refine campaigns for peak performance.",
                icon: "🔄"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start p-5 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-neon-purple/20"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.03,
                  backgroundColor: 'rgba(138, 43, 226, 0.2)',
                  boxShadow: '0 10px 25px -5px rgba(138, 43, 226, 0.2)'
                }}
              >
                <div className="text-2xl mr-4 text-neon-cyan">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-neon-cyan">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key benefits */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Key Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-center p-4 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-neon-purple/20"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(138, 43, 226, 0.2)'
                }}
              >
                <div className="mr-4 text-neon-cyan">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-medium">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Approach section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Our Data-Driven Approach
          </h2>
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-8 border border-neon-cyan/20 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-neon-cyan">Strategy & Planning</h3>
                <ul className="space-y-3">
                  <motion.li 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0, duration: 0.5 }}
                  >
                    <div className="mr-3 mt-1 text-neon-cyan">•</div>
                    <span className="text-gray-300">Audience research and persona development</span>
                  </motion.li>
                  <motion.li 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                  >
                    <div className="mr-3 mt-1 text-neon-cyan">•</div>
                    <span className="text-gray-300">Competitive analysis and market insights</span>
                  </motion.li>
                  <motion.li 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                  >
                    <div className="mr-3 mt-1 text-neon-cyan">•</div>
                    <span className="text-gray-300">Customized campaign strategies</span>
                  </motion.li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 text-neon-cyan">Execution & Optimization</h3>
                <ul className="space-y-3">
                  <motion.li 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3, duration: 0.5 }}
                  >
                    <div className="mr-3 mt-1 text-neon-cyan">•</div>
                    <span className="text-gray-300">Multi-channel campaign deployment</span>
                  </motion.li>
                  <motion.li 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                  >
                    <div className="mr-3 mt-1 text-neon-cyan">•</div>
                    <span className="text-gray-300">Real-time performance monitoring</span>
                  </motion.li>
                  <motion.li 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                  >
                    <div className="mr-3 mt-1 text-neon-cyan">•</div>
                    <span className="text-gray-300">Continuous optimization and A/B testing</span>
                  </motion.li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Case Studies Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "E-commerce Growth",
                description: "Increased online sales by 320% in 6 months through targeted campaigns.",
                results: ["320% Sales Increase", "45% Lower Acquisition Cost", "200% More Repeat Customers"],
                industry: "Retail"
              },
              {
                title: "Brand Awareness Campaign",
                description: "Boosted brand recognition by 280% across digital channels.",
                results: ["280% Brand Recognition", "150% Social Engagement", "75% Increase in Leads"],
                industry: "Technology"
              }
            ].map((study, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-neon-purple/20"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 10px 25px -5px rgba(138, 43, 226, 0.2)'
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-neon-cyan">{study.title}</h3>
                  <span className="text-xs bg-neon-cyan/20 text-neon-cyan px-2 py-1 rounded">{study.industry}</span>
                </div>
                <p className="text-gray-300 mb-4">{study.description}</p>
                <ul className="space-y-2">
                  {study.results.map((result, idx) => (
                    <motion.li 
                      key={idx}
                      className="flex items-center text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.3 + idx * 0.1, duration: 0.3 }}
                    >
                      <svg className="w-4 h-4 mr-2 text-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-gray-300">{result}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Our 4-Step Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {approachSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-neon-purple/20"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 10px 25px -5px rgba(138, 43, 226, 0.2)'
                }}
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-neon-cyan">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center text-neon-cyan">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: "How long does it take to see results from digital marketing?",
                answer: "While some initial results may be visible within the first month, significant improvements typically occur after 3-6 months of consistent campaign execution. The timeline varies based on your industry, competition, and specific goals."
              },
              {
                question: "What platforms do you specialize in?",
                answer: "We have expertise across all major digital platforms including Google Ads, Facebook, Instagram, LinkedIn, Twitter, and emerging channels. Our approach is platform-agnostic, focusing on where your audience is most active."
              },
              {
                question: "How do you measure success?",
                answer: "We use a combination of KPIs tailored to your goals, including traffic metrics, conversion rates, ROI, customer acquisition cost, and lifetime value. We provide detailed monthly reports with actionable insights."
              },
              {
                question: "Do you work with businesses of all sizes?",
                answer: "Yes, we've successfully partnered with startups, mid-sized companies, and enterprise organizations. Our strategies are customized to fit your budget, timeline, and business objectives."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm rounded-xl border border-neon-cyan/20 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7 + index * 0.1, duration: 0.5 }}
              >
                <div className="p-5 font-bold text-neon-cyan border-b border-neon-cyan/10">
                  {faq.question}
                </div>
                <div className="p-5 text-gray-300">
                  {faq.answer}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-neon-cyan">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's create a digital marketing strategy that drives real results for your business.
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-black font-bold rounded-full text-lg hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-lg"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.5), 0 0 30px rgba(138, 43, 226, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              // Scroll to the contact section on the home page
              window.location.href = '/#contact';
            }}
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>

      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&display=swap');
        .font-orbitron {
          font-family: 'Orbitron', sans-serif;
        }
        `}
      </style>
    </div>
  );
};

export default DigitalMarketing;