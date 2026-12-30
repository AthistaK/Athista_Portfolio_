import React, { useEffect, useMemo, useRef } from 'react';
import { Cloud, Clouds } from '@react-three/drei';
import * as THREE from 'three';
import { createCityWindowTexture } from './textures';
import {
  ENVIRONMENT_THEMES,
  type EnvironmentTheme,
  type ThemePaletteConfig,
} from '../data/environmentThemes';

interface WorldAtmosphereProps {
  isMobile: boolean;
  reducedMotion: boolean;
  theme: EnvironmentTheme;
}

/** Custom shader gradient sky dome dynamically driven by Morning / Sunset / Night themes */
const SkyDome: React.FC<{ cfg: ThemePaletteConfig }> = ({ cfg }) => {
  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uHorizon: { value: new THREE.Color(cfg.skyHorizon) },
        uLow: { value: new THREE.Color(cfg.skyLow) },
        uMid: { value: new THREE.Color(cfg.skyMid) },
        uZenith: { value: new THREE.Color(cfg.skyZenith) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uHorizon;
        uniform vec3 uLow;
        uniform vec3 uMid;
        uniform vec3 uZenith;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(normalize(vWorldPos).y, -0.05, 1.0);
          vec3 col = mix(uHorizon, uLow, smoothstep(0.0, 0.14, h));
          col = mix(col, uMid, smoothstep(0.12, 0.36, h));
          col = mix(col, uZenith, smoothstep(0.34, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  useEffect(() => {
    mat.uniforms.uHorizon.value.set(cfg.skyHorizon);
    mat.uniforms.uLow.value.set(cfg.skyLow);
    mat.uniforms.uMid.value.set(cfg.skyMid);
    mat.uniforms.uZenith.value.set(cfg.skyZenith);
  }, [mat, cfg]);

  useEffect(() => () => mat.dispose(), [mat]);

  return (
    <mesh material={mat} scale={[460, 460, 460]}>
      <sphereGeometry args={[1, 32, 24]} />
    </mesh>
  );
};

/** Subtle architectural night starfield rendered only in the Night theme */
const NightStars: React.FC = () => {
  const geo = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    let seed = 42071;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(0.18 + rand() * 0.8);
      const r = 390 + rand() * 40;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <points geometry={geo}>
      <pointsMaterial
        color="#E8EEFA"
        size={1.6}
        sizeAttenuation
        transparent
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
};

/**
 * Multi-theme 3D Railway Atmosphere (Morning / Sunset / Night):
 * Transforms sky dome, horizon fog, key/fill/hemisphere lighting, shadows,
 * cloud layers, water reflections, hills, and distant skyline glow.
 */
export const WorldAtmosphere: React.FC<WorldAtmosphereProps> = ({ isMobile, theme }) => {
  const cfg = ENVIRONMENT_THEMES[theme] ?? ENVIRONMENT_THEMES.sunset;
  const cityRef = useRef<THREE.InstancedMesh>(null);
  const windowTex = useMemo(() => createCityWindowTexture(), []);

  const buildingData = useMemo(() => {
    const count = isMobile ? 76 : 150;
    const list: { x: number; y: number; z: number; sx: number; sy: number; sz: number }[] = [];
    let seed = 918273;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const isOriginBackdrop = i < count * 0.24;
      const isSkylineZone = i >= count * 0.24 && i < count * 0.78;
      const z = isOriginBackdrop
        ? 58 + rand() * 88
        : isSkylineZone
        ? -295 - rand() * 175
        : -24 - rand() * 290;
      const side = rand() > 0.5 ? 1 : -1;
      const minOffset = isOriginBackdrop ? 16 : isSkylineZone ? 18 : 26;
      const x = side * (minOffset + rand() * 80);
      const height = isOriginBackdrop
        ? 22 + rand() * 44
        : isSkylineZone
        ? 16 + rand() * 52
        : 10 + rand() * 30;
      const sx = isOriginBackdrop ? 11 + rand() * 16 : 7 + rand() * 13;
      const sz = isOriginBackdrop ? 11 + rand() * 16 : 7 + rand() * 13;
      const baseFloor = isSkylineZone ? -18 : -2.5;
      list.push({ x, y: baseFloor + height / 2, z, sx, sy: height, sz });
    }
    return list;
  }, [isMobile]);

  useEffect(() => {
    if (!cityRef.current) return;
    const dummy = new THREE.Object3D();
    buildingData.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.set(b.sx, b.sy, b.sz);
      dummy.updateMatrix();
      cityRef.current!.setMatrixAt(i, dummy.matrix);
    });
    cityRef.current.instanceMatrix.needsUpdate = true;
  }, [buildingData]);

  useEffect(() => () => windowTex.dispose(), [windowTex]);

  const originTowers = useMemo(() => {
    if (theme === 'night') {
      return [
        { x: -16, h: 36, z: 98, w: 16, col: '#2D3545' },
        { x: 4, h: 48, z: 114, w: 15, col: '#353F52' },
        { x: 26, h: 32, z: 94, w: 16, col: '#293040' },
        { x: -38, h: 28, z: 88, w: 15, col: '#2E3442' },
        { x: 44, h: 38, z: 108, w: 16, col: '#333C4D' },
      ];
    }
    if (theme === 'morning') {
      return [
        { x: -16, h: 36, z: 98, w: 16, col: '#E4D4BE' },
        { x: 4, h: 48, z: 114, w: 15, col: '#F0E3CE' },
        { x: 26, h: 32, z: 94, w: 16, col: '#D8C2A8' },
        { x: -38, h: 28, z: 88, w: 15, col: '#D4C3AE' },
        { x: 44, h: 38, z: 108, w: 16, col: '#E8DAC4' },
      ];
    }
    return [
      { x: -16, h: 36, z: 98, w: 16, col: '#D9A78E' },
      { x: 4, h: 48, z: 114, w: 15, col: '#E8CDB0' },
      { x: 26, h: 32, z: 94, w: 16, col: '#C98A70' },
      { x: -38, h: 28, z: 88, w: 15, col: '#C79B82' },
      { x: 44, h: 38, z: 108, w: 16, col: '#DFBEA0' },
    ];
  }, [theme]);

  return (
    <group name="world-atmosphere">
      <SkyDome cfg={cfg} />
      {cfg.showStars && <NightStars />}

      {/* Aerial horizon fog tuned to the active theme */}
      <fogExp2 attach="fog" args={[cfg.fogColor, cfg.fogDensity]} />

      {/* Balanced hemisphere + ambient fill */}
      <hemisphereLight args={[cfg.hemiSky, cfg.hemiGround, cfg.hemiIntensity]} />
      <ambientLight intensity={cfg.ambientIntensity} color={cfg.ambientColor} />

      {/* Primary directional key light (morning sun / sunset rake / cool moonlight) */}
      <directionalLight
        position={cfg.keyPos}
        intensity={cfg.keyIntensity}
        color={cfg.keyColor}
        castShadow={!isMobile}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-radius={3}
        shadow-camera-left={-44}
        shadow-camera-right={44}
        shadow-camera-top={44}
        shadow-camera-bottom={-44}
        shadow-camera-near={5}
        shadow-camera-far={165}
      />

      {/* Secondary bounce / architectural warm rim fill */}
      <directionalLight
        position={cfg.fillPos}
        intensity={cfg.fillIntensity}
        color={cfg.fillColor}
      />

      {/* Extra architectural station pool light in Night mode so train & arches shine warmly */}
      {theme === 'night' && (
        <pointLight
          position={[0, 11, 2]}
          color="#FFD394"
          intensity={140}
          distance={58}
          decay={1.6}
        />
      )}

      {/* Atmospheric cloud banks */}
      {!isMobile && (
        <Clouds material={THREE.MeshBasicMaterial} limit={40}>
          <Cloud
            position={[-22, 34, 118]}
            scale={[18, 5, 10]}
            color={cfg.cloudColorA}
            opacity={cfg.cloudOpacityA}
            segments={16}
            speed={0}
          />
          <Cloud
            position={[38, 28, 126]}
            scale={[22, 6, 12]}
            color={cfg.cloudColorB}
            opacity={cfg.cloudOpacityB}
            segments={16}
            speed={0}
          />
        </Clouds>
      )}

      {/* Travertine / earth ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.88, -220]} receiveShadow>
        <planeGeometry args={[680, 780]} />
        <meshStandardMaterial color={cfg.groundColor} roughness={0.92} metalness={0.04} />
      </mesh>

      {/* Landscaped hillsides flanking corridor */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 72, 2.2, -165]} rotation={[0, 0, side * 0.11]}>
          <boxGeometry args={[86, 6, 360]} />
          <meshStandardMaterial color={cfg.hillColor} roughness={0.96} metalness={0.02} />
        </mesh>
      ))}

      {/* Reflecting water basin below elevated bridge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -14, -370]}>
        <planeGeometry args={[520, 260]} />
        <meshStandardMaterial
          color={cfg.waterColor}
          roughness={cfg.waterRoughness}
          metalness={cfg.waterMetalness}
        />
      </mesh>

      {/* Distant architectural silhouettes closing Station 01's horizon */}
      {originTowers.map((t, i) => (
        <mesh key={i} position={[t.x, t.h / 2 - 2, t.z]}>
          <boxGeometry args={[t.w, t.h, 14]} />
          <meshStandardMaterial
            map={windowTex}
            color={t.col}
            emissive={cfg.cityEmissive}
            emissiveMap={theme === 'night' ? windowTex : undefined}
            emissiveIntensity={cfg.cityEmissiveIntensity}
            roughness={0.58}
            metalness={0.18}
          />
        </mesh>
      ))}

      <instancedMesh ref={cityRef} args={[undefined, undefined, buildingData.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          map={windowTex}
          color={cfg.cityTint}
          emissive={cfg.cityEmissive}
          emissiveMap={theme === 'night' ? windowTex : undefined}
          emissiveIntensity={cfg.cityEmissiveIntensity * 0.85}
          roughness={0.56}
          metalness={0.2}
        />
      </instancedMesh>
    </group>
  );
};
