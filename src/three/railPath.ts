import * as THREE from 'three';

/**
 * Defines the continuous 3D high-speed railway spline spanning all 7 stations.
 * Travel runs along -Z with sweeping horizontal S-curves and an elevated viaduct
 * section climbing up for Experience & Leadership (Station 06).
 */
export const TRACK_CONTROL_POINTS: THREE.Vector3[] = [
  new THREE.Vector3(0, 0, 52),      // Approach runway behind origin for nose-first arrival
  new THREE.Vector3(0, 0, 0),       // STN 01 — The Arrival
  new THREE.Vector3(0, 0, -28),     // Exiting origin terminal
  new THREE.Vector3(3.5, 0, -56),   // Gentle sweep into About Me
  new THREE.Vector3(5, 0, -78),     // STN 02 — About Me
  new THREE.Vector3(2, 0.2, -108),  // Tunnel curve
  new THREE.Vector3(-4, 0.4, -142), // STN 03 — Technology Station
  new THREE.Vector3(-3, 0.4, -178), // Canyon reveal
  new THREE.Vector3(0, 0.8, -220),  // STN 04 — Project Universe
  new THREE.Vector3(3, 1.4, -260),  // Ascent toward Exhibition Hall
  new THREE.Vector3(5, 2.2, -296),  // STN 05 — Achievements Station
  new THREE.Vector3(1.5, 5.2, -335),// Climbing onto Skyline Bridge
  new THREE.Vector3(-1.5, 7.2, -368),// STN 06 — Experience & Leadership (Elevated Viaduct)
  new THREE.Vector3(0, 7.0, -402),  // Bridge descent approach
  new THREE.Vector3(0, 6.2, -432),  // STN 07 — Contact Terminal
  new THREE.Vector3(0, 6.2, -458),  // Terminus buffer
];

export const RAIL_CURVE = new THREE.CatmullRomCurve3(TRACK_CONTROL_POINTS, false, 'catmullrom', 0.4);

/** Maps logical journey progress p ∈ [0, 1] onto spline parameter u ∈ [uStart, uEnd]. */
const U_START = 0.105; // z ≈ 0 (Station 01)
const U_END = 0.948;   // z ≈ -432 (Station 07)

export function journeyToU(p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  return U_START + clamped * (U_END - U_START);
}

/** Exact spline parameter at raw track position (for placing stations & trains). */
export function getRailFrame(u: number, targetPos?: THREE.Vector3, targetTan?: THREE.Vector3) {
  const clamped = Math.max(0.0001, Math.min(0.9999, u));
  const pos = targetPos ? targetPos : new THREE.Vector3();
  const tan = targetTan ? targetTan : new THREE.Vector3();
  RAIL_CURVE.getPointAt(clamped, pos);
  RAIL_CURVE.getTangentAt(clamped, tan).normalize();

  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(tan, up).normalize();
  const localUp = new THREE.Vector3().crossVectors(right, tan).normalize();

  const basis = new THREE.Matrix4().makeBasis(right, localUp, tan.clone().negate());
  const quat = new THREE.Quaternion().setFromRotationMatrix(basis);

  return { pos, tan, right, up: localUp, quat };
}

export function getStationFrame(progress: number) {
  return getRailFrame(journeyToU(progress));
}

export const TOTAL_RAIL_LENGTH = RAIL_CURVE.getLength();
