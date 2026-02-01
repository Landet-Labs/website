
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

type Theme = 'light' | 'dark';

interface ThemedComponentProps {
    theme: Theme;
}

const Tree = ({ position, scaleY, theme }) => {
    const colors = theme === 'dark' 
      ? { mesh: '#374151', edges: '#d1d5db' } 
      : { mesh: 'white', edges: 'black' };

    return (
        <group position={position}>
            <mesh scale-y={scaleY}>
                <coneGeometry args={[0.5, 3, 5]} />
                <meshToonMaterial color={colors.mesh} />
                <Edges color={colors.edges} />
            </mesh>
        </group>
    );
};

const Forest: React.FC<ThemedComponentProps> = ({ theme }) => {
  const trees = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 200; i++) {
      const x = THREE.MathUtils.randFloatSpread(40);
      const z = THREE.MathUtils.randFloat(-70, 20);
      if (Math.abs(x) < 3 && z < 10) continue;
      const scaleY = THREE.MathUtils.randFloat(0.8, 1.5);
      temp.push(<Tree key={i} position={[x, 1.5, z]} scaleY={scaleY} theme={theme}/>);
    }
    return temp;
  }, [theme]);
  return <group>{trees}</group>;
};

const Bay: React.FC<ThemedComponentProps> = ({ theme }) => {
    const colors = theme === 'dark' 
      ? { mesh: '#374151', edges: '#d1d5db' } 
      : { mesh: 'white', edges: 'black' };

    const bayData = useMemo(() => {
        const geo = new THREE.PlaneGeometry(40, 40, 128, 128);
        const pos = geo.attributes.position;

        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const dist = Math.sqrt(x*x + y*y);
            const angle = Math.atan2(y, x);

            if (angle > -Math.PI * 0.8 && angle < Math.PI * 0.8) {
                const irregularRadius = 15 + Math.sin(angle * 3) * 1.5;
                const elevation = Math.sin(dist * 0.5) * 0.5;
                const falloff = Math.max(0, 1 - dist / irregularRadius);
                const finalHeight = 0.5 + elevation * falloff * 2.0;
                pos.setZ(i, Math.max(0, finalHeight));
            } else {
                pos.setZ(i, 0);
            }
        }
        geo.computeVertexNormals();
        return geo;
    }, []);

    return (
        <group position={[0, 0, -80]}>
            <mesh geometry={bayData} rotation-x={-Math.PI / 2}>
                <meshToonMaterial color={colors.mesh} />
                <Edges threshold={15} color={colors.edges} />
            </mesh>
        </group>
    );
}

const Landscape: React.FC<ThemedComponentProps> = ({ theme }) => {
  return (
    <group>
      <Forest theme={theme} />
      <Bay theme={theme} />
    </group>
  );
};

export default Landscape;
