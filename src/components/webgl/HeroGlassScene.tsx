'use client';

import React, { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshTransmissionMaterial } from '@react-three/drei';
import { createBlownGlassStroke, getHeroWeb4tgStrokes } from './calligraphicGeometry';
import { useStudio, StudioTheme } from '@/lib/studio-context';
import { soundEngine } from '@/lib/sound-engine';

const SKY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uSkyBottom;
  uniform vec3 uSkyTop;
  uniform vec3 uSunBeam;
  uniform vec3 uSoftShade;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec3 col = mix(uSkyBottom, uSkyTop, smoothstep(0.0, 1.0, uv.y * 0.72 + uv.x * 0.28));

    vec2 p = uv - 0.5 + uPointer * 0.028;
    float a = -0.66;
    mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
    vec2 rp = rot * p;

    float drift = sin(uTime * 0.2 + rp.y * 1.6) * 0.032;
    float beam1 = exp(-pow((rp.x + 0.24 + drift) * 4.0, 2.0));
    float beam2 = exp(-pow((rp.x - 0.04 + drift * 0.85) * 3.3, 2.0));
    float beam3 = exp(-pow((rp.x - 0.34 + drift * 1.1) * 4.4, 2.0));
    float sun = clamp(beam1 * 0.65 + beam2 * 0.88 + beam3 * 0.55, 0.0, 1.0);

    float shade = smoothstep(0.22, 0.9, 1.0 - sun) * 0.16;
    col = mix(col, uSoftShade, shade);
    col = mix(col, uSunBeam, sun * 0.55);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const THEME_PALETTES: Record<
  StudioTheme,
  {
    skyBottom: string;
    skyTop: string;
    sunBeam: string;
    softShade: string;
    envBg: string;
    glassTint: string;
    glassAtten: string;
    sparkle: string;
  }
> = {
  day: {
    skyBottom: '#C7E3FA',
    skyTop: '#D6ECFF',
    sunBeam: '#FFFDF2',
    softShade: '#A2CBF0',
    envBg: '#EBF5FF',
    glassTint: '#FFFFFF',
    glassAtten: '#6BA7F5',
    sparkle: '#FFFFFF',
  },
  paper: {
    skyBottom: '#E9E1D3',
    skyTop: '#F5EFE5',
    sunBeam: '#FFFDF7',
    softShade: '#D3C7B4',
    envBg: '#FAF7F0',
    glassTint: '#FFFDF8',
    glassAtten: '#8CB8F5',
    sparkle: '#FFFFFF',
  },
  night: {
    skyBottom: '#060F2C',
    skyTop: '#0E2158',
    sunBeam: '#2F66C9',
    softShade: '#020718',
    envBg: '#1D3E84',
    glassTint: '#D8EAFF',
    glassAtten: '#3B82F6',
    sparkle: '#F0F9FF',
  },
};

