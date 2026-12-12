import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Layer = ({ count, size, color, speed, depth = 0.5 }) => {
  const ref = useRef();
  const last = useRef(0);
  const [positions] = useState(() => random.inSphere(new Float32Array(count), { radius: 1.5 }));

  useFrame((state, delta) => {
    if (!ref.current) return;
    // scroll-driven: velocity spins the field, scroll depth flies the camera through it
    const sy = window.scrollY;
    const v = Math.max(-90, Math.min(90, sy - last.current));
    last.current = sy;
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    ref.current.rotation.x -= delta * speed * 0.4 - v * 0.0004 * depth;
    ref.current.rotation.y -= delta * speed + v * 0.0003 * depth;
    ref.current.position.z += ((sy / max) * depth * 1.1 - ref.current.position.z) * 0.06;
    // mouse parallax (deeper layers move more)
    ref.current.position.x += (state.pointer.x * 0.06 * (depth + 0.5) - ref.current.position.x) * 0.04;
    ref.current.position.y += (state.pointer.y * 0.06 * (depth + 0.5) - ref.current.position.y) * 0.04;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial transparent color={color} size={size} sizeAttenuation depthWrite={false} />
    </Points>
  );
};

const StarsCanvas = () => (
  <div className="fixed inset-0 -z-[1] pointer-events-none">
    <Canvas camera={{ position: [0, 0, 1] }} gl={{ antialias: false, alpha: true }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <Layer count={1800} size={0.0028} color="#ffffff" speed={1 / 28} depth={0.3} />
        <Layer count={600} size={0.0045} color="#a78bfa" speed={1 / 40} depth={0.7} />
        <Layer count={300} size={0.005} color="#22d3ee" speed={1 / 55} depth={1.1} />
      </Suspense>
      <Preload all />
    </Canvas>
  </div>
);

export default StarsCanvas;
