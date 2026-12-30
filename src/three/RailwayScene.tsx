import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { ProjectItem, SkillGroup, StationId } from '../data/portfolioData';
import { ENVIRONMENT_THEMES, type EnvironmentTheme } from '../data/environmentThemes';
import { getRailFrame, journeyToU } from './railPath';
import { RailWorld } from './RailWorld';
import { WorldAtmosphere } from './WorldAtmosphere';
import { HighSpeedTrain } from './HighSpeedTrain';
import { SpeedStreaks } from './SpeedStreaks';
import { Station01Arrival } from './stations/Station01Arrival';
import { Station02About } from './stations/Station02About';
import { Station03Technology } from './stations/Station03Technology';
import { Station04Projects } from './stations/Station04Projects';
import {
  Station05Achievements,
  Station06Experience,
  Station07Contact,
} from './stations/Stations05To07';

interface CameraRigProps {
  progressRef: React.MutableRefObject<number>;
  arrivalRef: React.MutableRefObject<number>;
  speedRef: React.MutableRefObject<number>;
  hasBoarded: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Keyframed cinematic camera offsets in local rail space:
 * [rightOffset, upOffset, forwardAlongTrack]
 * Plus look-at offsets relative to train/station center.
 */
const CAM_KEYS: {
  p: number;
  offset: [number, number, number];
  look: [number, number, number];
}[] = [
  // 01 Arrival (Card LEFT) -> Train prominently framed RIGHT/CENTER
  { p: 0.0, offset: [6.8, 3.1, 20.5], look: [-0.8, 2.0, -3.5] },
  // 02 About (Card RIGHT) -> Train & pavilion framed cleanly LEFT/CENTER
  { p: 0.16, offset: [11.5, 4.4, -19.0], look: [4.2, 2.8, 2.0] },
  // 03 Technology (Card LEFT) -> 3D skill architecture framed cleanly CENTER/RIGHT
  { p: 0.33, offset: [-7.5, 9.2, -26.5], look: [-3.8, 3.8, 1.5] },
  // 04 Projects (Card RIGHT) -> Both project monuments & train framed cleanly LEFT/CENTER
  { p: 0.52, offset: [8.5, 10.6, -34.0], look: [4.2, 5.4, 2.0] },
  // 05 Experience (Card LEFT) -> Gallery arches & train framed cleanly CENTER/RIGHT
  { p: 0.69, offset: [-9.5, 6.2, -24.5], look: [-4.2, 3.4, 2.0] },
  // 06 My Journey (Card RIGHT) -> Elevated bridge & skyline framed cleanly LEFT/CENTER
  { p: 0.85, offset: [14.5, 10.6, -28.0], look: [4.8, 3.6, 1.5] },
  // 07 Contact (Card CENTER) -> Symmetrical framing of grand terminus arch ring & train behind card
  { p: 1.0, offset: [0.0, 5.8, -22.5], look: [0, 5.4, 16.0] },
];

function sampleCamKey(p: number) {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const rawT = (clamped - a.p) / (b.p - a.p);
      // Smoothstep easing for luxurious station-to-station transitions
      const t = rawT * rawT * (3 - 2 * rawT);
      return {
        offset: [
          THREE.MathUtils.lerp(a.offset[0], b.offset[0], t),
          THREE.MathUtils.lerp(a.offset[1], b.offset[1], t),
          THREE.MathUtils.lerp(a.offset[2], b.offset[2], t),
        ] as [number, number, number],
        look: [
          THREE.MathUtils.lerp(a.look[0], b.look[0], t),
          THREE.MathUtils.lerp(a.look[1], b.look[1], t),
          THREE.MathUtils.lerp(a.look[2], b.look[2], t),
        ] as [number, number, number],
      };
    }
  }
  return CAM_KEYS[CAM_KEYS.length - 1];
}

const CameraRig: React.FC<CameraRigProps> = ({
  progressRef,
  arrivalRef,
  speedRef,
  hasBoarded,
  isMobile,
  reducedMotion,
}) => {
  const { camera, pointer } = useThree();
  const smoothPos = useRef(new THREE.Vector3(6.8, 3.1, -20.5));
  const smoothLook = useRef(new THREE.Vector3(-0.8, 2.0, 3.5));
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const p = progressRef.current;
    const u = journeyToU(p);
    const frame = getRailFrame(u);
    const key = sampleCamKey(p);

    const mobilePull = isMobile ? 1.52 : 1.0;

    // Gentle subtle breathing sway during arrival before boarding
    const sway =
      !hasBoarded && !reducedMotion ? Math.sin(clock.elapsedTime * 0.45) * (isMobile ? 0.45 : 1.1) : 0;

    // Compute desired camera world position in local rail frame
    // Note: positive `forwardAlongTrack` looks down the track (-Z direction -> +frame.tan)
    // On mobile portrait viewports, pull back further, center horizontally, and elevate slightly
    // so the train and key architecture stay framed in the upper half above bottom cards.
    const rightScale = isMobile ? 0.68 : 1.0;
    const upScale = isMobile ? 1.18 : 1.0;
    desiredPos
      .copy(frame.pos)
      .addScaledVector(frame.right, key.offset[0] * mobilePull * rightScale + sway)
      .addScaledVector(frame.up, key.offset[1] * upScale + (isMobile ? 1.1 : 0))
      .addScaledVector(frame.tan, key.offset[2] * mobilePull);

    // Subtle pointer parallax on desktop for tactile depth
    if (!isMobile && !reducedMotion) {
      desiredPos.addScaledVector(frame.right, pointer.x * 0.95);
      desiredPos.addScaledVector(frame.up, pointer.y * 0.55);
    }

    // Track slightly ahead during arrival glide so the train rushes gracefully into view
    const trainLeadShift = arrivalRef.current * 4.5;
    // Lower look-at Y on mobile shifts the train upward into the visible space above bottom cards
    const lookRight = isMobile ? key.look[0] * 0.25 : key.look[0];
    const lookUp = isMobile ? Math.max(0.2, key.look[1] - 1.55) : key.look[1];
    desiredLook
      .copy(frame.pos)
      .addScaledVector(frame.right, lookRight)
      .addScaledVector(frame.up, lookUp)
      .addScaledVector(frame.tan, key.look[2] + trainLeadShift);

    const lerpRate = reducedMotion ? 1.0 : 1 - Math.exp(-6.2 * dt);
    smoothPos.current.lerp(desiredPos, lerpRate);
    smoothLook.current.lerp(desiredLook, lerpRate);

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothLook.current);

    // Subtle cinematic FOV punch proportional to real train speed for sensation of velocity
    if (camera instanceof THREE.PerspectiveCamera) {
      const baseFov = isMobile ? 64 : 46;
      const speedBoost = reducedMotion ? 0 : Math.min(isMobile ? 4.5 : 7.5, speedRef.current / 36);
      camera.fov = THREE.MathUtils.lerp(camera.fov, baseFov + speedBoost, 0.1);
      camera.updateProjectionMatrix();
    }
  });

  return null;
};

