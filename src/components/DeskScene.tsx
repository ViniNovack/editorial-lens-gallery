import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/** Draws on a 2D canvas and returns it as a texture. */
function useTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  return useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    draw(cv.getContext("2d")!);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

const hand = "italic 34px 'Comic Sans MS', 'Segoe Print', cursive";

function Desk() {
  const wood = useTex(1024, 512, (c) => {
    c.fillStyle = "#3a2a20"; c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 260; i++) {
      c.strokeStyle = `rgba(${20 + Math.random() * 40},${12 + Math.random() * 20},8,${0.25 + Math.random() * 0.4})`;
      c.lineWidth = 1 + Math.random() * 3;
      const y = Math.random() * 512;
      c.beginPath(); c.moveTo(0, y);
      c.bezierCurveTo(300, y + Math.random() * 20 - 10, 700, y + Math.random() * 20 - 10, 1024, y + Math.random() * 10 - 5);
      c.stroke();
    }
    for (let x = 0; x < 1024; x += 205) { c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(x, 0, 3, 512); }
  });
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[22, 12]} />
        <meshStandardMaterial map={wood} roughness={0.8} />
      </mesh>
      {/* desk mat */}
      <mesh rotation-x={-Math.PI / 2} position={[1.2, 0.01, 1.2]} receiveShadow>
        <planeGeometry args={[11, 6.5]} />
        <meshStandardMaterial color="#14161d" roughness={1} />
      </mesh>
      {/* back wall */}
      <mesh position={[0, 4, -6]}>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color="#1d2a8a" emissive="#1a2bd0" emissiveIntensity={0.35} />
      </mesh>
    </>
  );
}

function Laptop() {
  const screen = useTex(1024, 640, (c) => {
    c.fillStyle = "#0c1018"; c.fillRect(0, 0, 1024, 640);
    c.fillStyle = "#151b27"; c.fillRect(0, 0, 200, 640);
    c.fillStyle = "#5b6b8a"; c.font = "18px monospace";
    ["EXPLORER", "  data/", "  models/", "  notebook.py", "  utils.py"].forEach((t, i) => c.fillText(t, 16, 40 + i * 30));
    c.fillStyle = "#9fb3d9";
    ["import numpy as np", "import pandas as pd", "from sklearn import model", "", "model = train(X, y)", "plot(model.history)", "print('done')"]
      .forEach((t, i) => c.fillText(`${i + 1}  ${t}`, 230, 60 + i * 30));
    const chart = (x: number, y: number, line: boolean) => {
      c.fillStyle = "#e8edf5"; c.fillRect(x, y, 240, 160);
      c.strokeStyle = "#2a5bd7"; c.lineWidth = 2; c.beginPath();
      for (let i = 0; i < 60; i++) {
        const px = x + 15 + i * 3.5;
        const py = line ? y + 140 - i * 2 + Math.random() * 10 : y + 110 - Math.random() * (i % 17 === 0 ? 90 : 25);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    };
    chart(760, 40, false); chart(760, 230, true);
    c.fillStyle = "#2a5bd7"; c.fillRect(0, 620, 1024, 20);
  });
  return (
    <group position={[0.9, 0, -0.9]} rotation-y={-0.05}>
      <RoundedBox args={[4.2, 0.14, 2.8]} radius={0.06} position={[0, 0.07, 0]} castShadow>
        <meshStandardMaterial color="#6f7480" metalness={0.8} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.145, 0.15]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[3.7, 1.3]} />
        <meshStandardMaterial color="#111" roughness={0.9} />
      </mesh>
      <group position={[0, 0.14, -1.38]} rotation-x={-0.32}>
        <RoundedBox args={[4.2, 2.8, 0.1]} radius={0.05} position={[0, 1.4, 0]} castShadow>
          <meshStandardMaterial color="#5f646e" metalness={0.8} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 1.42, 0.056]}>
          <planeGeometry args={[3.9, 2.45]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
        <rectAreaLight position={[0, 1.4, 0.2]} width={3.9} height={2.4} intensity={4} color="#9cb8ff" />
      </group>
    </group>
  );
}

