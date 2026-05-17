import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, PerspectiveCamera, Html } from '@react-three/drei';
import { Suspense, useEffect } from 'react';
import { useStore } from '../hooks/useStore';
import { LEVELS } from '../constants';
import { Ring } from './Ring';
import { Stand } from './Stand';

export function GameScene() {
  const currentLevelIndex = useStore(state => state.currentLevelIndex);
  const initLevel = useStore(state => state.initLevel);
  const ringStates = useStore(state => state.rings);
  const draggingRingId = useStore(state => state.draggingRingId);
  
  useEffect(() => {
    initLevel(0);
  }, [initLevel]);

  const level = LEVELS[currentLevelIndex];

  if (!level) return null;

  return (
    <div className="w-full h-full bg-slate-200" style={{ background: 'radial-gradient(circle at 50% 50%, #f1f5f9 0%, #cbd5e1 100%)' }}>
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 8, 12]} fov={40} />
        <OrbitControls 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2.2} 
          minDistance={8} 
          maxDistance={20}
          makeDefault
          enabled={!draggingRingId}
        />

        <Suspense fallback={null}>
          <ambientLight intensity={1.0} />
          <directionalLight position={[10, 15, 10]} intensity={1.5} castShadow />
          <pointLight position={[-10, 10, -10]} intensity={0.5} />

          <group position={[0, -2, 0]}>
            {/* Stands */}
            {level.stands.map((s) => (
              <Stand 
                key={s.id} 
                id={s.id} 
                position={s.pos} 
                color={s.color} 
                label={s.id.toUpperCase()} 
              />
            ))}

            {/* Rings */}
            {Object.keys(ringStates).length > 0 && level.rings.map((r) => (
              <Ring
                key={r.id}
                id={r.id}
                color={r.color}
                size={r.size}
                initialPosition={r.startPos}
                targetStandId={r.targetStandId}
                stands={level.stands}
              />
            ))}

            {/* Floor for shadows */}
            <ContactShadows 
              position={[0, 0, 0]} 
              opacity={0.15} 
              scale={40} 
              blur={2.5} 
              far={10} 
            />
            
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
              <planeGeometry args={[200, 200]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.9} emissive="#f1f5f9" emissiveIntensity={0.1} />
            </mesh>
          </group>
        </Suspense>
      </Canvas>
    </div>
  );
}
