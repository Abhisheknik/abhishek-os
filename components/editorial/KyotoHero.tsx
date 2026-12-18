"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Lock, Sparkles, Download, Terminal } from "lucide-react";
import type * as THREE from "three";

const MODEL_PATH = "/models/kyoto-island.glb";

if (typeof window !== "undefined") {
  try {
    useGLTF.preload(MODEL_PATH);
  } catch {
    // ignore preload errors if file is not yet placed
  }
}

interface Props {
  ownerUnlocked: boolean;
  onOpenOwner: () => void;
  onOpenRoleFit: () => void;
  onOpenInteractive: () => void;
  onTrackCv: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ShrineErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function KyotoIslandModel() {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL_PATH);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.14;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.35}>
      <group ref={groupRef} position={[0.9, -0.55, 0]} scale={1}>
        <primitive object={scene} />
      </group>
    </Float>
  );
}

function ProceduralKyotoIsland({
  lanternLit,
  onToggleLantern,
  onNavigate,
}: {
  lanternLit: boolean;
  onToggleLantern: () => void;
  onNavigate: (id: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<"torii" | "lantern" | "maple" | null>(null);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        x: Math.sin(i * 1.9) * 1.6,
        y: 0.5 + (i % 5) * 0.42,
        z: Math.cos(i * 2.3) * 1.5,
        speed: 0.4 + (i % 4) * 0.18,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = -0.35 + Math.sin(t * 0.28) * 0.18;
    }
    if (petalsRef.current) {
      petalsRef.current.children.forEach((child, idx) => {
        const p = petals[idx];
        if (!p) return;
        child.position.y = 0.4 + ((p.y + t * p.speed * 0.25) % 2.2);
        child.rotation.z = t * p.speed;
        child.rotation.x = t * p.speed * 0.6;
      });
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.38}>
      <group ref={groupRef} position={[1.05, -0.45, 0]} scale={1.08}>
        {/* Rocky Floating Island Underside */}
        <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
          <coneGeometry args={[1.65, 1.15, 7]} />
          <meshStandardMaterial color="#6A6257" roughness={0.92} flatShading />
        </mesh>
        <mesh position={[0.45, -0.35, 0.35]} rotation={[0.1, 0.4, -0.1]} castShadow>
          <coneGeometry args={[0.75, 0.8, 6]} />
          <meshStandardMaterial color="#585147" roughness={0.95} flatShading />
        </mesh>
        <mesh position={[-0.55, -0.3, -0.25]} rotation={[-0.1, -0.3, 0.15]} castShadow>
          <coneGeometry args={[0.65, 0.72, 6]} />
          <meshStandardMaterial color="#5E574D" roughness={0.95} flatShading />
        </mesh>

        {/* Mossy Garden Top Surface */}
        <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.72, 1.65, 0.22, 16]} />
          <meshStandardMaterial color="#4A6B4E" roughness={0.88} flatShading />
        </mesh>
        <mesh position={[-0.75, 0.24, 0.4]} receiveShadow>
          <sphereGeometry args={[0.48, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#3B593F" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0.78, 0.22, -0.45]} receiveShadow>
          <sphereGeometry args={[0.52, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#527556" roughness={0.9} flatShading />
        </mesh>

        {/* Stepping Stones Path */}
        {[-0.65, -0.28, 0.08, 0.44].map((zPos, i) => (
          <mesh key={i} position={[Math.sin(i * 1.1) * 0.1, 0.24, zPos + 0.55]} receiveShadow>
            <cylinderGeometry args={[0.14, 0.16, 0.04, 7]} />
            <meshStandardMaterial color="#9E978B" roughness={0.9} />
          </mesh>
        ))}

        {/* CLICKABLE: Crimson Torii Gate -> [01] Engineering Work */}
        <group
          position={[0, 0.22, -0.1]}
          onClick={(e) => {
            e.stopPropagation();
            onNavigate("#engineering");
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("torii");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh position={[-0.56, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.14, 0.24, 8]} />
            <meshStandardMaterial color="#2A2723" roughness={0.8} />
          </mesh>
          <mesh position={[0.56, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.14, 0.24, 8]} />
            <meshStandardMaterial color="#2A2723" roughness={0.8} />
          </mesh>
          <mesh position={[-0.56, 0.78, 0]} castShadow>
            <cylinderGeometry args={[0.068, 0.08, 1.32, 12]} />
            <meshStandardMaterial
              color={hovered === "torii" ? "#D64535" : "#B83A2D"}
              roughness={0.5}
            />
          </mesh>
          <mesh position={[0.56, 0.78, 0]} castShadow>
            <cylinderGeometry args={[0.068, 0.08, 1.32, 12]} />
            <meshStandardMaterial
              color={hovered === "torii" ? "#D64535" : "#B83A2D"}
              roughness={0.5}
            />
          </mesh>
          <mesh position={[0, 1.12, 0]} castShadow>
            <boxGeometry args={[1.48, 0.08, 0.08]} />
            <meshStandardMaterial
              color={hovered === "torii" ? "#D64535" : "#B83A2D"}
              roughness={0.5}
            />
          </mesh>
          <mesh position={[0, 1.42, 0]} castShadow>
            <boxGeometry args={[1.76, 0.1, 0.13]} />
            <meshStandardMaterial
              color={hovered === "torii" ? "#D64535" : "#B83A2D"}
              roughness={0.5}
            />
          </mesh>
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[1.92, 0.075, 0.16]} />
            <meshStandardMaterial color="#26231F" roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.27, 0]} castShadow>
            <boxGeometry args={[0.14, 0.22, 0.09]} />
            <meshStandardMaterial color="#1F1D1A" roughness={0.6} />
          </mesh>

          <Html position={[0, 1.72, 0]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onNavigate("#engineering")}
              className="rounded-full border border-[#1F1D1A]/20 bg-[#F5F1E6]/90 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#1F1D1A] shadow-xs hover:border-[#B83A2D] hover:text-[#B83A2D] whitespace-nowrap transition-colors"
            >
              [01] Work &rarr;
            </button>
          </Html>
        </group>

        {/* CLICKABLE: Stone Lantern (Tōrō) -> Toggle Warm Glow */}
        <group
          position={[-0.9, 0.23, 0.45]}
          onClick={(e) => {
            e.stopPropagation();
            onToggleLantern();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("lantern");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.12, 0.24, 6]} />
            <meshStandardMaterial color="#8E877B" roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.16, 0.16, 0.16]} />
            <meshStandardMaterial
              color={lanternLit ? "#FFF3D6" : "#CFC7BA"}
              emissive="#F59E0B"
              emissiveIntensity={lanternLit ? 2.2 : 0.1}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0.43, 0]} castShadow>
            <coneGeometry args={[0.18, 0.12, 6]} />
            <meshStandardMaterial color="#736C61" roughness={0.9} flatShading />
          </mesh>
          {lanternLit && (
            <pointLight position={[0, 0.34, 0]} intensity={1.8} distance={4} color="#F59E0B" />
          )}

          <Html position={[0, 0.68, 0]} center distanceFactor={8}>
            <button
              type="button"
              onClick={onToggleLantern}
              className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider shadow-xs whitespace-nowrap transition-colors ${
                lanternLit
                  ? "border-[#F59E0B]/60 bg-[#F59E0B]/20 text-[#1F1D1A]"
                  : "border-[#1F1D1A]/20 bg-[#F5F1E6]/90 text-[#5A554E]"
              }`}
            >
              {lanternLit ? "Lantern: On" : "Lantern: Off"}
            </button>
          </Html>
        </group>

        {/* CLICKABLE: Kyoto Maple Tree -> [03] Craft Beyond Code */}
        <group
          position={[0.92, 0.22, 0.32]}
          onClick={(e) => {
            e.stopPropagation();
            onNavigate("#personal");
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("maple");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh position={[0, 0.25, 0]} rotation={[0, 0, -0.15]} castShadow>
            <cylinderGeometry args={[0.035, 0.055, 0.55, 7]} />
            <meshStandardMaterial color="#4B3B2E" roughness={0.9} />
          </mesh>
          <mesh position={[0.08, 0.58, 0]} castShadow>
            <icosahedronGeometry args={[0.28, 1]} />
            <meshStandardMaterial
              color={hovered === "maple" ? "#DF6B41" : "#C85A32"}
              roughness={0.8}
              flatShading
            />
          </mesh>
          <mesh position={[-0.1, 0.48, 0.12]} castShadow>
            <icosahedronGeometry args={[0.2, 1]} />
            <meshStandardMaterial color="#D97736" roughness={0.8} flatShading />
          </mesh>

          <Html position={[0.08, 0.98, 0]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onNavigate("#personal")}
              className="rounded-full border border-[#1F1D1A]/20 bg-[#F5F1E6]/90 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#1F1D1A] shadow-xs hover:border-[#B83A2D] hover:text-[#B83A2D] whitespace-nowrap transition-colors"
            >
              [03] Craft &rarr;
            </button>
          </Html>
        </group>

        {/* Pine Tree */}
        <group position={[-0.82, 0.22, -0.62]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.05, 0.48, 7]} />
            <meshStandardMaterial color="#4B3B2E" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.52, 0]} castShadow>
            <dodecahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial color="#2D5A3F" roughness={0.85} flatShading />
          </mesh>
        </group>

        {/* Drifting Blossom / Leaf Particles */}
        <group ref={petalsRef}>
          {petals.map((p, idx) => (
            <mesh key={idx} position={[p.x, p.y, p.z]}>
              <boxGeometry args={[0.045, 0.015, 0.035]} />
              <meshStandardMaterial color={idx % 2 === 0 ? "#E8A598" : "#D97736"} />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function StaticWebGLFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-end px-6 sm:px-12 lg:px-20">
      <div className="hidden md:flex flex-col items-center justify-center w-[360px] h-[360px] rounded-2xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/55 backdrop-blur-sm p-8 text-center">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#B83A2D]">
          WEBGL UNAVAILABLE
        </span>
        <p className="mt-2 font-serif text-xl text-[#1F1D1A]">Floating Kyoto Moss Garden</p>
      </div>
    </div>
  );
}

export default function KyotoHero({
  ownerUnlocked,
  onOpenOwner,
  onOpenRoleFit,
  onOpenInteractive,
  onTrackCv,
}: Props) {
  const [hasGlb, setHasGlb] = useState(false);
  const [lanternLit, setLanternLit] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(MODEL_PATH, { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) setHasGlb(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#F5F1E6] border-b border-[#1F1D1A]/15">
      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <ShrineErrorBoundary fallback={<StaticWebGLFallback />}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 1.35, 6.0], fov: 42 }}
            className="touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <fog attach="fog" args={["#F5F1E6", 9, 18]} />
            <ambientLight intensity={lanternLit ? 0.65 : 0.8} color="#fff7eb" />
            <directionalLight
              position={[5, 8, 5]}
              intensity={lanternLit ? 1.25 : 1.5}
              color="#fff3e0"
              castShadow
              shadow-mapSize={[1024, 1024]}
            />
            <pointLight
              position={[-1.5, 1.5, 1.5]}
              intensity={lanternLit ? 1.3 : 0.6}
              color="#d84315"
            />
            <Environment preset="sunset" />

            {hasGlb ? (
              <Suspense
                fallback={
                  <Html center>
                    <div className="rounded border border-[#1F1D1A]/15 bg-[#F5F1E6]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#1F1D1A] whitespace-nowrap">
                      LOADING KYOTO SHRINE...
                    </div>
                  </Html>
                }
              >
                <KyotoIslandModel />
              </Suspense>
            ) : (
              <ProceduralKyotoIsland
                lanternLit={lanternLit}
                onToggleLantern={() => setLanternLit((v) => !v)}
                onNavigate={scrollTo}
              />
            )}

            <ContactShadows
              position={[1.05, -1.55, 0]}
              opacity={0.32}
              scale={9}
              blur={2.4}
              far={4}
              color="#1F1D1A"
            />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 3.4}
              maxPolarAngle={Math.PI / 2.05}
            />
          </Canvas>
        </ShrineErrorBoundary>
      </div>

      {/* Editorial UI Overlay */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1140px] flex-col justify-between px-6 py-6 sm:px-8 sm:py-8">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F1D1A]/15 pb-4">
          <a href="#" className="pointer-events-auto inline-flex items-center gap-2.5 group">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#B83A2D] font-serif text-sm font-semibold text-[#F5F1E6] shadow-xs">
              印
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#1F1D1A]">
              ABHISHEK NIKAM
            </span>
          </a>

          <div className="pointer-events-auto flex items-center gap-3 sm:gap-5">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-5 font-mono text-[11px] uppercase tracking-wider text-[#5A554E]"
            >
              <a href="#engineering" className="hover:text-[#B83A2D] transition-colors">
                [01] WORK
              </a>
              <a href="#experience" className="hover:text-[#B83A2D] transition-colors">
                [02] SYSTEMS
              </a>
              <a href="#personal" className="hover:text-[#B83A2D] transition-colors">
                [03] CRAFT
              </a>
              <a href="#contact" className="hover:text-[#B83A2D] transition-colors">
                [04] CONTACT
              </a>
            </nav>

            <button
              type="button"
              onClick={onOpenInteractive}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#B83A2D]/35 bg-[#B83A2D]/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#B83A2D] hover:bg-[#B83A2D]/15"
            >
              <Terminal className="h-3 w-3" />
              <span>Ask AI / Terminal</span>
            </button>

            <button
              type="button"
              onClick={onOpenOwner}
              aria-label="Open Owner Studio"
              className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6]/85 backdrop-blur-sm px-3 py-1.5 font-mono text-[11px] font-medium text-[#5A554E] hover:border-[#B83A2D]/50 hover:text-[#B83A2D]"
            >
              <Lock
                className={`h-3 w-3 ${ownerUnlocked ? "text-[#2D5A3F]" : "text-[#5A554E]"}`}
              />
              <span className="hidden sm:inline">Owner Studio</span>
            </button>
          </div>
        </header>

        {/* Left Headline Stack */}
        <div className="my-auto max-w-xl">
          <div className="pointer-events-auto rounded-2xl border border-[#1F1D1A]/10 bg-[#F5F1E6]/85 backdrop-blur-sm p-5 sm:p-0 sm:border-0 sm:bg-transparent sm:backdrop-blur-none">
            <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B83A2D]">
              FULL STACK .NET ENGINEER &bull; C# / ANGULAR 19
            </span>

            <h1 className="mt-3 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.04] tracking-[-0.015em] text-[#1F1D1A]">
              Backend Systems &amp; Creative Architecture
            </h1>

            <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#5A554E]">
              Crafting resilient distributed pipelines, event-driven gateways, and high-throughput
              .NET infrastructure with physical precision.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-[#5A554E]">
              <span className="rounded border border-[#1F1D1A]/15 bg-[#F5F1E6]/85 px-2.5 py-1">
                .NET 9 // Systems
              </span>
              <span className="rounded border border-[#1F1D1A]/15 bg-[#F5F1E6]/85 px-2.5 py-1">
                Distributed Pipelines
              </span>
              <span className="rounded border border-[#1F1D1A]/15 bg-[#F5F1E6]/85 px-2.5 py-1">
                Zero-Fault Architecture
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenInteractive}
                className="tactile-btn inline-flex items-center gap-2 rounded-lg bg-[#1F1D1A] px-4 py-2.5 font-mono text-xs font-medium text-[#F5F1E6] hover:bg-[#B83A2D]"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>Ask AI / Terminal (Ctrl+K)</span>
              </button>

              <button
                type="button"
                onClick={onOpenRoleFit}
                className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6]/85 px-3.5 py-2.5 font-mono text-xs font-medium text-[#1F1D1A] hover:border-[#B83A2D]/50 hover:text-[#B83A2D]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#B83A2D]" />
                <span>Match JD</span>
              </button>

              <a
                href="/api/cv?download=1"
                download="Abhishek_Nikam_CV.pdf"
                onClick={onTrackCv}
                className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6]/85 px-3.5 py-2.5 font-mono text-xs font-medium text-[#5A554E] hover:border-[#1F1D1A]/40 hover:text-[#1F1D1A]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A554E]/80">
              DRAG TO ORBIT &bull; CLICK TORII / LANTERN / MAPLE TO INTERACT &#8635;
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between border-t border-[#1F1D1A]/15 pt-4 font-mono text-[11px] uppercase tracking-widest text-[#5A554E]">
          <a
            href="#engineering"
            className="pointer-events-auto hover:text-[#B83A2D] transition-colors"
          >
            01 / 05 &nbsp; SCROLL TO EXPLORE &darr;
          </a>
          <span>PUNE, IN &middot; 18.52&deg; N</span>
        </div>
      </div>
    </section>
  );
}