function Notebook() {
  const page = useTex(1024, 720, (c) => {
    c.fillStyle = "#eef0f4"; c.fillRect(0, 0, 1024, 720);
    c.strokeStyle = "#b8c6e0"; c.lineWidth = 1;
    for (let y = 60; y < 720; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(1024, y); c.stroke(); }
    c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(505, 0, 14, 720);
    c.fillStyle = "#1b2a55"; c.font = hand;
    c.fillText("Euler's Identity", 40, 130);
    c.font = "italic 44px serif"; c.fillText("e", 60, 200); c.font = "italic 26px serif"; c.fillText("iπ", 84, 180); c.font = "italic 44px serif"; c.fillText("+ 1 = 0", 122, 200);
    c.font = hand; c.fillText("Pythagorean Theorem", 40, 300);
    c.font = "italic 44px serif"; c.fillText("a² + b² = c²", 60, 370);
    c.strokeStyle = "#1b2a55"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(250, 450); c.lineTo(140, 690); c.lineTo(360, 690); c.closePath(); c.stroke();
    c.font = "22px sans-serif";
    [["1"], ["1", "1"], ["1", "2", "1"], ["1", "3", "3", "1"], ["1", "4", "6", "4", "1"]].forEach((r, i) =>
      r.forEach((n, j) => c.fillText(n, 250 - i * 20 + j * 40 - 6, 520 + i * 36)));
  });
  return (
    <group position={[2.6, 0.03, 2.3]} rotation-y={0.12}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[5, 0.1, 3.4]} />
        <meshStandardMaterial color="#d9dde5" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.115, 0]}>
        <planeGeometry args={[5, 3.4]} />
        <meshStandardMaterial map={page} roughness={0.9} />
      </mesh>
      <Pen position={[0.3, 0.17, -0.5]} rotation={[0, -0.7, Math.PI / 2]} color="#2c5fd4" />
    </group>
  );
}

function Pen({ color, ...p }: { color: string } & JSX.IntrinsicElements["group"]) {
  return (
    <group {...p}>
      <mesh castShadow><cylinderGeometry args={[0.05, 0.05, 2.2, 16]} /><meshStandardMaterial color={color} metalness={0.4} roughness={0.3} /></mesh>
      <mesh position={[0, -1.18, 0]}><coneGeometry args={[0.05, 0.16, 16]} /><meshStandardMaterial color="#ccc" metalness={1} /></mesh>
    </group>
  );
}

function Book() {
  const cover = useTex(512, 680, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 680);
    g.addColorStop(0, "#0b1020"); g.addColorStop(1, "#141b33");
    c.fillStyle = g; c.fillRect(0, 0, 512, 680);
    c.fillStyle = "#c9d2e6"; c.font = "22px serif"; c.fillText("Robert C. Martin", 30, 40);
    c.fillStyle = "#fff"; c.font = "bold 64px sans-serif"; c.fillText("Clean Code", 50, 170);
    const r = c.createRadialGradient(256, 330, 5, 256, 330, 220);
    r.addColorStop(0, "#cfe0ff"); r.addColorStop(0.15, "#3d6dff"); r.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = r; c.save(); c.translate(256, 330); c.scale(1, 0.12); c.translate(-256, -330);
    c.beginPath(); c.arc(256, 330, 220, 0, 7); c.fill(); c.restore();
    c.fillStyle = "#c9d2e6"; c.font = "22px serif"; c.fillText("Robert C. Martin", 300, 640);
  });
  return (
    <group position={[5.6, 0.03, 1.4]} rotation-y={0.18}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[2.7, 0.5, 3.5]} />
        <meshStandardMaterial color="#0f1428" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.505, 0]}>
        <planeGeometry args={[2.7, 3.5]} />
        <meshStandardMaterial map={cover} roughness={0.5} />
      </mesh>
    </group>
  );
}

function SmallNotebook() {
  const page = useTex(512, 700, (c) => {
    c.fillStyle = "#e9ecf2"; c.fillRect(0, 0, 512, 700);
    c.strokeStyle = "#b8c6e0";
    for (let y = 50; y < 700; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); }
    c.fillStyle = "#1b2a55"; c.font = "italic 26px cursive";
    ["ALGORITMOS", "  passo 1: definir", "  entrada e saída", "", "  for i in range(n):", "    soma += v[i]", "  return soma"]
      .forEach((t, i) => c.fillText(t, 24, 44 + i * 32));
  });
  return (
    <group position={[-0.9, 0.03, 3.1]} rotation-y={0.35}>
      <mesh position={[0, 0.08, 0]} castShadow><boxGeometry args={[2.6, 0.14, 3.4]} /><meshStandardMaterial color="#111" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.155, 0]}><planeGeometry args={[2.4, 3.2]} /><meshStandardMaterial map={page} /></mesh>
      <Pen position={[0.25, 0.22, 0.2]} rotation={[0, 0.2, Math.PI / 2]} color="#1a1d24" />
    </group>
  );
}

