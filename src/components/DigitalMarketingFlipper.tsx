import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface DigitalMarketingFlipperProps {
  onFlip?: (isFlipped: boolean) => void;
}

const DigitalMarketingFlipper: React.FC<DigitalMarketingFlipperProps> = ({ onFlip }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const glowControls = useAnimation();
  const iconControls = useAnimation();

  // Continuous glow animation
  useEffect(() => {
    const animateGlow = async () => {
      while (true) {
        await glowControls.start({
          boxShadow: [
            '0 0 20px rgba(0, 255, 231, 0.5)',
            '0 0 40px rgba(0, 255, 231, 0.8), 0 0 60px rgba(100, 200, 255, 0.6)',
            '0 0 20px rgba(0, 255, 231, 0.5)'
          ],
          scale: [1, 1.05, 1],
          transition: { duration: 2 }
        });
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    };

    const animateIcon = async () => {
      while (true) {
        await iconControls.start({
          rotate: [0, 10, -10, 0],
          transition: { duration: 3 }
        });
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    };

    animateGlow();
    animateIcon();

    return () => {
      // Cleanup if needed
    };
  }, [glowControls, iconControls]);

  const handleFlip = () => {
    const newFlippedState = !isFlipped;
    setIsFlipped(newFlippedState);
    if (onFlip) {
      onFlip(newFlippedState);
    }
  };

  return (
    <div className="relative group">
      {/* Ambient glow behind the flipper box */}
      <motion.div 
        className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-xl opacity-70 animate-pulse"
        animate={glowControls}
      ></motion.div>
      
      <motion.div 
        className="relative w-80 h-96 perspective-1200 cursor-pointer"
        style={{ 
          transformStyle: 'preserve-3d',
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        whileHover={{ 
          scale: 1.05,
          transition: { duration: 0.3 }
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        onClick={handleFlip}
      >
        {/* Front Face */}
        <motion.div 
          className="absolute w-full h-full rounded-3xl backdrop-filter backdrop-blur-lg border border-opacity-30 flex flex-col items-center justify-center p-6"
          style={{ 
            background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.6), rgba(30, 41, 59, 0.8))',
            borderColor: 'rgba(100, 200, 255, 0.5)',
            boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37), 0 0 20px rgba(0, 255, 231, 0.5)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            zIndex: isFlipped ? -1 : 10
          }}
          animate={glowControls}
        >
          {/* Glowing digital marketing icon - Combined social media and analytics */}
          <motion.div 
            className="w-24 h-24 mb-6 rounded-2xl flex items-center justify-center relative"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 255, 231, 0.3), rgba(150, 100, 255, 0.3))',
              boxShadow: '0 0 25px rgba(0, 255, 231, 0.8), inset 0 0 15px rgba(100, 200, 255, 0.5)',
              border: '1px solid rgba(0, 255, 231, 0.5)'
            }}
            animate={iconControls}
          >
            {/* Social Media Icons */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Facebook */}
              <motion.div 
                className="absolute top-1 left-1 w-5 h-5 bg-blue-600 rounded-sm flex items-center justify-center"
                whileHover={{ scale: 1.2 }}
              >
                <span className="text-white text-xs font-bold">f</span>
              </motion.div>
              
              {/* Twitter */}
              <motion.div 
                className="absolute top-1 right-1 w-5 h-5 bg-sky-400 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.2 }}
              >
                <span className="text-white text-xs font-bold">X</span>
              </motion.div>
              
              {/* Instagram */}
              <motion.div 
                className="absolute bottom-1 left-1 w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.2 }}
              >
                <div className="w-3 h-3 border-2 border-white rounded-full"></div>
              </motion.div>
              
              {/* Analytics Graph */}
              <motion.div 
                className="absolute bottom-1 right-1 w-5 h-5 flex items-end justify-center space-x-0.5"
                whileHover={{ scale: 1.2 }}
              >
                <motion.div 
                  className="w-1 h-1 bg-green-400 rounded-t-sm"
                  animate={{ height: ['4px', '8px', '4px'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                ></motion.div>
                <motion.div 
                  className="w-1 h-2 bg-green-400 rounded-t-sm"
                  animate={{ height: ['8px', '4px', '8px'] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                ></motion.div>
                <motion.div 
                  className="w-1 h-3 bg-green-400 rounded-t-sm"
                  animate={{ height: ['12px', '6px', '12px'] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                ></motion.div>
              </motion.div>
            </div>
            
            {/* Central Megaphone */}
            <motion.svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-12 w-12 text-cyan-300"
              viewBox="0 0 24 24" 
              fill="currentColor"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity
              }}
            >
              <path d="M15.5 10L14 8.5V6H6v3l-4 7h2l1 2h1l1-2h2l1 2h1l1-2h1l-3-5h-3.5zm-3.5 2l-1 1h-1l-1-1v-1h3v1zm-4-2V9H7v1h1zm4-3v1h3V7h-3z"/>
            </motion.svg>
          </motion.div>
          
          {/* Bold text with glow effect */}
          <motion.h3 
            className="text-3xl font-bold text-center mb-4"
            style={{
              color: '#ffffff',
              textShadow: '0 0 15px rgba(0, 255, 231, 0.9)',
              fontFamily: "'Orbitron', sans-serif",
              letterSpacing: '2px'
            }}
            animate={{
              textShadow: [
                '0 0 15px rgba(0, 255, 231, 0.9)',
                '0 0 30px rgba(0, 255, 231, 1), 0 0 40px rgba(100, 200, 255, 0.9)',
                '0 0 15px rgba(0, 255, 231, 0.9)'
              ],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            Digital Marketing
          </motion.h3>
          
          {/* Subtle gradient line */}
          <motion.div 
            className="w-32 h-1 mt-4 rounded-full"
            style={{
              background: 'linear-gradient(90deg, rgba(0, 255, 231, 0.6), rgba(100, 200, 255, 0.6), rgba(255, 0, 255, 0.6))'
            }}
            animate={{
              background: [
                'linear-gradient(90deg, rgba(0, 255, 231, 0.6), rgba(100, 200, 255, 0.6), rgba(255, 0, 255, 0.6))',
                'linear-gradient(90deg, rgba(0, 255, 231, 1), rgba(100, 200, 255, 1), rgba(255, 0, 255, 1))',
                'linear-gradient(90deg, rgba(0, 255, 231, 0.6), rgba(100, 200, 255, 0.6), rgba(255, 0, 255, 0.6))'
              ],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          ></motion.div>
          
          {/* Click to flip text */}
          <motion.p 
            className="text-gray-300 text-sm mt-6"
            animate={{
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            Click to reveal key points
          </motion.p>
        </motion.div>
        
        {/* Back Face - Key Points */}
        <motion.div 
          className="absolute w-full h-full rounded-3xl backdrop-filter backdrop-blur-lg border border-opacity-30 p-6 overflow-y-auto"
          style={{ 
            background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.7), rgba(30, 41, 59, 0.9))',
            borderColor: 'rgba(150, 100, 255, 0.6)',
            boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37), 0 0 20px rgba(150, 100, 255, 0.5)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            zIndex: isFlipped ? 10 : -1
          }}
          animate={glowControls}
        >
          {/* Header with animation */}
          <motion.div className="text-center mb-6"
            animate={{
              textShadow: [
                '0 0 4px rgba(100, 200, 255, 0.5)',
                '0 0 15px rgba(100, 200, 255, 1)',
                '0 0 4px rgba(100, 200, 255, 0.5)'
              ],
              scale: [1, 1.03, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <h3 className="text-2xl font-bold" style={{ color: '#a0e0ff' }}>
              Digital Marketing Key Points
            </h3>
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-2"></div>
          </motion.div>
          
          {/* Key Points List with Sequential Fade-ins */}
          <div className="space-y-4 h-[calc(100%-4rem)]">
            {[
              "Integrated multi-channel campaigns connecting brands to audiences",
              "Powerful social media engagement through storytelling and influencer collaborations",
              "Performance ads optimized in real time for highest ROI using data analytics",
              "Real-time campaign monitoring and adaptive strategies to boost effectiveness",
              "Use of automation and AI to customize user experiences and maximize impact"
            ].map((point, index) => (
              <motion.div
                key={index}
                className="rounded-lg p-4 flex items-start backdrop-filter backdrop-blur-sm"
                style={{
                  background: 'rgba(30, 41, 59, 0.6)',
                  border: '1px solid rgba(100, 200, 255, 0.4)',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                }}
                whileHover={{ 
                  background: 'linear-gradient(135deg, rgba(100, 200, 255, 0.3), rgba(150, 100, 255, 0.3))',
                  scale: 1.02,
                  boxShadow: '0 0 20px rgba(100, 200, 255, 0.8)',
                  transition: { duration: 0.2 }
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: 1, 
                  x: 0
                }}
                transition={{ 
                  delay: index * 0.2,
                  duration: 0.5
                }}
              >
                <motion.div 
                  className="mr-3 mt-1"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, #00FFFF, #8A2BE2)',
                      boxShadow: '0 0 8px rgba(0, 255, 255, 0.8)'
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </motion.div>
                <motion.div 
                  className="font-medium" 
                  style={{ color: '#ffffff' }}
                  whileHover={{
                    textShadow: '0 0 10px rgba(255, 255, 255, 1)',
                    transition: { duration: 0.2 }
                  }}
                >
                  {point}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DigitalMarketingFlipper;