import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, RotateCcw, Sparkles, Shield, RefreshCw } from 'lucide-react';

interface ThreeToothCanvasProps {
  scrollProgress: number; // 0 to 1
  selectedPartId?: string | null;
  onSelectPart?: (partId: string) => void;
  isXrayMode?: boolean;
  onToggleXray?: () => void;
  isCleaned?: boolean;
  onToggleCleaned?: () => void;
}

export const ThreeToothCanvas: React.FC<ThreeToothCanvasProps> = ({
  scrollProgress,
  selectedPartId,
  onSelectPart,
  isXrayMode = false,
  onToggleXray,
  isCleaned = false,
  onToggleCleaned
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // References to keep Three.js state persistent across re-renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const toothGroupRef = useRef<THREE.Group | null>(null);
  const crownMeshRef = useRef<THREE.Mesh | null>(null);
  const rootsMeshRef = useRef<THREE.Mesh | null>(null);
  const pulpMeshRef = useRef<THREE.Mesh | null>(null);
  const plaqueMeshRef = useRef<THREE.Mesh | null>(null);
  const shieldMeshRef = useRef<THREE.Mesh | null>(null);
  const mirrorGroupRef = useRef<THREE.Group | null>(null);
  const floatingBubblesRef = useRef<THREE.Mesh[]>([]);
  const sparkleParticlesRef = useRef<THREE.Points | null>(null);

  // Materials refs for live updates (X-Ray, Plaque removal, etc.)
  const enamelMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const rootMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const pulpMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const plaqueMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const shieldMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  // Mouse / Touch orbit interaction state
  const isDraggingRef = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const manualRotation = useRef({ x: 0, y: 0 });

  // Initialize Three.js Scene
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7);
    cameraRef.current = camera;

    // 3. Renderer with antialiasing & shadow map
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // 4. Lighting Setup (Soft medical clinic studio lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.6);
    mainLight.position.set(5, 8, 5);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const blueRimLight = new THREE.DirectionalLight(0x38bdf8, 2.2); // Cool cyan rim light
    blueRimLight.position.set(-6, 2, -4);
    scene.add(blueRimLight);

    const warmFillLight = new THREE.DirectionalLight(0xfef08a, 0.8); // Soft warm fill
    warmFillLight.position.set(2, -4, 4);
    scene.add(warmFillLight);

    // 5. Create Procedural Tooth Model Group
    const toothGroup = new THREE.Group();
    toothGroupRef.current = toothGroup;
    scene.add(toothGroup);

    // --- CROWN GEOMETRY (Molar top with 4 cusps) ---
    const crownGeo = createProceduralCrownGeometry();
    const enamelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      transmission: 0.1, // Subtle porcelain translucent light glow
      ior: 1.5,
    });
    enamelMatRef.current = enamelMaterial;

    const crownMesh = new THREE.Mesh(crownGeo, enamelMaterial);
    crownMesh.castShadow = true;
    crownMesh.receiveShadow = true;
    crownMesh.userData = { partId: 'enamel', name: 'Porcelain Enamel' };
    crownMeshRef.current = crownMesh;
    toothGroup.add(crownMesh);

    // --- ROOTS GEOMETRY (Dual tapered molar roots) ---
    const rootsGeo = createProceduralRootsGeometry();
    const rootMaterial = new THREE.MeshStandardMaterial({
      color: 0xf3f4f6,
      roughness: 0.35,
      metalness: 0.02,
    });
    rootMatRef.current = rootMaterial;

    const rootsMesh = new THREE.Mesh(rootsGeo, rootMaterial);
    rootsMesh.castShadow = true;
    rootsMesh.userData = { partId: 'root', name: 'Anchored Root' };
    rootsMeshRef.current = rootsMesh;
    toothGroup.add(rootsMesh);

    // --- PULP / NERVE GEOMETRY (Internal vital nerve chamber) ---
    const pulpGeo = createProceduralPulpGeometry();
    const pulpMaterial = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xd97706,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      transparent: true,
      opacity: isXrayMode ? 0.95 : 0, // Hidden until X-ray mode
    });
    pulpMatRef.current = pulpMaterial;

    const pulpMesh = new THREE.Mesh(pulpGeo, pulpMaterial);
    pulpMesh.userData = { partId: 'pulp', name: 'Nerve & Pulp Chamber' };
    pulpMeshRef.current = pulpMesh;
    toothGroup.add(pulpMesh);

    // --- PLAQUE / DISCOLORATION LAYER (Outer temporary discolored shell) ---
    const plaqueGeo = createProceduralCrownGeometry(1.03); // Slightly larger crown shell
    const plaqueMaterial = new THREE.MeshStandardMaterial({
      color: 0xd97706, // Plaque tint
      roughness: 0.8,
      transparent: true,
      opacity: isCleaned ? 0 : 0.45,
    });
    plaqueMatRef.current = plaqueMaterial;

    const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMaterial);
    plaqueMeshRef.current = plaqueMesh;
    toothGroup.add(plaqueMesh);

    // --- PROTECTIVE AURA SHIELD (Glow sphere around tooth) ---
    const shieldGeo = new THREE.IcosahedronGeometry(2.1, 3);
    const shieldMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    shieldMatRef.current = shieldMaterial;

    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMaterial);
    shieldMeshRef.current = shieldMesh;
    toothGroup.add(shieldMesh);

    // 6. Create Floating Dental Mirror Accessory
    const mirrorGroup = createDentalMirror();
    mirrorGroup.position.set(-2.6, 0.8, -0.5);
    mirrorGroup.rotation.set(0.4, 0.6, -0.2);
    mirrorGroup.scale.setScalar(0.75);
    mirrorGroupRef.current = mirrorGroup;
    scene.add(mirrorGroup);

    // 7. Floating Hygiene Bubbles (Refractive water particles)
    const bubbles: THREE.Mesh[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      roughness: 0.05,
      transmission: 0.9,
      ior: 1.33,
    });

    for (let i = 0; i < 18; i++) {
      const bubble = new THREE.Mesh(bubbleGeo, bubbleMat);
      bubble.position.set(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4
      );
      const scale = 0.5 + Math.random() * 1.2;
      bubble.scale.setScalar(scale);
      bubble.userData = {
        speedY: 0.005 + Math.random() * 0.01,
        initialY: bubble.position.y,
        offset: Math.random() * Math.PI * 2,
      };
      scene.add(bubble);
      bubbles.push(bubble);
    }
    floatingBubblesRef.current = bubbles;

    // 8. Sparkle Particle Field
    const particleCount = 60;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 8;
      particlePositions[i + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i + 2] = (Math.random() - 0.5) * 6;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const sparkleParticles = new THREE.Points(particleGeo, particleMat);
    sparkleParticlesRef.current = sparkleParticles;
    scene.add(sparkleParticles);

    // 9. Resize Listener
    const handleResize = () => {
      if (!mountRef.current || !renderer || !camera) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 10. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Floating Bubbles Motion
      floatingBubblesRef.current.forEach((b) => {
        b.position.y += b.userData.speedY;
        b.position.x += Math.sin(elapsedTime * 1.5 + b.userData.offset) * 0.002;
        if (b.position.y > 3.5) {
          b.position.y = -3.5;
        }
      });

      // Mirror gentle bobbing
      if (mirrorGroupRef.current) {
        mirrorGroupRef.current.position.y = 0.8 + Math.sin(elapsedTime * 1.2) * 0.15;
        mirrorGroupRef.current.rotation.y = 0.6 + Math.cos(elapsedTime * 0.8) * 0.1;
      }

      // Sparkle Particles Rotation
      if (sparkleParticlesRef.current) {
        sparkleParticlesRef.current.rotation.y = elapsedTime * 0.05;
      }

      // Shield Ring pulse
      if (shieldMeshRef.current) {
        shieldMeshRef.current.rotation.y = elapsedTime * 0.2;
        shieldMeshRef.current.rotation.x = elapsedTime * 0.1;
      }

      // Render Scene
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update 3D Object Transform based on Scroll Progress & Manual Orbit
  useEffect(() => {
    if (!toothGroupRef.current || !cameraRef.current) return;

    const tooth = toothGroupRef.current;
    const camera = cameraRef.current;

    // Smooth scroll interpolation based on progress (0 to 1)
    if (!isOrbiting) {
      // Rotation: spin as user scrolls down
      const baseRotY = scrollProgress * Math.PI * 2.5;
      const baseRotX = Math.sin(scrollProgress * Math.PI) * 0.35;

      tooth.rotation.y = baseRotY + manualRotation.current.y;
      tooth.rotation.x = baseRotX + manualRotation.current.x;

      // Position: Smooth shift across sections
      if (scrollProgress < 0.2) {
        // Hero Section: Centered / Right offset
        tooth.position.x = 1.2 - scrollProgress * 2;
        tooth.position.y = -0.2 + Math.sin(scrollProgress * 10) * 0.1;
        tooth.position.z = 0;
        camera.position.z = 6.8;
      } else if (scrollProgress < 0.45) {
        // Transformation / Services Section: Center zoom
        tooth.position.x = -1.2;
        tooth.position.y = 0;
        tooth.position.z = 0.5;
        camera.position.z = 5.8;
      } else if (scrollProgress < 0.7) {
        // Anatomical Lab & Journey: Zoom closer for inspectable view
        tooth.position.x = 0;
        tooth.position.y = 0.1;
        tooth.position.z = 1.0;
        camera.position.z = 5.2;
      } else {
        // Doctors & Booking Section: Floating top-right accent
        tooth.position.x = 1.5;
        tooth.position.y = 0.3;
        tooth.position.z = -0.5;
        camera.position.z = 6.5;
      }
    }

    // Plaque opacity updates smoothly with scroll (cleaned up as user scrolls)
    if (plaqueMatRef.current) {
      if (isCleaned) {
        plaqueMatRef.current.opacity = 0;
      } else {
        // Gradually cleans as user scrolls past 30%
        const scrollCleanRatio = Math.min(1, Math.max(0, (scrollProgress - 0.15) * 3));
        plaqueMatRef.current.opacity = 0.45 * (1 - scrollCleanRatio);
      }
    }
  }, [scrollProgress, isOrbiting, isCleaned]);

  // X-Ray Mode toggle effects
  useEffect(() => {
    if (!enamelMatRef.current || !rootMatRef.current || !pulpMatRef.current || !shieldMatRef.current) return;

    if (isXrayMode) {
      // Make enamel & root semi-transparent glass
      enamelMatRef.current.transparent = true;
      enamelMatRef.current.opacity = 0.25;
      enamelMatRef.current.roughness = 0.05;

      rootMatRef.current.transparent = true;
      rootMatRef.current.opacity = 0.25;

      // Make inner pulp brightly glowing red
      pulpMatRef.current.opacity = 0.95;
      pulpMatRef.current.emissiveIntensity = 1.5;

      // Shield cyan grid brighter
      shieldMatRef.current.opacity = 0.35;
    } else {
      // Standard opaque porcelain enamel finish
      enamelMatRef.current.transparent = false;
      enamelMatRef.current.opacity = 1.0;
      enamelMatRef.current.roughness = 0.12;

      rootMatRef.current.transparent = false;
      rootMatRef.current.opacity = 1.0;

      pulpMatRef.current.opacity = 0;
      pulpMatRef.current.emissiveIntensity = 0.6;

      shieldMatRef.current.opacity = 0.15;
    }
  }, [isXrayMode]);

  // Highlight specific selected anatomical part
  useEffect(() => {
    if (!enamelMatRef.current || !rootMatRef.current || !pulpMatRef.current) return;

    if (selectedPartId === 'enamel') {
      enamelMatRef.current.color.setHex(0x38bdf8); // Glowing cyan highlight
    } else {
      enamelMatRef.current.color.setHex(0xf8fafc);
    }

    if (selectedPartId === 'root') {
      rootMatRef.current.color.setHex(0x38bdf8);
    } else {
      rootMatRef.current.color.setHex(0xf3f4f6);
    }

    if (selectedPartId === 'pulp') {
      pulpMatRef.current.opacity = 0.95;
      pulpMatRef.current.color.setHex(0xff2200);
    } else if (!isXrayMode) {
      pulpMatRef.current.opacity = 0;
    }
  }, [selectedPartId, isXrayMode]);

  // Mouse Orbit Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
    setIsOrbiting(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !toothGroupRef.current) return;

    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    manualRotation.current.x += deltaY * 0.008;
    manualRotation.current.y += deltaX * 0.008;

    toothGroupRef.current.rotation.x += deltaY * 0.008;
    toothGroupRef.current.rotation.y += deltaX * 0.008;

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Reset 3D Rotation back to normal
  const resetRotation = () => {
    manualRotation.current = { x: 0, y: 0 };
    setIsOrbiting(false);
    if (toothGroupRef.current) {
      toothGroupRef.current.rotation.set(0, 0, 0);
    }
  };

  return (
    <div className="relative w-full h-full select-none">
      {/* Three.js Canvas mount container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />

      {/* Interactive 3D HUD & Control Overlay Bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs shadow-xl border border-slate-700/50 z-20 transition-all hover:bg-slate-900/95">
        <button
          onClick={onToggleXray}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            isXrayMode ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20' : 'hover:bg-slate-800 text-slate-300'
          }`}
          title="Toggle 3D X-Ray Enamel Transparency"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{isXrayMode ? 'X-Ray Active' : '3D X-Ray'}</span>
        </button>

        <div className="w-[1px] h-4 bg-slate-700" />

        <button
          onClick={onToggleCleaned}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            isCleaned ? 'bg-teal-400 text-slate-950 font-semibold shadow-md shadow-teal-400/20' : 'hover:bg-slate-800 text-slate-300'
          }`}
          title="Simulate Laser Hygiene & Plaque Polish"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isCleaned ? 'Polished' : 'Laser Clean'}</span>
        </button>

        <div className="w-[1px] h-4 bg-slate-700" />

        <button
          onClick={resetRotation}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          title="Reset 3D View"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Orbit Helper Tip */}
      <div className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800/50 pointer-events-none shadow-sm flex items-center gap-1.5">
        <RefreshCw className="w-3 h-3 animate-spin text-cyan-500" style={{ animationDuration: '6s' }} />
        <span>Drag to Rotate 3D Model</span>
      </div>
    </div>
  );
};

