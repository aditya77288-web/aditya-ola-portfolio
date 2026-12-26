import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/** Deterministic pseudo-landmask approximation for crisp digital globe stippling */
function isApproxLand(lat: number, lon: number): boolean {
  const d = (a: number, b: number, c: number, e: number, rx: number, ry: number) =>
    Math.pow((lat - a) / ry, 2) + Math.pow((lon - b) / rx, 2) < c + e;
  const n =
    Math.sin(lat * 0.14) * Math.cos(lon * 0.11) * 0.18 +
    Math.sin(lat * 0.31 + lon * 0.23) * 0.08;
  return (
    d(48, -102, 0.92, n, 38, 22) || // North America
    d(19, -98, 0.55, n, 18, 12) || // Central America
    d(-15, -58, 0.88, n, 24, 28) || // South America
    d(51, 14, 0.85, n, 24, 15) || // Europe
    d(11, 20, 0.95, n, 29, 28) || // Africa
    d(52, 85, 0.92, n, 52, 20) || // Northern Asia
    d(25, 82, 0.88, n, 34, 20) || // South/East Asia & India
    d(36, 136, 0.5, n, 14, 12) || // Japan/East islands
    d(-25, 134, 0.8, n, 20, 13) || // Australia
    d(72, -40, 0.65, n, 18, 10) // Greenland
  );
}

const NODE_COORDS: [number, number][] = [
  [28.6, 77.2], // New Delhi / Rajasthan region
  [26.9, 75.8], // Jaipur
  [19.0, 72.8], // Mumbai
  [51.5, -0.1], // London
  [52.5, 13.4], // Berlin
  [48.8, 2.3], // Paris
  [40.7, -74.0], // New York
  [37.7, -122.4], // San Francisco
  [43.6, -79.4], // Toronto
  [-23.5, -46.6], // Sao Paulo
  [35.7, 139.7], // Tokyo
  [1.3, 103.8], // Singapore
  [-33.8, 151.2], // Sydney
  [25.2, 55.3], // Dubai
  [37.5, 127.0], // Seoul
  [59.3, 18.0], // Stockholm
  [30.0, 31.2], // Cairo
  [-26.2, 28.0], // Johannesburg
  [47.6, -122.3], // Seattle
  [55.7, 37.6], // Moscow
  [22.3, 114.2], // Hong Kong
];

const ARC_PAIRS: [number, number][] = [
  [0, 3], [0, 11], [0, 13], [1, 10], [2, 11],
  [3, 6], [3, 4], [4, 15], [6, 7], [6, 9],
  [7, 10], [10, 14], [11, 12], [11, 20], [13, 16],
  [16, 17], [3, 13], [6, 8], [7, 18], [4, 19],
];

interface CyberGlobe3DProps {
  className?: string;
}

