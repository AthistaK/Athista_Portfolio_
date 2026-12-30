import React, { useEffect, useMemo } from 'react';
import { Html } from '@react-three/drei';
import { EXPERIENCES } from '../../data/portfolioData';
import { getStationFrame } from '../railPath';
import { createGridFloorTexture, createSignTexture } from '../textures';

export const Station05Achievements: React.FC<{
  isActive: boolean;
  onOpenAchievements: () => void;
}> = ({ isActive, onOpenAchievements }) => {
  const frame = useMemo(() => getStationFrame(0.69), []);
  const floorTex = useMemo(() => {
    const t = createGridFloorTexture('#b69a68', '#f5f4f0', 0.14);
    t.repeat.set(4, 12);
    return t;
  }, []);
  const signTex = useMemo(
    () => createSignTexture('EXPERIENCE', 'STATION 05 · LEADERSHIP TIMELINE', '#C97857'),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      signTex.dispose();
    };
  }, [floorTex, signTex]);

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-05-achievements">
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 7.8, 0.2, 0]} receiveShadow>
          <boxGeometry args={[9.4, 0.72, 38]} />
          <meshStandardMaterial map={floorTex} color="#f6f5f1" roughness={0.54} metalness={0.08} />
        </mesh>
      ))}

      {[-14, -4.5, 4.5, 14].map((z, i) => (
        <group key={i} position={[0, 0.6, z]}>
          <mesh>
            <torusGeometry args={[12.8, 0.22, 10, 38, Math.PI]} />
            <meshStandardMaterial color="#e5e3dd" metalness={0.45} roughness={0.32} />
          </mesh>
          <mesh>
            <torusGeometry args={[12.5, 0.04, 8, 38, Math.PI]} />
            <meshStandardMaterial color="#b69a68" metalness={0.85} roughness={0.26} />
          </mesh>
        </group>
      ))}

      {[0, 1, 2, 3, 4, 5].map((i) => {
        const z = -9 + i * 3.6;
        const h = 2.0 + (i % 3) * 0.5;
        return (
          <group
            key={i}
            position={[-7.8, 0.6, z]}
            onClick={(e) => {
              e.stopPropagation();
              onOpenAchievements();
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh position={[0, 0.45, 0]}>
              <cylinderGeometry args={[0.72, 0.88, 0.9, 6]} />
              <meshStandardMaterial color="#dad8d2" roughness={0.58} metalness={0.14} />
            </mesh>
            <mesh position={[0, 0.9 + h / 2, 0]}>
              <boxGeometry args={[0.85, h, 0.2]} />
              <meshPhysicalMaterial color="#ffffff" metalness={0.2} roughness={0.18} clearcoat={0.9} />
            </mesh>
            <mesh position={[0, 0.94 + h, 0]}>
              <octahedronGeometry args={[0.22, 0]} />
              <meshStandardMaterial color="#b69a68" metalness={0.88} roughness={0.22} />
            </mesh>
          </group>
        );
      })}

      {[-8, -2.5, 3, 8.5].map((z, i) => (
        <group
          key={i}
          position={[8.0, 2.7 + (i % 2) * 0.65, z]}
          rotation={[0, -0.22, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onOpenAchievements();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh>
            <boxGeometry args={[2.3, 1.5, 0.14]} />
            <meshPhysicalMaterial color="#f8f8f5" metalness={0.18} roughness={0.18} clearcoat={1} />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <boxGeometry args={[2.34, 0.06, 0.16]} />
            <meshStandardMaterial color="#b69a68" metalness={0.88} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {isActive && (
        <>
          <Html position={[-7.8, 5.4, 0]} center>
            <button type="button" className="world-tag" onClick={onOpenAchievements}>
              6× Hackathon Shortlisted
              <span className="world-tag-sub">SIH · GRiD · MSME · Adobe · Tata</span>
            </button>
          </Html>
          <Html position={[7.4, 5.4, 0]} center>
            <button type="button" className="world-tag" onClick={onOpenAchievements}>
              Certifications &amp; Honors
              <span className="world-tag-sub">Microsoft · IBM · 10.00 CGPA</span>
            </button>
          </Html>
        </>
      )}

      <group position={[0, 9.8, -14]}>
        <mesh>
          <boxGeometry args={[9.8, 2.2, 0.24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0, 0.14]}>
          <planeGeometry args={[9.4, 2.0]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>
    </group>
  );
};

export const Station06Experience: React.FC<{
  isActive: boolean;
  onOpenExperience: () => void;
}> = ({ isActive, onOpenExperience }) => {
  const frame = useMemo(() => getStationFrame(0.85), []);
  const signTex = useMemo(
    () => createSignTexture('MY JOURNEY', 'STATION 06 · MILESTONES & HONORS', '#85865C'),
    []
  );

  useEffect(() => {
    return () => {
      signTex.dispose();
    };
  }, [signTex]);

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-06-experience">
      {[-12, 12].map((pz, idx) => (
        <group key={idx} position={[0, 0, pz]}>
          {[-4.6, 4.6].map((px, i) => (
            <group key={i} position={[px, 8.5, 0]}>
              <mesh>
                <boxGeometry args={[0.92, 22, 1.3]} />
                <meshStandardMaterial color="#e8e6e0" metalness={0.28} roughness={0.38} />
              </mesh>
              <mesh position={[0, 2, px > 0 ? -0.5 : 0.5]}>
                <boxGeometry args={[0.08, 18, 0.08]} />
                <meshStandardMaterial color="#b69a68" metalness={0.86} roughness={0.26} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 17.5, 0]}>
            <boxGeometry args={[10.4, 0.85, 1.15]} />
            <meshStandardMaterial color="#dfe2e4" metalness={0.5} roughness={0.32} />
          </mesh>
        </group>
      ))}

      {[-12, 12].map((pz, pIdx) =>
        [-4.6, 4.6].map((px, sIdx) =>
          [-10, -6, 6, 10].map((offset, cIdx) => (
            <mesh
              key={`${pIdx}-${sIdx}-${cIdx}`}
              position={[px, 8.5, pz + offset * 0.5]}
              rotation={[offset > 0 ? 0.52 : -0.52, 0, 0]}
            >
              <cylinderGeometry args={[0.036, 0.036, 18.2, 6]} />
              <meshStandardMaterial color="#9aa4a9" metalness={0.88} roughness={0.26} />
            </mesh>
          ))
        )
      )}

      {EXPERIENCES.map((exp, i) => {
        const x = i === 0 ? -7.2 : i === 1 ? 0 : 7.2;
        const y = i === 1 ? 6.8 : 2.6;
        const z = i === 1 ? -4 : 0;
        return (
          <group
            key={exp.id}
            position={[x, y, z]}
            onClick={(e) => {
              e.stopPropagation();
              onOpenExperience();
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh>
              <boxGeometry args={[3.8, 1.85, 0.16]} />
              <meshPhysicalMaterial color="#ffffff" metalness={0.14} roughness={0.18} clearcoat={0.9} />
            </mesh>
            <mesh position={[0, 0.96, 0]}>
              <boxGeometry args={[3.84, 0.07, 0.18]} />
              <meshStandardMaterial color={i === 1 ? '#354b4b' : '#b69a68'} metalness={0.82} roughness={0.25} />
            </mesh>
            {isActive && (
              <Html position={[0, 1.55, 0]} center>
                <button type="button" className="world-tag" onClick={onOpenExperience}>
                  {exp.title.split('—')[0].trim()}
                  <span className="world-tag-sub">{exp.metric} · {exp.period}</span>
                </button>
              </Html>
            )}
          </group>
        );
      })}

      <group position={[0, 15.0, -3.5]}>
        <mesh>
          <boxGeometry args={[9.8, 2.2, 0.24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0, 0.14]}>
          <planeGeometry args={[9.4, 2.0]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>
    </group>
  );
};

export const Station07Contact: React.FC = () => {
  const frame = useMemo(() => getStationFrame(1.0), []);
  const floorTex = useMemo(() => {
    const t = createGridFloorTexture('#b69a68', '#f5f4f0', 0.14);
    t.repeat.set(5, 10);
    return t;
  }, []);
  const signTex = useMemo(
    () => createSignTexture('CONTACT', 'STATION 07 · DESTINATION', '#C97857'),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      signTex.dispose();
    };
  }, [floorTex, signTex]);

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-07-contact">
      <mesh position={[0, -0.35, -6]} receiveShadow>
        <cylinderGeometry args={[20, 22, 0.72, 48]} />
        <meshStandardMaterial map={floorTex} color="#f5f4f0" roughness={0.5} metalness={0.1} />
      </mesh>

      {[-16, -9, -2, 5, 12].map((z, i) => (
        <group key={i} position={[0, 0.2, z]}>
          <mesh>
            <torusGeometry args={[14.2, 0.3, 12, 42, Math.PI]} />
            <meshStandardMaterial color="#eae8e2" metalness={0.32} roughness={0.32} />
          </mesh>
          <mesh>
            <torusGeometry args={[13.8, 0.05, 8, 42, Math.PI]} />
            <meshStandardMaterial color="#b69a68" metalness={0.86} roughness={0.26} />
          </mesh>
        </group>
      ))}

      <group position={[0, 6.4, -22]}>
        <mesh>
          <torusGeometry args={[7.8, 0.32, 14, 64]} />
          <meshStandardMaterial color="#e4e2dc" metalness={0.35} roughness={0.28} />
        </mesh>
        <mesh>
          <torusGeometry args={[7.15, 0.09, 10, 64]} />
          <meshStandardMaterial color="#b69a68" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh>
          <torusGeometry args={[5.15, 0.05, 10, 56]} />
          <meshStandardMaterial color="#354b4b" metalness={0.8} roughness={0.28} />
        </mesh>
      </group>

      <group position={[0, 11.4, -14]}>
        <mesh>
          <boxGeometry args={[9.4, 2.2, 0.24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0, 0.14]}>
          <planeGeometry args={[9.0, 2.0]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>
    </group>
  );
};