function Mug() {
  const logo = useTex(512, 256, (c) => {
    c.fillStyle = "#111"; c.fillRect(0, 0, 512, 256);
    c.fillStyle = "#fff"; c.beginPath(); c.arc(256, 128, 80, 0, 7); c.fill();
    c.fillStyle = "#111"; c.beginPath(); c.arc(256, 120, 42, 0, 7); c.fill();
    c.fillRect(240, 150, 32, 58);
    c.beginPath(); c.moveTo(218, 100); c.lineTo(222, 70); c.lineTo(245, 88); c.fill();
    c.beginPath(); c.moveTo(294, 100); c.lineTo(290, 70); c.lineTo(267, 88); c.fill();
  });
  return (
    <group position={[-2.7, 0.01, 0.4]}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.58, 1.5, 32, 1, true]} />
        <meshStandardMaterial map={logo} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.45, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[0.6, 32]} /><meshStandardMaterial color="#1a0f08" /></mesh>
      <mesh position={[0.66, 0.8, 0]} castShadow><torusGeometry args={[0.32, 0.08, 12, 24]} /><meshStandardMaterial color="#111" roughness={0.4} /></mesh>
    </group>
  );
}

function Lamp() {
  return (
    <group position={[-7.2, 0, -1.4]}>
      <mesh position={[0, 0.12, 0]} castShadow><cylinderGeometry args={[1, 1.1, 0.24, 40]} /><meshStandardMaterial color="#3d6fe0" metalness={0.3} roughness={0.4} /></mesh>
      <mesh position={[0.3, 1.8, -0.4]} rotation-z={-0.35}><cylinderGeometry args={[0.07, 0.07, 3.4, 8]} /><meshStandardMaterial color="#555" metalness={0.9} /></mesh>
      <pointLight position={[1.2, 4, -0.6]} intensity={30} distance={14} color="#6c8cff" />
    </group>
  );
}

function Monitor() {
  return (
    <group position={[-2.2, 0, -4.6]}>
      <mesh position={[0, 0.6, 0]} castShadow><boxGeometry args={[4, 1.2, 1.8]} /><meshStandardMaterial color="#14182a" /></mesh>
      <mesh position={[0, 3.6, -0.2]} castShadow><boxGeometry args={[10, 4.4, 0.25]} /><meshStandardMaterial color="#05060a" roughness={0.3} /></mesh>
    </group>
  );
}

function Keyboard() {
  const keys = useMemo(() => {
    const k: [number, number][] = [];
    for (let r = 0; r < 5; r++) for (let i = 0; i < 15; i++) k.push([-2.45 + i * 0.35, -0.7 + r * 0.35]);
    return k;
  }, []);
  return (
    <group position={[6.4, 0, -2]} rotation-y={0.05}>
      <mesh position={[0, 0.12, 0]} castShadow><boxGeometry args={[5.6, 0.24, 2]} /><meshStandardMaterial color="#1b1d24" /></mesh>
      {keys.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]}><boxGeometry args={[0.3, 0.14, 0.3]} /><meshStandardMaterial color="#2b2f3a" roughness={0.7} /></mesh>
      ))}
    </group>
  );
}

function Dice() {
  return (
    <group position={[3.8, 0.12, -1.2]}>
      {[[0, 0], [0.45, -0.2], [0.3, 0.3]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.08, z]} rotation={[i, i * 2, 0]} castShadow>
          <icosahedronGeometry args={[0.2, 0]} /><meshStandardMaterial color="#1a1a1f" metalness={0.3} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function Speaker() {
  return <mesh position={[7.6, 1.8, -4]} castShadow><boxGeometry args={[2, 3.6, 2]} /><meshStandardMaterial color="#e8ecf4" roughness={0.6} /></mesh>;
}

function Plant() {
  return (
    <group position={[3.8, 0, -4.4]}>
      <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.35, 0.3, 0.6, 16]} /><meshStandardMaterial color="#2a2f3d" /></mesh>
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[Math.cos(i) * 0.2, 0.75, Math.sin(i) * 0.2]} rotation={[Math.sin(i) * 0.6, i, Math.cos(i) * 0.6]}>
          <coneGeometry args={[0.1, 0.6, 6]} /><meshStandardMaterial color="#3e6b52" />
        </mesh>
      ))}
    </group>
  );
}

