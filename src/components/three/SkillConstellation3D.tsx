import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SKILL_CATEGORIES, type SkillCategory } from '../../data/portfolio';

interface SkillConstellation3DProps {
  activeCategory: SkillCategory['id'] | 'all';
  onSelectCategory: (id: SkillCategory['id']) => void;
}

export function SkillConstellation3D({
  activeCategory,
  onSelectCategory,
}: SkillConstellation3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLabel, setHoveredLabel] = useState<{ text: string; category: string; x: number; y: number } | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const activeRef = useRef(activeCategory);
  activeRef.current = activeCategory;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0.2, 6.4);

    const root = new THREE.Group();
    scene.add(root);

    // Subtle central academic core orb
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.42, 1),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      })
    );
    root.add(core);

    const coreInner = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
    );
    root.add(coreInner);

    // Position 4 cluster hubs around the core
    const hubAnchors: Record<SkillCategory['id'], THREE.Vector3> = {
      cybersecurity: new THREE.Vector3(-2.1, 0.95, 0.35),
      tools: new THREE.Vector3(2.1, 0.85, -0.2),
      programming: new THREE.Vector3(-1.75, -1.05, -0.35),
      development: new THREE.Vector3(1.85, -0.95, 0.45),
    };

    const pickables: THREE.Mesh[] = [];
    const nodeEntries: { mesh: THREE.Mesh; catId: SkillCategory['id']; baseColor: THREE.Color; isHub: boolean }[] = [];
    const lineEntries: { line: THREE.Line; catId: SkillCategory['id']; baseOpacity: number }[] = [];

    SKILL_CATEGORIES.forEach((cat) => {
      const anchor = hubAnchors[cat.id];
      const baseColor = new THREE.Color(cat.color);

      // Spoke from central core to hub
      const spoke = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), anchor]),
        new THREE.LineBasicMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.32,
          blending: THREE.AdditiveBlending,
        })
      );
      root.add(spoke);
      lineEntries.push({ line: spoke, catId: cat.id, baseOpacity: 0.32 });

      // Hub sphere
      const hubMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 20, 20),
        new THREE.MeshBasicMaterial({ color: baseColor, transparent: true, opacity: 0.92 })
      );
      hubMesh.position.copy(anchor);
      hubMesh.userData = { label: cat.label, category: 'Skill Cluster', catId: cat.id };
      root.add(hubMesh);
      pickables.push(hubMesh);
      nodeEntries.push({ mesh: hubMesh, catId: cat.id, baseColor, isHub: true });

      // Orbit ring around hub
      const ringPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(anchor.x + Math.cos(a) * 0.78, anchor.y + Math.sin(a) * 0.78, anchor.z));
      }
      const orbitRing = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(ringPts),
        new THREE.LineBasicMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
        })
      );
      root.add(orbitRing);
      lineEntries.push({ line: orbitRing, catId: cat.id, baseOpacity: 0.16 });

      // Satellite skill nodes
      cat.items.forEach((item, idx) => {
        const ang = (idx / cat.items.length) * Math.PI * 2 + 0.4;
        const radius = 0.62 + (idx % 2) * 0.24;
        const pos = new THREE.Vector3(
          anchor.x + Math.cos(ang) * radius,
          anchor.y + Math.sin(ang) * radius * 0.85,
          anchor.z + Math.sin(ang * 2) * 0.35
        );
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.068, 14, 14),
          new THREE.MeshBasicMaterial({ color: 0xe0f7ff, transparent: true, opacity: 0.9 })
        );
        node.position.copy(pos);
        node.userData = { label: item, category: cat.label, catId: cat.id };
        root.add(node);
        pickables.push(node);
        nodeEntries.push({ mesh: node, catId: cat.id, baseColor, isHub: false });

        const link = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([anchor, pos]),
          new THREE.LineBasicMaterial({
            color: baseColor,
            transparent: true,
            opacity: 0.24,
            blending: THREE.AdditiveBlending,
          })
        );
        root.add(link);
        lineEntries.push({ line: link, catId: cat.id, baseOpacity: 0.24 });
      });
    });

    // Subtle background stars
    const starPos = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 3;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starsGeo,
      new THREE.PointsMaterial({ size: 0.028, color: 0x93c5fd, transparent: true, opacity: 0.36 })
    );
    scene.add(stars);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let targetRotX = 0;
    let targetRotY = 0;
    let pointerScreen = { x: 0, y: 0 };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerScreen = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      targetRotY = pointer.x * 0.28;
      targetRotX = -pointer.y * 0.16;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables);
      if (hits.length > 0) {
        const { label, category } = hits[0].object.userData;
        container.style.cursor = 'pointer';
        setHoveredLabel({ text: label, category, x: pointerScreen.x, y: pointerScreen.y });
      } else {
        container.style.cursor = 'default';
        setHoveredLabel(null);
      }
    };

    const onClick = () => {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables);
      if (hits.length > 0) {
        onSelectCategory(hits[0].object.userData.catId);
      }
    };

    const onLeave = () => {
      setHoveredLabel(null);
      pointer.set(-99, -99);
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('click', onClick);
    container.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 7.9 : 6.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    io.observe(container);

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
        core.rotation.y = elapsed * 0.35;
        core.rotation.x = elapsed * 0.18;
      }

      const active = activeRef.current;
      nodeEntries.forEach((entry) => {
        const match = active === 'all' || active === entry.catId;
        const mat = entry.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = match ? (entry.isHub ? 0.96 : 0.92) : 0.2;
        const s = match ? (entry.isHub ? 1.12 : 1.04) : 0.78;
        entry.mesh.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
      });
      lineEntries.forEach((entry) => {
        const match = active === 'all' || active === entry.catId;
        const mat = entry.line.material as THREE.LineBasicMaterial;
        mat.opacity = match ? entry.baseOpacity * 1.4 : 0.06;
      });

      root.rotation.y += (targetRotY + (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.25) * 0.12) - root.rotation.y) * 0.06;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('click', onClick);
      container.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onSelectCategory]);

  if (webglFailed) {
    return (
      <div className="glass-panel flex h-[320px] items-center justify-center p-6 text-center text-sm text-[var(--color-ink-secondary)]">
        Interactive 3D constellation unavailable in this browser. Explore all skill categories directly in the panel below.
      </div>
    );
  }

  return (
    <div className="glass-panel relative h-[360px] w-full overflow-hidden md:h-[430px]">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive 3D cybersecurity skill constellation grouped into Cybersecurity, Security Tools, Programming, and Development"
        role="img"
      />
      <div className="pointer-events-none absolute bottom-3.5 left-4 text-xs text-[var(--color-ink-muted)]">
        Hover nodes to inspect · Click any cluster to filter
      </div>
      {hoveredLabel && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border border-cyan-400/40 bg-[#040d20]/95 px-3 py-1.5 shadow-xl backdrop-blur-md"
          style={{
            left: Math.min(Math.max(12, hoveredLabel.x + 14), 380),
            top: Math.max(12, hoveredLabel.y - 46),
          }}
        >
          <div className="text-[11px] font-medium text-cyan-300">{hoveredLabel.category}</div>
          <div className="text-xs font-semibold text-slate-100">{hoveredLabel.text}</div>
        </div>
      )}
    </div>
  );
}
