"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/gsap";

const R = 2;
const toVec = (lat: number, lon: number, r = R) => {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

// Travellers arriving from around the world, each matched to a local guide in India
const HUB = { lat: 17.385, lon: 78.4867 }; // Hyderabad
const ORIGINS = [
  { lat: 51.5, lon: -0.12 },
  { lat: 40.7, lon: -74 },
  { lat: 35.68, lon: 139.7 },
  { lat: -33.86, lon: 151.2 },
  { lat: 25.2, lon: 55.27 },
  { lat: 1.35, lon: 103.8 },
  { lat: 48.85, lon: 2.35 },
  { lat: 28.61, lon: 77.2 },
  { lat: 15.3, lon: 74.1 },
  { lat: 26.9, lon: 75.8 },
];

/** Dotted globe with marigold arcs: a tourist on one end, a local guide on the other. */
export default function GlobeScene({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current!;
    const reduced = prefersReducedMotion();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.6, 7.4);

    const globe = new THREE.Group();
    scene.add(globe);

    // Fibonacci-distributed dots
    const N = 3200;
    const dots = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      dots.set([Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R], i * 3);
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dots, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0x9aa0ab, size: 0.034, transparent: true, opacity: 0.85 });
    globe.add(new THREE.Points(dotGeo, dotMat));

    // Occluding inner sphere so back dots fade
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 48), new THREE.MeshBasicMaterial({ color: 0x0e1117, transparent: true, opacity: 0.85 })));

    // Arcs + travelling pulses
    const hub = toVec(HUB.lat, HUB.lon);
    const arcMat = new THREE.LineBasicMaterial({ color: 0xffb400, transparent: true, opacity: 0.55 });
    const pulses: { curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; offset: number; speed: number }[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.035, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffd36b });
    ORIGINS.forEach((o, i) => {
      const a = toVec(o.lat, o.lon);
      const mid = a.clone().add(hub).multiplyScalar(0.5);
      const lift = 1 + a.distanceTo(hub) * 0.28;
      const curve = new THREE.QuadraticBezierCurve3(a, mid.normalize().multiplyScalar(R * lift), hub);
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(64)), arcMat));
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), new THREE.MeshBasicMaterial({ color: 0xf2f2f2 }));
      pin.position.copy(a);
      globe.add(pin);
      const mesh = new THREE.Mesh(pulseGeo, pulseMat);
      globe.add(mesh);
      pulses.push({ curve, mesh, offset: i / ORIGINS.length, speed: 0.12 + (i % 3) * 0.03 });
    });

    // The hub: a glowing marigold beacon
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffb400 }));
    beacon.position.copy(hub);
    globe.add(beacon);
    const ringGeo = new THREE.RingGeometry(0.09, 0.12, 40);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb400, transparent: true, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.copy(hub.clone().multiplyScalar(1.002));
    ring.lookAt(hub.clone().multiplyScalar(2));
    globe.add(ring);

    // face India towards the camera
    globe.rotation.y = Math.PI + THREE.MathUtils.degToRad(90 - HUB.lon);
    globe.rotation.x = 0.3;
    const baseY = globe.rotation.y;

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);

    let drag = 0, dragging = false, lastX = 0, vel = 0;
    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
    const move = (e: PointerEvent) => { if (!dragging) return; vel = (e.clientX - lastX) * 0.005; drag += vel; lastX = e.clientX; };
    const up = () => (dragging = false);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    const start = performance.now(); // elapsed-time source (THREE.Clock is deprecated)
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = (performance.now() - start) / 1000;
      if (!dragging) { vel *= 0.94; drag += vel; }
      globe.rotation.y = baseY + drag + (reduced ? 0 : Math.sin(t * 0.15) * 0.35);
      pulses.forEach((p) => {
        const k = reduced ? 0.6 : (t * p.speed + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPoint(k));
      });
      const s = reduced ? 1.4 : 1 + ((t * 0.8) % 1) * 2.2;
      ring.scale.setScalar(s);
      ringMat.opacity = reduced ? 0.6 : 1 - ((t * 0.8) % 1);
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className={`cursor-grab active:cursor-grabbing ${className}`} aria-hidden="true" />;
}