function Geometry() {
  return (
    <group position={[0.4, 0.04, 1.6]} rotation-y={-0.4}>
      <mesh rotation-x={-Math.PI / 2}><ringGeometry args={[0.6, 1.2, 32, 1, 0, Math.PI]} /><meshStandardMaterial color="#c9b98a" transparent opacity={0.6} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0.3, 0.06, 0.4]} rotation={[Math.PI / 2, 0, 0.5]}><cylinderGeometry args={[0.04, 0.04, 2, 8]} /><meshStandardMaterial color="#aaa" metalness={1} /></mesh>
      <mesh position={[-0.1, 0.06, 0.6]} rotation={[Math.PI / 2, 0, -0.3]}><cylinderGeometry args={[0.04, 0.04, 2, 8]} /><meshStandardMaterial color="#aaa" metalness={1} /></mesh>
    </group>
  );
}

function Electronics() {
  return (
    <>
      {/* Raspberry Pi */}
      <group position={[-6, 0.05, 2.6]} rotation-y={0.2}>
        <mesh castShadow><boxGeometry args={[2, 0.08, 1.3]} /><meshStandardMaterial color="#1f6b45" /></mesh>
        <mesh position={[0.2, 0.12, 0]}><boxGeometry args={[0.5, 0.12, 0.5]} /><meshStandardMaterial color="#bbb" metalness={0.8} /></mesh>
        <mesh position={[0.8, 0.18, 0.1]}><boxGeometry args={[0.4, 0.3, 0.9]} /><meshStandardMaterial color="#ccc" metalness={0.9} /></mesh>
        <mesh position={[-0.4, 0.1, -0.5]}><boxGeometry args={[1, 0.12, 0.12]} /><meshStandardMaterial color="#111" /></mesh>
      </group>
      {/* Cable coil */}
      <mesh position={[-5.6, 0.06, 0.6]} rotation-x={-Math.PI / 2}><torusGeometry args={[1, 0.05, 8, 48]} /><meshStandardMaterial color="#111" /></mesh>
      <mesh position={[-5.6, 0.06, 0.6]} rotation-x={-Math.PI / 2}><torusGeometry args={[0.85, 0.05, 8, 48]} /><meshStandardMaterial color="#111" /></mesh>
      {/* Headphones */}
      <group position={[-3.8, 0.3, 4.4]} rotation-y={0.1}>
        <mesh rotation-x={-Math.PI / 2}><torusGeometry args={[1.2, 0.12, 12, 40, Math.PI]} /><meshStandardMaterial color="#15161b" /></mesh>
        <mesh position={[1.2, 0.1, 0]}><cylinderGeometry args={[0.5, 0.5, 0.4, 24]} /><meshStandardMaterial color="#1c1d22" roughness={0.6} /></mesh>
        <mesh position={[-1.2, 0.1, 0]}><cylinderGeometry args={[0.5, 0.5, 0.4, 24]} /><meshStandardMaterial color="#1c1d22" roughness={0.6} /></mesh>
      </group>
    </>
  );
}

function CameraRig({ reduce }: { reduce: boolean }) {
  const { camera, pointer } = useThree();
  const base = useRef(new THREE.Vector3(0, 12.5, 11));
  useFrame((_, d) => {
    const tx = base.current.x + (reduce ? 0 : pointer.x * 0.6);
    const ty = base.current.y + (reduce ? 0 : pointer.y * 0.3);
    const k = 1 - Math.exp(-3 * Math.min(d, 0.05));
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (ty - camera.position.y) * k;
    camera.lookAt(0.3, 0, -0.2);
  });
  return null;
}

export default function DeskScene({ light = false }: { light?: boolean }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 12.5, 11], fov: 46 }}
      gl={{ antialias: true }}
      onCreated={({ gl }) => gl.domElement.parentElement?.setAttribute("data-scene-ready", "true")}
    >
      <color attach="background" args={[light ? "#7f95e6" : "#0a0f2a"]} />
      <fog attach="fog" args={[light ? "#7f95e6" : "#0a0f2a", 16, 30]} />
      <ambientLight intensity={light ? 1.1 : 0.35} color="#7f95ff" />
      <directionalLight position={[-6, 10, 4]} intensity={light ? 2.2 : 0.9} color="#a8b8ff" castShadow shadow-mapSize={[1024, 1024]} />
      <Environment resolution={64}>
        <Lightformer intensity={light ? 1.5 : 0.6} color="#4a66ff" position={[0, 6, -4]} scale={[12, 4, 1]} />
        <Lightformer intensity={0.4} color="#8899ff" position={[-6, 3, 2]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
      </Environment>
      <Desk />
      <Monitor />
      <Speaker />
      <Plant />
      <Laptop />
      <Keyboard />
      <Dice />
      <Mug />
      <Lamp />
      <Notebook />
      <Book />
      <SmallNotebook />
      <Geometry />
      <Electronics />
      <CameraRig reduce={reduce} />
    </Canvas>
  );
}
