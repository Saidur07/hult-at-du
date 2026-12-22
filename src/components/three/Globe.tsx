"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GlobeProps {
  scrollProgress?: number;
}

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Approximate continental bounding boxes to mask Fibonacci sphere points cleanly
function isLandApprox(lat: number, lon: number): boolean {
  // South Asia / India / Bangladesh
  if (lat >= 6 && lat <= 35 && lon >= 68 && lon <= 98) return true;
  // East & Southeast Asia
  if (lat >= 10 && lat <= 55 && lon >= 98 && lon <= 145) return true;
  // Europe
  if (lat >= 36 && lat <= 68 && lon >= -10 && lon <= 40) return true;
  // Middle East / Central Asia
  if (lat >= 15 && lat <= 55 && lon >= 35 && lon <= 68) return true;
  // Africa
  if (lat >= -34 && lat <= 35 && lon >= -17 && lon <= 50) return true;
  // North America
  if (lat >= 15 && lat <= 68 && lon >= -160 && lon <= -55) return true;
  // South America
  if (lat >= -52 && lat <= 12 && lon >= -80 && lon <= -35) return true;
  // Australia
  if (lat >= -40 && lat <= -12 && lon >= 114 && lon <= 152) return true;
  return false;
}

function createArcPoints(
  from: [number, number],
  to: [number, number],
  radius: number,
  segments = 48
): THREE.Vector3[] {
  const start = latLonToVec3(from[0], from[1], radius);
  const end = latLonToVec3(to[0], to[1], radius);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  const distance = start.distanceTo(end);
  mid.normalize().multiplyScalar(radius + distance * 0.32);

  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  return curve.getPoints(segments);
}

function GlobeScene({ scrollProgress = 0 }: GlobeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const arcRef1 = useRef<THREE.BufferGeometry>(null);
  const arcRef2 = useRef<THREE.BufferGeometry>(null);

  const { positions, arc1Positions, arc2Positions, dhakaPos, londonPos, finalsPos } =
    useMemo(() => {
      const radius = 2.05;
      const totalSamples = 2200;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const pts: number[] = [];

      for (let i = 0; i < totalSamples; i++) {
        const y = 1 - (i / (totalSamples - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;

        const lat = Math.asin(y) * (180 / Math.PI);
        const lon = Math.atan2(z, -x) * (180 / Math.PI) - 180;
        const normLon = ((lon + 540) % 360) - 180;

        if (isLandApprox(lat, normLon)) {
          pts.push(x * radius, y * radius, z * radius);
        }
      }

      const dhaka: [number, number] = [23.81, 90.41];
      const london: [number, number] = [51.51, -0.13];
      const finals: [number, number] = [40.71, -74.01];

      const p1 = createArcPoints(dhaka, london, radius + 0.03, 56);
      const p2 = createArcPoints(london, finals, radius + 0.03, 56);

      return {
        positions: new Float32Array(pts),
        arc1Positions: new Float32Array(p1.flatMap((v) => [v.x, v.y, v.z])),
        arc2Positions: new Float32Array(p2.flatMap((v) => [v.x, v.y, v.z])),
        dhakaPos: latLonToVec3(dhaka[0], dhaka[1], radius + 0.05),
        londonPos: latLonToVec3(london[0], london[1], radius + 0.05),
        finalsPos: latLonToVec3(finals[0], finals[1], radius + 0.05),
      };
    }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = -2.1 + t * 0.14 + scrollProgress * 1.4;
      groupRef.current.rotation.x = 0.28;
    }
    if (arcRef1.current) {
      const cycle = (t * 0.45) % 2;
      const count = Math.min(57, Math.floor(Math.min(1, cycle) * 57));
      arcRef1.current.setDrawRange(0, count);
    }
    if (arcRef2.current) {
      const cycle = (t * 0.45) % 2;
      const count =
        cycle > 1 ? Math.min(57, Math.floor((cycle - 1) * 57)) : 0;
      arcRef2.current.setDrawRange(0, count);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dotted land points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.042}
          sizeAttenuation
          transparent
          opacity={0.78}
        />
      </points>

      {/* Subtle inner wireframe sphere */}
      <mesh>
        <sphereGeometry args={[2.01, 24, 24]} />
        <meshBasicMaterial
          color="#7B5CF0"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Arc 1: Dhaka -> London */}
      <line>
        <bufferGeometry ref={arcRef1}>
          <bufferAttribute
            attach="attributes-position"
            args={[arc1Positions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2EE6F5" linewidth={2} />
      </line>

      {/* Arc 2: London -> Global Finals */}
      <line>
        <bufferGeometry ref={arcRef2}>
          <bufferAttribute
            attach="attributes-position"
            args={[arc2Positions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#F0359C" linewidth={2} />
      </line>

      {/* City markers */}
      <mesh position={dhakaPos}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#2EE6F5" />
      </mesh>
      <mesh position={londonPos}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color="#2EE6F5" />
      </mesh>
      <mesh position={finalsPos}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#F0359C" />
      </mesh>
    </group>
  );
}

export default function Globe({ scrollProgress = 0 }: GlobeProps) {
  return (
    <div className="h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] lg:h-[520px] lg:w-[520px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <GlobeScene scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
