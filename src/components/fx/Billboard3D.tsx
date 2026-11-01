"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type BillboardSlide = { title: string; subtitle: string };

type Billboard3DProps = {
  slides: BillboardSlide[];
  rtl?: boolean;
  active: boolean;
  reduce: boolean;
};

// A tri-vision billboard: vertical prisms that turn in a wave to show three faces
const SLATS = 14;
const W = 4;
const H = 2.25;
const SLAT_W = W / SLATS;
const APOTHEM = SLAT_W / (2 * Math.sqrt(3));
const STEP = (Math.PI * 2) / 3;
const HOLD = 4; // seconds each face stays up
const WAVE = 0.06; // delay between neighbouring slats

const PALETTES = [
  ["#2F1831", "#6b2f73"],
  ["#181828", "#1e3a8a"],
  ["#0c0a09", "#3b2f63"],
];

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawSlide(slide: BillboardSlide, index: number, rtl: boolean, font: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d")!;
  const [from, to] = PALETTES[index % PALETTES.length];
  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, from);
  bg.addColorStop(1, to);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  const pad = 80;
  const x = rtl ? 1024 - pad : pad;
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textAlign = rtl ? "right" : "left";
  ctx.fillStyle = "#93c5fd";
  ctx.fillRect(rtl ? 1024 - pad - 110 : pad, 170, 110, 8);

  ctx.fillStyle = "#ffffff";
  ctx.font = `700 96px ${font}`;
  ctx.fillText(slide.title, x, 300, 1024 - pad * 2);

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = `400 40px ${font}`;
  wrapLines(ctx, slide.subtitle, 1024 - pad * 2)
    .slice(0, 3)
    .forEach((line, i) => ctx.fillText(line, x, 380 + i * 54));

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const Slats = ({ textures, reduce }: { textures: THREE.CanvasTexture[]; reduce: boolean }) => {
  const slats = useRef<(THREE.Group | null)[]>([]);
  const geometry = useMemo(() => new THREE.PlaneGeometry(SLAT_W * 0.985, H), []);
  // one material per face and slat, each showing its own vertical strip of the slide
  const materials = useMemo(
    () =>
      textures.map((texture) =>
        Array.from({ length: SLATS }, (_, i) => {
          const strip = texture.clone();
          strip.repeat.set(1 / SLATS, 1);
          strip.offset.set(i / SLATS, 0);
          strip.needsUpdate = true;
          return new THREE.MeshStandardMaterial({
            map: strip,
            emissiveMap: strip,
            emissive: new THREE.Color("#ffffff"),
            emissiveIntensity: 0.6,
            roughness: 0.55,
            metalness: 0.1,
          });
        })
      ),
    [textures]
  );

  useEffect(
    () => () => {
      geometry.dispose();
      materials.flat().forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
    },
    [geometry, materials]
  );

  useFrame((state, delta) => {
    if (reduce) return;
    const t = state.clock.elapsedTime;
    slats.current.forEach((slat, i) => {
      if (!slat) return;
      const face = Math.floor(Math.max(0, t - i * WAVE) / HOLD);
      slat.rotation.y = THREE.MathUtils.damp(slat.rotation.y, -face * STEP, 7, delta);
    });
  });

  return (
    <>
      {Array.from({ length: SLATS }, (_, i) => (
        <group
          key={i}
          ref={(el) => {
            slats.current[i] = el;
          }}
          position={[-W / 2 + SLAT_W * (i + 0.5), 0, 0]}
        >
          {materials.map((faces, k) => {
            const angle = k * STEP;
            return (
              <mesh
                key={k}
                geometry={geometry}
                material={faces[i]}
                position={[Math.sin(angle) * APOTHEM, 0, Math.cos(angle) * APOTHEM]}
                rotation={[0, angle, 0]}
              />
            );
          })}
        </group>
      ))}
    </>
  );
};

const FOV = 38;

const Scene = ({ textures, reduce }: { textures: THREE.CanvasTexture[]; reduce: boolean }) => {
  const rig = useRef<THREE.Group>(null);
  const camera = useThree((state) => state.camera);
  const aspect = useThree((state) => state.size.width / state.size.height);

  // pull the camera back on narrow screens so the whole board stays in frame
  useEffect(() => {
    const fitWidth = (W + 1) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * aspect);
    camera.position.z = Math.max(4.6, fitWidth);
    camera.updateProjectionMatrix();
  }, [camera, aspect]);

  useFrame((state, delta) => {
    const g = rig.current;
    if (!g || reduce) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.35, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.12, 4, delta);
    g.position.y = 0.25 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} />
      <pointLight position={[0, H / 2 + 0.6, 1.2]} intensity={6} color="#93c5fd" distance={4} />
      <group ref={rig} position={[0, 0.25, 0]}>
        <Slats textures={textures} reduce={reduce} />
        {/* frame */}
        <mesh position={[0, 0, -APOTHEM - 0.06]}>
          <boxGeometry args={[W + 0.24, H + 0.24, 0.1]} />
          <meshStandardMaterial color="#1c1c24" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* lamps */}
        {[-1.3, 1.3].map((x) => (
          <group key={x} position={[x, H / 2 + 0.22, 0.2]}>
            <mesh position={[0, 0, -0.2]}>
              <boxGeometry args={[0.04, 0.04, 0.4]} />
              <meshStandardMaterial color="#2a2a33" metalness={0.5} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.36, 0.07, 0.14]} />
              <meshStandardMaterial color="#2a2a33" emissive="#93c5fd" emissiveIntensity={0.4} />
            </mesh>
          </group>
        ))}
        {/* pole */}
        <mesh position={[0, -H / 2 - 1.2, -APOTHEM - 0.12]}>
          <cylinderGeometry args={[0.09, 0.13, 2.4, 20]} />
          <meshStandardMaterial color="#2a2a33" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
    </>
  );
};

const Billboard3D = ({ slides, rtl = false, active, reduce }: Billboard3DProps) => {
  const [textures, setTextures] = useState<THREE.CanvasTexture[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    let made: THREE.CanvasTexture[] = [];
    // wait for web fonts so the canvas text uses the site's font
    document.fonts.ready.then(() => {
      if (cancelled) return;
      const font = getComputedStyle(document.body).fontFamily;
      made = slides.slice(0, 3).map((slide, i) => drawSlide(slide, i, rtl, font));
      setTextures(made);
    });
    return () => {
      cancelled = true;
      made.forEach((t) => t.dispose());
    };
  }, [slides, rtl]);

  if (!textures) return null;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.6], fov: FOV }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active && !reduce ? "always" : "demand"}
    >
      <Scene textures={textures} reduce={reduce} />
    </Canvas>
  );
};
export default Billboard3D;
