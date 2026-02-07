"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

const PARTICLE_COUNT = 2000;

function Particles() {
  const points = useRef<THREE.Points>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  const { viewport } = useThree();

  const { positions, originalPositions } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const originalPositions = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const radius = 8 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi) - 5;

      originalPositions[i3] = positions[i3];
      originalPositions[i3 + 1] = positions[i3 + 1];
      originalPositions[i3 + 2] = positions[i3 + 2];
    }

    return { positions, originalPositions };
  }, []);

  const sizes = useMemo(() => {
    const sizes = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      sizes[i] = Math.random() * 2 + 0.5;
    }
    return sizes;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!points.current) return;

    const positionAttr = points.current.geometry.attributes.position;
    const positions = positionAttr.array as Float32Array;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      positions[i3] += Math.sin(time * 0.5 + i * 0.1) * 0.002;
      positions[i3 + 1] += Math.cos(time * 0.3 + i * 0.1) * 0.002;
      positions[i3 + 2] += Math.sin(time * 0.4 + i * 0.05) * 0.001;

      const dx = positions[i3] - mousePos.current.x * viewport.width * 0.5;
      const dy = positions[i3 + 1] - mousePos.current.y * viewport.height * 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 3) {
        const force = (3 - dist) * 0.02;
        positions[i3] += (dx / dist) * force;
        positions[i3 + 1] += (dy / dist) * force;
      }

      positions[i3] += (originalPositions[i3] - positions[i3]) * 0.01;
      positions[i3 + 1] += (originalPositions[i3 + 1] - positions[i3 + 1]) * 0.01;
      positions[i3 + 2] += (originalPositions[i3 + 2] - positions[i3 + 2]) * 0.01;
    }

    positionAttr.needsUpdate = true;
    points.current.rotation.y = time * 0.05;
    points.current.rotation.x = Math.sin(time * 0.1) * 0.1;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#000000"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingLines() {
  const linesRef = useRef<THREE.Group>(null);

  const lineData = useMemo(() => {
    const data = [];
    for (let i = 0; i < 12; i++) {
      const curvePoints: [number, number, number][] = [];
      const startX = (Math.random() - 0.5) * 16;
      const startY = (Math.random() - 0.5) * 12;
      const startZ = -5 - Math.random() * 5;

      for (let j = 0; j < 20; j++) {
        curvePoints.push([
          startX + Math.sin(j * 0.5) * 2,
          startY + j * 0.3,
          startZ + Math.cos(j * 0.3) * 1,
        ]);
      }

      data.push({
        points: curvePoints,
        speed: 0.2 + Math.random() * 0.3,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return data;
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    const time = state.clock.elapsedTime;

    linesRef.current.children.forEach((child, i) => {
      if (lineData[i]) {
        child.position.y = Math.sin(time * lineData[i].speed + lineData[i].offset) * 0.5;
        child.rotation.z = Math.sin(time * 0.2 + lineData[i].offset) * 0.1;
      }
    });
  });

  return (
    <group ref={linesRef}>
      {lineData.map((line, i) => (
        <Line
          key={i}
          points={line.points}
          color="#000000"
          lineWidth={1}
          opacity={0.15}
          transparent
        />
      ))}
    </group>
  );
}

function GridFloor() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (!gridRef.current) return;
    const time = state.clock.elapsedTime;
    gridRef.current.position.z = (time * 0.5) % 2;
  });

  return (
    <group position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper
        ref={gridRef}
        args={[40, 40, "#000000", "#000000"]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color="#ffffff" opacity={0.95} transparent />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <Particles />
      <FloatingLines />
    </>
  );
}

export default function RetroScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