const ExposureRig: React.FC<{ exposure: number }> = ({ exposure }) => {
  const { gl } = useThree();
  useEffect(() => {
    gl.toneMappingExposure = exposure;
  }, [gl, exposure]);
  return null;
};

export interface RailwaySceneProps {
  progressRef: React.MutableRefObject<number>;
  arrivalRef: React.MutableRefObject<number>;
  speedRef: React.MutableRefObject<number>;
  activeStationId: StationId;
  hasBoarded: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  theme: EnvironmentTheme;
  onOpenStation: (id: StationId) => void;
  onSelectSkill: (skill: SkillGroup) => void;
  onSelectProject: (project: ProjectItem) => void;
  onReady: () => void;
}

export const RailwayScene: React.FC<RailwaySceneProps> = ({
  progressRef,
  arrivalRef,
  speedRef,
  activeStationId,
  hasBoarded,
  isMobile,
  reducedMotion,
  theme,
  onOpenStation,
  onSelectSkill,
  onSelectProject,
  onReady,
}) => {
  const themeCfg = ENVIRONMENT_THEMES[theme] ?? ENVIRONMENT_THEMES.sunset;
  return (
    <Canvas
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ fov: isMobile ? 64 : 46, near: 0.4, far: 520, position: isMobile ? [6.4, 4.8, -24.0] : [6.4, 3.6, -15.8] }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: themeCfg.exposure,
      }}
      onCreated={() => {
        // Allow initial frame compilation then lift loader cleanly
        setTimeout(onReady, 380);
      }}
    >
      <ExposureRig exposure={themeCfg.exposure} />

      {/* Theme-synchronized IBL reflections */}
      <Environment key={theme} resolution={isMobile ? 256 : 512} frames={1}>
        <Lightformer
          form="rect"
          intensity={themeCfg.envKeyIntensity}
          color={themeCfg.envKeyColor}
          position={[22, 18, 16]}
          rotation={[0, -Math.PI / 2.4, 0]}
          scale={[38, 14, 1]}
        />
        <Lightformer
          form="ring"
          intensity={themeCfg.envRingIntensity}
          color={themeCfg.envRingColor}
          position={[0, 22, -10]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={34}
        />
        <Lightformer
          form="rect"
          intensity={themeCfg.envFillIntensity}
          color={themeCfg.envFillColor}
          position={[-28, 12, -26]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[42, 14, 1]}
        />
      </Environment>

      <WorldAtmosphere isMobile={isMobile} reducedMotion={reducedMotion} theme={theme} />
      <RailWorld isMobile={isMobile} />

      <HighSpeedTrain
        progressRef={progressRef}
        arrivalRef={arrivalRef}
        speedRef={speedRef}
        reducedMotion={reducedMotion}
        theme={theme}
      />
      <SpeedStreaks
        progressRef={progressRef}
        speedRef={speedRef}
        reducedMotion={reducedMotion || isMobile}
      />

      <Station01Arrival />
      <Station02About
        isActive={activeStationId === 'about'}
        onOpenAbout={() => onOpenStation('about')}
        reducedMotion={reducedMotion}
      />
      <Station03Technology
        isActive={activeStationId === 'technology'}
        onSelectSkill={onSelectSkill}
        reducedMotion={reducedMotion}
      />
      <Station04Projects
        isActive={activeStationId === 'projects'}
        onSelectProject={onSelectProject}
        reducedMotion={reducedMotion}
      />
      <Station05Achievements
        isActive={activeStationId === 'achievements'}
        onOpenAchievements={() => onOpenStation('achievements')}
      />
      <Station06Experience
        isActive={activeStationId === 'experience'}
        onOpenExperience={() => onOpenStation('experience')}
      />
      <Station07Contact />

      <CameraRig
        progressRef={progressRef}
        arrivalRef={arrivalRef}
        speedRef={speedRef}
        hasBoarded={hasBoarded}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
};
