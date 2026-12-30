import React, { useEffect, useMemo } from 'react';
import { ContactShadows } from '@react-three/drei';
import { getStationFrame } from '../railPath';
import {
  createGridFloorTexture,
  createLimestoneBumpTexture,
  createSignTexture,
} from '../textures';

/**
 * STATION 01 — THE ARRIVAL (Heritage Sunset Terracotta & Cream Railway Terminal)
 * Inspired by grand arched colonnades at golden-peach sunset:
 * - Warm terracotta masonry side arcades with recessed cream niches & amber sconces
 * - Sweeping deep-brown steel & smoked-glass cantilevered canopy roof
 * - Warm cream travertine platforms with muted-olive heritage coping strips
 * - Teak passenger benches, terracotta planters with olive foliage, ContactShadows AO
 * - Zero columns obstructing the train or oversized editorial ATHISTA K typography
 */
export const Station01Arrival: React.FC = () => {
  const frame = useMemo(() => getStationFrame(0.0), []);
  const floorTex = useMemo(() => {
    const t = createGridFloorTexture('#a87e62', '#f2e0c4', 0.22);
    t.repeat.set(5, 18);
    return t;
  }, []);
  const bumpTex = useMemo(() => {
    const t = createLimestoneBumpTexture();
    t.repeat.set(5, 18);
    return t;
  }, []);
  const signTex = useMemo(
    () => createSignTexture('THE JOURNEY', 'STATION 01 · THE ARRIVAL', '#C97857'),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      bumpTex.dispose();
      signTex.dispose();
    };
  }, [floorTex, bumpTex, signTex]);

  return (
    <group position={frame.pos} quaternion={frame.quat} name="station-01-arrival">
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Warm cream travertine boarding platforms */}
          <mesh position={[side * 7.6, 0.34, -6]} receiveShadow>
            <boxGeometry args={[9.2, 0.92, 58]} />
            <meshStandardMaterial
              map={floorTex}
              bumpMap={bumpTex}
              bumpScale={0.024}
              color="#eedcc0"
              roughness={0.64}
              metalness={0.06}
            />
          </mesh>
          {/* Deep warm brown concrete track-pit riser */}
          <mesh position={[side * 3.02, 0.25, -6]}>
            <boxGeometry args={[0.14, 0.72, 58]} />
            <meshStandardMaterial color="#49332d" roughness={0.82} metalness={0.08} />
          </mesh>
          {/* Carved sandstone coping lip */}
          <mesh position={[side * 3.08, 0.79, -6]}>
            <boxGeometry args={[0.38, 0.08, 58]} />
            <meshStandardMaterial color="#d9bc99" roughness={0.62} metalness={0.06} />
          </mesh>
          {/* Muted olive heritage tactile strip */}
          <mesh position={[side * 3.48, 0.82, -6]}>
            <boxGeometry args={[0.14, 0.025, 57]} />
            <meshStandardMaterial color="#85865c" roughness={0.68} metalness={0.12} />
          </mesh>

          {/* Cantilevered Heritage Canopy — espresso steel rafters, terracotta fascia & warm glass */}
          <group position={[side * 7.9, 6.45, -6]}>
            {/* Rear edge girder */}
            <mesh position={[side * 3.45, 0.14, 0]} castShadow>
              <boxGeometry args={[0.42, 0.44, 56]} />
              <meshStandardMaterial color="#49332d" metalness={0.45} roughness={0.48} />
            </mesh>
            {/* Terracotta heritage cornice fascia facing tracks */}
            <mesh position={[side * -4.72, -0.05, 0]}>
              <boxGeometry args={[0.18, 0.34, 56]} />
              <meshStandardMaterial color="#c97857" roughness={0.56} metalness={0.12} />
            </mesh>
            {/* Cream trim molding under cornice */}
            <mesh position={[side * -4.64, -0.24, 0]}>
              <boxGeometry args={[0.12, 0.1, 56]} />
              <meshStandardMaterial color="#fff1d8" roughness={0.62} metalness={0.05} />
            </mesh>
            {/* Warm-tinted architectural skylight glass */}
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[9.4, 0.08, 56]} />
              <meshPhysicalMaterial
                color="#e5bfb0"
                metalness={0.16}
                roughness={0.1}
                transparent
                opacity={0.38}
                clearcoat={1}
              />
            </mesh>
            {/* Deep warm teak soffit band */}
            <mesh position={[side * 1.4, -0.06, 0]}>
              <boxGeometry args={[4.4, 0.08, 55]} />
              <meshStandardMaterial color="#6e4b3a" roughness={0.76} metalness={0.06} />
            </mesh>
            {/* Subtle warm golden linear luminaire */}
            <mesh position={[side * -1.1, -0.1, 0]}>
              <boxGeometry args={[0.2, 0.04, 52]} />
              <meshStandardMaterial
                color="#fff1d8"
                emissive="#f5c98e"
                emissiveIntensity={1.15}
              />
            </mesh>
            {/* Rafters */}
            {[-24, -16, -8, 0, 8, 16, 24].map((rz, ri) => (
              <mesh key={ri} position={[0, 0.06, rz]} rotation={[0, 0, side * 0.02]} castShadow>
                <boxGeometry args={[9.4, 0.24, 0.22]} />
                <meshStandardMaterial color="#49332d" metalness={0.42} roughness={0.46} />
              </mesh>
            ))}
          </group>

          {/* Grand Terracotta Heritage Arched Arcade flanking rear platform wall (x = ±11.6) */}
          {[-26, -16, -6, 4, 14, 24].map((pz, i) => (
            <group key={i} position={[side * 11.7, 0.8, pz]}>
              {/* Plinth base */}
              <mesh position={[0, 0.26, 0]} castShadow>
                <boxGeometry args={[1.0, 0.52, 1.3]} />
                <meshStandardMaterial color="#e8d2b2" roughness={0.72} metalness={0.04} />
              </mesh>
              {/* Terracotta masonry pier */}
              <mesh position={[0, 3.0, 0]} castShadow>
                <boxGeometry args={[0.84, 5.2, 1.05]} />
                <meshStandardMaterial color="#c97857" roughness={0.72} metalness={0.05} />
              </mesh>
              {/* Heritage pier capital molding */}
              <mesh position={[0, 5.65, 0]}>
                <boxGeometry args={[1.06, 0.24, 1.28]} />
                <meshStandardMaterial color="#fff1d8" roughness={0.68} metalness={0.04} />
              </mesh>
              {/* Soft amber architectural lantern sconce */}
              <mesh position={[side * -0.48, 3.6, 0]}>
                <sphereGeometry args={[0.16, 12, 12]} />
                <meshStandardMaterial
                  color="#fff1d8"
                  emissive="#f5c98e"
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>
          ))}

          {/* Connecting terracotta semi-circular arcade arches between piers */}
          {[-21, -11, -1, 9, 19].map((az, ai) => (
            <group key={ai} position={[side * 11.7, 5.0, az]} rotation={[0, Math.PI / 2, 0]}>
              <mesh>
                <torusGeometry args={[4.45, 0.44, 10, 28, Math.PI]} />
                <meshStandardMaterial color="#b96b4d" roughness={0.74} metalness={0.05} />
              </mesh>
              <mesh position={[0, 0, side * 0.24]}>
                <torusGeometry args={[4.08, 0.1, 8, 28, Math.PI]} />
                <meshStandardMaterial color="#fff1d8" roughness={0.68} metalness={0.04} />
              </mesh>
            </group>
          ))}

          {/* Terracotta planter beds with muted-olive foliage */}
          {[-18, -4, 10].map((gz, gi) => (
            <group key={gi} position={[side * 10.2, 0.8, gz]}>
              <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.08, 0.52, 3.4]} />
                <meshStandardMaterial color="#b86b4c" roughness={0.76} metalness={0.04} />
              </mesh>
              <mesh position={[0, 0.62, 0]}>
                <boxGeometry args={[0.84, 0.28, 3.05]} />
                <meshStandardMaterial color="#7d7e55" roughness={0.94} metalness={0.02} />
              </mesh>
            </group>
          ))}

          {/* Warm teak heritage benches with charcoal-brown cast-iron frames */}
          {[-16, -4, 8].map((bz, bi) => (
            <group key={bi} position={[side * 7.8, 0.8, bz]}>
              <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.74, 0.09, 3.0]} />
                <meshStandardMaterial color="#8f6342" roughness={0.68} metalness={0.04} />
              </mesh>
              <mesh position={[side * 0.28, 0.78, 0]} rotation={[0, 0, side * 0.14]}>
                <boxGeometry args={[0.08, 0.54, 3.0]} />
                <meshStandardMaterial color="#8f6342" roughness={0.68} metalness={0.04} />
              </mesh>
              {[-1.12, 1.12].map((lx, li) => (
                <mesh key={li} position={[0, 0.22, lx]}>
                  <boxGeometry args={[0.62, 0.44, 0.12]} />
                  <meshStandardMaterial color="#292523" metalness={0.58} roughness={0.44} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* Clean heritage cross-beam & cream signboard framing the far end of the platform */}
      <group position={[0, 9.2, -16]}>
        <mesh>
          <boxGeometry args={[24.0, 0.44, 0.48]} />
          <meshStandardMaterial color="#49332d" metalness={0.42} roughness={0.46} />
        </mesh>
        <mesh position={[0, -1.45, 0]}>
          <boxGeometry args={[9.6, 2.35, 0.26]} />
          <meshStandardMaterial color="#fff1d8" roughness={0.56} metalness={0.05} />
        </mesh>
        <mesh position={[0, -1.45, 0.14]}>
          <planeGeometry args={[9.2, 2.1]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      </group>

      {/* Subtle end-of-canopy terracotta & cream portal framing distant sunset skyline */}
      <group position={[0, 7.6, -34]}>
        <mesh>
          <boxGeometry args={[24.4, 0.4, 0.48]} />
          <meshStandardMaterial color="#49332d" metalness={0.42} roughness={0.46} />
        </mesh>
        <mesh position={[0, -0.28, 0]}>
          <boxGeometry args={[24.4, 0.12, 0.5]} />
          <meshStandardMaterial color="#c97857" roughness={0.58} metalness={0.12} />
        </mesh>
      </group>

      {/* Grounded contact ambient occlusion */}
      <ContactShadows
        position={[0, 0.04, -2]}
        opacity={0.42}
        scale={56}
        blur={2.1}
        far={8}
        resolution={512}
        color="#3a2822"
        frames={1}
      />

      <pointLight position={[0, 9.5, 0]} color="#ffe1b8" intensity={20} distance={48} decay={1.5} />
      <pointLight position={[6.5, 5.2, 12]} color="#f8caa6" intensity={16} distance={36} decay={1.6} />
    </group>
  );
};
