"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Lightweight WebGL layer: drifting champagne-gold motes that react to the pointer. */
function Motes({ count = 260 }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 14;
      a[i * 3 + 1] = (Math.random() - 0.5) * 8;
      a[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return a;
  }, [count]);

  useFrame(({ clock, pointer }) => {
    const p = ref.current;
    if (!p) return;
    const t = clock.getElapsedTime();
    p.rotation.y = t * 0.02 + pointer.x * 0.15;
    p.rotation.x = pointer.y * 0.08;
    p.position.y = Math.sin(t * 0.3) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#dcc293" transparent opacity={0.75} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function GoldDust() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: false, alpha: true, powerPreference: "low-power" }} aria-hidden>
      <Motes />
    </Canvas>
  );
}
