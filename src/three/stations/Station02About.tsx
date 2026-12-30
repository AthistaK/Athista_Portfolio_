import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type * as THREE from 'three';
import { OWNER } from '../../data/portfolioData';
import { getStationFrame } from '../railPath';
import { createGridFloorTexture, createSignTexture } from '../textures';

interface Station02AboutProps {
  isActive: boolean;
  onOpenAbout: () => void;
  reducedMotion: boolean;
}

export const Station02About: React.FC<Station02AboutProps> = ({ isActive, onOpenAbout, reducedMotion }) => {
  const frame = useMemo(() => getStationFrame(0.16), []);
  const [hovered, setHovered] = useState(false);
  const beaconRef = useRef<THREE.Group>(null);

  const floorTex = useMemo(() => {
    const t = createGridFloorTexture('#c97857', '#f3e1c6', 0.16);
    t.repeat.set(3, 10);
    return t;
  }, []);
  const signTex = useMemo(
    () => createSignTexture('ABOUT', 'STATION 02 · PROFILE PAVILION', '#C97857'),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      signTex.dispose();
    };
  }, [floorTex, signTex]);

  useFrame(({ clock }) => {
    if (reducedMotion || !beaconRef.current) return;
    beaconRef.current.rotation.y = clock.elapsedTime * 0.28;
  });

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-02-about">
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 6.8, 0.25, 0]} receiveShadow>
            <boxGeometry args={[7.4, 0.78, 34]} />
            <meshStandardMaterial map={floorTex} color="#f8f8f5" roughness={0.55} metalness={0.08} />
          </mesh>
          <mesh position={[side * 3.18, 0.66, 0]}>
            <boxGeometry args={[0.12, 0.04, 33]} />
            <meshStandardMaterial color="#b69a68" metalness={0.78} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {[-11, -3.5, 4, 11.5].map((z, i) => (
        <group key={i} position={[0, 0.65, z]}>
          <mesh>
            <torusGeometry args={[10.8, 0.22, 10, 36, Math.PI]} />
            <meshStandardMaterial color="#e6e4de" metalness={0.42} roughness={0.32} />
          </mesh>
          <mesh>
            <torusGeometry args={[10.52, 0.035, 8, 36, Math.PI]} />
            <meshStandardMaterial color="#b69a68" metalness={0.84} roughness={0.26} />
          </mesh>
        </group>
      ))}

      <group position={[0, 7.8, 5.8]}>
        <mesh>
          <boxGeometry args={[9.4, 2.2, 0.22]} />
          <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0, 0.12]}>
          <planeGeometry args={[9.0, 2.0]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>

      <group
        position={[7.2, 4.0, 2.0]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenAbout();
        }}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <group ref={beaconRef}>
          <mesh>
            <octahedronGeometry args={[1.3, 0]} />
            <meshPhysicalMaterial
              color="#b69a68"
              metalness={0.84}
              roughness={0.22}
              clearcoat={0.85}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.0, 0.045, 10, 42]} />
            <meshStandardMaterial
              color={hovered ? '#252b2d' : '#354b4b'}
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>
        </group>

        {isActive && (
          <Html position={[0, -2.15, 0]} center>
            <button type="button" className="world-tag" onClick={onOpenAbout}>
              {OWNER.college}
              <span className="world-tag-sub">CSE · Sem I 9.909 · Sem II 10.00</span>
            </button>
          </Html>
        )}
      </group>
    </group>
  );
};
