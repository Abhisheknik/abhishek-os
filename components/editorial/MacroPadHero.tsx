"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls, RoundedBox } from "@react-three/drei";

export type MacroSectionKey = "HOME" | "WORK" | "EXP" | "PROJ" | "CRAFT" | "CONTACT";

export interface KeyDef {
  id: MacroSectionKey;
  hotkey: string;
  indexLabel: string;
  label: string;
  pos: [number, number, number];
  color: string;
  textColor: string;
}

export const MACRO_KEYS: KeyDef[] = [
  { id: "HOME", hotkey: "1", indexLabel: "01", label: "HOME", pos: [-0.97, 0.56, -0.485], color: "#2B2927", textColor: "#FFFFFF" },
  { id: "WORK", hotkey: "2", indexLabel: "02", label: "WORK", pos: [0, 0.56, -0.485], color: "#EDEAE2", textColor: "#1F1D1A" },
  { id: "EXP", hotkey: "3", indexLabel: "03", label: "EXP", pos: [0.97, 0.56, -0.485], color: "#EDEAE2", textColor: "#1F1D1A" },
  { id: "PROJ", hotkey: "4", indexLabel: "04", label: "PROJ", pos: [-0.97, 0.56, 0.485], color: "#EDEAE2", textColor: "#1F1D1A" },
  { id: "CRAFT", hotkey: "5", indexLabel: "05", label: "CRAFT", pos: [0, 0.56, 0.485], color: "#2B2927", textColor: "#FFFFFF" },
  { id: "CONTACT", hotkey: "6", indexLabel: "06", label: "CONTACT", pos: [0.97, 0.56, 0.485], color: "#C43D2C", textColor: "#FFFFFF" },
];

export function playSwitchThock(
  audioCtxRef: React.MutableRefObject<AudioContext | null>,
  muted: boolean
) {
  if (muted || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const jitter = 0.96 + Math.random() * 0.08;

    const triggerClick = (offset: number, gainScale: number, freqMul: number) => {
      const t0 = now + offset;

      // 1. Crisp tactile switch body pop
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(920 * jitter * freqMul, t0);
      osc.frequency.exponentialRampToValueAtTime(210 * jitter, t0 + 0.016);
      oscGain.gain.setValueAtTime(0.16 * gainScale, t0);
      oscGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.018);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.02);

      // 2. Sharp click-bar snap transient
      const len = Math.floor(ctx.sampleRate * 0.012);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.18));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const hp = ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.value = 3400 * jitter * freqMul;
      hp.Q.value = 2.0;

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.38 * gainScale, t0);
      nGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.012);

      noise.connect(hp);
      hp.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(t0);
    };

    // Downstroke click + subtle rebound click
    triggerClick(0, 1.0, 1.0);
    triggerClick(0.044, 0.52, 1.15);
  } catch {
    // ignore Web Audio errors
  }
}

/**
 * Tapered sculpted PBT keycap:
 * base width 0.91, top width 0.71, height 0.48, rounded corners & soft top chamfer.
 */
