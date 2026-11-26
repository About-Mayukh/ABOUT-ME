import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function createStarSpriteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.3, 'rgba(235, 238, 242, 0.8)');
  grad.addColorStop(0.68, 'rgba(200, 205, 212, 0.14)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function StarField({ count = 1500, scrollProgressRef, mouseRef }) {
  const nearRef = useRef();
  const farRef = useRef();
  const sprite = useMemo(() => createStarSpriteTexture(), []);

  const { nearGeo, farGeo } = useMemo(() => {
    const createBuffer = (n, spreadX, spreadY, minZ, maxZ, brightnessRange) => {
      const positions = new Float32Array(n * 3);
      const colors = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spreadX;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        positions[i * 3 + 2] = minZ - Math.random() * (maxZ - minZ);

        const tone =
          brightnessRange[0] + Math.random() * (brightnessRange[1] - brightnessRange[0]);
        colors[i * 3] = tone;
        colors[i * 3 + 1] = tone;
        colors[i * 3 + 2] = tone;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      return geo;
    };

    return {
      nearGeo: createBuffer(Math.floor(count * 0.42), 34, 24, 2, 24, [0.55, 0.95]),
      farGeo: createBuffer(Math.floor(count * 0.58), 52, 38, 12, 48, [0.2, 0.62]),
    };
  }, [count]);

  useEffect(() => {
    return () => {
      nearGeo.dispose();
      farGeo.dispose();
      sprite.dispose();
    };
  }, [nearGeo, farGeo, sprite]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgressRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    if (nearRef.current) {
      nearRef.current.rotation.y = t * 0.01 + mx * 0.05;
      nearRef.current.rotation.x = my * 0.035 + s * 0.1;
      nearRef.current.position.y = THREE.MathUtils.lerp(0, 1.5, s);
    }

    if (farRef.current) {
      farRef.current.rotation.y = -t * 0.005 + mx * 0.02;
      farRef.current.rotation.x = my * 0.015 + s * 0.04;
    }
  });

  return (
    <group>
      <points ref={nearRef} geometry={nearGeo}>
        <pointsMaterial
          size={0.13}
          map={sprite}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <points ref={farRef} geometry={farGeo}>
        <pointsMaterial
          size={0.08}
          map={sprite}
          vertexColors
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function CameraRig({ scrollProgressRef, mouseRef }) {
  const { camera } = useThree();
  const targetLookAt = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const s = scrollProgressRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    const camX = Math.sin(s * Math.PI) * 0.35 + mx * 0.25;
    const camY = THREE.MathUtils.lerp(0.3, -0.25, s) - my * 0.18;
    const camZ = 8.0 - Math.sin(s * Math.PI) * 0.6;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.06);

    targetLookAt.set(mx * 0.1, -my * 0.08, -4);
    camera.lookAt(targetLookAt);
  });

  return null;
}

export default function SpaceScene({
  scrollProgressRef,
  mouseRef,
  starCount = 1500,
  isLite = false,
}) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 bg-black">
      <Canvas
        dpr={isLite ? [1, 1.25] : [1, 1.75]}
        shadows={false}
        camera={{ position: [0, 0.3, 8], fov: 45, near: 0.1, far: 120 }}
        gl={{
          antialias: !isLite,
          powerPreference: isLite ? 'low-power' : 'high-performance',
          alpha: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000', 1);
        }}
      >
        <color attach="background" args={['#000000']} />
        <CameraRig scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
        <StarField
          count={starCount}
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
        />
      </Canvas>
    </div>
  );
}
