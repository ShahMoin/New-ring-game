import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useStore } from '../hooks/useStore';
import * as THREE from 'three';
import { Float, MeshDistortMaterial } from '@react-three/drei';

interface RingProps {
  id: string;
  color: string;
  size: number;
  initialPosition: [number, number, number];
  targetStandId: string;
  stands: { id: string; pos: [number, number, number] }[];
}

export function Ring({ id, color, size, targetStandId, stands }: RingProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringState = useStore(state => state.rings[id]);
  
  if (!ringState) return null;

  const updateRingPos = useStore(state => state.updateRingPos);
  const updateRingRotation = useStore(state => state.updateRingRotation);
  const lockRing = useStore(state => state.lockRing);
  const setHover = useStore(state => state.setHover);
  const setDragging = useStore(state => state.setDragging);
  
  const { camera, raycaster, mouse } = useThree();
  const [isDragging, setIsDragging] = useState(false);
  const [dragPlane] = useState(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
  const intersectionPoint = useMemo(() => new THREE.Vector3(), []);
  
  const snapThreshold = 1.0;

  useFrame((state) => {
    if (!meshRef.current || ringState.isLocked) return;

    if (isDragging) {
      raycaster.setFromCamera(mouse, camera);
      const intersection = raycaster.ray.intersectPlane(dragPlane, intersectionPoint);
      if (intersection) {
        updateRingPos(id, [intersection.x, ringState.position[1], intersection.z] as [number, number, number]);
      }
    }

    // Smooth position transition
    meshRef.current.position.lerp(new THREE.Vector3(...ringState.position), 0.2);
    
    // Smooth rotation transition
    const targetRot = new THREE.Euler(...ringState.rotation);
    meshRef.current.quaternion.slerp(new THREE.Quaternion().setFromEuler(targetRot), 0.2);
    
    // Slight bobbing
    if (!isDragging && !ringState.isLocked) {
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.002;
    }
  });

  const onPointerDown = (e: any) => {
    if (ringState.isLocked) return;
    e.stopPropagation();
    setIsDragging(true);
    setDragging(id);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerUp = (e: any) => {
    if (ringState.isLocked) return;
    setIsDragging(false);
    setDragging(null);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);

    // Check for snap
    const currentPos = meshRef.current?.position;
    if (!currentPos) return;

    const targetStand = stands.find(s => s.id === targetStandId);
    if (targetStand) {
      const dist = new THREE.Vector2(currentPos.x, currentPos.z).distanceTo(
        new THREE.Vector2(targetStand.pos[0], targetStand.pos[2])
      );

      // Alignment check: ring should be roughly horizontal (rotation X and Z near 0 or PI)
      const isAligned = Math.abs(meshRef.current.rotation.x % Math.PI) < 0.2 && 
                        Math.abs(meshRef.current.rotation.z % Math.PI) < 0.2;

      if (dist < snapThreshold && currentPos.y < 1.0 && isAligned) {
        lockRing(id, targetStand.pos);
        updateRingRotation(id, [Math.PI / 2, 0, 0] as [number, number, number]); // Flatten on lock
      }
    }
  };

  // Height and Rotation adjustment via scroll
  const onWheel = (e: any) => {
    if (!isDragging) return;
    
    const delta = e.deltaY * -0.01;
    
    if (e.shiftKey) {
      // Rotate around X
      const newX = ringState.rotation[0] + delta;
      updateRingRotation(id, [newX, ringState.rotation[1], ringState.rotation[2]] as [number, number, number]);
    } else if (e.altKey) {
      // Rotate around Z
      const newZ = ringState.rotation[2] + delta;
      updateRingRotation(id, [ringState.rotation[0], ringState.rotation[1], newZ] as [number, number, number]);
    } else {
      // Adjust height
      const newY = Math.max(0.1, Math.min(6, ringState.position[1] + delta));
      updateRingPos(id, [ringState.position[0], newY, ringState.position[2]] as [number, number, number]);
    }
  };

  return (
    <group onWheel={onWheel}>
      <mesh
        ref={meshRef}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerOver={() => setHover(id, true)}
        onPointerOut={() => setHover(id, false)}
        castShadow
        rotation={[Math.PI / 2, 0, 0]} // Initial horizontal orientation
      >
        <torusGeometry args={[size, 0.15, 16, 64]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={ringState.isHovered || ringState.isLocked ? 0.8 : 0.2}
          roughness={0.1}
          metalness={0.9}
        />
        
        {/* Visual indicator for "locked" */}
        {ringState.isLocked && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
             <torusGeometry args={[size + 0.1, 0.02, 8, 32]} />
             <meshBasicMaterial color={color} transparent opacity={0.5} />
          </mesh>
        )}
      </mesh>
    </group>
  );
}
