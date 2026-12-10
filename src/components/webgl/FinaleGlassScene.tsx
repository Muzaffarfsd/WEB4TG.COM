'use client';

import React, { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshTransmissionMaterial } from '@react-three/drei';
import { createBlownGlassStroke, getFinaleGlassStrokes } from './calligraphicGeometry';
import { useStudio, StudioTheme } from '@/lib/studio-context';

const FINALE_PALETTES: Record<
  StudioTheme,
  { bgA: string; bgB: string; envBg: string; glass: string; atten: string }
> = {
  day: {
    bgA: '#C7E2FA',
    bgB: '#DCEEFF',
    envBg: '#EBF5FF', // bright sky fill — pure airy icy glass, ZERO black chrome!
    glass: '#FFFFFF',
    atten: '#60A5FA',
  },
  paper: {
    bgA: '#E9E2D5',
    bgB: '#F4EFE6',
    envBg: '#FAF6EE',
    glass: '#FFFDF8',
    atten: '#93C5FD',
  },
  night: {
    bgA: '#071130',
    bgB: '#10245D',
    envBg: '#1D3C82',
    glass: '#D6E9FF',
    atten: '#3B82F6',
  },
};

function FinaleBackdrop({ theme }: { theme: StudioTheme }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uA: { value: new THREE.Color(FINALE_PALETTES.day.bgA) },
      uB: { value: new THREE.Color(FINALE_PALETTES.day.bgB) },
    }),
    []
  );

  const targets = useMemo(
    () => ({
      a: new THREE.Color(FINALE_PALETTES[theme].bgA),
      b: new THREE.Color(FINALE_PALETTES[theme].bgB),
    }),
    [theme]
  );

  useFrame((_, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    matRef.current.uniforms.uA.value.lerp(targets.a, 0.07);
    matRef.current.uniforms.uB.value.lerp(targets.b, 0.07);
  });

  return (
    <mesh position={[0, 0, -4]} scale={[viewport.width * 2.2, viewport.height * 2.2, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uA;
          uniform vec3 uB;
          varying vec2 vUv;
          void main() {
            vec2 p = vUv - 0.5;
            float beam = exp(-pow((p.x * 0.78 - p.y * 0.62) * 3.2, 2.0));
            vec3 col = mix(uA, uB, smoothstep(0.0, 1.0, vUv.y * 0.65 + beam * 0.35));
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

function InflatableGlassWord({ theme }: { theme: StudioTheme }) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const palette = FINALE_PALETTES[theme];
  const bgObj = useMemo(() => new THREE.Color(palette.bgB), [palette.bgB]);

  const { geometries } = useMemo(() => {
    const data = getFinaleGlassStrokes();
    return {
      geometries: data.strokes.map((pts) => createBlownGlassStroke(pts, 64, 24)),
    };
  }, []);

  useEffect(() => {
    return () => geometries.forEach((g) => g.dispose());
  }, [geometries]);

  const scaleFit = useMemo(() => {
    const isNarrow = viewport.width < 4.8;
    return THREE.MathUtils.clamp((viewport.width * (isNarrow ? 0.84 : 0.64)) / 8.2, 0.18, 1.0);
  }, [viewport.width]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.16, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.pointer.y * 0.12, 0.05);
    // Positioned in the upper-right quadrant so left headline has 100% crisp contrast
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, viewport.width * 0.14, 0.05);
    groupRef.current.position.y = 0.25 + Math.sin(t * 0.65) * 0.1;
  });

  return (
    <group ref={groupRef} scale={scaleFit}>
      {geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <MeshTransmissionMaterial
            samples={5}
            resolution={384}
            transmission={0.94}
            thickness={0.75}
            roughness={0.14}
            ior={1.18}
            chromaticAberration={0.14}
            distortion={0.18}
            distortionScale={0.35}
            temporalDistortion={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
            color={palette.glass}
            attenuationColor={palette.atten}
            attenuationDistance={2.5}
            background={bgObj}
            envMapIntensity={1.05}
          />
        </mesh>
      ))}
    </group>
  );
}

export function FinaleGlassScene() {
  const { theme } = useStudio();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const palette = FINALE_PALETTES[theme];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: '160px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 7.8], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.3} color="#ffffff" />
        <hemisphereLight args={['#ffffff', '#8cc0f8', 1.15]} />
        <directionalLight position={[5, 8, 6]} intensity={1.5} color="#fffcf5" />

        <Environment resolution={256} frames={1} key={theme}>
          <color attach="background" args={[palette.envBg]} />
          <Lightformer form="rect" intensity={2.4} color="#ffffff" scale={[20, 8, 1]} position={[0, 8, 4]} rotation={[Math.PI / 2.6, 0, 0]} />
          <Lightformer form="rect" intensity={2.1} color="#60a5fa" scale={[18, 10, 1]} position={[0, 5, -6]} />
          <Lightformer form="rect" intensity={1.8} color="#ffffff" scale={[16, 12, 1]} position={[-9, 1, 3]} rotation={[0, Math.PI / 2, 0]} />
          <Lightformer form="rect" intensity={1.8} color="#fff8ea" scale={[16, 12, 1]} position={[9, 1, 3]} rotation={[0, -Math.PI / 2, 0]} />
        </Environment>

        <FinaleBackdrop theme={theme} />
        <InflatableGlassWord theme={theme} />
      </Canvas>
    </div>
  );
}
