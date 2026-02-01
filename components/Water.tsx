
import React from 'react';
import { Grid } from '@react-three/drei';

interface WaterProps {
  theme: 'light' | 'dark';
}

const Water: React.FC<WaterProps> = ({ theme }) => {
  const colors = theme === 'dark' 
    ? { cell: '#4b5563', section: '#6b7280' } 
    : { cell: '#d1d5db', section: '#9ca3af' };

  return (
    <Grid
      position={[0, -0.5, 0]}
      args={[100, 100]}
      cellSize={1}
      cellThickness={0.5}
      cellColor={colors.cell}
      sectionSize={5}
      sectionThickness={1}
      sectionColor={colors.section}
      fadeDistance={50}
      infiniteGrid
    />
  );
};

export default Water;