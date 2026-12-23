"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useVoyage } from "@/context/VoyageContext";

export function OceanBackground() {
  const { currentDestination, reducedMotion } = useVoyage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorsRef = useRef({
    top: new THREE.Color(currentDestination.palette.seaTop),
    bottom: new THREE.Color(currentDestination.palette.seaBottom),
    accent: new THREE.Color(currentDestination.palette.accent),
  });

  useEffect(() => {
    colorsRef.current.top.set(currentDestination.palette.seaTop);
    colorsRef.current.bottom.set(currentDestination.palette.seaBottom);
    colorsRef.current.accent.set(currentDestination.palette.accent);
  }, [currentDestination]);

  useEffect(() => {
    if (reducedMotion || !canvasRef.current) return;
    // Skip expensive WebGL on very small viewports
    if (window.innerWidth < 768) return;

    const canvas = canvasRef.current;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uTopColor: { value: colorsRef.current.top.clone() },
      uBottomColor: { value: colorsRef.current.bottom.clone() },
      uAccentColor: { value: colorsRef.current.accent.clone() },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec3 uTopColor;
        uniform vec3 uBottomColor;
        uniform vec3 uAccentColor;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          float wave1 = sin(uv.x * 9.0 + uTime * 0.7) * cos(uv.y * 5.0 - uTime * 0.4) * 0.035;
          float wave2 = sin(uv.x * 16.0 - uTime * 1.1 + uv.y * 8.0) * 0.018;
          float shimmer = smoothstep(0.45, 0.95, sin((uv.x + wave1) * 24.0 + uTime * 1.4)) * (1.0 - uv.y) * 0.12;

          vec3 grad = mix(uBottomColor, uTopColor, clamp(uv.y + wave1 + wave2, 0.0, 1.0));
          vec3 col = mix(grad, uAccentColor, shimmer * 0.35);

          gl_FragColor = vec4(col, 0.86);
        }
      `,
    });

    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(plane);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const render = () => {
      if (document.visibilityState === "visible") {
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uTopColor.value.lerp(colorsRef.current.top, 0.04);
        uniforms.uBottomColor.value.lerp(colorsRef.current.bottom, 0.04);
        uniforms.uAccentColor.value.lerp(colorsRef.current.accent, 0.04);
        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      plane.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-700"
      style={{
        background: `linear-gradient(180deg, ${currentDestination.palette.seaTop} 0%, ${currentDestination.palette.seaBottom} 100%)`,
      }}
    >
      <canvas ref={canvasRef} className="hidden h-full w-full md:block" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 75% 20%, ${currentDestination.palette.glow}, transparent 55%)`,
        }}
      />
    </div>
  );
}
