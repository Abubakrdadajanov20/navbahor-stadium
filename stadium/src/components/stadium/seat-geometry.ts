import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function paint(geo: THREE.BufferGeometry, r: number, g: number, b: number) {
  const n = geo.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geo;
}

function box(
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  tint: [number, number, number],
  rotX = 0
) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rotX) g.rotateX(rotX);
  g.translate(x, y, z);
  return paint(g, tint[0], tint[1], tint[2]);
}

/**
 * A moulded stadium seat, origin on the floor at the seat centre, facing +Z.
 * Vertex colours: white = tintable plastic (instance colour), grey = dark frame.
 */
export function createSeatGeometry(): THREE.BufferGeometry {
  const parts = [
    box(0.46, 0.06, 0.42, 0, 0.44, 0.03, [1, 1, 1]), // pan
    box(0.28, 0.4, 0.28, 0, 0.2, -0.04, [0.22, 0.22, 0.25]), // pedestal
    box(0.46, 0.44, 0.06, 0, 0.72, -0.2, [1, 1, 1], -0.14), // backrest
    box(0.47, 0.05, 0.05, 0, 0.5, 0.25, [0.9, 0.9, 0.9]), // front lip
  ];
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  return merged ?? parts[0];
}

/** Seated torso + arms (tinted by shirt colour). */
export function createTorsoGeometry(): THREE.BufferGeometry {
  const parts = [
    box(0.44, 0.56, 0.22, 0, 0.8, -0.06, [1, 1, 1]),
    box(0.1, 0.36, 0.12, -0.27, 0.78, 0.0, [1, 1, 1], 0.25),
    box(0.1, 0.36, 0.12, 0.27, 0.78, 0.0, [1, 1, 1], 0.25),
  ];
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  return merged ?? parts[0];
}

export function createHeadGeometry(): THREE.BufferGeometry {
  const head = new THREE.SphereGeometry(0.115, 12, 10);
  head.scale(0.92, 1.08, 1);
  head.translate(0, 1.22, -0.03);
  return paint(head, 1, 1, 1);
}

export function createSeatedLegsGeometry(): THREE.BufferGeometry {
  const parts = [
    box(0.32, 0.14, 0.44, 0, 0.52, 0.16, [1, 1, 1]),
    box(0.3, 0.42, 0.14, 0, 0.28, 0.4, [1, 1, 1]),
  ];
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  return merged ?? parts[0];
}

/** Realistic seat colours per tribune index (WEST, EAST, NORTH, SOUTH). */
export const TRIBUNE_SEAT_COLORS = ["#e0b52a", "#2f7fc1", "#1f9a6a", "#8b5cc2"].map(
  (c) => new THREE.Color(c)
);

export const SHIRT_COLORS = [
  "#facc15",
  "#facc15",
  "#facc15",
  "#facc15",
  "#f8fafc",
  "#f8fafc",
  "#1e3a8a",
  "#16a34a",
  "#dc2626",
  "#1f2937",
  "#38bdf8",
  "#9ca3af",
].map((c) => new THREE.Color(c));

export const SKIN_COLORS = ["#f1c9a5", "#e0ac82", "#c68863", "#8d5a3b", "#f3d6bb"].map(
  (c) => new THREE.Color(c)
);

export const PANTS_COLORS = ["#1f2937", "#334155", "#475569", "#1e3a5f", "#3f3f46"].map(
  (c) => new THREE.Color(c)
);

/** Deterministic hash -> [0,1) so crowds are stable between renders. */
export function hash01(a: number, b = 0, c = 0): number {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return ((h >>> 0) % 100000) / 100000;
}
