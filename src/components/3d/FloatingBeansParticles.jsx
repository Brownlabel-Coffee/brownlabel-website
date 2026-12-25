import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = '/models/coffee-bean.glb';

function SingleFloatingBean({
  scene,
  position,
  scale,
  rotationSpeed,
  floatSpeed,
  initialRotation,
}) {
  const ref = useRef();

  const beanInstance = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    clone.position.set(-center.x, -center.y, -center.z);
    const wrapper = new THREE.Group();
    wrapper.add(clone);
    wrapper.scale.setScalar(1.0 / maxDim);
    return wrapper;
  }, [scene]);

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.elapsedTime;

    ref.current.rotation.x = initialRotation[0] + time * rotationSpeed[0];
    ref.current.rotation.y = initialRotation[1] + time * rotationSpeed[1];
    ref.current.rotation.z = initialRotation[2] + time * rotationSpeed[2];
    ref.current.position.y = position[1] + Math.sin(time * floatSpeed + initialRotation[0]) * 0.22;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <primitive object={beanInstance} />
    </group>
  );
}

export default function FloatingBeansParticles({ count = 8 }) {
  const { scene } = useGLTF(MODEL_PATH);

  const beans = useMemo(() => {
    const predefinedPositions = [
      [-1.35, 1.05, -0.6],
      [1.30, 0.95, -0.8],
      [-1.20, -1.0, -0.5],
      [1.25, -0.9, -0.7],
      [-0.75, 1.35, -1.1],
      [0.85, -1.30, -0.9],
      [-1.45, 0.1, -0.9],
      [1.40, 0.2, -0.8],
    ];

    return Array.from({ length: Math.min(count, predefinedPositions.length) }, (_, i) => {
      const pos = predefinedPositions[i];
      return {
        id: i,
        position: pos,
        scale: 0.38 + (i % 3) * 0.08,
        floatSpeed: 0.6 + (i % 4) * 0.15,
        rotationSpeed: [
          0.18 + (i % 3) * 0.08,
          0.24 + (i % 4) * 0.06,
          0.12 + (i % 2) * 0.05,
        ],
        initialRotation: [
          (i * 1.3) % Math.PI,
          (i * 2.1) % (Math.PI * 2),
          (i * 0.9) % Math.PI,
        ],
      };
    });
  }, [count]);

  return (
    <group>
      {beans.map((bean) => (
        <SingleFloatingBean key={bean.id} scene={scene} {...bean} />
      ))}
    </group>
  );
}
