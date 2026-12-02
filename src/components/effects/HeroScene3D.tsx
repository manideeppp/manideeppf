import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { isWebGLAvailable, WebGLErrorBoundary } from "./WebGLErrorBoundary";

const CODE_LINES = [
  'import { createServer, Router } from "@app/http";',
  "",
  "export async function startService(port = 8080) {",
  "  const app = new Router();",
  '  app.get("/health", () => ({ status: "ok" }));',
  "  return createServer(app).listen(port);",
  "}",
];

const LOG_TEMPLATES = [
  { level: "INFO", color: "#38BDF8", text: "call.started id=8f3a lang=te-IN" },
  { level: "OK", color: "#34D399", text: "asr.transcript conf=0.97" },
  { level: "OK", color: "#34D399", text: "intent.matched 12ms" },
  { level: "INFO", color: "#38BDF8", text: "tts.rendered 210ms" },
  { level: "WARN", color: "#FBBF24", text: "cache.miss key=ctx_4a1c fallback=llm" },
];

function DesktopMonitor({ isTouch }: { isTouch: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  // Offscreen canvas for live code + terminal texture on the 3D monitor screen
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 380;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { canvas: c, texture: tex };
  }, []);

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;
    let logTick = 0;

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Screen background
      ctx.fillStyle = "#09090E";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top editor bar
      ctx.fillStyle = "#12121A";
      ctx.fillRect(0, 0, canvas.width, 34);
      ctx.fillStyle = "#EF4444";
      ctx.beginPath();
      ctx.arc(20, 17, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FBBF24";
      ctx.beginPath();
      ctx.arc(38, 17, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#34D399";
      ctx.beginPath();
      ctx.arc(56, 17, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#94A3B8";
      ctx.font = "13px monospace";
      ctx.fillText("server.ts", 285, 21);

      // Code lines
      ctx.font = "13px monospace";
      for (let i = 0; i <= Math.min(lineIdx, CODE_LINES.length - 1); i++) {
        const y = 62 + i * 24;
        ctx.fillStyle = "#475569";
        ctx.fillText(String(i + 1), 16, y);

        const full = CODE_LINES[i];
        const text = i === lineIdx ? full.slice(0, charIdx) : full;
        ctx.fillStyle = i === 0 ? "#F87171" : "#E2E8F0";
        ctx.fillText(text, 42, y);

        if (i === lineIdx && lineIdx < CODE_LINES.length) {
          const w = ctx.measureText(text).width;
          ctx.fillStyle = "#EF4444";
          ctx.fillRect(44 + w, y - 12, 7, 15);
        }
      }

      // Terminal divider
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(0, 232, canvas.width, 1);

      ctx.fillStyle = "#64748B";
      ctx.font = "11px monospace";
      ctx.fillText("TERMINAL STREAM", 16, 254);

      // Streaming logs
      ctx.font = "12px monospace";
      for (let j = 0; j < 4; j++) {
        const entry = LOG_TEMPLATES[(logTick + j) % LOG_TEMPLATES.length];
        const ly = 280 + j * 24;
        ctx.fillStyle = entry.color;
        ctx.fillText(`[${entry.level}]`, 16, ly);
        ctx.fillStyle = "#CBD5E1";
        ctx.fillText(entry.text, 78, ly);
      }

      texture.needsUpdate = true;
    };

    draw();
    const timer = setInterval(() => {
      if (lineIdx >= CODE_LINES.length) {
        lineIdx = 0;
        charIdx = 0;
      } else if (charIdx < CODE_LINES[lineIdx].length) {
        charIdx += 2;
      } else {
        lineIdx += 1;
        charIdx = 0;
      }
      if (charIdx % 12 === 0) logTick += 1;
      draw();
    }, 65);

    return () => {
      clearInterval(timer);
      texture.dispose();
    };
  }, [canvas, texture]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const maxTilt = 0.174; // ~10 deg
      const targetX = isTouch
        ? Math.sin(t * 0.6) * 0.03
        : THREE.MathUtils.clamp(-pointer.y * maxTilt, -maxTilt, maxTilt) +
          Math.sin(t * 0.6) * 0.025;
      const targetY = isTouch
        ? -0.15 + Math.cos(t * 0.4) * 0.04
        : THREE.MathUtils.clamp(pointer.x * maxTilt, -maxTilt, maxTilt) -
          0.15 +
          Math.cos(t * 0.4) * 0.03;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        delta * 3.5
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        delta * 3.5
      );
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={groupRef} position={[-0.18, 0.12, 0]} scale={1.06}>
        {/* Monitor Outer Frame (Light Ash / Silver) */}
        <RoundedBox args={[3.2, 2.0, 0.14]} radius={0.08} smoothness={4}>
          <meshStandardMaterial
            color="#E2E8F0"
            emissive="#CBD5E1"
            emissiveIntensity={0.15}
            roughness={0.35}
            metalness={0.18}
          />
        </RoundedBox>

        {/* Inner Bezel */}
        <RoundedBox
          args={[3.04, 1.84, 0.04]}
          radius={0.05}
          position={[0, 0, 0.06]}
        >
          <meshStandardMaterial color="#09090D" roughness={0.4} metalness={0.4} />
        </RoundedBox>

        {/* Live Code & Terminal Screen */}
        <mesh position={[0, 0, 0.085]}>
          <planeGeometry args={[2.9, 1.7]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>

        {/* Monitor Stand Neck (Light Ash / Silver) */}
        <mesh position={[0, -1.25, -0.05]}>
          <boxGeometry args={[0.26, 0.55, 0.12]} />
          <meshStandardMaterial
            color="#CBD5E1"
            emissive="#94A3B8"
            emissiveIntensity={0.12}
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>

        {/* Monitor Stand Base (Light Ash / Silver) */}
        <RoundedBox
          args={[1.2, 0.07, 0.65]}
          radius={0.03}
          position={[0, -1.52, 0.08]}
        >
          <meshStandardMaterial
            color="#E2E8F0"
            emissive="#CBD5E1"
            emissiveIntensity={0.15}
            roughness={0.35}
            metalness={0.18}
          />
        </RoundedBox>

        {/* Subtle Orbital Ring */}
        <mesh ref={orbitRef} rotation={[1.25, 0.2, 0]} position={[0, 0, -0.2]}>
          <torusGeometry args={[2.35, 0.012, 16, 100]} />
          <meshStandardMaterial
            color="#EF4444"
            emissive="#EF4444"
            emissiveIntensity={1.2}
            toneMapped={false}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroScene3D() {
  const [canRender, setCanRender] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setCanRender(!reducedMotion && isWebGLAvailable());
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTouch(
        window.matchMedia("(pointer: coarse)").matches ||
          "ontouchstart" in window
      );
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  if (!canRender) {
    return (
      <div
        className="w-full h-full flex items-center justify-center relative overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-[#EF4444]/20 via-[#DC2626]/15 to-transparent blur-3xl" />
      </div>
    );
  }

  return (
    <WebGLErrorBoundary>
      <div className="w-full h-full pointer-events-auto" aria-hidden="true">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.15, isMobile ? 6.4 : 5.3], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.95} />
            <directionalLight position={[0, 3, 6]} intensity={1.8} color="#FFFFFF" />
            <pointLight position={[-4, 2, 3]} intensity={1.3} color="#EF4444" />
            <pointLight position={[4, -2, 2]} intensity={0.9} color="#DC2626" />
            <DesktopMonitor isTouch={isTouch} />
            <Sparkles
              count={isMobile ? 16 : 36}
              scale={6.5}
              size={1.6}
              speed={0.22}
              opacity={0.45}
              color="#EF4444"
            />
            <EffectComposer>
              <Bloom
                intensity={0.45}
                luminanceThreshold={0.78}
                luminanceSmoothing={0.25}
                mipmapBlur
              />
            </EffectComposer>
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
