import * as THREE from 'three';

interface Point3 {
  x: number;
  y: number;
  z: number;
  r: number; // calligraphic radius at this control point
}

/**
 * Parallel-transport (Bishop frame) variable-radius blown-glass tube geometry.
 * Avoids Frenet-frame flips and creates smooth calligraphic thickness modulation
 * with glossy hemispherical glass end-caps.
 */
export function createBlownGlassStroke(
  controlPoints: Point3[],
  tubularSegments = 84,
  radialSegments = 28
): THREE.BufferGeometry {
  const vecs = controlPoints.map((p) => new THREE.Vector3(p.x, p.y, p.z));
  const curve = new THREE.CatmullRomCurve3(vecs, false, 'centripetal', 0.45);
  const radii = controlPoints.map((p) => p.r);

  const sampleRadius = (t: number) => {
    const scaled = t * (radii.length - 1);
    const idx = Math.min(radii.length - 2, Math.floor(scaled));
    const frac = scaled - idx;
    // Smoothstep interpolation between control radii
    const s = frac * frac * (3 - 2 * frac);
    return radii[idx] * (1 - s) + radii[idx + 1] * s;
  };

  // Sample centers & tangents
  const centers: THREE.Vector3[] = [];
  const tangents: THREE.Vector3[] = [];
  const rSamples: number[] = [];

  // Add hemispherical caps at start (4 rings) and end (4 rings)
  const capRings = 5;
  const totalRings = tubularSegments + 1 + capRings * 2;

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    centers.push(curve.getPointAt(t));
    tangents.push(curve.getTangentAt(t).normalize());
    rSamples.push(sampleRadius(t));
  }

  // Parallel transport frames (Bishop frame — zero twist kinks)
  const normals: THREE.Vector3[] = [];
  const binormals: THREE.Vector3[] = [];

  const t0 = tangents[0];
  const refUp = Math.abs(t0.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const n0 = new THREE.Vector3().crossVectors(t0, refUp).normalize();
  const b0 = new THREE.Vector3().crossVectors(t0, n0).normalize();
  normals.push(n0);
  binormals.push(b0);

  const axis = new THREE.Vector3();
  const quat = new THREE.Quaternion();

  for (let i = 1; i <= tubularSegments; i++) {
    const prevT = tangents[i - 1];
    const currT = tangents[i];
    const prevN = normals[i - 1].clone();
    axis.crossVectors(prevT, currT);
    const sinA = axis.length();
    if (sinA > 1e-6) {
      axis.divideScalar(sinA);
      const angle = Math.acos(THREE.MathUtils.clamp(prevT.dot(currT), -1, 1));
      quat.setFromAxisAngle(axis, angle);
      prevN.applyQuaternion(quat).normalize();
    }
    const currB = new THREE.Vector3().crossVectors(currT, prevN).normalize();
    normals.push(prevN);
    binormals.push(currB);
  }

  // Assemble full ring sequence: start hemisphere -> body -> end hemisphere
  interface Ring {
    center: THREE.Vector3;
    normal: THREE.Vector3;
    binormal: THREE.Vector3;
    tangent: THREE.Vector3;
    radius: number;
    u: number;
    capTilt: number; // -1 at start pole, 0 on body, +1 at end pole
  }

  const rings: Ring[] = [];

  // Start cap rings
  const startR = rSamples[0];
  for (let c = capRings; c >= 1; c--) {
    const phi = (c / capRings) * (Math.PI * 0.5); // pi/2 at tip -> 0 at seam
    const offset = -Math.sin(phi) * startR;
    const rad = Math.max(0.001, Math.cos(phi) * startR);
    rings.push({
      center: centers[0].clone().addScaledVector(tangents[0], offset),
      normal: normals[0],
      binormal: binormals[0],
      tangent: tangents[0],
      radius: rad,
      u: 0,
      capTilt: -Math.sin(phi),
    });
  }

  // Body rings
  for (let i = 0; i <= tubularSegments; i++) {
    rings.push({
      center: centers[i],
      normal: normals[i],
      binormal: binormals[i],
      tangent: tangents[i],
      radius: rSamples[i],
      u: i / tubularSegments,
      capTilt: 0,
    });
  }

  // End cap rings
  const lastIdx = tubularSegments;
  const endR = rSamples[lastIdx];
  for (let c = 1; c <= capRings; c++) {
    const phi = (c / capRings) * (Math.PI * 0.5);
    const offset = Math.sin(phi) * endR;
    const rad = Math.max(0.001, Math.cos(phi) * endR);
    rings.push({
      center: centers[lastIdx].clone().addScaledVector(tangents[lastIdx], offset),
      normal: normals[lastIdx],
      binormal: binormals[lastIdx],
      tangent: tangents[lastIdx],
      radius: rad,
      u: 1,
      capTilt: Math.sin(phi),
    });
  }

  const positions: number[] = [];
  const normArr: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const vtx = new THREE.Vector3();
  const nrm = new THREE.Vector3();

  for (let r = 0; r < totalRings; r++) {
    const ring = rings[r];
    const cosTilt = Math.sqrt(Math.max(0, 1 - ring.capTilt * ring.capTilt));
    for (let j = 0; j <= radialSegments; j++) {
      const v = j / radialSegments;
      const theta = v * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Radial direction
      nrm
        .set(0, 0, 0)
        .addScaledVector(ring.normal, cosT)
        .addScaledVector(ring.binormal, sinT);

      vtx.copy(ring.center).addScaledVector(nrm, ring.radius);

      // Smoothly blend normal toward tangent along hemispherical caps
      nrm.multiplyScalar(cosTilt).addScaledVector(ring.tangent, ring.capTilt).normalize();

      positions.push(vtx.x, vtx.y, vtx.z);
      normArr.push(nrm.x, nrm.y, nrm.z);
      uvs.push(ring.u, v);
    }
  }

  const stride = radialSegments + 1;
  for (let r = 0; r < totalRings - 1; r++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = r * stride + j;
      const b = (r + 1) * stride + j;
      const c = (r + 1) * stride + (j + 1);
      const d = r * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normArr, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Hand-sculpted 3D cursive blown-glass strokes spelling "web4tg"
 * Designed with flowing organic rhythm, real 3D Z-weaving overlaps,
 * and calligraphic variable thickness (thick bellies, sleek curves).
 */
export function getHeroWeb4tgStrokes(): { strokes: Point3[][]; glints: [number, number, number][] } {
  // Continuous flowing "w"
  const wStroke: Point3[] = [
    { x: -4.18, y: 0.48, z: 0.12, r: 0.21 },
    { x: -3.96, y: -0.42, z: -0.08, r: 0.25 },
    { x: -3.65, y: -0.66, z: -0.14, r: 0.27 },
    { x: -3.32, y: -0.18, z: 0.06, r: 0.21 },
    { x: -3.16, y: 0.34, z: 0.2, r: 0.22 },
    { x: -3.02, y: -0.26, z: -0.04, r: 0.23 },
    { x: -2.72, y: -0.68, z: -0.12, r: 0.27 },
    { x: -2.35, y: -0.15, z: 0.14, r: 0.23 },
    { x: -2.18, y: 0.52, z: 0.24, r: 0.21 },
  ];

  // Continuous cursive "e" with generous open glass loop (refracts stickers cleanly)
  const eStroke: Point3[] = [
    { x: -1.94, y: -0.12, z: -0.12, r: 0.21 },
    { x: -1.32, y: 0.12, z: 0.16, r: 0.24 },
    { x: -1.04, y: 0.5, z: 0.24, r: 0.25 },
    { x: -1.36, y: 0.68, z: 0.06, r: 0.24 },
    { x: -1.78, y: 0.36, z: -0.18, r: 0.26 },
    { x: -1.82, y: -0.32, z: -0.16, r: 0.28 },
    { x: -1.42, y: -0.68, z: 0.04, r: 0.27 },
    { x: -0.92, y: -0.46, z: 0.18, r: 0.23 },
  ];

  // Sculptural tall cursive "b" (tall looping ascender + round belly like "h"/"l" in reference)
  const bStroke: Point3[] = [
    { x: -0.62, y: -0.32, z: -0.12, r: 0.22 },
    { x: -0.44, y: 0.62, z: 0.14, r: 0.25 },
    { x: -0.18, y: 1.38, z: 0.22, r: 0.27 },
    { x: -0.48, y: 1.34, z: -0.14, r: 0.24 },
    { x: -0.68, y: 0.52, z: -0.22, r: 0.26 },
    { x: -0.68, y: -0.48, z: -0.06, r: 0.28 },
    { x: -0.38, y: -0.68, z: 0.16, r: 0.27 },
    { x: 0.08, y: -0.42, z: 0.26, r: 0.26 },
    { x: 0.14, y: 0.18, z: 0.18, r: 0.24 },
    { x: -0.22, y: 0.42, z: 0.04, r: 0.22 },
    { x: -0.58, y: 0.08, z: 0.14, r: 0.21 },
  ];

  // Flowing sculptural "4" (diagonal + horizontal + bold vertical stem)
  const fourMain: Point3[] = [
    { x: 1.12, y: 1.06, z: 0.22, r: 0.25 },
    { x: 0.72, y: 0.42, z: 0.08, r: 0.24 },
    { x: 0.44, y: -0.18, z: -0.08, r: 0.25 },
    { x: 0.94, y: -0.22, z: 0.16, r: 0.25 },
    { x: 1.56, y: -0.16, z: 0.22, r: 0.22 },
  ];

  const fourStem: Point3[] = [
    { x: 1.24, y: 1.12, z: -0.12, r: 0.26 },
    { x: 1.18, y: 0.24, z: -0.14, r: 0.27 },
    { x: 1.12, y: -0.68, z: 0.08, r: 0.26 },
  ];

  // Tall playful "t" with floating curved crossbar
  const tStem: Point3[] = [
    { x: 2.12, y: 1.28, z: 0.18, r: 0.26 },
    { x: 2.02, y: 0.36, z: -0.08, r: 0.26 },
    { x: 1.98, y: -0.48, z: -0.12, r: 0.27 },
    { x: 2.26, y: -0.7, z: 0.12, r: 0.26 },
    { x: 2.58, y: -0.46, z: 0.22, r: 0.22 },
  ];

  const tCross: Point3[] = [
    { x: 1.66, y: 0.56, z: 0.24, r: 0.2 },
    { x: 2.08, y: 0.62, z: 0.3, r: 0.22 },
    { x: 2.52, y: 0.58, z: 0.22, r: 0.2 },
  ];

  // Flowing lowercase "g" with lush open bowl + graceful descender loop
  const gStroke: Point3[] = [
    { x: 3.68, y: 0.38, z: 0.2, r: 0.23 },
    { x: 3.24, y: 0.62, z: 0.12, r: 0.26 },
    { x: 2.86, y: 0.22, z: -0.12, r: 0.27 },
    { x: 2.94, y: -0.34, z: -0.14, r: 0.27 },
    { x: 3.4, y: -0.42, z: 0.1, r: 0.25 },
    { x: 3.74, y: 0.16, z: 0.22, r: 0.25 },
    { x: 3.64, y: -0.68, z: -0.08, r: 0.27 },
    { x: 3.36, y: -1.34, z: -0.18, r: 0.26 },
    { x: 2.92, y: -1.26, z: 0.08, r: 0.24 },
    { x: 3.06, y: -0.82, z: 0.26, r: 0.22 },
    { x: 4.02, y: -0.46, z: 0.28, r: 0.21 },
  ];

  const glints: [number, number, number][] = [
    [-4.12, 0.56, 0.38],
    [-3.14, 0.42, 0.44],
    [-1.12, 0.64, 0.44],
    [-0.22, 1.46, 0.46],
    [0.06, -0.36, 0.52],
    [1.14, 1.18, 0.42],
    [2.16, 1.34, 0.42],
    [2.12, 0.68, 0.54],
    [3.32, 0.68, 0.38],
    [3.88, -0.38, 0.5],
  ];

  return {
    strokes: [wStroke, eStroke, bStroke, fourMain, fourStem, tStem, tCross, gStroke],
    glints,
  };
}

/**
 * Finale inflated blown-glass sculpture: chunky sculptural "TG·26" ribbon loops
 * echoing haoqi.design's glossy inflatable cobalt-glass footer.
 */
export function getFinaleGlassStrokes(): { strokes: Point3[][]; glints: [number, number, number][] } {
  const ribbonA: Point3[] = [
    { x: -3.8, y: 0.9, z: 0.1, r: 0.36 },
    { x: -2.4, y: 1.05, z: 0.25, r: 0.42 },
    { x: -1.2, y: 0.72, z: -0.1, r: 0.38 },
  ];
  const ribbonAStem: Point3[] = [
    { x: -2.5, y: 0.92, z: -0.16, r: 0.4 },
    { x: -2.55, y: -0.15, z: 0.08, r: 0.42 },
    { x: -2.42, y: -1.08, z: 0.22, r: 0.38 },
  ];
  const loopG: Point3[] = [
    { x: -0.25, y: 0.78, z: 0.2, r: 0.38 },
    { x: -0.95, y: 0.92, z: 0.05, r: 0.42 },
    { x: -1.35, y: 0.05, z: -0.18, r: 0.44 },
    { x: -0.88, y: -0.92, z: -0.1, r: 0.42 },
    { x: -0.08, y: -0.78, z: 0.16, r: 0.4 },
    { x: -0.02, y: -0.05, z: 0.26, r: 0.38 },
    { x: -0.58, y: -0.05, z: 0.28, r: 0.34 },
  ];
  const num2: Point3[] = [
    { x: 0.88, y: 0.68, z: 0.16, r: 0.36 },
    { x: 1.48, y: 1.02, z: 0.22, r: 0.42 },
    { x: 2.02, y: 0.56, z: -0.08, r: 0.4 },
    { x: 1.42, y: -0.22, z: -0.16, r: 0.4 },
    { x: 0.86, y: -0.92, z: 0.12, r: 0.42 },
    { x: 2.1, y: -0.92, z: 0.24, r: 0.38 },
  ];
  const num6: Point3[] = [
    { x: 3.68, y: 0.88, z: 0.2, r: 0.36 },
    { x: 3.04, y: 0.94, z: 0.06, r: 0.4 },
    { x: 2.66, y: 0.12, z: -0.16, r: 0.44 },
    { x: 2.76, y: -0.84, z: -0.1, r: 0.44 },
    { x: 3.46, y: -0.96, z: 0.16, r: 0.42 },
    { x: 3.84, y: -0.34, z: 0.26, r: 0.4 },
    { x: 3.36, y: 0.14, z: 0.14, r: 0.36 },
    { x: 2.76, y: -0.08, z: 0.1, r: 0.34 },
  ];

  const glints: [number, number, number][] = [
    [-2.4, 1.25, 0.55],
    [-0.9, 1.12, 0.45],
    [1.52, 1.22, 0.52],
    [3.12, 1.12, 0.48],
    [3.82, -0.22, 0.58],
  ];

  return {
    strokes: [ribbonA, ribbonAStem, loopG, num2, num6],
    glints,
  };
}
