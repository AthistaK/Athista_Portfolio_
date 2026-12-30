import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { getRailFrame, journeyToU, TOTAL_RAIL_LENGTH } from './railPath';
import { ENVIRONMENT_THEMES, type EnvironmentTheme } from '../data/environmentThemes';

interface HighSpeedTrainProps {
  progressRef: React.MutableRefObject<number>;
  arrivalRef: React.MutableRefObject<number>;
  speedRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  theme: EnvironmentTheme;
}

const MODEL_URL = '/models/high-speed-train.glb';
const LUXURY_ALBEDO_URL = '/models/train-heritage-albedo.jpg';
const CAR_LENGTH = 20.0;
const COUPLER_GAP = 0.5;
const CAR_SPACING = CAR_LENGTH + COUPLER_GAP;
const RAIL_TOP_Y = 0.16;

useGLTF.preload(MODEL_URL);
useTexture.preload(LUXURY_ALBEDO_URL);

/**
 * Configures cloned GLB train meshes with bespoke 2K brushed-silver/titanium/muted-teal
 * albedo atlas (preserving baked normal & metallic-roughness maps), deeply reflective
 * laminated smoked glass, and warm-amber projector headlight optics.
 */
function configureTrainMaterials(
  root: THREE.Object3D,
  luxuryMap: THREE.Texture,
  isRearUnit: boolean
) {
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    obj.castShadow = true;
    obj.receiveShadow = true;

    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const cloned = mats.map((m) => {
      const mat = m.clone();
      const name = (mat.name || '').toLowerCase();

      if (mat instanceof THREE.MeshStandardMaterial) {
        if (name.includes('body')) {
          // Brushed champagne-cream / terracotta / antique-olive heritage atlas
          mat.map = luxuryMap;
          mat.color.set('#ffffff');
          mat.metalness = 0.44;
          mat.roughness = 0.34;
          mat.envMapIntensity = 1.45;
          mat.needsUpdate = true;
        } else if (name.includes('window')) {
          // Mirror-like laminated smoked cockpit & panoramic cabin glass
          mat.color.set('#0e141b');
          mat.metalness = 0.94;
          mat.roughness = 0.04;
          mat.envMapIntensity = 2.4;
        } else if (name.includes('headlight')) {
          if (!isRearUnit) {
            mat.color.set('#fff4db');
            mat.emissive.set('#f2d6a0');
            mat.emissiveIntensity = 3.6;
            mat.toneMapped = false;
          } else {
            mat.color.set('#22262b');
            mat.emissive.set('#000000');
            mat.emissiveIntensity = 0;
          }
        } else if (name.includes('taillight')) {
          mat.color.set('#9c352d');
          mat.emissive.set('#ba433a');
          mat.emissiveIntensity = isRearUnit ? 2.4 : 0.35;
        }
      }
      return mat;
    });

    obj.material = Array.isArray(obj.material) ? cloned : cloned[0];
  });
}

const LoadedTrainset: React.FC<HighSpeedTrainProps> = ({
  progressRef,
  arrivalRef,
  speedRef,
  theme,
}) => {
  const themeCfg = ENVIRONMENT_THEMES[theme] ?? ENVIRONMENT_THEMES.sunset;
  const { scene } = useGLTF(MODEL_URL);
  const luxuryAlbedo = useTexture(LUXURY_ALBEDO_URL);

  useMemo(() => {
    // glTF UV origin is top-left -> flipY MUST be false
    luxuryAlbedo.flipY = false;
    luxuryAlbedo.colorSpace = THREE.SRGBColorSpace;
    luxuryAlbedo.anisotropy = 8;
    luxuryAlbedo.needsUpdate = true;
  }, [luxuryAlbedo]);

  const leadRef = useRef<THREE.Group>(null);
  const rearRef = useRef<THREE.Group>(null);
  const prevURef = useRef<number>(journeyToU(0));

  const { leadUnit, rearUnit } = useMemo(() => {
    const lead = scene.clone(true);
    configureTrainMaterials(lead, luxuryAlbedo, false);

    const rear = scene.clone(true);
    configureTrainMaterials(rear, luxuryAlbedo, true);

    return { leadUnit: lead, rearUnit: rear };
  }, [scene, luxuryAlbedo]);

  useEffect(() => {
    return () => {
      [leadUnit, rearUnit].forEach((u) => {
        u.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const ms = Array.isArray(obj.material) ? obj.material : [obj.material];
            ms.forEach((m) => m.dispose());
          }
        });
      });
    };
  }, [leadUnit, rearUnit]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const baseU = journeyToU(progressRef.current);
    const leadU = Math.max(0.02, Math.min(0.96, baseU - arrivalRef.current * 0.075));
    const rearU = Math.max(0.008, leadU - CAR_SPACING / TOTAL_RAIL_LENGTH);

    if (leadRef.current) {
      const f = getRailFrame(leadU);
      leadRef.current.position.copy(f.pos).addScaledVector(f.up, RAIL_TOP_Y);
      leadRef.current.quaternion.copy(f.quat);
    }
    if (rearRef.current) {
      const f = getRailFrame(rearU);
      rearRef.current.position.copy(f.pos).addScaledVector(f.up, RAIL_TOP_Y);
      rearRef.current.quaternion.copy(f.quat);
    }

    const du = leadU - prevURef.current;
    prevURef.current = leadU;
    const distMoved = du * TOTAL_RAIL_LENGTH;
    const instantSpeedKmh = Math.min(320, Math.abs(distMoved / Math.max(dt, 0.008)) * 3.6);
    speedRef.current = THREE.MathUtils.lerp(speedRef.current, instantSpeedKmh, 0.14);
  });

  return (
    <group name="high-speed-train">
      {/* Lead Power Car (nose oriented forward along -Z / track tangent) */}
      <group ref={leadRef}>
        <primitive object={leadUnit} rotation={[0, Math.PI, 0]} />

        {/* Subtle warm-amber volumetric LED headlight cones */}
        {[-0.68, 0.68].map((hx, i) => (
          <mesh key={i} position={[hx, 0.96, -20.2]} rotation={[Math.PI / 2 - 0.045, 0, 0]}>
            <coneGeometry args={[2.0, 21, 20, 1, true]} />
            <meshBasicMaterial
              color="#f4dcb2"
              transparent
              opacity={themeCfg.headlightConeOpacity}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}

        {/* Focused warm headlight rail illumination */}
        <pointLight
          position={[0, 1.15, -11.4]}
          color="#f5dfba"
          intensity={themeCfg.headlightIntensity}
          distance={themeCfg.headlightDistance}
          decay={1.8}
        />

        {/* Flexible articulated rubber vestibule gangway */}
        <mesh position={[0, 2.08, CAR_LENGTH / 2 + COUPLER_GAP / 2]}>
          <boxGeometry args={[2.38, 2.55, COUPLER_GAP + 0.36]} />
          <meshStandardMaterial color="#181c22" roughness={0.88} metalness={0.18} />
        </mesh>
      </group>

      {/* Rear Power Car (double-ended symmetrical trainset) */}
      <group ref={rearRef}>
        <primitive object={rearUnit} rotation={[0, 0, 0]} />
      </group>
    </group>
  );
};

export const HighSpeedTrain: React.FC<HighSpeedTrainProps> = (props) => {
  return (
    <Suspense fallback={null}>
      <LoadedTrainset {...props} />
    </Suspense>
  );
};
