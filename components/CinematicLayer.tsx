"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CinematicLayer() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        // Scene setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);

        // Create soft circular particle texture dynamically
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        if (ctx) {
            const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
            gradient.addColorStop(0, "rgba(255,255,255,1)");
            gradient.addColorStop(0.3, "rgba(255, 165, 0, 0.4)"); // Warm orange glow
            gradient.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 64, 64);
        }
        const texture = new THREE.CanvasTexture(canvas);

        // Particles setup
        const particlesCount = 400;
        const geometry = new THREE.BufferGeometry();
        const posArray = new Float32Array(particlesCount * 3);
        const opacities = new Float32Array(particlesCount);
        const scales = new Float32Array(particlesCount);

        for (let i = 0; i < particlesCount * 3; i += 3) {
            posArray[i] = (Math.random() - 0.5) * 15; // x
            posArray[i + 1] = (Math.random() - 0.5) * 10; // y
            posArray[i + 2] = (Math.random() - 0.5) * 8; // z
            opacities[i / 3] = Math.random();
            scales[i / 3] = Math.random() * 2;
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
        geometry.setAttribute("aOpacity", new THREE.BufferAttribute(opacities, 1));
        geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

        // Custom shader for depth-rich glowing particles
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uTexture: { value: texture },
            },
            vertexShader: `
        uniform float uTime;
        attribute float aOpacity;
        attribute float aScale;
        varying float vOpacity;
        void main() {
          vOpacity = aOpacity;
          vec3 pos = position;
          // Apply sine wave motion
          pos.y += sin(uTime * 0.5 + pos.x) * 0.2;
          pos.x += cos(uTime * 0.3 + pos.y) * 0.1;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = (40.0 * aScale) * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
            fragmentShader: `
        uniform sampler2D uTexture;
        varying float vOpacity;
        void main() {
          vec4 texColor = texture2D(uTexture, gl_PointCoord);
          gl_FragColor = vec4(texColor.rgb, texColor.a * vOpacity * 0.6);
        }
      `,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        const particlesMesh = new THREE.Points(geometry, material);
        scene.add(particlesMesh);

        // Mouse Parallax Interaction
        let targetX = 0;
        let targetY = 0;
        const handleMouseMove = (e: MouseEvent) => {
            targetX = (e.clientX - window.innerWidth / 2) * 0.001;
            targetY = (e.clientY - window.innerHeight / 2) * 0.001;
        };
        window.addEventListener("mousemove", handleMouseMove);

        // Animation Loop
        let animationFrameId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            const elapsedTime = clock.getElapsedTime();
            material.uniforms.uTime.value = elapsedTime;

            // Smooth camera interpolation
            camera.position.x += (targetX - camera.position.x) * 0.02;
            camera.position.y += (-targetY - camera.position.y) * 0.02;

            renderer.render(scene, camera);
            animationFrameId = requestAnimationFrame(animate);
        };
        animate();

        // Resize Handler
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", handleResize);

        // Cleanup to prevent memory leaks
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
            mountRef.current?.removeChild(renderer.domElement);
            geometry.dispose();
            material.dispose();
            texture.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                zIndex: 20,
            }}
        />
    );
}
