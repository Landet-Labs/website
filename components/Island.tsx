
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

const Island: React.FC = () => {
  const islandData = useMemo(() => {
    const geo = new THREE.PlaneGeometry(15, 15, 64, 64);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      
      const angle = Math.atan2(y, x);
      const irregularRadius = 7.0 + Math.sin(angle * 5) * 0.6 + Math.cos(angle * 2.5) * 0.4;

      const elevation = (Math.sin(x * 0.4) * Math.cos(y * 0.4) * 1.5) + (Math.sin(dist * 0.8) * 0.5);
      const falloff = Math.max(0, 1 - dist / irregularRadius);
      const finalHeight = 0.1 + elevation * falloff;
      pos.setZ(i, Math.max(0, finalHeight));
    }
    geo.computeVertexNormals();
    return { geometry: geo };
  }, []);

  return (
    <group>
      <mesh geometry={islandData.geometry} rotation-x={-Math.PI / 2}>
        <meshToonMaterial color="#e5e7eb" />
        <Edges threshold={15} color="#6b7280" />
      </mesh>
    </group>
  );
};

export default Island;