import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer, scene, camera, particles, geometry, material, ringGroup, torusGeo, torusGeo2, torusMat;
    let animationFrameId;

    try {
      // Scene setup
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0b0b0b, 0.015);

      // Camera setup
      camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 30;

      // Renderer setup with fail-safe check
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      if (renderer.domElement) {
        container.appendChild(renderer.domElement);
      }

      // 1. Golden Floating Particle System
      const particleCount = 450;
      geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);

      const goldColor = new THREE.Color(0xc89b5c);
      const amberColor = new THREE.Color(0x8b5e3c);
      const whiteColor = new THREE.Color(0xffffff);

      for (let i = 0; i < particleCount; i++) {
        const radius = 25 + Math.random() * 20;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);

        const randColor = Math.random();
        let selectedColor = randColor > 0.4 ? goldColor : randColor > 0.15 ? amberColor : whiteColor;

        colors[i * 3] = selectedColor.r;
        colors[i * 3 + 1] = selectedColor.g;
        colors[i * 3 + 2] = selectedColor.b;

        sizes[i] = Math.random() * 2.5 + 0.5;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

      // Canvas point texture generator with error trap
      let particleTexture = null;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(0.4, 'rgba(200,155,92,0.8)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(8, 8, 8, 0, Math.PI * 2);
          ctx.fill();
          particleTexture = new THREE.CanvasTexture(canvas);
        }
      } catch (e) {
        console.warn("Particle texture generation fallback:", e);
      }

      material = new THREE.PointsMaterial({
        size: 1.2,
        vertexColors: true,
        map: particleTexture,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // 2. Geometric Architectural Wireframe Rings
      ringGroup = new THREE.Group();

      torusGeo = new THREE.TorusGeometry(12, 0.08, 16, 100);
      torusMat = new THREE.MeshBasicMaterial({
        color: 0xc89b5c,
        wireframe: true,
        transparent: true,
        opacity: 0.2
      });
      const ring1 = new THREE.Mesh(torusGeo, torusMat);
      ring1.rotation.x = Math.PI / 3;
      ringGroup.add(ring1);

      torusGeo2 = new THREE.TorusGeometry(18, 0.05, 16, 100);
      const ring2 = new THREE.Mesh(torusGeo2, torusMat);
      ring2.rotation.y = Math.PI / 4;
      ringGroup.add(ring2);

      scene.add(ringGroup);

      // Mouse Interaction
      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;

      const handleMouseMove = (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) * 0.001;
        mouseY = (e.clientY - window.innerHeight / 2) * 0.001;
      };

      window.addEventListener('mousemove', handleMouseMove);

      const handleResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      // Animation Loop
      const clock = new THREE.Clock();

      const animate = () => {
        try {
          const elapsedTime = clock.getElapsedTime();

          targetX += (mouseX - targetX) * 0.05;
          targetY += (mouseY - targetY) * 0.05;

          if (particles) {
            particles.rotation.y = elapsedTime * 0.05 + targetX * 2;
            particles.rotation.x = elapsedTime * 0.02 + targetY * 2;
          }

          if (ringGroup) {
            ringGroup.rotation.y = elapsedTime * 0.08 + targetX * 3;
            ringGroup.rotation.z = elapsedTime * 0.04;
          }

          if (renderer && scene && camera) {
            renderer.render(scene, camera);
          }
          animationFrameId = requestAnimationFrame(animate);
        } catch (err) {
          console.warn("Three.js render loop interrupted:", err);
        }
      };

      animate();

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        if (container && renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        if (geometry) geometry.dispose();
        if (material) material.dispose();
        if (torusGeo) torusGeo.dispose();
        if (torusGeo2) torusGeo2.dispose();
        if (torusMat) torusMat.dispose();
        if (renderer) renderer.dispose();
      };
    } catch (err) {
      console.warn("Three.js initialization gracefully bypassed:", err);
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