export function CyberGlobe3D({ className = '' }: CyberGlobe3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = window.innerWidth < 900;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isNarrow,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.35, isNarrow ? 7.6 : 6.1);

    // Master offset group — pushes globe gracefully right on wide screens
    const masterGroup = new THREE.Group();
    masterGroup.position.set(isNarrow ? 0 : 1.45, isNarrow ? 0.15 : -0.05, 0);
    scene.add(masterGroup);

    const globeGroup = new THREE.Group();
    globeGroup.rotation.z = -0.18;
    globeGroup.rotation.x = 0.22;
    masterGroup.add(globeGroup);

    const GLOBE_RADIUS = 1.92;

    // 1. Dark atmospheric ocean core
    const coreGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.992, 64, 64);
    const coreMat = new THREE.MeshPhongMaterial({
      color: new THREE.Color('#05122b'),
      emissive: new THREE.Color('#030d24'),
      emissiveIntensity: 0.9,
      shininess: 32,
      specular: new THREE.Color('#1d6fd6'),
      transparent: true,
      opacity: 0.94,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Fresnel atmospheric glow shader
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.16, 64, 64);
    const atmosMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      uniforms: {
        glowColor: { value: new THREE.Color('#22d3ee') },
        edgeColor: { value: new THREE.Color('#2563eb') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        uniform vec3 edgeColor;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float rim = pow(0.68 - dot(vNormal, viewDir), 3.2);
          rim = clamp(rim, 0.0, 1.0);
          vec3 col = mix(edgeColor, glowColor, rim * 0.65);
          gl_FragColor = vec4(col, rim * 0.72);
        }
      `,
    });
    globeGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Inner subtle specular rim shell
    const rimGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.015, 48, 48);
    const rimMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        color: { value: new THREE.Color('#38bdf8') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float f = 1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewPos)));
          float glow = pow(f, 3.6);
          gl_FragColor = vec4(color, glow * 0.55);
        }
      `,
    });
    globeGroup.add(new THREE.Mesh(rimGeo, rimMat));

    // 3. Subtle architectural latitude & longitude wireframe meridians
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x2588ff,
      transparent: true,
      opacity: 0.11,
    });
    const gridLines = new THREE.Group();
    for (let lat = -60; lat <= 60; lat += 30) {
      const pts: THREE.Vector3[] = [];
      for (let lon = -180; lon <= 180; lon += 6) {
        pts.push(latLonToVec3(lat, lon, GLOBE_RADIUS * 1.003));
      }
      gridLines.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
    }
    for (let lon = -180; lon < 180; lon += 30) {
      const pts: THREE.Vector3[] = [];
      for (let lat = -84; lat <= 84; lat += 6) {
        pts.push(latLonToVec3(lat, lon, GLOBE_RADIUS * 1.003));
      }
      gridLines.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
    }
    globeGroup.add(gridLines);

    // 4. Digital stipple landmass dot cloud (Fibonacci sphere filtered by approx landmask)
    const landPositions: number[] = [];
    const landColors: number[] = [];
    const sampleCount = isNarrow ? 3400 : 5800;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const cCyan = new THREE.Color('#22d3ee');
    const cBlue = new THREE.Color('#3b82f6');
    const cIce = new THREE.Color('#bae6fd');

    for (let i = 0; i < sampleCount; i++) {
      const y = 1 - (i / (sampleCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const lat = Math.asin(y) * (180 / Math.PI);
      const lon = Math.atan2(z, -x) * (180 / Math.PI) - 180;
      const wrappedLon = ((lon + 540) % 360) - 180;
      if (isApproxLand(lat, wrappedLon)) {
        const v = latLonToVec3(lat, wrappedLon, GLOBE_RADIUS * 1.009);
        landPositions.push(v.x, v.y, v.z);
        const mix = (Math.sin(lat * 0.2 + wrappedLon * 0.1) + 1) * 0.5;
        const col = mix > 0.72 ? cIce : mix > 0.35 ? cCyan : cBlue;
        landColors.push(col.r, col.g, col.b);
      }
    }

    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute('position', new THREE.Float32BufferAttribute(landPositions, 3));
    landGeo.setAttribute('color', new THREE.Float32BufferAttribute(landColors, 3));
    const landMat = new THREE.PointsMaterial({
      size: isNarrow ? 0.032 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    globeGroup.add(new THREE.Points(landGeo, landMat));

    // 5. Glowing interconnected network nodes
    const nodeVecs = NODE_COORDS.map(([lat, lon]) => latLonToVec3(lat, lon, GLOBE_RADIUS * 1.018));
    const nodeGeo = new THREE.SphereGeometry(0.032, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const haloGeo = new THREE.RingGeometry(0.048, 0.068, 24);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halos: THREE.Mesh[] = [];

    nodeVecs.forEach((pos, idx) => {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      m.position.copy(pos);
      if (idx === 0 || idx === 1) m.scale.setScalar(1.45); // Subtle highlight on India node
      globeGroup.add(m);

      const h = new THREE.Mesh(haloGeo, haloMat.clone());
      h.position.copy(pos);
      h.lookAt(pos.clone().multiplyScalar(2));
      h.userData = { phase: idx * 0.6 };
      halos.push(h);
      globeGroup.add(h);
    });

    // 6. Animated great-circle connection arcs + traveling signal packets
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const packetMeshes: THREE.Mesh[] = [];
    const packetGeo = new THREE.SphereGeometry(0.026, 8, 8);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xe0f7ff });

    ARC_PAIRS.forEach(([a, b], idx) => {
      const p0 = nodeVecs[a];
      const p1 = nodeVecs[b];
      const dist = p0.distanceTo(p1);
      const mid = p0
        .clone()
        .add(p1)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + 0.24 + dist * 0.26);
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
      arcCurves.push(curve);

      const arcPts = curve.getPoints(42);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts);
      const arcMat = new THREE.LineBasicMaterial({
        color: idx % 3 === 0 ? 0x67e8f9 : 0x2588ff,
        transparent: true,
        opacity: idx % 3 === 0 ? 0.52 : 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      const pkt = new THREE.Mesh(packetGeo, packetMat);
      pkt.userData = {
        curveIdx: idx,
        speed: 0.18 + (idx % 5) * 0.045,
        offset: (idx * 0.37) % 1,
      };
      packetMeshes.push(pkt);
      globeGroup.add(pkt);
    });

    // 7. Holographic orbital rings & geometric accents
    const ringGroup = new THREE.Group();
    masterGroup.add(ringGroup);

    const makeRing = (radius: number, opacity: number, color: number, tiltX: number, tiltZ: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 128; i++) {
        const ang = (i / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(ang) * radius, 0, Math.sin(ang) * radius));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      line.rotation.x = tiltX;
      line.rotation.z = tiltZ;
      return line;
    };

    const ring1 = makeRing(2.42, 0.28, 0x22d3ee, 0.38, -0.22);
    const ring2 = makeRing(2.74, 0.16, 0x2588ff, -0.52, 0.32);
    ringGroup.add(ring1, ring2);

    // Segmented precision tick ring
    const tickPositions: number[] = [];
    const tickR = 2.58;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const len = i % 6 === 0 ? 0.12 : 0.05;
      tickPositions.push(
        Math.cos(a) * tickR, 0, Math.sin(a) * tickR,
        Math.cos(a) * (tickR + len), 0, Math.sin(a) * (tickR + len)
      );
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    const tickRing = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    tickRing.rotation.x = 0.38;
    tickRing.rotation.z = -0.22;
    ringGroup.add(tickRing);

    // Small orbital satellites
    const satGeo = new THREE.OctahedronGeometry(0.042, 0);
    const satMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const sat1 = new THREE.Mesh(satGeo, satMat);
    const sat2 = new THREE.Mesh(satGeo, satMat);
    ring1.add(sat1);
    ring2.add(sat2);

    // 8. Ambient particle dust field
    const dustCount = isNarrow ? 320 : 620;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 18;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.032,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Lighting
    scene.add(new THREE.AmbientLight(0x1e3a8a, 1.3));
    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.1);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x2563eb, 1.5);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Orient India/Europe toward viewer initially
    let rotY = -2.35;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let dragVelocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetPointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetPointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        dragVelocity = dx * 0.0055;
        rotY += dragVelocity;
        lastDragX = e.clientX;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
      dragVelocity = 0;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for crisp layout transitions
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      const narrow = w < 900;
      camera.position.z = narrow ? 7.6 : 6.1;
      masterGroup.position.x = narrow ? 0 : 1.45;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Pause when off-screen or tab hidden
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (time: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) {
        lastTime = time;
        return;
      }
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      if (!prefersReducedMotion) {
        elapsed += dt;
        if (!isDragging) {
          rotY += dt * 0.14 + dragVelocity;
          dragVelocity *= 0.94;
        }
      }

      globeGroup.rotation.y = rotY;
      currentPointerX += (targetPointerX - currentPointerX) * 0.05;
      currentPointerY += (targetPointerY - currentPointerY) * 0.05;
      masterGroup.rotation.y = currentPointerX * 0.14;
      masterGroup.rotation.x = currentPointerY * 0.09;

      if (!prefersReducedMotion) {
        ring1.rotation.y = elapsed * 0.18;
        ring2.rotation.y = -elapsed * 0.11;
        tickRing.rotation.y = -elapsed * 0.06;
        sat1.position.set(Math.cos(elapsed * 0.55) * 2.42, 0, Math.sin(elapsed * 0.55) * 2.42);
        sat2.position.set(Math.cos(-elapsed * 0.35 + 1.8) * 2.74, 0, Math.sin(-elapsed * 0.35 + 1.8) * 2.74);
        dust.rotation.y = elapsed * 0.015;

        halos.forEach((h) => {
          const pulse = 0.85 + 0.42 * Math.sin(elapsed * 2.2 + h.userData.phase);
          h.scale.setScalar(pulse);
          (h.material as THREE.MeshBasicMaterial).opacity = 0.32 + 0.34 * (1.3 - pulse);
        });

        packetMeshes.forEach((pkt) => {
          const t = (elapsed * pkt.userData.speed + pkt.userData.offset) % 1;
          pkt.position.copy(arcCurves[pkt.userData.curveIdx].getPoint(t));
        });
      }

      renderer.render(scene, camera);
    };

    // Always render at least once even under reduced motion
    globeGroup.rotation.y = rotY;
    sat1.position.set(2.42, 0, 0);
    sat2.position.set(-2.74, 0, 0);
    packetMeshes.forEach((pkt) => {
      pkt.position.copy(arcCurves[pkt.userData.curveIdx].getPoint(pkt.userData.offset));
    });
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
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
  }, []);

  if (webglFailed) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <div className="absolute right-[-120px] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full border border-cyan-400/20 bg-[radial-gradient(circle_at_35%_35%,rgba(34,211,238,0.22),rgba(37,136,255,0.1)_45%,rgba(2,6,15,0.92)_75%)] shadow-[0_0_120px_rgba(37,136,255,0.25)]" />
        <div className="absolute right-[-180px] top-1/2 h-[680px] w-[680px] -translate-y-1/2 rounded-full border border-blue-400/15" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`cursor-grab active:cursor-grabbing select-none ${className}`}
      aria-label="Interactive 3D cybersecurity digital globe visualization. Drag to rotate."
      role="img"
    />
  );
}
