import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_GROUPS, type SkillGroup } from '../../data/portfolioData';
import { getStationFrame } from '../railPath';
import { createGridFloorTexture, createSignTexture } from '../textures';

interface Station03TechnologyProps {
  isActive: boolean;
  onSelectSkill: (skill: SkillGroup) => void;
  reducedMotion: boolean;
}

const SkillNode: React.FC<{
  group: SkillGroup;
  index: number;
  isActive: boolean;
  onSelect: (g: SkillGroup) => void;
  reducedMotion: boolean;
}> = ({ group, index, isActive, onSelect, reducedMotion }) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, rawDelta) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    const dt = Math.min(rawDelta, 0.05);
    if (!reducedMotion) {
      meshRef.current.rotation.y += dt * (hovered ? 1.1 : 0.3);
      meshRef.current.position.y = Math.sin(t * 0.9 + index * 0.9) * 0.16;
    }
    const targetScale = hovered ? 1.16 : 1.0;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
  });

  const renderShape = () => {
    switch (group.geometry) {
      case 'octa':
        return <octahedronGeometry args={[1.0, 0]} />;
      case 'torus':
        return <torusKnotGeometry args={[0.62, 0.18, 56, 10]} />;
      case 'box':
        return <boxGeometry args={[1.28, 1.28, 1.28]} />;
      case 'dodeca':
        return <dodecahedronGeometry args={[0.96, 0]} />;
      case 'prism':
        return <cylinderGeometry args={[0.82, 0.82, 1.32, 6]} />;
      case 'cone':
        return <coneGeometry args={[0.88, 1.56, 6]} />;
      case 'ring':
      default:
        return <torusGeometry args={[1.05, 0.2, 14, 36]} />;
    }
  };

  return (
    <group position={group.position}>
      <group
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(group);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh>
          {renderShape()}
          <meshPhysicalMaterial
            color={index % 2 === 0 ? '#c97857' : '#85865c'}
            metalness={0.78}
            roughness={0.22}
            clearcoat={0.85}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
          <torusGeometry args={[1.48, 0.03, 6, 36]} />
          <meshStandardMaterial
            color={hovered ? '#252b2d' : '#c6ccd0'}
            metalness={0.86}
            roughness={0.24}
          />
        </mesh>
      </group>

      {isActive && (
        <Html position={[0, -1.8, 0]} center>
          <button type="button" className="world-tag" onClick={() => onSelect(group)}>
            {group.title}
            <span className="world-tag-sub">{group.skills.length} skills</span>
          </button>
        </Html>
      )}
    </group>
  );
};

export const Station03Technology: React.FC<Station03TechnologyProps> = ({
  isActive,
  onSelectSkill,
  reducedMotion,
}) => {
  const frame = useMemo(() => getStationFrame(0.33), []);
  const floorTex = useMemo(() => {
    const t = createGridFloorTexture('#85865c', '#f3e2c7', 0.16);
    t.repeat.set(6, 12);
    return t;
  }, []);
  const signTex = useMemo(
    () => createSignTexture('TECHNOLOGY', 'STATION 03 · SKILL ARCHITECTURE', '#85865C'),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      signTex.dispose();
    };
  }, [floorTex, signTex]);

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-03-technology">
      <mesh position={[0, -0.42, -3]} receiveShadow>
        <boxGeometry args={[30, 0.45, 38]} />
        <meshStandardMaterial map={floorTex} color="#f5f4f0" roughness={0.55} metalness={0.08} />
      </mesh>

      {[-15, -5, 5, 13].map((z, i) => (
        <group key={i} position={[0, 1.2, z]}>
          <mesh rotation={[0, 0, Math.PI / 6]}>
            <torusGeometry args={[12.4, 0.22, 6, 6, Math.PI * 1.15]} />
            <meshStandardMaterial color="#e0e3e5" metalness={0.45} roughness={0.34} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 6]}>
            <torusGeometry args={[12.06, 0.04, 6, 6, Math.PI * 1.15]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#354b4b' : '#b69a68'}
              metalness={0.82}
              roughness={0.28}
            />
          </mesh>
        </group>
      ))}

      <group position={[0, 13.0, -13]}>
        <mesh>
          <boxGeometry args={[9.4, 2.2, 0.22]} />
          <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0, 0.12]}>
          <planeGeometry args={[9.0, 2.0]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>

      {SKILL_GROUPS.map((group, idx) => (
        <SkillNode
          key={group.id}
          group={group}
          index={idx}
          isActive={isActive}
          onSelect={onSelectSkill}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
};