// ==========================================
// PROCEDURAL GEOMETRY GENERATORS FOR THREE.JS
// ==========================================

// 1. Procedural Crown (Molar Top with 4 Cusps & Glaze Crevices)
function createProceduralCrownGeometry(scale = 1.0): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(1.2 * scale, 0.95 * scale, 1.3 * scale, 32, 16);
  const pos = geo.attributes.position;

  // Deform cylinder vertices to form 4 natural molar cusps
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    // If vertex is in the top section (crown top)
    if (y > 0.2) {
      // Calculate angle around Y axis
      const angle = Math.atan2(z, x);
      // 4 cusps: cos(4 * angle) creates 4 peaks
      const cuspHeight = Math.cos(4 * angle) * 0.18 + Math.sin(2 * angle) * 0.08;
      // Crevice dip in the center
      const distFromCenter = Math.sqrt(x * x + z * z);
      const centerDip = distFromCenter < 0.6 ? (0.6 - distFromCenter) * 0.25 : 0;

      pos.setY(i, y + cuspHeight - centerDip);
    }
  }

  geo.computeVertexNormals();
  return geo;
}

// 2. Procedural Dual Roots (Curved molar roots)
function createProceduralRootsGeometry(): THREE.BufferGeometry {
  const rootGroup = new THREE.Group();

  // Root 1 (Left curved root)
  const root1Geo = new THREE.ConeGeometry(0.42, 1.8, 24, 16);
  root1Geo.translate(-0.45, -1.2, 0);
  deformRoot(root1Geo, -0.2);

  // Root 2 (Right curved root)
  const root2Geo = new THREE.ConeGeometry(0.42, 1.8, 24, 16);
  root2Geo.translate(0.45, -1.2, 0);
  deformRoot(root2Geo, 0.2);

  // Merge geometries
  const mesh1 = new THREE.Mesh(root1Geo);
  const mesh2 = new THREE.Mesh(root2Geo);
  rootGroup.add(mesh1);
  rootGroup.add(mesh2);

  // Combine geometries manually
  const mergedGeo = mergeGeometries([root1Geo, root2Geo]);
  return mergedGeo;
}

