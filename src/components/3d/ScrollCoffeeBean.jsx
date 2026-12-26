import { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = '/models/coffee-bean.glb';

export default function ScrollCoffeeBean() {
  const groupRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const { scene } = useGLTF(MODEL_PATH);

  // Clone and normalize bounding box so the bean centers cleanly
  const normalizedBean = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scaleFactor = 2.35 / maxDim;

    clone.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
      }
    });

    const wrapper = new THREE.Group();
    clone.position.set(-center.x, -center.y, -center.z);
    wrapper.add(clone);
    wrapper.scale.setScalar(scaleFactor);
    // Orient flat XZ bean (X=0.0118, Y=0.0055, Z=0.0089) vertically facing front
    wrapper.rotation.order = 'YXZ';
    wrapper.rotation.set(0, Math.PI / 2, Math.PI / 2);
    return wrapper;
  }, [scene]);

  useEffect(() => {

    let scrollTicking = false;
    let mouseTicking = false;

    const handleScroll = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollRef.current = window.scrollY;
          scrollTicking = false;
        });
      }
    };
    const handleMouse = (e) => {
      if (!mouseTicking) {
        mouseTicking = true;
        requestAnimationFrame(() => {
          mouseRef.current = {
            x: (e.clientX / window.innerWidth - 0.5) * 2,
            y: (e.clientY / window.innerHeight - 0.5) * 2,
          };
          mouseTicking = false;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouse, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const scroll = scrollRef.current;
    const time = state.clock.elapsedTime;

    groupRef.current.rotation.y = scroll * 0.0042 + time * 0.264;
    groupRef.current.rotation.x = 0.2 + Math.sin(scroll * 0.001) * 0.35 + mouseRef.current.y * 0.18;
    groupRef.current.rotation.z = Math.cos(time * 0.4) * 0.07 + mouseRef.current.x * 0.12;
    groupRef.current.position.y = Math.sin(time * 0.9) * 0.12;
  });

  return (
    <group>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 5]} intensity={1.9} color="#FFF8F0" />
      <directionalLight position={[-4, -2, -3]} intensity={1.0} color="#FFE5B4" />

      <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.25}>
        <group ref={groupRef}>
          <primitive object={normalizedBean} />
        </group>
      </Float>
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
