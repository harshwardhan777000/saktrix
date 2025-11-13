import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, OrbitControls, Preload } from '@react-three/drei';
import * as random from 'maath/random';
import * as THREE from 'three';
import { Howl } from 'howler';

// Add a safety check for the random import
const safeRandom = random && typeof random.inSphere === 'function' 
  ? random 
  : { 
      inSphere: (array: Float32Array, options: { radius: number }) => {
        // Simple fallback implementation
        for (let i = 0; i < array.length; i++) {
          array[i] = (Math.random() - 0.5) * 2 * options.radius;
        }
        return array;
      }
    };

// Interactive 3D Environment Component
const InteractiveVisualization = () => {
  // Audio setup for ambient sound
  const soundRef = useRef<Howl | null>(null);
  
  useEffect(() => {
    // Initialize ambient sound - only if audio files exist
    try {
      soundRef.current = new Howl({
        src: ['/audio/ambient-synth.mp3', '/audio/ambient-synth.ogg'],
        loop: true,
        volume: 0.3,
        preload: true,
        onloaderror: () => {
          console.warn('Audio file could not be loaded');
        },
        onplayerror: () => {
          console.warn('Audio could not be played');
        }
      });
      
      // Play sound when component mounts
      // Add a small delay to ensure the component is fully mounted
      const playTimeout = setTimeout(() => {
        if (soundRef.current) {
          soundRef.current.play();
        }
      }, 100);
      
      // Cleanup on unmount
      return () => {
        clearTimeout(playTimeout);
        if (soundRef.current) {
          soundRef.current.stop();
          soundRef.current.unload();
        }
      };
    } catch (error) {
      console.warn('Audio initialization failed:', error);
      // Continue without audio if there's an error
    }
  }, []);

  // Handle scroll to trigger data flow animation
  const { camera } = useThree();
  const particlesRef = useRef<THREE.Points>(null!);
  const chartsRef = useRef<THREE.Group>(null!);
  const gridRef = useRef<THREE.Group>(null!);
  
  // Generate initial particle positions
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(1000 * 3);
    for (let i = 0; i < 1000; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  // Animation based on scroll
  useFrame((state) => {
    const { clock } = state;
    
    // Rotate charts slowly
    if (chartsRef.current) {
      chartsRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.2;
      chartsRef.current.rotation.x = Math.cos(clock.elapsedTime * 0.2) * 0.1;
    }
    
    // Animate grid lines
    if (gridRef.current) {
      gridRef.current.position.z = Math.sin(clock.elapsedTime * 0.5) * 0.2;
    }
    
    // Update particle positions based on scroll
    if (particlesRef.current) {
      const time = clock.elapsedTime;
      
      // Get positions array
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      // Move particles upward to represent financial growth
      for (let i = 0; i < positions.length; i += 3) {
        // Vertical position (y-axis)
        positions[i + 1] += 0.01 * (1 + Math.sin(time + i * 0.1));
        
        // Reset if particles go too high
        if (positions[i + 1] > 5) {
          positions[i + 1] = -5;
          positions[i] = (Math.random() - 0.5) * 10;  // Randomize x position
          positions[i + 2] = (Math.random() - 0.5) * 10;  // Randomize z position
        }
      }
      
      // Mark positions as needs update
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <div className="relative w-full h-96 mt-8">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 75 }}
        dpr={[1, 2]} // Device pixel ratio
        shadows
      >
        {/* Ambient light for overall illumination */}
        <ambientLight intensity={0.5} />
        
        {/* Directional lights for depth and highlights */}
        <directionalLight
          position={[10, 10, 10]}
          intensity={1}
          color="#00FFFF"
          castShadow
        />
        <directionalLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#8A2BE2"
        />
        
        {/* Moving grid lines - horizontal plane */}
        <group ref={gridRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
          {[...Array(21)].map((_, i) => (
            <line key={`h-${i}`}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[new Float32Array([
                    -5, 0, -5 + i,
                    5, 0, -5 + i
                  ]), 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial 
                color="#00FFFF" 
                transparent 
                opacity={0.2} 
              />
            </line>
          ))}
          {[...Array(21)].map((_, i) => (
            <line key={`v-${i}`}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[new Float32Array([
                    -5 + i, 0, -5,
                    -5 + i, 0, 5
                  ]), 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial 
                color="#00FFFF" 
                transparent 
                opacity={0.2} 
              />
            </line>
          ))}
        </group>
        
        {/* Floating holographic charts */}
        <group ref={chartsRef} position={[0, 0, 0]}>
          {/* Bar chart */}
          <mesh position={[-2, 1, -2]}>
            <boxGeometry args={[0.3, 2, 0.1]} />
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
          <mesh position={[0, 1.5, -2]}>
            <boxGeometry args={[0.3, 1.5, 0.1]} />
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
          <mesh position={[2, 1, -2]}>
            <boxGeometry args={[0.3, 2, 0.1]} />
            <meshStandardMaterial
              color="#FF69B4"
              metalness={0.7}
              roughness={0.3}
              emissive="#FF69B4"
              emissiveIntensity={0.5}
              transparent={true}
              opacity={0.8}
            />
          </mesh>
          
          {/* Line chart with glowing effect */}
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([
                  -2, 0.5, 2,
                  -1, 1.5, 2,
                  0, 1, 2,
                  1, 2, 2,
                  2, 1.8, 2
                ]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial 
              color="#00FFFF" 
              linewidth={2} 
              transparent={true}
              opacity={0.8}
            />
          </line>
          
          {/* Add glow to line chart points */}
          {[{x: -2, y: 0.5}, {x: -1, y: 1.5}, {x: 0, y: 1}, {x: 1, y: 2}, {x: 2, y: 1.8}].map((point, i) => (
            <mesh key={i} position={[point.x, point.y, 2.1]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshBasicMaterial 
                color="#00FFFF" 
                transparent={true}
                opacity={0.8}
              />
            </mesh>
          ))}
          
          {/* Pie chart representation */}
          <mesh position={[0, 0.5, 2]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1, 0.2, 16, 32, Math.PI]} />
            <meshStandardMaterial
              color="#00FFFF"
              metalness={0.7}
              roughness={0.3}
              emissive="#00FFFF"
              emissiveIntensity={0.5}
              transparent={true}
              opacity={0.6}
            />
          </mesh>
        </group>
        
        {/* Glowing numeric particles */}
        <points ref={particlesRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#00FFFF"
            size={0.1}
            transparent={true}
            opacity={0.8}
            depthWrite={false}
            sizeAttenuation={true}
            blending={THREE.AdditiveBlending}
          />
        </points>
        
        {/* Camera controls - cursor movement changes camera angle */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2.5}
          enableDamping={true}
          dampingFactor={0.05}
        />
        
        {/* Preload assets for better performance */}
        <Preload all />
      </Canvas>
      
      {/* Fallback content for non-JavaScript browsers */}
      <div className="absolute inset-0 flex items-center justify-center bg-cyber-black/50 text-neon-cyan font-orbitron text-lg">
        Enable JavaScript to experience the full visualization
      </div>
    </div>
  );
};

export default InteractiveVisualization;