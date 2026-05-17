import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';

interface StandProps {
  id: string;
  position: [number, number, number];
  color: string;
  label?: string;
}

export function Stand({ id, position, color, label }: StandProps) {
  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.7, 0.8, 0.1, 32]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.2} metalness={0.9} />
      </mesh>
      
      {/* Pole */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 3, 16]} />
        <meshStandardMaterial 
          color="#cbd5e1" 
          roughness={0.1} 
          metalness={1.0} 
        />
      </mesh>

      {/* Top Cap */}
      <mesh position={[0, 3, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
      </mesh>

      {label && (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Text
            position={[0, -0.5, 0]}
            fontSize={0.25}
            color="#64748b"
            anchorX="center"
            anchorY="middle"
          >
            {label}
          </Text>
        </Float>
      )}
    </group>
  );
}
