import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS, type ProjectItem } from '../../data/portfolioData';
import { getStationFrame } from '../railPath';
import { createGridFloorTexture, createSignTexture } from '../textures';

interface Station04ProjectsProps {
  isActive: boolean;
  onSelectProject: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

const AstrixMonument: React.FC<{
  project: ProjectItem;
  isActive: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}> = ({ project, isActive, onSelect, reducedMotion }) => {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, rawDelta) => {
    if (reducedMotion) return;
    const dt = Math.min(rawDelta, 0.05);
    if (ring1Ref.current) ring1Ref.current.rotation.y += dt * (hovered ? 0.9 : 0.35);
    if (coreRef.current) {
      coreRef.current.position.y = 5.4 + Math.sin(clock.elapsedTime * 1.1) * 0.16;
    }
  });

  return (
    <group
      position={[-12.5, 0, -2]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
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
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[7.4, 8.2, 0.9, 12]} />
        <meshStandardMaterial color="#e8e6e0" metalness={0.18} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <torusGeometry args={[7.1, 0.07, 8, 48]} />
        <meshStandardMaterial color="#354b4b" metalness={0.78} roughness={0.28} />
      </mesh>

      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[4.4, 5.2, 2.8, 20, 1, true]} />
        <meshPhysicalMaterial
          color="#e4eaec"
          metalness={0.25}
          roughness={0.14}
          side={THREE.DoubleSide}
          transparent
          opacity={0.72}
          clearcoat={1}
        />
      </mesh>

      <mesh ref={coreRef} position={[0, 5.4, 0]}>
        <torusGeometry args={[1.65, 0.3, 18, 40]} />
        <meshPhysicalMaterial color="#354b4b" metalness={0.8} roughness={0.2} clearcoat={0.9} />
      </mesh>

      <mesh ref={ring1Ref} position={[0, 5.4, 0]} rotation={[0.42, 0, 0]}>
        <torusGeometry args={[3.4, 0.055, 8, 48]} />
        <meshStandardMaterial color={hovered ? '#252b2d' : '#b69a68'} metalness={0.86} roughness={0.24} />
      </mesh>

      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <mesh key={i} position={[Math.cos(angle) * 4.7, 3.2, Math.sin(angle) * 4.7]}>
          <boxGeometry args={[0.26, 5.8, 0.26]} />
          <meshStandardMaterial color="#d0d5d8" metalness={0.62} roughness={0.32} />
        </mesh>
      ))}

      {isActive && (
        <Html position={[0, 9.6, 0]} center>
          <button type="button" className="world-tag" onClick={onSelect}>
            {project.name}
            <span className="world-tag-sub">Offline AI Wearable</span>
          </button>
        </Html>
      )}
    </group>
  );
};

const CareerFitMonument: React.FC<{
  project: ProjectItem;
  isActive: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}> = ({ project, isActive, onSelect, reducedMotion }) => {
  const spireRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, rawDelta) => {
    if (reducedMotion || !spireRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    spireRef.current.rotation.y += dt * (hovered ? 0.36 : 0.12);
  });

  return (
    <group
      position={[12.5, 0, -4]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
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
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[7.2, 8.2, 0.9, 6]} />
        <meshStandardMaterial color="#e8e6e0" metalness={0.18} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <torusGeometry args={[6.9, 0.07, 8, 6]} />
        <meshStandardMaterial color="#b69a68" metalness={0.86} roughness={0.26} />
      </mesh>

      <group ref={spireRef}>
        <mesh position={[0, 6.2, 0]}>
          <boxGeometry args={[2.7, 12.2, 2.7]} />
          <meshPhysicalMaterial
            color="#e7edf0"
            metalness={0.3}
            roughness={0.12}
            transparent
            opacity={0.78}
            clearcoat={1}
          />
        </mesh>

        {[0, 1, 2, 3, 4, 5].map((tier) => {
          const angle = tier * (Math.PI / 3);
          const height = 2.6 + tier * 1.65;
          return (
            <group key={tier} rotation={[0, angle, 0]}>
              <mesh position={[2.6, height / 2 + 0.35, 0]}>
                <boxGeometry args={[0.92, height, 0.92]} />
                <meshStandardMaterial
                  color={tier % 2 === 0 ? '#b69a68' : '#d0d5d8'}
                  metalness={0.78}
                  roughness={0.26}
                />
              </mesh>
            </group>
          );
        })}

        {[4.2, 7.6, 10.6].map((ry, i) => (
          <mesh key={i} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.9 - i * 0.5, 0.05, 8, 42]} />
            <meshStandardMaterial
              color={hovered ? '#252b2d' : '#b69a68'}
              metalness={0.86}
              roughness={0.25}
            />
          </mesh>
        ))}

        <mesh position={[0, 13.4, 0]}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial color="#b69a68" metalness={0.88} roughness={0.2} />
        </mesh>
      </group>

      {isActive && (
        <Html position={[0, 15.2, 0]} center>
          <button type="button" className="world-tag" onClick={onSelect}>
            {project.name}
            <span className="world-tag-sub">AI Career Platform</span>
          </button>
        </Html>
      )}
    </group>
  );
};

export const Station04Projects: React.FC<Station04ProjectsProps> = ({
  isActive,
  onSelectProject,
  reducedMotion,
}) => {
  const frame = useMemo(() => getStationFrame(0.52), []);
  const floorTex = useMemo(() => {
    const t = createGridFloorTexture('#b69a68', '#f5f4f0', 0.14);
    t.repeat.set(8, 10);
    return t;
  }, []);
  const signTex = useMemo(
    () => createSignTexture('PROJECTS', 'STATION 04 · ASTRIX & CAREERFIT', '#C97857'),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      signTex.dispose();
    };
  }, [floorTex, signTex]);

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-04-projects">
      <mesh position={[0, -0.58, -3]} receiveShadow>
        <boxGeometry args={[48, 0.4, 42]} />
        <meshStandardMaterial map={floorTex} color="#f5f4f0" roughness={0.58} metalness={0.08} />
      </mesh>

      <group position={[0, 10.8, -18]}>
        <mesh>
          <boxGeometry args={[11.2, 2.4, 0.24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0, 0.14]}>
          <planeGeometry args={[10.8, 2.15]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>

      <AstrixMonument
        project={PROJECTS[0]}
        isActive={isActive}
        onSelect={() => onSelectProject(PROJECTS[0])}
        reducedMotion={reducedMotion}
      />
      <CareerFitMonument
        project={PROJECTS[1]}
        isActive={isActive}
        onSelect={() => onSelectProject(PROJECTS[1])}
        reducedMotion={reducedMotion}
      />
    </group>
  );
};
