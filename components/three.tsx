"use client";

import { Canvas, useFrame,useLoader } from "@react-three/fiber";
import fragmentShader from "./lib/fragmentShader.glsl";
import vertexShader from "./lib/vertexShader.glsl";
import { useRef } from "react";
import type { ShaderMaterial } from "three";
import { MathUtils, TextureLoader, Vector2 } from "three";

function Cube() {
  const texture = useLoader(TextureLoader, "/faii.png");
  const mat = useRef<ShaderMaterial | null>(null);
  const hoverTarget = useRef(0);

  useFrame(({ clock }, delta) => {
    if (mat.current) {
      mat.current.uniforms.uTime.value = clock.elapsedTime;
      mat.current.uniforms.uHover.value = MathUtils.damp(
        mat.current.uniforms.uHover.value,
        hoverTarget.current,
        5,
        delta,
      );
    }
  });

  return (
    <mesh
      onPointerOver={() => {
        hoverTarget.current = 1;
      }}
      onPointerOut={() => {
        hoverTarget.current = 0;
      }}
      onPointerDown={() => {
        hoverTarget.current = 1;
      }}
      onPointerUp={() => {
        hoverTarget.current = 0;
      }}
      onPointerCancel={() => {
        hoverTarget.current = 0;
      }}
    >
      <planeGeometry args={[10, 10, 64, 64]} />
      <shaderMaterial
        ref={mat}
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        transparent
        depthWrite={false}
        uniforms={{
          uTime: { value: 0 },
          uHover: { value: 0 },
          uTexture: { value: texture },
          uRes: { value: new Vector2(2100, 1500) },
        }}
      />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas gl={{ alpha: true }}>
      <Cube />
    </Canvas>
  );
}
