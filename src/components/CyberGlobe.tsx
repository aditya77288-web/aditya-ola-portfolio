import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./CyberGlobe.css";

interface CyberGlobeProps {
  /** 0..1 scroll progress to gently shift/scale the globe */
  className?: string;
}

function fibonacciSpherePoints(count: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    pts.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return pts;
}

function FallbackGlobe() {
  return (
    <div className="globe-fallback" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="globe-fallback-svg">
        <defs>
          <radialGradient id="fbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#040812" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#fbGlow)" />
        <circle
          cx="200"
          cy="200"
          r="128"
          fill="rgba(6, 15, 34, 0.72)"
          stroke="rgba(56, 189, 248, 0.55)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="128"
          ry="48"
          fill="none"
          stroke="rgba(34, 211, 238, 0.35)"
          strokeWidth="1"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="128"
          ry="92"
          fill="none"
          stroke="rgba(56, 189, 248, 0.2)"
          strokeWidth="0.9"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="52"
          ry="128"
          fill="none"
          stroke="rgba(56, 189, 248, 0.3)"
          strokeWidth="1"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="96"
          ry="128"
          fill="none"
          stroke="rgba(56, 189, 248, 0.2)"
          strokeWidth="0.9"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="168"
          ry="42"
          fill="none"
          stroke="rgba(34, 211, 238, 0.32)"
          strokeDasharray="6 8"
          transform="rotate(-22 200 200)"
        />
        {[
          [136, 148],
          [242, 128],
          [282, 206],
          [190, 224],
          [144, 248],
          [232, 266],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="3.8"
            fill={i % 2 === 0 ? "#22d3ee" : "#38bdf8"}
          />
        ))}
        <path
          d="M136 148 Q200 100 242 128 M242 128 Q265 168 282 206 M190 224 Q165 190 136 148 M190 224 Q225 232 232 266"
          fill="none"
          stroke="rgba(34, 211, 238, 0.55)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

const CyberGlobe = ({ className = "" }: CyberGlobeProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.08, 6.9);

    const root = new THREE.Group();
    scene.add(root);

    const GLOBE_RADIUS = 1.65;

    const getIsLight = () =>
      document.documentElement.dataset.theme === "light";

    // 1. Core translucent sphere for depth occlusion
    const coreGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.985, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: getIsLight() ? 0xdbeafe : 0x050d20,
      transparent: true,
      opacity: getIsLight() ? 0.62 : 0.86,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // 2. Fresnel holographic atmosphere shell
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.015, 64, 64);
    const atmosMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      uniforms: {
        uColorInner: { value: new THREE.Color(getIsLight() ? 0x0284c7 : 0x38bdf8) },
        uColorOuter: { value: new THREE.Color(getIsLight() ? 0x0891b2 : 0x22d3ee) },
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
        uniform vec3 uColorInner;
        uniform vec3 uColorOuter;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 4.0);
          vec3 color = mix(uColorInner, uColorOuter, fresnel);
          gl_FragColor = vec4(color, fresnel * 0.42);
        }
      `,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    root.add(atmosMesh);

    // 3. Outer subtle glow halo (backface shell feathered softly before edge)
    const haloGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.18, 48, 48);
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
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
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float rim = dot(-vNormal, normalize(vViewPos));
          float glow = pow(clamp(rim, 0.0, 1.0), 3.5);
          gl_FragColor = vec4(0.08, 0.56, 0.88, glow * 0.22);
        }
      `,
    });
    root.add(new THREE.Mesh(haloGeo, haloMat));

    // 4. Crisp wireframe geo-grid (latitude/longitude feel)
    const wireGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.003, 28, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: getIsLight() ? 0x0284c7 : 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: getIsLight() ? 0.2 : 0.14,
    });
    root.add(new THREE.Mesh(wireGeo, wireMat));

    // 5. Network surface nodes (Fibonacci distribution)
    const nodePoints = fibonacciSpherePoints(58, GLOBE_RADIUS * 1.012);
    const nodePositions = new Float32Array(nodePoints.length * 3);
    nodePoints.forEach((p, i) => {
      nodePositions[i * 3] = p.x;
      nodePositions[i * 3 + 1] = p.y;
      nodePositions[i * 3 + 2] = p.z;
    });
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3)
    );
    const nodeMat = new THREE.PointsMaterial({
      color: getIsLight() ? 0x0369a1 : 0x67e8f9,
      size: 0.062,
      transparent: true,
      opacity: 0.95,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });
    root.add(new THREE.Points(nodeGeo, nodeMat));

    // Subtle secondary faint shell of micro-dots
    const microPoints = fibonacciSpherePoints(220, GLOBE_RADIUS * 1.005);
    const microPositions = new Float32Array(microPoints.length * 3);
    microPoints.forEach((p, i) => {
      microPositions[i * 3] = p.x;
      microPositions[i * 3 + 1] = p.y;
      microPositions[i * 3 + 2] = p.z;
    });
    const microGeo = new THREE.BufferGeometry();
    microGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(microPositions, 3)
    );
    const microMat = new THREE.PointsMaterial({
      color: getIsLight() ? 0x0284c7 : 0x38bdf8,
      size: 0.022,
      transparent: true,
      opacity: getIsLight() ? 0.45 : 0.42,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });
    root.add(new THREE.Points(microGeo, microMat));

    // 6. Connected network arcs + travelling signal pulses
    const pairs: [number, number][] = [
      [2, 11],
      [5, 19],
      [8, 26],
      [11, 29],
      [14, 33],
      [18, 41],
      [22, 46],
      [25, 38],
      [29, 52],
      [33, 55],
      [4, 24],
      [12, 44],
      [17, 36],
      [21, 50],
      [31, 48],
      [6, 40],
      [9, 54],
      [16, 28],
    ];

    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const pulseMeshes: { mesh: THREE.Mesh; speed: number; offset: number }[] =
      [];
    const pulseGeo = new THREE.SphereGeometry(0.026, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: getIsLight() ? 0x0369a1 : 0xe0f7ff,
      transparent: true,
      opacity: 0.95,
    });

    const arcLineMat = new THREE.LineBasicMaterial({
      color: getIsLight() ? 0x0284c7 : 0x22d3ee,
      transparent: true,
      opacity: getIsLight() ? 0.42 : 0.34,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });

    pairs.forEach(([aIdx, bIdx], idx) => {
      const start = nodePoints[aIdx];
      const end = nodePoints[bIdx];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      const elevation = GLOBE_RADIUS + Math.min(dist * 0.28, 0.72);
      mid.normalize().multiplyScalar(elevation);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      arcCurves.push(curve);

      const curvePts = curve.getPoints(36);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curvePts);
      const line = new THREE.Line(lineGeo, arcLineMat);
      root.add(line);

      // Signal pulse travelling along arc
      if (idx % 2 === 0) {
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        root.add(pulse);
        pulseMeshes.push({
          mesh: pulse,
          speed: 0.16 + (idx % 5) * 0.035,
          offset: idx * 0.19,
        });
      }
    });

    // 7. Holographic orbital rings
    const ringGeo1 = new THREE.RingGeometry(
      GLOBE_RADIUS * 1.28,
      GLOBE_RADIUS * 1.292,
      128
    );
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: getIsLight() ? 0x0891b2 : 0x22d3ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: getIsLight() ? 0.36 : 0.28,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    root.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(
      GLOBE_RADIUS * 1.44,
      GLOBE_RADIUS * 1.448,
      128
    );
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: getIsLight() ? 0x0284c7 : 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: getIsLight() ? 0.22 : 0.14,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI * 0.54;
    ring2.rotation.y = -Math.PI * 0.22;
    root.add(ring2);

    // 8. Subtle depth dust particles
    const particleCount = 120;
    const pArr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pArr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pArr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      pArr[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
    const pMat = new THREE.PointsMaterial({
      color: getIsLight() ? 0x0284c7 : 0x7dd3fc,
      size: 0.02,
      transparent: true,
      opacity: getIsLight() ? 0.32 : 0.35,
      blending: getIsLight() ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(pGeo, pMat);
    scene.add(dust);

    // Live-sync 3D globe colors & blending when user toggles dark/light theme
    const applyThemeColors = () => {
      const light = getIsLight();
      const blend = light ? THREE.NormalBlending : THREE.AdditiveBlending;

      coreMat.color.setHex(light ? 0xdde6ef : 0x08090d);
      coreMat.opacity = light ? 0.68 : 0.88;

      atmosMat.blending = blend;
      atmosMat.uniforms.uColorInner.value.setHex(light ? 0x1d5b8c : 0x8e97a6);
      atmosMat.uniforms.uColorOuter.value.setHex(light ? 0x1a6f75 : 0xdce2ea);
      atmosMat.needsUpdate = true;

      haloMat.blending = blend;
      haloMat.needsUpdate = true;

      wireMat.color.setHex(light ? 0x3a6e96 : 0xb8c0cc);
      wireMat.opacity = light ? 0.2 : 0.14;

      nodeMat.color.setHex(light ? 0x174469 : 0xf4f6f9);
      nodeMat.blending = blend;

      microMat.color.setHex(light ? 0x3d738e : 0x9aa4b2);
      microMat.blending = blend;

      pulseMat.color.setHex(light ? 0x1a6f75 : 0xffffff);

      arcLineMat.color.setHex(light ? 0x1a6f75 : 0xc8cfd8);
      arcLineMat.opacity = light ? 0.38 : 0.32;
      arcLineMat.blending = blend;

      ringMat1.color.setHex(light ? 0x1a6f75 : 0xdce2ea);
      ringMat1.opacity = light ? 0.3 : 0.28;
      ringMat1.blending = blend;

      ringMat2.color.setHex(light ? 0x1d5b8c : 0x8e97a6);
      ringMat2.opacity = light ? 0.2 : 0.16;
      ringMat2.blending = blend;

      pMat.color.setHex(light ? 0x5c7f99 : 0xcbd5e1);
      pMat.blending = blend;

      if (prefersReduced) {
        renderer.render(scene, camera);
      }
    };
    applyThemeColors();

    const themeObserver = new MutationObserver(applyThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Initial tasteful tilt
    root.rotation.x = 0.22;
    root.rotation.y = -0.6;

    // Mouse parallax (restrained & smooth)
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    let rafId = 0;
    let isInView = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.04;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.04;

      if (!prefersReduced) {
        root.rotation.y = -0.6 + elapsed * 0.14 + currentPointer.x * 0.28;
        root.rotation.x = 0.22 + currentPointer.y * 0.16;
        ring1.rotation.z = elapsed * 0.08;
        ring2.rotation.z = -elapsed * 0.05;
        dust.rotation.y = -elapsed * 0.025;

        pulseMeshes.forEach((p, idx) => {
          const curve = arcCurves[idx * 2];
          if (!curve) return;
          const t = (elapsed * p.speed + p.offset) % 1;
          curve.getPointAt(t, p.mesh.position);
        });
      } else {
        pulseMeshes.forEach((p, idx) => {
          const curve = arcCurves[idx * 2];
          if (curve) curve.getPointAt(0.5, p.mesh.position);
        });
      }

      renderer.render(scene, camera);
      if (!prefersReduced && isInView && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const syncPlayback = () => {
      if (prefersReduced) return;
      if (document.hidden || !isInView) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        clock.getDelta();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    // Pause WebGL rendering automatically once scrolled past Hero so scrolling is 60/120fps silky
    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const handleVisibility = syncPlayback;
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`cyber-globe ${className}`}>
        <FallbackGlobe />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`cyber-globe ${className}`}
      aria-hidden="true"
    />
  );
};

export default CyberGlobe;
