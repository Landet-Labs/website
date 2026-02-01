
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

// This function calculates the island height at a specific point.
// It must be identical to the logic in Island.tsx to ensure correct positioning.
const getIslandHeight = (x: number, z: number): number => {
  const dist = Math.sqrt(x * x + z * z);
  const angle = Math.atan2(z, x);
  const irregularRadius = 7.0 + Math.sin(angle * 5) * 0.6 + Math.cos(angle * 2.5) * 0.4;

  if (dist > irregularRadius) return 0;

  const elevation = (Math.sin(x * 0.4) * Math.cos(z * 0.4) * 1.5) + (Math.sin(dist * 0.8) * 0.5);
  const falloff = Math.max(0, 1 - dist / irregularRadius);
  return 0.1 + elevation * falloff;
};


const Studio: React.FC = () => {

  const position = useMemo(() => {
    const x = 1.5;
    const z = 2.0;
    const y = getIslandHeight(x, z);
    return new THREE.Vector3(x, y, z);
  }, []);

  return (
    <group position={position}>
      {/* Foundation */}
      <mesh position-y={0.05}>
        <boxGeometry args={[3.2, 0.1, 2.5]} />
        <meshToonMaterial color="white" />
        <Edges color="black" />
      </mesh>

      {/* Main Walls */}
      <mesh position={[-1.55, 0.8, 0]}>
        <boxGeometry args={[0.1, 1.5, 2.5]} />
        <meshToonMaterial color="white" />
        <Edges color="black" />
      </mesh>
      <mesh position={[0, 0.8, -1.2]}>
        <boxGeometry args={[3.2, 1.5, 0.1]} />
        <meshToonMaterial color="white" />
        <Edges color="black" />
      </mesh>

      {/* Slanted Roof */}
      <mesh position={[0, 1.9, 0]} rotation-x={-0.2}>
        <boxGeometry args={[3.4, 0.1, 2.8]} />
        <meshToonMaterial color="white" />
        <Edges color="black" />
      </mesh>
      
      {/* Window Wall Frame */}
      <group position={[1.55, 0.8, 0]}>
        <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.1, 1.5, 2.5]}/>
            <meshToonMaterial color="white" />
            <Edges color="black"/>
        </mesh>
        {/* Glass */}
         <mesh position={[-0.01, 0, 0]}>
            <planeGeometry args={[2.4, 1.4]}/>
            <meshBasicMaterial color="#e0e7ff" transparent opacity={0.2} />
        </mesh>
      </group>

      {/* Interior Floor */}
       <mesh position-y={0.11}>
        <boxGeometry args={[3.0, 0.02, 2.3]} />
        <meshToonMaterial color="#f1f5f9" />
      </mesh>
       {/* Interior Wall */}
      <mesh position={[-0.5, 0.8, 0]}>
        <boxGeometry args={[0.05, 1.4, 1.8]} />
        <meshToonMaterial color="#f1f5f9" />
        <Edges color="#cbd5e1" />
      </mesh>

      {/* Cantilevered Deck */}
      <mesh position={[0, 0.06, 1.8]}>
        <boxGeometry args={[3.0, 0.08, 1.2]} />
        <meshToonMaterial color="white" />
        <Edges color="black" />
      </mesh>

    </group>
  );
};

export default Studio;