// 3. Procedural Pulp Nerve Chamber
function createProceduralPulpGeometry(): THREE.BufferGeometry {
  const pulpGeo = new THREE.CylinderGeometry(0.5, 0.2, 1.6, 16);
  pulpGeo.translate(0, -0.2, 0);
  return pulpGeo;
}

// Helper to curve roots outward slightly
function deformRoot(geo: THREE.ConeGeometry, curveDirection: number) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y < 0) {
      const bend = Math.pow(Math.abs(y), 1.5) * curveDirection * 0.12;
      pos.setX(i, pos.getX(i) + bend);
    }
  }
  geo.computeVertexNormals();
}

// Helper to merge geometries
function mergeGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let totalVerts = 0;
  geos.forEach((g) => (totalVerts += g.attributes.position.count));

  const posArray = new Float32Array(totalVerts * 3);
  const normArray = new Float32Array(totalVerts * 3);

  let offset = 0;
  geos.forEach((g) => {
    const pos = g.attributes.position.array as Float32Array;
    const norm = g.attributes.normal.array as Float32Array;
    posArray.set(pos, offset * 3);
    normArray.set(norm, offset * 3);
    offset += g.attributes.position.count;
  });

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normArray, 3));
  return merged;
}

// Helper to build Dental Mirror 3D Mesh
function createDentalMirror(): THREE.Group {
  const mirrorGroup = new THREE.Group();

  // Silver metallic handle
  const handleGeo = new THREE.CylinderGeometry(0.06, 0.06, 4.2, 16);
  const handleMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.95,
    roughness: 0.1,
  });
  const handleMesh = new THREE.Mesh(handleGeo, handleMat);
  handleMesh.rotation.z = Math.PI / 4;
  mirrorGroup.add(handleMesh);

  // Angled Round Head Frame
  const ringGeo = new THREE.TorusGeometry(0.6, 0.08, 16, 32);
  const ringMesh = new THREE.Mesh(ringGeo, handleMat);
  ringMesh.position.set(-1.5, 1.5, 0);
  mirrorGroup.add(ringMesh);

  // Mirror Glass Reflector
  const mirrorGlassGeo = new THREE.CircleGeometry(0.58, 32);
  const mirrorGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    metalness: 0.9,
    roughness: 0.05,
    clearcoat: 1.0,
    reflectivity: 1.0,
  });
  const mirrorGlassMesh = new THREE.Mesh(mirrorGlassGeo, mirrorGlassMat);
  mirrorGlassMesh.position.set(-1.5, 1.5, 0.02);
  mirrorGroup.add(mirrorGlassMesh);

  return mirrorGroup;
}