function DaylightSkyBackdrop({ theme }: { theme: StudioTheme }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uSkyBottom: { value: new THREE.Color(THEME_PALETTES.day.skyBottom) },
      uSkyTop: { value: new THREE.Color(THEME_PALETTES.day.skyTop) },
      uSunBeam: { value: new THREE.Color(THEME_PALETTES.day.sunBeam) },
      uSoftShade: { value: new THREE.Color(THEME_PALETTES.day.softShade) },
    }),
    []
  );

  const targets = useMemo(() => {
    const p = THEME_PALETTES[theme];
    return {
      a: new THREE.Color(p.skyBottom),
      b: new THREE.Color(p.skyTop),
      c: new THREE.Color(p.sunBeam),
      d: new THREE.Color(p.softShade),
    };
  }, [theme]);

  useFrame((state, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    matRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.04);
    matRef.current.uniforms.uSkyBottom.value.lerp(targets.a, 0.08);
    matRef.current.uniforms.uSkyTop.value.lerp(targets.b, 0.08);
    matRef.current.uniforms.uSunBeam.value.lerp(targets.c, 0.08);
    matRef.current.uniforms.uSoftShade.value.lerp(targets.d, 0.08);
  });

  return (
    <mesh position={[0, 0, -4.5]} scale={[viewport.width * 2.2, viewport.height * 2.2, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={SKY_VERT}
        fragmentShader={SKY_FRAG}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

function useStarGlintTexture() {
  return useMemo(() => {
    if (typeof document === 'undefined') return null;
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const c = size / 2;

    const rad = ctx.createRadialGradient(c, c, 0, c, c, c * 0.58);
    rad.addColorStop(0, 'rgba(255,255,255,1)');
    rad.addColorStop(0.28, 'rgba(255,255,255,0.62)');
    rad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);

    const drawNeedle = (rx: number, ry: number) => {
      const g = ctx.createLinearGradient(c - rx, c - ry, c + rx, c + ry);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(c, c, Math.max(2, rx), Math.max(2, ry), 0, 0, Math.PI * 2);
      ctx.fill();
    };
    drawNeedle(c * 0.9, 2.0);
    drawNeedle(2.0, c * 0.9);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

type StickerKind = 'cursor' | 'tg' | 'sneaker' | 'fashion' | 'beauty' | 'tech' | 'badge';

function createDieCutBadgeTexture(
  title: string,
  sub: string,
  bg: string,
  fg: string,
  pill = true
): THREE.CanvasTexture {
  const w = 384;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2, h / 2);

  if (pill) {
    ctx.shadowColor = 'rgba(15, 35, 80, 0.16)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(-156, -78, 312, 156, 78);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(-142, -64, 284, 128, 64);
    ctx.fill();

    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 44px "Unbounded", system-ui, sans-serif';
    ctx.fillText(title, 0, -10);
    ctx.font = '600 21px "JetBrains Mono", monospace';
    ctx.globalAlpha = 0.85;
    ctx.fillText(sub, 0, 32);
  } else {
    ctx.shadowColor = 'rgba(15, 35, 80, 0.14)';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, 144, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(0, 0, 130, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = fg;
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, 112, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 46px "Unbounded", system-ui, sans-serif';
    ctx.fillText(title, 0, -12);
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(sub, 0, 34);
  }

  ctx.restore();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

interface PhysicsBody {
  id: number;
  kind: StickerKind;
  texIndex: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  radius: number;
  scale: number;
  targetScale: number;
  pinned?: boolean;
  homeX?: number;
  homeY?: number;
  phase: number;
}

const STICKER_PATHS: { kind: StickerKind; path: string }[] = [
  { kind: 'sneaker', path: '/media/stickers/sneaker.png' },
  { kind: 'fashion', path: '/media/stickers/fashion.png' },
  { kind: 'beauty', path: '/media/stickers/beauty.png' },
  { kind: 'tech', path: '/media/stickers/tech.png' },
  { kind: 'tg', path: '/media/stickers/tg.png' },
  { kind: 'cursor', path: '/media/stickers/cursor.png' },
];

const BADGE_SPECS = [
  { title: '0% МП', sub: 'ПРЯМЫЕ ОПЛАТЫ', bg: '#B7F000', fg: '#070B14', pill: true },
  { title: '7 ДНЕЙ', sub: 'ЗАПУСК В TG', bg: '#2563EB', fg: '#FFFFFF', pill: true },
  { title: 'СНГ 26', sub: 'MINI APPS', bg: '#0A0F1A', fg: '#B7F000', pill: false },
  { title: 'СБП ✓', sub: 'ЮKASSA · KASPI', bg: '#0EA5E9', fg: '#FFFFFF', pill: true },
];

function PhysicsStickersLayer({
  spawnSignal,
  onGlassImpulse,
}: {
  spawnSignal: React.MutableRefObject<((nx: number, ny: number) => void) | null>;
  onGlassImpulse: () => void;
}) {
  const { viewport } = useThree();
  const { registerGhostSticker } = useStudio();
  const [textures, setTextures] = useState<THREE.Texture[]>([]);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const bodiesRef = useRef<PhysicsBody[]>([]);
  const [, forceTick] = useState(0);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    const badgeTextures = BADGE_SPECS.map((b) =>
      createDieCutBadgeTexture(b.title, b.sub, b.bg, b.fg, b.pill)
    );

    const resolved: (THREE.Texture | null)[] = new Array(STICKER_PATHS.length).fill(null);
    let doneCount = 0;

    const finalize = () => {
      const validMedia = resolved.filter((t): t is THREE.Texture => t !== null);
      const all = [...validMedia, ...badgeTextures];
      setTextures(all);

      if (bodiesRef.current.length === 0 && all.length > 0) {
        const seeds: Omit<PhysicsBody, 'id'>[] = [
          // Positioned strictly behind the glass loops — never colliding with top-right text or bottom H1
          {
            kind: 'sneaker',
            texIndex: 0 % all.length,
            x: -1.42,
            y: 0.08,
            z: -0.95,
            vx: 0,
            vy: 0,
            rot: -0.18,
            vrot: 0,
            radius: 0.58,
            scale: 1.18,
            targetScale: 1.18,
            pinned: true,
            homeX: -1.42,
            homeY: 0.08,
            phase: 0.3,
          },
          {
            kind: 'fashion',
            texIndex: 1 % all.length,
            x: 0.95,
            y: 0.14,
            z: -1.12,
            vx: 0,
            vy: 0,
            rot: 0.14,
            vrot: 0,
            radius: 0.58,
            scale: 1.18,
            targetScale: 1.18,
            pinned: true,
            homeX: 0.95,
            homeY: 0.14,
            phase: 1.7,
          },
          {
            kind: 'badge',
            texIndex: Math.max(0, all.length - 4),
            x: 2.95,
            y: -0.22,
            z: -1.05,
            vx: 0,
            vy: 0,
            rot: 0.12,
            vrot: 0,
            radius: 0.52,
            scale: 1.02,
            targetScale: 1.02,
            pinned: true,
            homeX: 2.95,
            homeY: -0.22,
            phase: 2.8,
          },
          {
            kind: 'tg',
            texIndex: Math.min(4, all.length - 1),
            x: 0.65,
            y: -1.48,
            z: -0.68,
            vx: 0,
            vy: 0,
            rot: -0.12,
            vrot: 0,
            radius: 0.48,
            scale: 0.98,
            targetScale: 0.98,
            pinned: true,
            homeX: 0.65,
            homeY: -1.48,
            phase: 4.1,
          },
        ];

        bodiesRef.current = seeds.map((s, idx) => ({ ...s, id: idx + 1 }));
        forceTick((n) => n + 1);
      }
    };

    STICKER_PATHS.forEach((item, idx) => {
      loader.load(
        item.path,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 4;
          resolved[idx] = tex;
          doneCount++;
          if (doneCount === STICKER_PATHS.length) finalize();
        },
        undefined,
        () => {
          doneCount++;
          if (doneCount === STICKER_PATHS.length) finalize();
        }
      );
    });

    return () => badgeTextures.forEach((t) => t.dispose());
  }, []);

  useEffect(() => {
    spawnSignal.current = (nx: number, ny: number) => {
      if (textures.length === 0) return;
      const worldX = nx * (viewport.width * 0.44);
      const worldY = ny * (viewport.height * 0.42);
      const texIndex = Math.floor(Math.random() * textures.length);
      const id = Date.now() + Math.floor(Math.random() * 1000);

      const newBody: PhysicsBody = {
        id,
        kind: texIndex < STICKER_PATHS.length ? STICKER_PATHS[texIndex].kind : 'badge',
        texIndex,
        x: worldX,
        y: worldY,
        z: -0.82 - Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 1.3,
        vy: 1.0 + Math.random() * 0.9,
        rot: (Math.random() - 0.5) * 0.6,
        vrot: (Math.random() - 0.5) * 2.2,
        radius: 0.52,
        scale: 0.05,
        targetScale: 0.98 + Math.random() * 0.28,
        pinned: false,
        phase: Math.random() * Math.PI * 2,
      };

      const pinned = bodiesRef.current.filter((b) => b.pinned);
      const dynamic = bodiesRef.current.filter((b) => !b.pinned).slice(-10);
      bodiesRef.current = [...pinned, ...dynamic, newBody];

      registerGhostSticker({
        kind: newBody.kind,
        xNorm: THREE.MathUtils.clamp((nx + 1) * 0.5, 0.08, 0.92),
        yNorm: THREE.MathUtils.clamp((1 - ny) * 0.5, 0.1, 0.88),
        rot: Math.round((newBody.rot * 180) / Math.PI),
      });

      soundEngine.playGlassChime(0.92 + Math.random() * 0.2);
      onGlassImpulse();
      forceTick((n) => n + 1);
    };
  }, [textures, viewport.width, viewport.height, spawnSignal, registerGhostSticker, onGlassImpulse]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.035);
    const t = state.clock.elapsedTime;
    const bodies = bodiesRef.current;
    const halfW = viewport.width * 0.46;
    const floorY = -viewport.height * 0.34;

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      b.scale += (b.targetScale - b.scale) * Math.min(1, dt * 11);

      if (b.pinned && b.homeX !== undefined && b.homeY !== undefined) {
        b.x = b.homeX + Math.sin(t * 0.62 + b.phase) * 0.22 - state.pointer.x * 0.28;
        b.y = b.homeY + Math.cos(t * 0.52 + b.phase) * 0.16 - state.pointer.y * 0.2;
        b.rot = Math.sin(t * 0.48 + b.phase) * 0.12;
      } else {
        b.vy -= 4.0 * dt;
        b.vx *= 0.992;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vrot * dt;
        b.vrot *= 0.985;

        if (b.y < floorY) {
          b.y = floorY;
          if (Math.abs(b.vy) > 0.35) {
            b.vy = -b.vy * 0.48;
            b.vx *= 0.85;
            b.vrot *= 0.72;
          } else {
            b.vy = 0;
            b.vx *= 0.9;
          }
        }
        if (b.x < -halfW + b.radius) {
          b.x = -halfW + b.radius;
          b.vx = Math.abs(b.vx) * 0.6;
        } else if (b.x > halfW - b.radius) {
          b.x = halfW - b.radius;
          b.vx = -Math.abs(b.vx) * 0.6;
        }
      }
    }

    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      if (a.pinned) continue;
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        if (b.pinned) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minDist = (a.radius + b.radius) * 0.86;
        if (dist < minDist) {
          const overlap = (minDist - dist) * 0.5;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
          const relV = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (relV < 0) {
            const imp = -0.65 * relV;
            a.vx -= imp * nx;
            a.vy -= imp * ny;
            b.vx += imp * nx;
            b.vy += imp * ny;
          }
        }
      }
    }

    for (let i = 0; i < bodies.length; i++) {
      const m = meshRefs.current[i];
      const b = bodies[i];
      if (!m) continue;
      m.position.set(b.x, b.y, b.z);
      m.rotation.set(0, 0, b.rot);
      m.scale.setScalar(b.scale);
    }
  });

  if (textures.length === 0) return null;

  return (
    <group>
      {bodiesRef.current.map((b, idx) => (
        <mesh
          key={b.id}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={[b.x, b.y, b.z]}
        >
          <planeGeometry args={[1.12, 1.12]} />
          <meshBasicMaterial
            map={textures[b.texIndex % textures.length]}
            transparent
            alphaTest={0.04}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingCursorCharm() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const { viewport } = useThree();

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load('/media/stickers/cursor.png', (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      setTex(t);
    });
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const baseX = Math.min(viewport.width * 0.36, 3.75);
    const baseY = -Math.min(viewport.height * 0.18, 1.18);
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      baseX + state.pointer.x * 0.42,
      0.06
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      baseY + Math.sin(t * 1.35) * 0.13 + state.pointer.y * 0.28,
      0.06
    );
    meshRef.current.rotation.z = -0.18 + Math.sin(t * 0.85) * 0.07 + state.pointer.x * 0.14;
  });

  const cursorSize = Math.min(1.28, Math.max(0.58, viewport.width * 0.22));
  if (!tex) return null;

  return (
    <mesh ref={meshRef} position={[Math.min(viewport.width * 0.34, 3.6), -1.1, 0.72]}>
      <planeGeometry args={[cursorSize, cursorSize]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

function BlownGlassWordmark({
  theme,
  impulseRef,
}: {
  theme: StudioTheme;
  impulseRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const glintRefs = useRef<(THREE.Sprite | null)[]>([]);
  const { viewport } = useThree();
  const glintTex = useStarGlintTexture();

  const { geometries, glints } = useMemo(() => {
    const data = getHeroWeb4tgStrokes();
    return {
      geometries: data.strokes.map((pts) => createBlownGlassStroke(pts, 76, 28)),
      glints: data.glints,
    };
  }, []);

  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);

  const baseScale = useMemo(() => {
    const isNarrow = viewport.width < 4.8;
    const fitW = (viewport.width * (isNarrow ? 0.86 : 0.72)) / 8.5;
    return THREE.MathUtils.clamp(fitW, 0.18, 1.14);
  }, [viewport.width]);

  const palette = THEME_PALETTES[theme];
  const bgColorObj = useMemo(() => new THREE.Color(palette.skyTop), [palette.skyTop]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    impulseRef.current = THREE.MathUtils.lerp(impulseRef.current, 0, dt * 6.5);
    const pulse = 1 + impulseRef.current * 0.042;
    const scrollFrac =
      typeof window !== 'undefined' ? Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight)) : 0;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.2, 0.06);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.15 + scrollFrac * 0.22,
      0.06
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      0.14 + Math.sin(t * 0.8) * 0.07 + scrollFrac * 1.4,
      0.08
    );
    groupRef.current.scale.setScalar(baseScale * pulse * (1 + scrollFrac * 0.13));

    for (let i = 0; i < glints.length; i++) {
      const sp = glintRefs.current[i];
      if (!sp) continue;
      const shimmer = 0.45 + 0.55 * Math.sin(t * 2.0 + i * 1.4 + state.pointer.x * 2.8);
      const s = 0.24 + shimmer * 0.26;
      sp.scale.set(s, s, 1);
      (sp.material as THREE.SpriteMaterial).opacity = 0.5 + shimmer * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.14, 0.15]}>
      {geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            transmission={0.95}
            thickness={0.85}
            roughness={0.12}
            ior={1.24}
            chromaticAberration={0.28}
            anisotropy={0.22}
            distortion={0.26}
            distortionScale={0.38}
            temporalDistortion={0.1}
            clearcoat={1}
            clearcoatRoughness={0.05}
            color={palette.glassTint}
            attenuationColor={palette.glassAtten}
            attenuationDistance={2.2}
            background={bgColorObj}
            envMapIntensity={1.15}
          />
        </mesh>
      ))}

      {glintTex &&
        glints.map((pos, idx) => (
          <sprite
            key={idx}
            ref={(el) => {
              glintRefs.current[idx] = el;
            }}
            position={pos}
            scale={[0.38, 0.38, 1]}
          >
            <spriteMaterial
              map={glintTex}
              color={palette.sparkle}
              transparent
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        ))}
    </group>
  );
}

