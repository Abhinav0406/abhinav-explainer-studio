import React from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

type Props = { kind: string; frame: number };

const green = "#3ECF8E";
const blue = "#65A9FF";
const orange = "#FF9D45";
const navy = "#0D2135";

function OrbitalCore({ frame }: { frame: number }) {
  const spin = frame * 0.012;
  return (
    <group rotation={[0.18, spin, 0.12]}>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color={green} metalness={0.55} roughness={0.22} emissive={green} emissiveIntensity={0.16} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[i * 0.9, i * 0.7, i * 0.55]}>
          <torusGeometry args={[1.55 + i * 0.12, 0.018, 10, 120]} />
          <meshStandardMaterial color={[blue, orange, "#A78BFA"][i]} emissive={[blue, orange, "#A78BFA"][i]} emissiveIntensity={1.1} />
        </mesh>
      ))}
    </group>
  );
}

function DatabaseStack({ frame }: { frame: number }) {
  return (
    <group rotation={[0.08, frame * 0.009, -0.08]}>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, (i - 1) * 0.75, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.88, 0.88, 0.58, 64, 1, false]} />
            <meshStandardMaterial color={i === 1 ? green : "#1B6680"} metalness={0.72} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <torusGeometry args={[0.88, 0.025, 10, 64]} />
            <meshStandardMaterial color="#B5FFE0" emissive={green} emissiveIntensity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Document({ frame }: { frame: number }) {
  return (
    <group rotation={[0.1, Math.sin(frame / 18) * 0.18, -0.12]}>
      <RoundedBox args={[1.45, 1.9, 0.12]} radius={0.08} smoothness={4} castShadow>
        <meshStandardMaterial color="#E9F2F7" metalness={0.12} roughness={0.32} />
      </RoundedBox>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.12, 0.48 - i * 0.36, 0.075]}>
          <boxGeometry args={[0.82 - i * 0.12, 0.055, 0.025]} />
          <meshStandardMaterial color={i === 0 ? green : "#7A93A8"} />
        </mesh>
      ))}
      <mesh position={[0.43, 0.72, 0.08]} rotation={[0, 0, -0.4]}>
        <boxGeometry args={[0.32, 0.32, 0.04]} />
        <meshStandardMaterial color={orange} />
      </mesh>
    </group>
  );
}

function AuthShield({ frame }: { frame: number }) {
  return (
    <group rotation={[0.08, Math.sin(frame / 22) * 0.16, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.9, 0.9, 0.18, 6]} />
        <meshStandardMaterial color="#153B55" metalness={0.65} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.17]}>
        <torusGeometry args={[0.58, 0.06, 12, 6]} />
        <meshStandardMaterial color={green} emissive={green} emissiveIntensity={1} />
      </mesh>
      <mesh position={[0, -0.03, 0.28]}>
        <boxGeometry args={[0.12, 0.62, 0.08]} />
        <meshStandardMaterial color="#D9FFF0" />
      </mesh>
      <mesh position={[0, -0.28, 0.28]}>
        <boxGeometry args={[0.48, 0.12, 0.08]} />
        <meshStandardMaterial color="#D9FFF0" />
      </mesh>
    </group>
  );
}

function ConnectedNodes({ frame }: { frame: number }) {
  const nodes = [[0, 1.25, 0], [-1.25, 0, 0], [1.25, 0, 0], [0, -1.25, 0], [0, 0, 0.45]];
  return (
    <group rotation={[0.12, frame * 0.006, 0]}>
      {nodes.slice(0, 4).map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color={[green, blue, orange, "#A78BFA"][i]} metalness={0.5} roughness={0.2} emissive={[green, blue, orange, "#A78BFA"][i]} emissiveIntensity={0.35} />
        </mesh>
      ))}
      <mesh position={nodes[4] as [number, number, number]}>
        <icosahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#E9FFF5" metalness={0.6} roughness={0.18} />
      </mesh>
      {nodes.slice(0, 4).map((p, i) => {
        const start = new THREE.Vector3(0, 0, 0.45);
        const end = new THREE.Vector3(...(p as [number, number, number]));
        const mid = start.clone().add(end).multiplyScalar(0.5);
        const direction = end.clone().sub(start);
        return <mesh key={"line" + i} position={mid} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize())}>
          <cylinderGeometry args={[0.018, 0.018, direction.length(), 8]} />
          <meshStandardMaterial color={green} emissive={green} emissiveIntensity={0.8} />
        </mesh>;
      })}
    </group>
  );
}

function FunctionCube({ frame }: { frame: number }) {
  return (
    <group rotation={[frame * 0.008, frame * 0.012, frame * 0.006]}>
      <RoundedBox args={[1.45, 1.45, 1.45]} radius={0.12} smoothness={4} castShadow>
        <meshStandardMaterial color="#153B55" metalness={0.7} roughness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0, 0.74]}>
        <torusGeometry args={[0.48, 0.045, 12, 4]} />
        <meshStandardMaterial color={orange} emissive={orange} emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0, 0, 0.82]}>
        <boxGeometry args={[0.12, 0.7, 0.08]} />
        <meshStandardMaterial color="#FFF2DE" />
      </mesh>
    </group>
  );
}

const ObjectForKind: React.FC<Props> = ({ kind, frame }) => {
  if (kind === "database") return <DatabaseStack frame={frame} />;
  if (kind === "storage" || kind === "app") return <Document frame={frame} />;
  if (kind === "auth") return <AuthShield frame={frame} />;
  if (kind === "function") return <FunctionCube frame={frame} />;
  if (kind === "summary") return <ConnectedNodes frame={frame} />;
  return <OrbitalCore frame={frame} />;
};

export const ThreeScene: React.FC<Props> = ({ kind, frame }) => (
  <div style={{ width: "100%", height: 620, borderRadius: 36, overflow: "hidden", background: "radial-gradient(ellipse at center, #15334A 0%, #091827 68%, #07111F 100%)", border: "1px solid #28506A" }}>
    <Canvas dpr={1} camera={{ position: [0, 0, 5.2], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 5, 6]} intensity={2.1} color="#D9FFF0" />
      <pointLight position={[-3, 1, 3]} intensity={1.7} color={green} />
      <pointLight position={[3, -2, 2]} intensity={1.4} color={blue} />
      <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.32}>
        <ObjectForKind kind={kind} frame={frame} />
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
    </Canvas>
  </div>
);
