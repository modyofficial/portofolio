'use client';

import { useEffect, useRef } from 'react';
import { Spade } from './brand';

export default function SpadeScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || disposed) return;
      observer.disconnect();
      try {
        const T = await import('three');
        if (disposed) return;
        const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = T.SRGBColorSpace;
        const scene = new T.Scene();
        const camera = new T.PerspectiveCamera(35, 1, 0.1, 50);
        camera.position.z = 7.2;
        const shape = new T.Shape();
        shape.moveTo(0, 1.6);
        shape.bezierCurveTo(-0.4, 0.85, -1.5, 0.35, -1.5, -0.4);
        shape.bezierCurveTo(-1.5, -1.3, -0.45, -1.55, -0.15, -0.7);
        shape.bezierCurveTo(-0.2, -1.2, -0.32, -1.48, -0.65, -1.75);
        shape.lineTo(0.65, -1.75);
        shape.bezierCurveTo(0.32, -1.48, 0.2, -1.2, 0.15, -0.7);
        shape.bezierCurveTo(0.45, -1.55, 1.5, -1.3, 1.5, -0.4);
        shape.bezierCurveTo(1.5, 0.35, 0.4, 0.85, 0, 1.6);
        const geometry = new T.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.09, bevelThickness: 0.09, curveSegments: 32 });
        geometry.center();
        const material = new T.MeshPhysicalMaterial({ color: 0x292b31, metalness: 0.95, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.15 });
        const mesh = new T.Mesh(geometry, material);
        scene.add(mesh, new T.AmbientLight(0xffffff, 1.5));
        const key = new T.DirectionalLight(0xf2e5e5, 6);
        key.position.set(-3, 4, 4);
        const red = new T.DirectionalLight(0xe51c43, 15);
        red.position.set(3, -1, 2);
        scene.add(key, red);
        element.appendChild(renderer.domElement);
        let visible = true;
        let frame = 0;
        let last = 0;
        let x = 0;
        let y = 0;
        const render = (time: number) => {
          frame = 0;
          if (!visible || document.hidden || disposed) return;
          if (time - last >= 32) {
            const seconds = time * 0.001;
            mesh.rotation.y = -0.35 + Math.sin(seconds * 0.3) * 0.13 + x * 0.3;
            mesh.rotation.x = -0.12 + y * 0.2;
            mesh.rotation.z = -0.14 + Math.sin(seconds * 0.25) * 0.03;
            mesh.position.y = Math.sin(seconds * 0.6) * 0.08;
            renderer.render(scene, camera);
            last = time;
            element.classList.add('scene-ready');
          }
          frame = requestAnimationFrame(render);
        };
        const start = () => { if (!frame && visible && !document.hidden && !disposed) frame = requestAnimationFrame(render); };
        const pause = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
        const resize = new ResizeObserver(() => {
          const { width, height } = element.getBoundingClientRect();
          renderer.setSize(width, height);
          camera.aspect = width / Math.max(height, 1);
          camera.updateProjectionMatrix();
        });
        resize.observe(element);
        const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else pause(); });
        viewport.observe(element);
        const visibility = () => { if (document.hidden) pause(); else start(); };
        const pointer = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const rect = element.getBoundingClientRect();
          x = (event.clientX - rect.left) / rect.width - 0.5;
          y = (event.clientY - rect.top) / rect.height - 0.5;
        };
        const reset = () => { x = 0; y = 0; };
        const loss = (event: Event) => { event.preventDefault(); pause(); element.classList.remove('scene-ready'); };
        const restore = () => start();
        document.addEventListener('visibilitychange', visibility);
        element.addEventListener('pointermove', pointer);
        element.addEventListener('pointerleave', reset);
        renderer.domElement.addEventListener('webglcontextlost', loss);
        renderer.domElement.addEventListener('webglcontextrestored', restore);
        start();
        cleanup = () => {
          pause(); resize.disconnect(); viewport.disconnect();
          document.removeEventListener('visibilitychange', visibility);
          element.removeEventListener('pointermove', pointer);
          element.removeEventListener('pointerleave', reset);
          renderer.domElement.removeEventListener('webglcontextlost', loss);
          renderer.domElement.removeEventListener('webglcontextrestored', restore);
          geometry.dispose(); material.dispose(); renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        element.classList.remove('scene-ready');
      }
    }, { rootMargin: '100px' });
    observer.observe(element);
    return () => { disposed = true; observer.disconnect(); cleanup?.(); };
  }, []);
  return <div ref={host} className="spade-scene" aria-hidden="true"><div className="spade-fallback"><Spade /></div></div>;
}