function createSculptedPbtKeycap(): THREE.BufferGeometry {
  const height = 0.48;
  const halfH = height / 2;
  const geo = new THREE.BoxGeometry(0.91, height, 0.91, 14, 10, 14);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const t = (y + halfH) / height;

    const cornerRadius = 0.13 - t * 0.03;
    const maxAxis = 0.455 - cornerRadius;
    const cx = Math.max(-maxAxis, Math.min(maxAxis, x));
    const cz = Math.max(-maxAxis, Math.min(maxAxis, z));
    const dx = x - cx;
    const dz = z - cz;
    const dist = Math.hypot(dx, dz);
    if (dist > cornerRadius && dist > 0.0001) {
      x = cx + (dx / dist) * cornerRadius;
      z = cz + (dz / dist) * cornerRadius;
    }

    const taper = 1 - 0.217 * t;
    x *= taper;
    z *= taper;

    if (t > 0.86) {
      const radial = Math.min(1, Math.hypot(x, z) / 0.36);
      const edgeDrop = Math.pow(Math.max(0, radial - 0.72) / 0.28, 2) * 0.02;
      const dishDrop = (1 - radial * radial) * 0.01;
      y -= edgeDrop + dishDrop * ((t - 0.86) / 0.14);
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createLegendTexture(label: string, fg: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, 512, 512);
  ctx.fillStyle = fg;
  const fontSize = label.length > 5 ? 78 : 104;
  ctx.font = `700 ${fontSize}px 'Space Grotesk', Inter, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const chars = label.split("");
  const tracking = label.length > 5 ? 1 : 3;
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalWidth = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
  let cursorX = 256 - totalWidth / 2;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursorX + widths[i] / 2, 256);
    cursorX += widths[i] + tracking;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createBraidedTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#CFCAC0";
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#B5B0A4";
  ctx.lineWidth = 4;
  for (let i = -128; i < 256; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorGridTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, size, size);
  const step = 64;
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1.25;

  for (let x = 0; x <= size; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }
  for (let y = 0; y <= size; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  ctx.globalCompositeOperation = "destination-in";
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.1,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, "rgba(0,0,0,1)");
  grad.addColorStop(0.6, "rgba(0,0,0,0.45)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function Keycap({
  def,
  isActive,
  sharedGeo,
  onPress,
}: {
  def: KeyDef;
  isActive: boolean;
  sharedGeo: THREE.BufferGeometry;
  onPress: (id: MacroSectionKey) => void;
}) {
  const meshGroupRef = useRef<THREE.Group>(null);
  const hoveredRef = useRef(false);
  const activeRef = useRef(isActive);
  activeRef.current = isActive;

  const legendTexture = useMemo(
    () => createLegendTexture(def.label, def.textColor),
    [def.label, def.textColor]
  );

  useEffect(() => () => legendTexture.dispose(), [legendTexture]);

  useFrame((_, delta) => {
    if (!meshGroupRef.current) return;
    const baseY = def.pos[1];
    const targetY = activeRef.current
      ? baseY - 0.075
      : hoveredRef.current
      ? baseY + 0.025
      : baseY;
    meshGroupRef.current.position.y = THREE.MathUtils.lerp(
      meshGroupRef.current.position.y,
      targetY,
      Math.min(1, delta * 22)
    );
  });

  return (
    <group position={[def.pos[0], 0, def.pos[2]]}>
      {/* Individual Dark Mechanical Switch Housing under Keycap Skirt */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.14, 0.42]} />
        <meshStandardMaterial color="#0E0E10" roughness={0.55} metalness={0.12} />
      </mesh>

      {/* Glossy Glass Backlight Diffuser Halo around Keycap Base */}
      <RoundedBox args={[0.93, 0.028, 0.93]} radius={0.03} smoothness={3} position={[0, 0.255, 0]}>
        <meshPhysicalMaterial
          color={isActive ? "#FFD48A" : "#E8E4DC"}
          transparent
          opacity={isActive ? 0.88 : 0.32}
          roughness={0.06}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.04}
          emissive="#FF9E2C"
          emissiveIntensity={isActive ? 2.1 : 0.02}
        />
      </RoundedBox>

      {/* Sculpted PBT Keycap */}
      <group
        ref={meshGroupRef}
        position={[0, def.pos[1], 0]}
        onPointerDown={(e) => {
          e.stopPropagation();
          onPress(def.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoveredRef.current = true;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hoveredRef.current = false;
          document.body.style.cursor = "auto";
        }}
      >
        <mesh geometry={sharedGeo} castShadow receiveShadow>
          <meshStandardMaterial color={def.color} roughness={0.78} metalness={0.02} />
        </mesh>

        {/* Dense Crisp Legend Plane */}
        <mesh position={[0, 0.242, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.68, 0.68]} />
          <meshBasicMaterial
            map={legendTexture}
            transparent
            opacity={0.98}
            polygonOffset
            polygonOffsetFactor={-1}
          />
        </mesh>
      </group>
    </group>
  );
}

function StatusLed({ activeKey }: { activeKey: MacroSectionKey }) {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const pulseRef = useRef(1.0);

  useEffect(() => {
    pulseRef.current = 1.0;
  }, [activeKey]);

  useFrame((_, delta) => {
    if (!matRef.current) return;
    pulseRef.current = Math.max(0, pulseRef.current - delta * 2.2);
    const isPulse = pulseRef.current > 0.05;
    matRef.current.color.set(isPulse ? "#FFB347" : "#10B981");
    matRef.current.emissive.set(isPulse ? "#FFB347" : "#10B981");
    matRef.current.emissiveIntensity = isPulse ? 1.4 + pulseRef.current * 1.8 : 1.1;
  });

  return (
    <group position={[-1.4, 0.35, -1.18]}>
      <mesh position={[0, -0.002, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.012, 20]} />
        <meshStandardMaterial color="#101012" roughness={0.65} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.004, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.014, 20]} />
        <meshStandardMaterial
          ref={matRef}
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={1.1}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function HexScrew({ position }: { position: [number, number, number] }) {
  const [x, y, z] = position;
  return (
    <group position={[x, 0, z]}>
      {/* Counterbore Hole */}
      <mesh position={[0, y - 0.004, 0]} receiveShadow>
        <cylinderGeometry args={[0.105, 0.105, 0.02, 24]} />
        <meshStandardMaterial color="#101012" roughness={0.75} metalness={0.2} />
      </mesh>
      {/* Beveled Brass Screw Head */}
      <mesh position={[0, y + 0.002, 0]} castShadow>
        <cylinderGeometry args={[0.072, 0.068, 0.028, 24]} />
        <meshStandardMaterial color="#C8A24A" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Dark Hex Socket */}
      <mesh position={[0, y + 0.011, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.015, 6]} />
        <meshStandardMaterial color="#181715" roughness={0.65} />
      </mesh>
    </group>
  );
}

function BraidedUsbCable({ darkMode }: { darkMode: boolean }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.02, -1.7),
      new THREE.Vector3(0.1, 0.02, -2.35),
      new THREE.Vector3(0.35, 0.02, -3.0),
      new THREE.Vector3(0.55, 0.02, -3.6),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.072, 12, false);
  }, []);

  const braidedTex = useMemo(() => createBraidedTexture(), []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      braidedTex.dispose();
    };
  }, [geometry, braidedTex]);

  return (
    <group>
      <RoundedBox
        args={[0.38, 0.22, 0.42]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.02, -1.52]}
        castShadow
      >
        <meshStandardMaterial color={darkMode ? "#262523" : "#EAE7E1"} roughness={0.6} metalness={0.04} />
      </RoundedBox>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial map={braidedTex} color={darkMode ? "#4B4843" : "#CFCAC0"} roughness={0.9} />
      </mesh>
    </group>
  );
}

function StudioFloorGrid({ darkMode }: { darkMode: boolean }) {
  const tex = useMemo(() => createFloorGridTexture(), []);
  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <mesh position={[0, -0.59, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[16, 16]} />
      <meshBasicMaterial
        map={tex}
        color={darkMode ? "#F4F1EA" : "#1F1D1A"}
        transparent
        opacity={darkMode ? 0.05 : 0.07}
        depthWrite={false}
      />
    </mesh>
  );
}

function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const isMobile = size.width < 768;
    camera.position.set(isMobile ? 2.6 : 2.6, isMobile ? 4.4 : 3.6, isMobile ? 7.4 : 6.2);
    camera.lookAt(0, 0.02, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width]);

  return null;
}

function MacroPadAssembly({
  activeKey,
  onSelectKey,
  darkMode,
}: {
  activeKey: MacroSectionKey;
  onSelectKey: (id: MacroSectionKey) => void;
  darkMode: boolean;
}) {
  const sharedKeycapGeo = useMemo(() => createSculptedPbtKeycap(), []);
  const activeKeyPos = useMemo(
    () => MACRO_KEYS.find((k) => k.id === activeKey)?.pos ?? [0, 0.44, 0],
    [activeKey]
  );

  useEffect(() => {
    return () => {
      sharedKeycapGeo.dispose();
    };
  }, [sharedKeycapGeo]);

  // Top bezel rails sit at y = 0.17 with height 0.36 -> top face at y = 0.35
  const screwPositions: [number, number, number][] = [
    [-1.73, 0.35, -1.18],
    [1.73, 0.35, -1.18],
    [-1.73, 0.35, 1.18],
    [1.73, 0.35, 1.18],
  ];

  const shellColor = darkMode ? "#2A292C" : "#D8D4CA";
  const seamColor = darkMode ? "#161618" : "#8F8A80";

  return (
    <group rotation={[0.285, -0.45, 0.06]}>
      {/* Bottom Wedge Case + Rear Typing Foot Bar (6° Typing Angle) */}
      <RoundedBox
        args={[3.93, 0.44, 2.77]}
        radius={0.14}
        smoothness={8}
        position={[0, -0.26, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={shellColor} roughness={0.48} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[3.56, 0.14, 0.42]}
        radius={0.05}
        smoothness={4}
        position={[0, -0.47, -1.04]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={shellColor} roughness={0.48} metalness={0.18} />
      </RoundedBox>

      {/* Horizontal Case Seam (0.025 recessed groove around all 4 sides) */}
      <RoundedBox
        args={[3.87, 0.025, 2.71]}
        radius={0.13}
        smoothness={6}
        position={[0, -0.025, 0]}
      >
        <meshStandardMaterial color={seamColor} roughness={0.7} />
      </RoundedBox>

      {/* 4-Piece CNC Beveled Top Bezel Walls forming Hollow Frame */}
      <RoundedBox
        args={[0.46, 0.36, 2.77]}
        radius={0.14}
        smoothness={8}
        position={[-1.735, 0.17, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={shellColor} roughness={0.48} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[0.46, 0.36, 2.77]}
        radius={0.14}
        smoothness={8}
        position={[1.735, 0.17, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={shellColor} roughness={0.48} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[3.93, 0.36, 0.4]}
        radius={0.14}
        smoothness={8}
        position={[0, 0.169, -1.185]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={shellColor} roughness={0.48} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[3.93, 0.36, 0.4]}
        radius={0.14}
        smoothness={8}
        position={[0, 0.169, 1.185]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={shellColor} roughness={0.48} metalness={0.18} />
      </RoundedBox>

      {/* Recessed Anodized Aluminum Switch Mounting Plate (0.18 below top rim) */}
      <mesh position={[0, 0.17, 0]} receiveShadow>
        <boxGeometry args={[3.04, 0.04, 1.98]} />
        <meshStandardMaterial color="#141416" metalness={0.55} roughness={0.45} />
      </mesh>

      {/* Persistent Active Key Amber Underglow */}
      <pointLight
        position={[activeKeyPos[0], 0.44, activeKeyPos[2]]}
        intensity={darkMode ? 5.2 : 4.2}
        distance={2.2}
        decay={2}
        color="#FFB347"
      />

      {/* Physical Status LED on Top-Left Bezel */}
      <StatusLed activeKey={activeKey} />

      {/* 4 Recessed Brass Corner Hex Screws */}
      {screwPositions.map((pos, idx) => (
        <HexScrew key={idx} position={pos} />
      ))}

      {/* Braided USB-C Cable */}
      <BraidedUsbCable darkMode={darkMode} />

      {/* 2x3 Sculpted Keycap Matrix */}
      {MACRO_KEYS.map((def) => (
        <Keycap
          key={def.id}
          def={def}
          isActive={activeKey === def.id}
          sharedGeo={sharedKeycapGeo}
          onPress={onSelectKey}
        />
      ))}
    </group>
  );
}

export default function MacroPadHero({
  activeKey,
  onSelectKey,
  ownerUnlocked,
  onOpenOwner,
  onOpenInteractive,
  onScrollToContent,
  darkMode,
  onToggleDarkMode,
  onOpenHelp,
}: {
  activeKey: MacroSectionKey;
  onSelectKey: (id: MacroSectionKey) => void;
  ownerUnlocked: boolean;
  onOpenOwner: () => void;
  onOpenInteractive: () => void;
  onScrollToContent?: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenHelp?: () => void;
}) {
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const activeIdx = MACRO_KEYS.findIndex((k) => k.id === activeKey);
  const indexLabel = MACRO_KEYS[activeIdx]?.indexLabel ?? "01";
  const progressPct = ((activeIdx + 1) / 6) * 100;

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-[#EAE7E1] text-[#1F1D1A]"
      style={{ touchAction: "pan-y" }}
    >
      {/* Initial Studio Loader */}
      <div
        aria-hidden={ready}
        className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#EAE7E1] transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex h-10 w-10 items-center justify-center border border-[#C43D2C] font-serif text-lg text-[#C43D2C] animate-pulse">
          印
        </div>
        <p className="font-mono text-[10px] tracking-[0.22em] text-[#5A554E] uppercase">
          LOADING WORKSPACE...
        </p>
      </div>
      {/* Top Header Bar */}
      <header className="pointer-events-auto absolute top-0 inset-x-0 z-20 flex items-center justify-between px-5 sm:px-8 py-5">
        <div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectKey("HOME")}
              className="font-bold tracking-tight text-base sm:text-lg text-[#1F1D1A] hover:text-[#C43D2C] transition-colors"
            >
              ABHISHEK NIKAM
            </button>
            <span className="border border-[#C43D2C] text-[#C43D2C] text-[10px] px-1.5 py-0.5 leading-none font-serif">
              印
            </span>
          </div>
          <p className="text-xs text-[#5A554E]">Backend Engineer &amp; Systems Builder</p>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3 font-mono text-[10px] tracking-[0.15em] text-[#5A554E]"
        >
          <button type="button" onClick={() => onSelectKey("HOME")} className="hover:text-[#C43D2C] transition-colors">
            01 / HARDWARE INTERFACE
          </button>
          <span>&bull;</span>
          <button type="button" onClick={() => onSelectKey("WORK")} className="hover:text-[#C43D2C] transition-colors">
            02 / ARCHITECTURE
          </button>
          <span>&bull;</span>
          <button type="button" onClick={() => onSelectKey("EXP")} className="hover:text-[#C43D2C] transition-colors">
            03 / LOGS
          </button>
          <span>&bull;</span>
          <button type="button" onClick={() => onSelectKey("CRAFT")} className="hover:text-[#C43D2C] transition-colors">
            04 / ABOUT
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden md:inline font-mono text-[10px] text-[#5A554E]">
            PUNE, INDIA
          </span>
          {onOpenHelp && (
            <button
              type="button"
              onClick={onOpenHelp}
              aria-label="Keyboard shortcuts"
              className="hidden sm:inline-flex border border-[#1F1D1A]/20 px-2 py-1 font-mono text-[10px] text-[#5A554E] hover:border-[#C43D2C] hover:text-[#C43D2C] transition-colors"
            >
              [ ? ]
            </button>
          )}
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="border border-[#1F1D1A]/20 px-2.5 py-1 font-mono text-[10px] text-[#5A554E] hover:border-[#C43D2C] hover:text-[#C43D2C] transition-colors"
          >
            {darkMode ? "[ ☀ LIGHT ]" : "[ ☾ DARK ]"}
          </button>
          <button
            type="button"
            onClick={onOpenInteractive}
            className="hidden sm:inline-flex border border-[#1F1D1A]/20 px-2.5 py-1 font-mono text-[10px] text-[#5A554E] hover:border-[#C43D2C] hover:text-[#C43D2C] transition-colors"
          >
            [ AI / CLI ]
          </button>
          <button
            type="button"
            onClick={onOpenOwner}
            className={`border px-3 py-1 font-mono text-[10px] transition-colors ${
              ownerUnlocked
                ? "border-[#2D5A3F] text-[#2D5A3F]"
                : "border-[#1F1D1A]/25 text-[#1F1D1A] hover:border-[#C43D2C] hover:text-[#C43D2C]"
            }`}
          >
            [ ENTER STUDIO ]
          </button>
        </div>
      </header>

      {/* 3D Canvas */}
      <Canvas
        frameloop={inView ? "always" : "never"}
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 1.25]}
        camera={{ position: [2.6, 3.6, 6.2], fov: 32 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.95,
        }}
        onCreated={() => setReady(true)}
        style={{ touchAction: "pan-y" }}
        className="touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={[darkMode ? "#111114" : "#EAE7E1"]} />
        <ResponsiveCamera />
        <ambientLight intensity={darkMode ? 0.36 : 0.42} color="#FFFDF8" />
        <directionalLight
          position={[5, 8, 4]}
          intensity={darkMode ? 1.15 : 1.15}
          color="#FFF5E4"
          castShadow
          shadow-mapSize={[512, 512]}
          shadow-bias={-0.0005}
        />
        <directionalLight
          position={[-6, 4, -4]}
          intensity={darkMode ? 0.72 : 0.45}
          color={darkMode ? "#9BB0C8" : "#E6ECEF"}
        />
        <Environment preset="studio" environmentIntensity={darkMode ? 0.18 : 0.22} />

        <StudioFloorGrid darkMode={darkMode} />
        <MacroPadAssembly activeKey={activeKey} onSelectKey={onSelectKey} darkMode={darkMode} />

        <ContactShadows
          key={darkMode ? "dark" : "light"}
          position={[0, -0.58, 0]}
          opacity={darkMode ? 0.65 : 0.42}
          scale={10}
          blur={2.0}
          far={3.0}
          resolution={512}
          frames={1}
          color={darkMode ? "#000000" : "#1F1D1A"}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.75}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.3}
        />
      </Canvas>

      {/* Left Callout Leader Line */}
      <div className="pointer-events-none hidden md:flex items-center gap-2 absolute left-8 lg:left-16 top-[36%] z-10">
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#5A554E] text-right leading-relaxed">
          DRAG TO ROTATE
          <br />
          3D MACRO-PAD &#8635;
        </div>
        <svg width="76" height="30" viewBox="0 0 76 30" className="text-[#1F1D1A]/30">
          <polyline points="0,8 50,8 72,26" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="72" cy="26" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Right Active Key Callout Leader Line */}
      <div className="pointer-events-none hidden md:flex items-center gap-2 absolute right-8 lg:right-16 top-[30%] z-10">
        <svg width="76" height="30" viewBox="0 0 76 30" className="text-[#1F1D1A]/30">
          <polyline points="76,8 26,8 4,26" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="4" cy="26" r="2" fill="#C43D2C" />
        </svg>
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#1F1D1A]">
          ACTIVE: [{activeKey}] PRESSED
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <footer className="pointer-events-none absolute bottom-0 inset-x-0 z-20 flex items-center justify-between px-5 sm:px-8 py-5 font-mono text-[10px] text-[#5A554E]">
        <button
          type="button"
          onClick={onScrollToContent}
          className="pointer-events-auto flex items-center gap-3 hover:text-[#1F1D1A] transition-colors cursor-pointer"
        >
          <span>{indexLabel} / 06 &mdash; HARDWARE NAVIGATION &#8595;</span>
          <div className="h-px w-24 bg-[#1F1D1A]/20 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[#C43D2C] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </button>
        <span className="hidden sm:inline">ENGINE: .NET 9 // SYSTEM STATUS: NOMINAL</span>
      </footer>
    </div>
  );
}
