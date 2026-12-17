import { useEffect, useMemo, useRef } from "react";

// High-DPI faceted geodesic solid rendered with matte chiaroscuro directional lighting
// and narrow telephoto perspective (camDist = 11.5) without floating particle fields.

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

type FacetTone = "navy" | "slate" | "garnet" | "amber" | "emerald";

interface FacetedTriangle {
  vertices: [Vec3, Vec3, Vec3];
  normal: Vec3;
  tone: FacetTone;
}

interface ProjectedTriangle {
  points: Array<{ sx: number; sy: number }>;
  depth: number;
  fillStyle: string;
}

const FACET_PALETTES: Record<FacetTone, [number, number, number]> = {
  navy: [16, 40, 82],
  slate: [198, 208, 222],
  garnet: [158, 27, 50],
  amber: [180, 83, 9],
  emerald: [0, 127, 102],
};

function normalizeVec3(v: Vec3): Vec3 {
  const len = Math.max(1e-6, Math.hypot(v.x, v.y, v.z));
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function midpointOnSphere(a: Vec3, b: Vec3): Vec3 {
  return normalizeVec3({ x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5, z: (a.z + b.z) * 0.5 });
}

function buildIcosahedronVertices(): Vec3[] {
  const phi = (1 + Math.sqrt(5)) * 0.5;
  const raw: Array<[number, number, number]> = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  return raw.map(([x, y, z]) => normalizeVec3({ x, y, z }));
}

const ICOSAHEDRON_FACES: Array<[number, number, number]> = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

function computeOutwardNormal(tri: [Vec3, Vec3, Vec3]): Vec3 {
  const ax = tri[1].x - tri[0].x;
  const ay = tri[1].y - tri[0].y;
  const az = tri[1].z - tri[0].z;
  const bx = tri[2].x - tri[0].x;
  const by = tri[2].y - tri[0].y;
  const bz = tri[2].z - tri[0].z;
  const n = normalizeVec3({ x: ay * bz - az * by, y: az * bx - ax * bz, z: ax * by - ay * bx });
  const cx = tri[0].x + tri[1].x + tri[2].x;
  const cy = tri[0].y + tri[1].y + tri[2].y;
  const cz = tri[0].z + tri[1].z + tri[2].z;
  if (n.x * cx + n.y * cy + n.z * cz >= 0) return n;
  return { x: -n.x, y: -n.y, z: -n.z };
}

function classifyBandTone(normal: Vec3, idx: number): FacetTone {
  const absY = Math.abs(normal.y);
  if (absY < 0.16) return idx % 5 === 0 ? "amber" : "garnet";
  if (absY > 0.36 && absY < 0.54) return idx % 3 === 0 ? "emerald" : "navy";
  return (idx + Math.round((normal.x + 1) * 4)) % 3 === 0 ? "slate" : "navy";
}

function buildSubdividedGeodesic(radius: number): FacetedTriangle[] {
  const verts = buildIcosahedronVertices();
  let faces: Array<[Vec3, Vec3, Vec3]> = ICOSAHEDRON_FACES.map(([a, b, c]) => [verts[a], verts[b], verts[c]]);
  const refined: Array<[Vec3, Vec3, Vec3]> = [];

  for (const [v0, v1, v2] of faces) {
    const m01 = midpointOnSphere(v0, v1);
    const m12 = midpointOnSphere(v1, v2);
    const m20 = midpointOnSphere(v2, v0);
    refined.push([v0, m01, m20], [v1, m12, m01], [v2, m20, m12], [m01, m12, m20]);
  }
  faces = refined;

  return faces.map((tri, idx) => {
    const scaled: [Vec3, Vec3, Vec3] = [
      { x: tri[0].x * radius, y: tri[0].y * radius, z: tri[0].z * radius },
      { x: tri[1].x * radius, y: tri[1].y * radius, z: tri[1].z * radius },
      { x: tri[2].x * radius, y: tri[2].y * radius, z: tri[2].z * radius },
    ];
    const normal = computeOutwardNormal(scaled);
    return { vertices: scaled, normal, tone: classifyBandTone(normal, idx) };
  });
}

function rotatePoint(pt: Vec3, pose: { yaw: number; pitch: number }): Vec3 {
  const cosP = Math.cos(pose.pitch);
  const sinP = Math.sin(pose.pitch);
  const y1 = pt.y * cosP - pt.z * sinP;
  const z1 = pt.y * sinP + pt.z * cosP;
  const cosY = Math.cos(pose.yaw);
  const sinY = Math.sin(pose.yaw);
  return { x: pt.x * cosY + z1 * sinY, y: y1, z: -pt.x * sinY + z1 * cosY };
}

function shadeFacetColor(tone: FacetTone, normal: Vec3): string {
  const base = FACET_PALETTES[tone];
  // Lateral chiaroscuro light vector matches matte studio upper-left key illumination.
  const lambert = Math.max(0.24, normal.x * -0.58 + normal.y * 0.56 + normal.z * 0.59);
  const r = Math.min(244, Math.round(base[0] * lambert + (1 - lambert) * 10));
  const g = Math.min(246, Math.round(base[1] * lambert + (1 - lambert) * 14));
  const b = Math.min(250, Math.round(base[2] * lambert + (1 - lambert) * 24));
  return `rgb(${r}, ${g}, ${b})`;
}

function projectGeodesicFaces(input: {
  facets: FacetedTriangle[];
  pose: { yaw: number; pitch: number };
  width: number;
  height: number;
}): ProjectedTriangle[] {
  const cx = input.width * 0.5;
  const cy = input.height * 0.5;
  const camDist = 11.5;
  const focal = Math.min(input.width, input.height) * 2.18;
  const projected: ProjectedTriangle[] = [];

  for (const facet of input.facets) {
    const rotN = rotatePoint(facet.normal, input.pose);
    if (rotN.z <= -0.04) continue;
    const rotVerts = facet.vertices.map((v) => rotatePoint(v, input.pose));
    const avgZ = (rotVerts[0].z + rotVerts[1].z + rotVerts[2].z) / 3;
    const depth = camDist - avgZ;
    projected.push({
      points: rotVerts.map((rv) => {
        const s = focal / (camDist - rv.z);
        return { sx: cx + rv.x * s, sy: cy - rv.y * s };
      }),
      depth,
      fillStyle: shadeFacetColor(facet.tone, rotN),
    });
  }
  projected.sort((a, b) => b.depth - a.depth);
  return projected;
}

function paintCanvasFrame(ctx: CanvasRenderingContext2D, tris: ProjectedTriangle[]): void {
  ctx.lineJoin = "round";
  ctx.lineWidth = 0.7;
  for (const tri of tris) {
    ctx.fillStyle = tri.fillStyle;
    ctx.strokeStyle = tri.fillStyle;
    ctx.beginPath();
    ctx.moveTo(tri.points[0].sx, tri.points[0].sy);
    ctx.lineTo(tri.points[1].sx, tri.points[1].sy);
    ctx.lineTo(tri.points[2].sx, tri.points[2].sy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

export function ExoplanetSpectrumCanvas(props: { boost: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(props.boost);
  boostRef.current = props.boost;
  const facets = useMemo(() => buildSubdividedGeodesic(1.52), []);
  const motionRef = useRef({ yaw: 0.42, pitch: 0.24, velYaw: 0, dragX: null as number | null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const renderLoop = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(240, canvas.clientWidth);
      const h = Math.max(180, canvas.clientHeight);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      const m = motionRef.current;
      if (m.dragX === null) {
        m.yaw += (boostRef.current ? 0.0045 : 0.0014) + m.velYaw;
        m.velYaw *= 0.92;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);
      const tris = projectGeodesicFaces({ facets, pose: { yaw: m.yaw, pitch: m.pitch }, width: w, height: h });
      paintCanvasFrame(ctx, tris);
      ctx.restore();
      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [facets]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Faceted geochemical sphere projection"
      onPointerDown={(e) => {
        motionRef.current.dragX = e.clientX;
      }}
      onPointerMove={(e) => {
        const m = motionRef.current;
        if (m.dragX === null) return;
        const delta = e.clientX - m.dragX;
        m.dragX = e.clientX;
        m.yaw += delta * 0.005;
        m.velYaw = delta * 0.0008;
      }}
      onPointerUp={() => {
        motionRef.current.dragX = null;
      }}
      onPointerLeave={() => {
        motionRef.current.dragX = null;
      }}
      className="w-full h-full bg-transparent cursor-grab active:cursor-grabbing"
    />
  );
}
