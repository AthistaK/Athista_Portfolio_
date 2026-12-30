import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getRailFrame, RAIL_CURVE } from './railPath';
import { createBallastTexture } from './textures';

interface RailWorldProps {
  isMobile: boolean;
}

/**
 * Bright White-Luxury Architectural Railway Infrastructure:
 * standard-gauge brushed-steel rails, pale concrete sleepers, white viaduct spine,
 * matte brushed-silver catenary masts, delicate champagne edge trims, and open portal frames.
 */
export const RailWorld: React.FC<RailWorldProps> = ({ isMobile }) => {
  const sleepersRef = useRef<THREE.InstancedMesh>(null);
  const deckSegsRef = useRef<THREE.InstancedMesh>(null);
  const gantryPolesRef = useRef<THREE.InstancedMesh>(null);
  const gantryBeamsRef = useRef<THREE.InstancedMesh>(null);
  const edgeLightsRef = useRef<THREE.InstancedMesh>(null);
  const pillarsRef = useRef<THREE.InstancedMesh>(null);
  const ballastTex = useMemo(() => {
    const t = createBallastTexture();
    t.repeat.set(2, 1.5);
    return t;
  }, []);

  const sleeperCount = isMobile ? 160 : 280;
  const deckCount = isMobile ? 110 : 180;
  const gantryCount = isMobile ? 24 : 36;
  const lightCount = isMobile ? 84 : 140;
  const pillarCount = 34;

  const { leftRailGeo, rightRailGeo, wireGeo } = useMemo(() => {
    const sampleCount = 180;
    const leftPts: THREE.Vector3[] = [];
    const rightPts: THREE.Vector3[] = [];
    const wirePts: THREE.Vector3[] = [];

    for (let i = 0; i <= sampleCount; i++) {
      const u = i / sampleCount;
      const { pos, right, up } = getRailFrame(u);
      leftPts.push(pos.clone().addScaledVector(right, -0.72).addScaledVector(up, 0.12));
      rightPts.push(pos.clone().addScaledVector(right, 0.72).addScaledVector(up, 0.12));
      wirePts.push(pos.clone().addScaledVector(up, 5.75));
    }

    return {
      leftRailGeo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftPts), 180, 0.068, 6, false),
      rightRailGeo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightPts), 180, 0.068, 6, false),
      wireGeo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wirePts), 120, 0.02, 4, false),
    };
  }, []);

  const corridorFrames = useMemo(() => {
    const ranges: [number, number][] = [
      [0.23, 0.28],
      [0.57, 0.615],
    ];
    const items: { pos: THREE.Vector3; quat: THREE.Quaternion }[] = [];
    for (const [start, end] of ranges) {
      const steps = 3;
      for (let i = 0; i <= steps; i++) {
        const u = start + (end - start) * (i / steps);
        const f = getRailFrame(u);
        items.push({ pos: f.pos, quat: f.quat });
      }
    }
    return items;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (sleepersRef.current) {
      for (let i = 0; i < sleeperCount; i++) {
        const u = 0.005 + (i / sleeperCount) * 0.99;
        const { pos, quat } = getRailFrame(u);
        dummy.position.copy(pos);
        dummy.quaternion.copy(quat);
        dummy.updateMatrix();
        sleepersRef.current.setMatrixAt(i, dummy.matrix);
      }
      sleepersRef.current.instanceMatrix.needsUpdate = true;
    }

    if (deckSegsRef.current) {
      for (let i = 0; i < deckCount; i++) {
        const u = 0.005 + (i / deckCount) * 0.99;
        const { pos, quat, up } = getRailFrame(u);
        dummy.position.copy(pos).addScaledVector(up, -0.45);
        dummy.quaternion.copy(quat);
        dummy.updateMatrix();
        deckSegsRef.current.setMatrixAt(i, dummy.matrix);
      }
      deckSegsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (gantryPolesRef.current && gantryBeamsRef.current) {
      let poleIdx = 0;
      let beamIdx = 0;
      for (let i = 0; i < gantryCount; i++) {
        // Start external catenary masts cleanly past Station 01 so zero poles obstruct the hero train
        const u = 0.165 + (i / gantryCount) * 0.805;
        const { pos, quat, right, up } = getRailFrame(u);
        for (const side of [-1, 1]) {
          dummy.position
            .copy(pos)
            .addScaledVector(right, side * 4.0)
            .addScaledVector(up, 3.2);
          dummy.quaternion.copy(quat);
          dummy.updateMatrix();
          gantryPolesRef.current.setMatrixAt(poleIdx++, dummy.matrix);
        }
        dummy.position.copy(pos).addScaledVector(up, 6.2);
        dummy.quaternion.copy(quat);
        dummy.updateMatrix();
        gantryBeamsRef.current.setMatrixAt(beamIdx++, dummy.matrix);
      }
      gantryPolesRef.current.instanceMatrix.needsUpdate = true;
      gantryBeamsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (edgeLightsRef.current) {
      let idx = 0;
      for (let i = 0; i < lightCount / 2; i++) {
        const u = 0.01 + (i / (lightCount / 2)) * 0.97;
        const { pos, quat, right, up } = getRailFrame(u);
        for (const side of [-1, 1]) {
          dummy.position
            .copy(pos)
            .addScaledVector(right, side * 2.58)
            .addScaledVector(up, 0.02);
          dummy.quaternion.copy(quat);
          dummy.updateMatrix();
          edgeLightsRef.current.setMatrixAt(idx++, dummy.matrix);
        }
      }
      edgeLightsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pillarsRef.current) {
      let pIdx = 0;
      for (let i = 0; i < pillarCount; i++) {
        const u = 0.56 + (i / pillarCount) * 0.42;
        const { pos, quat } = getRailFrame(u);
        dummy.position.set(pos.x, pos.y - 12.6, pos.z);
        dummy.quaternion.copy(quat);
        dummy.updateMatrix();
        pillarsRef.current.setMatrixAt(pIdx++, dummy.matrix);
      }
      pillarsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [sleeperCount, deckCount, gantryCount, lightCount]);

  useEffect(() => {
    return () => {
      leftRailGeo.dispose();
      rightRailGeo.dispose();
      wireGeo.dispose();
      ballastTex.dispose();
    };
  }, [leftRailGeo, rightRailGeo, wireGeo, ballastTex]);

  void RAIL_CURVE;

  return (
    <group name="rail-world">
      {/* Brushed-Steel Twin Rails */}
      <mesh geometry={leftRailGeo}>
        <meshStandardMaterial color="#6e777d" metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh geometry={rightRailGeo}>
        <meshStandardMaterial color="#6e777d" metalness={0.92} roughness={0.24} />
      </mesh>

      {/* Subtle Overhead Catenary Wire */}
      <mesh geometry={wireGeo}>
        <meshStandardMaterial color="#4e565c" metalness={0.8} roughness={0.36} />
      </mesh>

      {/* Warm Espresso-Grey Concrete Sleepers */}
      <instancedMesh ref={sleepersRef} args={[undefined, undefined, sleeperCount]} receiveShadow>
        <boxGeometry args={[2.55, 0.15, 0.36]} />
        <meshStandardMaterial color="#6a584d" roughness={0.92} metalness={0.04} />
      </instancedMesh>

      {/* Crushed-Granite Ballast Bed (warm sunset tone) */}
      <instancedMesh ref={deckSegsRef} args={[undefined, undefined, deckCount]} receiveShadow>
        <boxGeometry args={[5.9, 0.74, 3.3]} />
        <meshStandardMaterial
          map={ballastTex}
          color="#7c6c60"
          roughness={0.96}
          metalness={0.04}
        />
      </instancedMesh>

      {/* Dark Anodized Brushed-Steel Catenary Masts */}
      <instancedMesh ref={gantryPolesRef} args={[undefined, undefined, gantryCount * 2]}>
        <boxGeometry args={[0.14, 6.8, 0.16]} />
        <meshStandardMaterial color="#586168" metalness={0.78} roughness={0.34} />
      </instancedMesh>

      {/* Catenary Crossbeams */}
      <instancedMesh ref={gantryBeamsRef} args={[undefined, undefined, gantryCount]}>
        <boxGeometry args={[8.4, 0.15, 0.18]} />
        <meshStandardMaterial color="#667077" metalness={0.78} roughness={0.32} />
      </instancedMesh>

      {/* Delicate Champagne-Gold Trackside Guidance Strips */}
      <instancedMesh ref={edgeLightsRef} args={[undefined, undefined, lightCount]}>
        <boxGeometry args={[0.09, 0.05, 0.85]} />
        <meshStandardMaterial color="#b69a68" metalness={0.8} roughness={0.3} />
      </instancedMesh>

      {/* Warm Terracotta-Stone Viaduct Piers */}
      <instancedMesh ref={pillarsRef} args={[undefined, undefined, pillarCount]}>
        <boxGeometry args={[2.6, 24, 1.85]} />
        <meshStandardMaterial color="#c99c80" roughness={0.82} metalness={0.08} />
      </instancedMesh>

      {/* Heritage Cream & Terracotta Canopy Portals */}
      {corridorFrames.map((tf, i) => (
        <group key={i} position={tf.pos} quaternion={tf.quat}>
          <mesh position={[0, 3.8, 0]}>
            <torusGeometry args={[7.0, 0.24, 12, 34, Math.PI]} />
            <meshStandardMaterial color="#e8cbb0" metalness={0.18} roughness={0.55} />
          </mesh>
          <mesh position={[0, 3.8, 0]}>
            <torusGeometry args={[6.72, 0.05, 8, 34, Math.PI]} />
            <meshStandardMaterial color="#c97857" roughness={0.52} metalness={0.14} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
