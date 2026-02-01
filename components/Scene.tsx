
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';
import Water from './Water';
import Landscape from './SymbolicItems'; // Renamed export in the file

interface SceneProps {
  theme: 'light' | 'dark';
}

const Scene: React.FC<SceneProps> = ({ theme }) => {
  const scroll = useScroll();
  const cameraRef = useRef<THREE.Group>(null);

  // Constants for camera travel range
  const START_Z = 35;
  const END_Z = -90;
  const LOOK_AT_END_Z = -80; // Center of the bay

  useFrame((state) => {
    const offset = scroll.offset; // 0 to 1
    
    // Camera travel logic
    state.camera.position.z = THREE.MathUtils.lerp(START_Z, END_Z, offset);
    state.camera.position.y = THREE.MathUtils.lerp(3.5, 5, offset);
    
    // Dynamic lookAt: Look ahead in the forest, then settle on the bay
    const lookAtZ = THREE.MathUtils.lerp(state.camera.position.z - 15, LOOK_AT_END_Z, offset);
    state.camera.lookAt(0, 1.5, lookAtZ);
  });

  return (
    <group ref={cameraRef}>
      {/* Lighting for sketch/toon style */}
      <ambientLight intensity={1.2} color="white" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={0.8}
        color="white"
      />
      
      {/* Visual Elements */}
      <Water theme={theme} />
      <Landscape theme={theme} />
    </group>
  );
};

export default Scene;