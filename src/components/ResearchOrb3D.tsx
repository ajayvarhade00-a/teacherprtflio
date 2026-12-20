import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ResearchOrb3DProps {
  theme: 'dark' | 'light';
  className?: string;
}

// Module-scoped scratch helpers for GC-free animation loop
const _dummy = new THREE.Object3D();
const _targetPointer = new THREE.Vector2(0, 0);
const _smoothPointer = new THREE.Vector2(0, 0);
const _vecA = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function ResearchOrb3D({ theme, className = '' }: ResearchOrb3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);
  const [fallbackActive, setFallbackActive] = useState(false);

  themeRef.current = theme;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Skip heavy WebGL on small mobile viewports or when reduced motion is requested
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReduced || isMobile) {
      setFallbackActive(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflection map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.65, 8.8);
    camera.lookAt(0, 0, 0);

    // Three-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ec5ff, 0x0b1224, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(6, 7, 6);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 2.0);
    rimLight.position.set(-6, -2, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x2563eb, 4.5, 16, 2);
    accentPoint.position.set(3.2, 2.2, 3.8);
    scene.add(accentPoint);

    // Composite multi-part research observatory group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
    } = { geometries: [], materials: [] };

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposables.materials.push(m);
      return m;
    };

    // PBR Materials with deliberate roughness/metalness contrast
    const brushedMetalMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x94a3b8,
        metalness: 0.92,
        roughness: 0.24,
        anisotropy: 0.65,
        clearcoat: 0.25,
      })
    );

    const darkAnodizedMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f1b33,
        metalness: 0.78,
        roughness: 0.48,
      })
    );

    const electricAccentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.65,
        metalness: 0.55,
        roughness: 0.28,
      })
    );

    const cyanGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        metalness: 0.05,
        roughness: 0.08,
        transmission: isSoftwareGl ? 0 : 0.75,
        transparent: true,
        opacity: isSoftwareGl ? 0.35 : 0.92,
        ior: 1.56,
        thickness: 0.9,
        depthWrite: false,
      })
    );

    const wireframeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.38,
      })
    );

    // 1. Primary Core: Layered geodesic polyhedron + outer optical shell
    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    const innerCoreGeo = trackGeo(new THREE.OctahedronGeometry(0.72, 1));
    const innerCore = new THREE.Mesh(innerCoreGeo, darkAnodizedMat);
    coreGroup.add(innerCore);

    const innerWireGeo = trackGeo(new THREE.EdgesGeometry(innerCoreGeo));
    const innerWire = new THREE.LineSegments(innerWireGeo, wireframeMat);
    innerWire.scale.setScalar(1.03);
    coreGroup.add(innerWire);

    const coreShellGeo = trackGeo(new THREE.IcosahedronGeometry(1.05, 1));
    const coreShell = new THREE.Mesh(coreShellGeo, cyanGlassMat);
    coreShell.renderOrder = 2;
    coreGroup.add(coreShell);

    // Central spindle & collar caps (LatheGeometry silhouette refinement)
    const spindlePts = [
      new THREE.Vector2(0.01, -1.45),
      new THREE.Vector2(0.14, -1.3),
      new THREE.Vector2(0.08, -1.05),
      new THREE.Vector2(0.08, 1.05),
      new THREE.Vector2(0.14, 1.3),
      new THREE.Vector2(0.01, 1.45),
    ];
    const spindleGeo = trackGeo(new THREE.LatheGeometry(spindlePts, 24));
    const spindle = new THREE.Mesh(spindleGeo, brushedMetalMat);
    coreGroup.add(spindle);

    // 2. Secondary Read: Three precision gyroscopic meridian rings
    const ringOuterGroup = new THREE.Group();
    const ringOuterGeo = trackGeo(new THREE.TorusGeometry(2.35, 0.045, 18, 96));
    const ringOuter = new THREE.Mesh(ringOuterGeo, brushedMetalMat);
    ringOuterGroup.add(ringOuter);

    const ringInnerTrackGeo = trackGeo(new THREE.TorusGeometry(2.22, 0.016, 10, 96));
    const ringInnerTrack = new THREE.Mesh(ringInnerTrackGeo, electricAccentMat);
    ringOuterGroup.add(ringInnerTrack);
    ringOuterGroup.rotation.set(0.42, -0.35, 0.2);
    rootGroup.add(ringOuterGroup);

    const ringMidGroup = new THREE.Group();
    const ringMidGeo = trackGeo(new THREE.TorusGeometry(1.82, 0.036, 16, 84));
    const ringMid = new THREE.Mesh(ringMidGeo, darkAnodizedMat);
    ringMidGroup.add(ringMid);
    const ringMidHighlightGeo = trackGeo(new THREE.TorusGeometry(1.91, 0.012, 8, 84));
    const ringMidHighlight = new THREE.Mesh(ringMidHighlightGeo, electricAccentMat);
    ringMidGroup.add(ringMidHighlight);
    ringMidGroup.rotation.set(-0.65, 0.55, 0.15);
    rootGroup.add(ringMidGroup);

    // 3. Accent Detail: Instanced degree graduation ticks around outer meridian
    const tickCount = 36;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.025, 0.13, 0.025));
    const tickMesh = new THREE.InstancedMesh(tickGeo, brushedMetalMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const radius = 2.48;
      _dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      _dummy.rotation.set(0, 0, angle - Math.PI / 2);
      _dummy.scale.set(isMajor ? 1.5 : 0.9, isMajor ? 1.4 : 0.8, isMajor ? 1.4 : 0.9);
      _dummy.updateMatrix();
      tickMesh.setMatrixAt(i, _dummy.matrix);
    }
    tickMesh.instanceMatrix.needsUpdate = true;
    tickMesh.computeBoundingSphere();
    ringOuterGroup.add(tickMesh);

    // 4. Research Node Constellation (InstancedMesh + orbital connection filaments)
    const nodeCount = 32;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.065, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.4,
        roughness: 0.25,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.45,
      })
    );
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodePositions: THREE.Vector3[] = [];
    const nodeColor = new THREE.Color();

    for (let i = 0; i < nodeCount; i++) {
      // Deterministic Fibonacci sphere distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.75 + (i % 4) * 0.22;
      const p = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.82,
        r * Math.sin(phi) * Math.sin(theta)
      );
      nodePositions.push(p);

      _dummy.position.copy(p);
      _dummy.rotation.set(i * 0.4, i * 0.7, 0);
      const sc = 0.85 + (i % 3) * 0.22;
      _dummy.scale.setScalar(sc);
      _dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, _dummy.matrix);

      nodeColor.setHex(i % 2 === 0 ? 0x38bdf8 : 0x3b82f6);
      nodesMesh.setColorAt(i, nodeColor);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();

    const constellationGroup = new THREE.Group();
    constellationGroup.add(nodesMesh);

    const filamentVerts: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.85) {
          filamentVerts.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }
    const filamentGeo = trackGeo(new THREE.BufferGeometry());
    filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filamentVerts, 3));
    const filamentMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.24,
      })
    );
    const filaments = new THREE.LineSegments(filamentGeo, filamentMat);
    constellationGroup.add(filaments);
    rootGroup.add(constellationGroup);

    // 5. Mounted Beacon Satellites on the middle ring
    const satelliteGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 12));
    for (let s = 0; s < 3; s++) {
      const angle = (s / 3) * Math.PI * 2;
      const sat = new THREE.Mesh(satelliteGeo, electricAccentMat);
      sat.position.set(Math.cos(angle) * 1.82, Math.sin(angle) * 1.82, 0);
      sat.rotation.z = angle;
      ringMidGroup.add(sat);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _targetPointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handlePointerLeave = () => {
      _targetPointer.set(0, 0);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    const handleContextRestored = () => {
      setFallbackActive(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function applyThemeColors() {
      const isDark = themeRef.current === 'dark';
      darkAnodizedMat.color.setHex(isDark ? 0x0f1b33 : 0x1e293b);
      brushedMetalMat.color.setHex(isDark ? 0x94a3b8 : 0x475569);
      wireframeMat.color.setHex(isDark ? 0x38bdf8 : 0x1d4ed8);
      wireframeMat.opacity = isDark ? 0.42 : 0.32;
      filamentMat.color.setHex(isDark ? 0x3b82f6 : 0x1e40af);
      filamentMat.opacity = isDark ? 0.25 : 0.2;
      hemiLight.intensity = isDark ? 0.88 : 1.05;
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      applyThemeColors();

      // Smooth exponential damping for pointer parallax
      _smoothPointer.x = THREE.MathUtils.damp(_smoothPointer.x, _targetPointer.x, 3.2, delta);
      _smoothPointer.y = THREE.MathUtils.damp(_smoothPointer.y, _targetPointer.y, 3.2, delta);

      coreGroup.rotation.y = elapsed * 0.28;
      coreGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.16;

      ringOuterGroup.rotation.z = elapsed * 0.11;
      ringOuterGroup.rotation.y = -0.35 + elapsed * 0.06;

      ringMidGroup.rotation.x = -0.65 - elapsed * 0.14;
      ringMidGroup.rotation.z = 0.15 + elapsed * 0.08;

      constellationGroup.rotation.y = -elapsed * 0.045;
      constellationGroup.rotation.x = Math.sin(elapsed * 0.2) * 0.08;

      rootGroup.rotation.y = _smoothPointer.x * 0.28;
      rootGroup.rotation.x = -_smoothPointer.y * 0.2;
      _vecA.set(0, Math.sin(elapsed * 0.7) * 0.09, 0);
      rootGroup.position.copy(_vecA);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`} aria-hidden="true">
      {!fallbackActive ? (
        <div ref={mountRef} className="w-full h-full" />
      ) : (
        <div className="w-full h-full flex items-center justify-center opacity-50">
          <svg viewBox="0 0 280 280" className="w-64 h-64 text-blue-500/40 dark:text-cyan-400/35">
            <ellipse
              cx="140"
              cy="140"
              rx="116"
              ry="46"
              transform="rotate(-24 140 140)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <ellipse
              cx="140"
              cy="140"
              rx="92"
              ry="38"
              transform="rotate(36 140 140)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <polygon
              points="140,86 186,140 140,194 94,140"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="140" cy="140" r="14" fill="currentColor" opacity="0.25" />
          </svg>
        </div>
      )}
    </div>
  );
}
