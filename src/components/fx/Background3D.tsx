"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const THEMES = {
  light: { base: "#2F1831", accent: "#6d28d9", opacity: 0.45 },
  dark: { base: "#ffffff", accent: "#93c5fd", opacity: 0.55 },
};

function makeDot() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,0.8)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

type FieldProps = { count: number; theme: keyof typeof THEMES; reduce: boolean };

// A slow-turning field of points that leans with the mouse and turns as the page scrolls
const Field = ({ count, theme, reduce }: FieldProps) => {
  const points = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { base, accent, opacity } = THEMES[theme];

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [count]);

  // roughly one point in six uses the accent colour
  useEffect(() => {
    const colors = new Float32Array(count * 3);
    const a = new THREE.Color(base);
    const b = new THREE.Color(accent);
    for (let i = 0; i < count; i++) {
      (i % 6 === 0 ? b : a).toArray(colors, i * 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  }, [geometry, count, base, accent]);

  const dot = useMemo(makeDot, []);
  useEffect(() => () => {
    geometry.dispose();
    dot.dispose();
  }, [geometry, dot]);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const scroll = max > 0 ? window.scrollY / max : 0;
    const drift = reduce ? 0 : state.clock.elapsedTime * 0.015;
    p.rotation.y = THREE.MathUtils.damp(p.rotation.y, drift + pointer.current.x * 0.12 + scroll * 0.8, 2.5, delta);
    p.rotation.x = THREE.MathUtils.damp(p.rotation.x, -pointer.current.y * 0.08 + scroll * 0.35, 2.5, delta);
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.06}
        map={dot}
        vertexColors
        transparent
        opacity={opacity}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

const Background3D = () => {
  const { resolvedTheme } = useTheme();
  const reduce = useReducedMotion() ?? false;
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(window.innerWidth < 768 ? 450 : 1400);
  }, []);

  if (!count) return null;
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        frameloop={reduce ? "demand" : "always"}
      >
        <Field count={count} theme={resolvedTheme === "light" ? "light" : "dark"} reduce={reduce} />
      </Canvas>
    </div>
  );
};
export default Background3D;
