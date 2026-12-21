import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const pointer = { x: 0, y: 0 };

function Knot() {
  const group = useRef(null);
  const scroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 1;
      scroll.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const g = group.current;
    if (g) {
      const t = Math.min(1, state.clock.elapsedTime / 1.2);
      const eased = 1 - Math.pow(1 - t, 3);
      g.scale.setScalar(0.6 + 0.4 * eased);
      g.rotation.y += d * 0.26;
      g.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.16;
      g.position.x += (pointer.x * 0.5 - g.position.x) * 0.08;
      g.position.y += (-pointer.y * 0.32 - g.position.y) * 0.08;
    }
    const cam = state.camera;
    const zTarget = 5.6 + scroll.current * 2.5;
    cam.position.z += (zTarget - cam.position.z) * 0.1;
    cam.position.x += (pointer.x * 0.5 - cam.position.x) * 0.05;
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[1, 0.3, 200, 32]} />
        <meshStandardMaterial
          color="#101a26"
          metalness={0.96}
          roughness={0.22}
          emissive="#07272f"
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh scale={1.006}>
        <torusKnotGeometry args={[1, 0.3, 130, 22]} />
        <meshBasicMaterial color="#2be8ff" wireframe transparent opacity={0.13} />
      </mesh>
    </group>
  );
}

function Dust() {
  const ref = useRef(null);
  const positions = useMemo(() => {
    const count = 170;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.4 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.035;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.036}
        color="#8ceeff"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Scene({ onFail }) {
  useEffect(() => {
    const onMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.6], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false,
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const lost = () => {
          if (onFail) onFail();
        };
        canvas.addEventListener('webglcontextlost', lost);
        canvas.addEventListener('webglcontextcreationerror', lost);
      }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 5]} intensity={55} color="#2be8ff" />
      <pointLight position={[-5, -2, 4]} intensity={45} color="#ff3bd4" />
      <directionalLight position={[0, 6, 4]} intensity={1.3} color="#ffffff" />
      <Knot />
      <Dust />
    </Canvas>
  );
}
