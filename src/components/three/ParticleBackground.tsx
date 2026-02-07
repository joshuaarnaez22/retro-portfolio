"use client";

import dynamic from "next/dynamic";

const RetroScene = dynamic(() => import("@/components/three/RetroScene"), {
  ssr: false,
});

export default function ParticleBackground() {
  return <RetroScene />;
}
