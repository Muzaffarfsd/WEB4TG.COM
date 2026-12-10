'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox, ContactShadows, Float } from '@react-three/drei';
import { MiniAppDemo } from '@/data/projects';

function createSoftGlareMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uPointer: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: `
      uniform vec2 uPointer;
      varying vec2 vUv;
      void main() {
        float diag = (vUv.x * 0.7 + vUv.y * 0.65) - 0.56 - uPointer.x * 0.16;
        float glare = exp(-pow(diag * 8.0, 2.0)) * 0.16;
        gl_FragColor = vec4(1.0, 1.0, 1.0, glare);
      }
    `,
  });
}

function TitaniumPhoneRig({
  screenSrc,
  stickerSrc,
}: {
  screenSrc: string;
  stickerSrc: string;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const propRef = useRef<THREE.Mesh>(null);
  const [screenTex, setScreenTex] = useState<THREE.Texture | null>(null);
  const [propTex, setPropTex] = useState<THREE.Texture | null>(null);
  const glareMat = useMemo(() => createSoftGlareMaterial(), []);

  useEffect(() => () => glareMat.dispose(), [glareMat]);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(screenSrc, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      setScreenTex(tex);
    });
    return () => {
      active = false;
    };
  }, [screenSrc]);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(stickerSrc, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      setPropTex(tex);
    });
    return () => {
      active = false;
    };
  }, [stickerSrc]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    glareMat.uniforms.uPointer.value.lerp(state.pointer, 0.08);

    if (rigRef.current) {
      const targetRotY = state.pointer.x * 0.36 + Math.sin(t * 0.55) * 0.12;
      const targetRotX = -state.pointer.y * 0.18 + Math.cos(t * 0.45) * 0.04;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, dt * 5);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, dt * 5);
    }

    if (propRef.current) {
      propRef.current.position.x = 2.05 + Math.sin(t * 0.7) * 0.12;
      propRef.current.position.y = -0.75 + Math.cos(t * 0.85) * 0.16;
      propRef.current.rotation.z = 0.08 + Math.sin(t * 0.6) * 0.06;
    }
  });

  return (
    <group position={[0, 0.22, 0]}>
      <Float speed={1.2} rotationIntensity={0.04} floatIntensity={0.12}>
        <group ref={rigRef}>
          {/* Natural Brushed Titanium Frame */}
          <RoundedBox args={[2.16, 4.46, 0.21]} radius={0.32} smoothness={6}>
            <meshStandardMaterial color="#d5dae3" metalness={0.82} roughness={0.24} envMapIntensity={1.2} />
          </RoundedBox>

          {/* Clean Dark Bezel */}
          <RoundedBox args={[2.02, 4.32, 0.22]} radius={0.26} smoothness={5} position={[0, 0, 0.008]}>
            <meshStandardMaterial color="#0d1017" metalness={0.2} roughness={0.22} />
          </RoundedBox>

          {/* Real App Screen Display (key forces R3F material shader rebind when texture loads!) */}
          <mesh position={[0, 0, 0.132]}>
            <planeGeometry args={[1.88, 4.1]} />
            {screenTex ? (
              <meshBasicMaterial key={screenTex.uuid} map={screenTex} toneMapped={false} />
            ) : (
              <meshBasicMaterial key="loading" color="#f8fafc" />
            )}
          </mesh>

          {/* Dynamic Island cleanly tucked above app header */}
          <RoundedBox args={[0.36, 0.085, 0.02]} radius={0.042} smoothness={4} position={[0, 1.96, 0.142]}>
            <meshBasicMaterial color="#05070c" />
          </RoundedBox>

          {/* Subtle Studio Glass Glare */}
          <mesh position={[0, 0, 0.148]} material={glareMat}>
            <planeGeometry args={[1.89, 4.12]} />
          </mesh>

          {/* Side Buttons */}
          <RoundedBox args={[0.036, 0.4, 0.065]} radius={0.014} position={[1.095, 0.5, 0]}>
            <meshStandardMaterial color="#c6cdd8" metalness={0.88} roughness={0.22} />
          </RoundedBox>
          <RoundedBox args={[0.036, 0.28, 0.065]} radius={0.014} position={[-1.095, 0.66, 0]}>
            <meshStandardMaterial color="#c6cdd8" metalness={0.88} roughness={0.22} />
          </RoundedBox>
          <RoundedBox args={[0.036, 0.28, 0.065]} radius={0.014} position={[-1.095, 0.22, 0]}>
            <meshStandardMaterial color="#c6cdd8" metalness={0.88} roughness={0.22} />
          </RoundedBox>
        </group>
      </Float>

      {/* Single Tasteful Matching 3D Product Prop beside Phone */}
      {propTex && (
        <mesh ref={propRef} position={[2.0, -0.65, 0.48]}>
          <planeGeometry args={[1.38, 1.38]} />
          <meshBasicMaterial key={propTex.uuid} map={propTex} transparent depthWrite={false} />
        </mesh>
      )}

      <ContactShadows
        position={[0, -2.55, 0]}
        opacity={0.22}
        scale={8.2}
        blur={2.6}
        far={4.2}
        color="#1e293b"
      />
    </group>
  );
}

export function DeviceStageScene({
  demo,
  screenIndex = 0,
}: {
  demo: MiniAppDemo;
  screenIndex?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  const activeScreen = demo.screens[screenIndex] || demo.screens[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: '160px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <Canvas
        dpr={[1, 2]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 9.2], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.15} color="#ffffff" />
        <directionalLight position={[5, 8, 6]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-5, 2, 4]} intensity={0.7} color="#dbeafe" />

        <Environment resolution={256} frames={1}>
          <color attach="background" args={['#f5f7fa']} />
          <Lightformer form="rect" intensity={2.4} color="#ffffff" scale={[12, 4, 1]} position={[0, 6, 4]} rotation={[Math.PI / 3, 0, 0]} />
          <Lightformer form="rect" intensity={1.5} color="#e2e8f0" scale={[10, 8, 1]} position={[-7, 1, 3]} rotation={[0, Math.PI / 2, 0]} />
          <Lightformer form="rect" intensity={1.5} color="#ffffff" scale={[10, 8, 1]} position={[7, 0, 3]} rotation={[0, -Math.PI / 2, 0]} />
        </Environment>

        <TitaniumPhoneRig screenSrc={activeScreen.src} stickerSrc={demo.stickerAsset} />
      </Canvas>
    </div>
  );
}