export function HeroGlassScene() {
  const { theme, heroSpawnTriggerRef } = useStudio();
  const containerRef = useRef<HTMLDivElement>(null);
  const spawnSignal = useRef<((nx: number, ny: number) => void) | null>(null);
  const impulseRef = useRef(0);
  const [inView, setInView] = useState(true);
  const palette = THEME_PALETTES[theme];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: '120px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    heroSpawnTriggerRef.current = (clientX?: number, clientY?: number) => {
      if (!spawnSignal.current) return;
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 800;
      const nx = clientX !== undefined ? (clientX / w) * 2 - 1 : (Math.random() - 0.5) * 1.1;
      const ny = clientY !== undefined ? -(clientY / h) * 2 + 1 : 0.25 + Math.random() * 0.35;
      spawnSignal.current(nx, ny);
    };
  }, [heroSpawnTriggerRef]);

  return (
    <div ref={containerRef} className="absolute inset-0 h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 7.8], fov: 35, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <ambientLight intensity={1.3} color="#ffffff" />
        <hemisphereLight args={['#ffffff', '#8cc0f8', 1.2]} />
        <directionalLight position={[4, 8, 7]} intensity={1.65} color="#fffcf5" />
        <directionalLight position={[-5, 4, 5]} intensity={1.0} color="#7db8f5" />

        <Environment resolution={256} frames={1} key={theme}>
          <color attach="background" args={[palette.envBg]} />
          <Lightformer form="rect" intensity={2.5} color="#ffffff" scale={[20, 8, 1]} position={[0, 8, 4]} rotation={[Math.PI / 2.6, 0, 0]} />
          <Lightformer form="rect" intensity={2.3} color="#60a5fa" scale={[18, 10, 1]} position={[0, 5, -6]} />
          <Lightformer form="rect" intensity={1.9} color="#ffffff" scale={[16, 12, 1]} position={[-9, 1, 3]} rotation={[0, Math.PI / 2, 0]} />
          <Lightformer form="rect" intensity={1.9} color="#fff8ea" scale={[16, 12, 1]} position={[9, 1, 3]} rotation={[0, -Math.PI / 2, 0]} />
          <Lightformer form="rect" intensity={1.6} color="#eef6ff" scale={[22, 14, 1]} position={[0, -7, 2]} rotation={[-Math.PI / 2, 0, 0]} />
        </Environment>

        <DaylightSkyBackdrop theme={theme} />
        <PhysicsStickersLayer
          spawnSignal={spawnSignal}
          onGlassImpulse={() => {
            impulseRef.current = 1;
          }}
        />
        <BlownGlassWordmark theme={theme} impulseRef={impulseRef} />
        <FloatingCursorCharm />
      </Canvas>
    </div>
  );
}
