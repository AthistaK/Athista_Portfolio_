import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getRailFrame, journeyToU } from './railPath';

interface SpeedStreaksProps {
  progressRef: React.MutableRefObject<number>;
  speedRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Restrained architectural parallax wisps (soft warm-silver) that subtly emphasize
 * train velocity during transit without distracting sci-fi neon lines.
 */
export const SpeedStreaks: React.FC<SpeedStreaksProps> = ({
  progressRef,
  speedRef,
  reducedMotion,
}) => {
  const count = 18;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const offsets = useMemo(() => {
    const arr: { x: number; y: number; zPhase: number; len: number }[] = [];
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      arr.push({
        x: side * (5.8 + (i % 4) * 2.6),
        y: 1.2 + ((i * 1.9) % 6.8),
        zPhase: i / count,
        len: 3.5 + (i % 3) * 2.2,
      });
    }
    return arr;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    meshRef.current.frustumCulled = false;
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current || !matRef.current || reducedMotion) {
      if (matRef.current) matRef.current.opacity = 0;
      return;
    }

    const speedNorm = Math.min(1, Math.max(0, (speedRef.current - 28) / 180));
    matRef.current.opacity = speedNorm * 0.22;
    if (speedNorm < 0.03) return;

    const frame = getRailFrame(journeyToU(progressRef.current));
    const t = clock.elapsedTime * (1.6 + speedNorm * 2.8);

    for (let i = 0; i < count; i++) {
      const o = offsets[i];
      const zLocal = ((o.zPhase + t) % 1) * 72 - 36;
      dummy.position
        .copy(frame.pos)
        .addScaledVector(frame.right, o.x)
        .addScaledVector(frame.up, o.y)
        .addScaledVector(frame.tan, zLocal);
      dummy.quaternion.copy(frame.quat);
      dummy.scale.set(1, 1, o.len * (0.7 + speedNorm));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.03, 0.03, 1.0]} />
      <meshBasicMaterial
        ref={matRef}
        color="#e9e4d9"
        transparent
        opacity={0}
        depthWrite={false}
      />
    </instancedMesh>
  );
};
