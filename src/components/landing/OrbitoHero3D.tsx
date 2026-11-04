import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import {
  BookOpen,
  Activity,
  Layers,
  Calendar,
  Sparkles,
  Building,
  BarChart3,
  ShieldCheck,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export interface ModuleNodeConfig {
  id: string;
  name: string;
  subtitle: string;
  category: 'Academics' | 'Campus' | 'Operations';
  color: string;
  orbitIndex: number;
  initialAngle: number;
  speed: number;
  radius: number;
  iconName: string;
}

const MODULE_NODES: ModuleNodeConfig[] = [
  { id: 'academics', name: 'Academics', subtitle: 'Curriculum & Units', category: 'Academics', color: '#4F46E5', orbitIndex: 0, initialAngle: 0.2, speed: 0.28, radius: 3.15, iconName: 'BookOpen' },
  { id: 'attendance', name: 'Attendance', subtitle: 'Real-time Radar', category: 'Academics', color: '#10B981', orbitIndex: 0, initialAngle: Math.PI + 0.2, speed: 0.28, radius: 3.15, iconName: 'Activity' },
  { id: 'courses', name: 'Courses', subtitle: 'Syllabus & Units', category: 'Academics', color: '#8B5CF6', orbitIndex: 1, initialAngle: 0.9, speed: -0.22, radius: 3.95, iconName: 'Layers' },
  { id: 'timetable', name: 'Timetable', subtitle: 'Class Matrix', category: 'Academics', color: '#06B6D4', orbitIndex: 1, initialAngle: Math.PI + 0.9, speed: -0.22, radius: 3.95, iconName: 'Calendar' },
  { id: 'analytics', name: 'Analytics', subtitle: 'GPA & Marks Trends', category: 'Academics', color: '#3B82F6', orbitIndex: 1, initialAngle: 2.6, speed: -0.22, radius: 3.95, iconName: 'BarChart3' },
  { id: 'events', name: 'Events', subtitle: 'Fests & Hackathons', category: 'Campus', color: '#F59E0B', orbitIndex: 2, initialAngle: 1.3, speed: 0.17, radius: 4.8, iconName: 'Sparkles' },
  { id: 'services', name: 'Campus Services', subtitle: 'DSW & Facilities', category: 'Campus', color: '#EC4899', orbitIndex: 2, initialAngle: Math.PI + 1.3, speed: 0.17, radius: 4.8, iconName: 'Building' },
  { id: 'admin', name: 'Administration', subtitle: 'TRBAC & Policies', category: 'Operations', color: '#6366F1', orbitIndex: 2, initialAngle: 3.0, speed: 0.17, radius: 4.8, iconName: 'ShieldCheck' }
];

function checkWebGLSupport(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const OrbitoHero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Safe initial state derivation to avoid cascading render lint
  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());
  const [hoveredNode, setHoveredNode] = useState<ModuleNodeConfig | null>(null);
  const [nodeScreenPositions, setNodeScreenPositions] = useState<Record<string, { x: number; y: number; visible: boolean; depth: number }>>({});

  const getNodeIcon = useCallback((iconName: string, className = "w-3 h-3") => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Calendar': return <Calendar className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Building': return <Building className={className} />;
      case 'BarChart3': return <BarChart3 className={className} />;
      default: return <ShieldCheck className={className} />;
    }
  }, []);

  const handleNodeClick = useCallback((node: ModuleNodeConfig) => {
    if (node.category === 'Academics') {
      const el = document.getElementById('academics');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (node.category === 'Campus') {
      const el = document.getElementById('campus');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById('workflows');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (!webglSupported) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // 1. SCENE & CAMERA SETUP
    const scene = new THREE.Scene();

    let width = container.clientWidth || 520;
    let height = container.clientHeight || 520;

    const camera = new THREE.PerspectiveCamera(isMobile ? 42 : 36, width / height, 0.1, 100);
    camera.position.set(0, 0.5, isMobile ? 12.8 : 10.9);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // 2. LIGHTING (Sophisticated multi-point enterprise illumination)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    mainKeyLight.position.set(6, 8, 7);
    scene.add(mainKeyLight);

    const secondaryRimLight = new THREE.DirectionalLight(0xa5b4fc, 2.0);
    secondaryRimLight.position.set(-6, -4, -4);
    scene.add(secondaryRimLight);

    const indigoPoint = new THREE.PointLight(0x4f46e5, 5.0, 15);
    indigoPoint.position.set(-3.5, 2.5, 3.5);
    scene.add(indigoPoint);

    const purpleCorePoint = new THREE.PointLight(0x7c3aed, 6.5, 12);
    purpleCorePoint.position.set(0, 0, 0);
    scene.add(purpleCorePoint);

    const cyanPoint = new THREE.PointLight(0x06b6d4, 4.0, 14);
    cyanPoint.position.set(4, -3, 3);
    scene.add(cyanPoint);

    // 3. MAIN ORBITO 3D ROOT GROUP
    const orbitoSystem = new THREE.Group();
    orbitoSystem.scale.set(0.05, 0.05, 0.05); // Initial entrance state
    scene.add(orbitoSystem);

    // 4. CENTRAL OBJECT: TRANSLUCENT PEARL GLASS SPHERE + INNER PULSING CORE + LATTICE
    const coreGroup = new THREE.Group();
    orbitoSystem.add(coreGroup);

    // Outer Translucent Glass/Pearl Shell
    const outerGeo = new THREE.SphereGeometry(1.5, 48, 48);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      metalness: 0.04,
      roughness: 0.08,
      transmission: 0.90,
      thickness: 1.4,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.95
    });
    const outerSphere = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerSphere);

    // Inner Glowing Indigo/Purple Core
    const innerGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x4f46e5),
      emissive: new THREE.Color(0x6366f1),
      emissiveIntensity: 1.4,
      roughness: 0.22,
      metalness: 0.15
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerSphere);

    // Inner Geometric Wireframe Lattice (Adds sophisticated depth)
    const latticeGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    coreGroup.add(latticeMesh);

    // Equatorial Glowing Rings
    const equatorGeo = new THREE.TorusGeometry(1.32, 0.02, 16, 64);
    const equatorMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.85
    });
    const equatorRing = new THREE.Mesh(equatorGeo, equatorMat);
    equatorRing.rotation.x = Math.PI / 2;
    coreGroup.add(equatorRing);

    const subEquatorGeo = new THREE.TorusGeometry(1.38, 0.014, 16, 64);
    const subEquatorMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.65
    });
    const subEquatorRing = new THREE.Mesh(subEquatorGeo, subEquatorMat);
    subEquatorRing.rotation.x = Math.PI / 2.3;
    subEquatorRing.rotation.y = Math.PI / 5.5;
    coreGroup.add(subEquatorRing);

    // 5. THREE ORBITAL RINGS (Tilted planes at different angles)
    const ringConfigs = [
      { radius: 3.15, tiltX: Math.PI * 0.36, tiltZ: Math.PI * 0.14, color: 0x4f46e5, opacity: 0.55 },
      { radius: 3.95, tiltX: -Math.PI * 0.32, tiltZ: Math.PI * 0.28, color: 0x7c3aed, opacity: 0.50 },
      { radius: 4.80, tiltX: Math.PI * 0.22, tiltZ: -Math.PI * 0.34, color: 0x06b6d4, opacity: 0.44 }
    ];

    const ringGroups: THREE.Group[] = [];
    const ringMaterials: THREE.MeshBasicMaterial[] = [];

    ringConfigs.forEach(rc => {
      const ringGroup = new THREE.Group();
      ringGroup.rotation.x = rc.tiltX;
      ringGroup.rotation.z = rc.tiltZ;

      // Solid thin toroid
      const ringGeo = new THREE.TorusGeometry(rc.radius, 0.018, 16, 128);
      const ringMat = new THREE.MeshBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: rc.opacity
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringGroup.add(ringMesh);
      ringMaterials.push(ringMat);

      // Soft glow envelope
      const glowGeo = new THREE.TorusGeometry(rc.radius, 0.048, 8, 96);
      const glowMat = new THREE.MeshBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: rc.opacity * 0.3
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      ringGroup.add(glowMesh);

      orbitoSystem.add(ringGroup);
      ringGroups.push(ringGroup);
    });

    // 6. MODULE NODES (All 8 Core University Modules)
    interface NodeMeshState {
      group: THREE.Group;
      haloMesh: THREE.Mesh;
      sphereMesh: THREE.Mesh;
      config: ModuleNodeConfig;
      angle: number;
    }

    const nodeMeshStates: NodeMeshState[] = [];

    MODULE_NODES.forEach(cfg => {
      const nodeGroup = new THREE.Group();

      // Outer glowing halo
      const haloGeo = new THREE.SphereGeometry(0.25, 16, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cfg.color),
        transparent: true,
        opacity: 0.38
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      nodeGroup.add(haloMesh);

      // Inner solid emissive sphere
      const sphereGeo = new THREE.SphereGeometry(0.14, 16, 16);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.color),
        emissive: new THREE.Color(cfg.color),
        emissiveIntensity: 0.95,
        roughness: 0.2
      });
      const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
      nodeGroup.add(sphereMesh);

      // Micro Orbiting Satellite Ring
      const microRingGeo = new THREE.TorusGeometry(0.28, 0.012, 8, 32);
      const microRingMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cfg.color),
        transparent: true,
        opacity: 0.7
      });
      const microRing = new THREE.Mesh(microRingGeo, microRingMat);
      microRing.rotation.x = Math.PI / 3;
      nodeGroup.add(microRing);

      // Attach to the corresponding tilted ring group
      const targetRing = ringGroups[cfg.orbitIndex];
      targetRing.add(nodeGroup);

      nodeMeshStates.push({
        group: nodeGroup,
        haloMesh,
        sphereMesh,
        config: cfg,
        angle: cfg.initialAngle
      });
    });

    // 7. ATMOSPHERIC PARTICLES
    const particleCount = prefersReducedMotion ? 25 : (isMobile ? 50 : 150);
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#4F46E5'),
      new THREE.Color('#7C3AED'),
      new THREE.Color('#06B6D4'),
      new THREE.Color('#A5B4FC')
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 2.2 + Math.random() * 4.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      particlePositions[i * 3 + 1] = r * Math.sin(phi);
      particlePositions[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);

      const color = palette[Math.floor(Math.random() * palette.length)];
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    orbitoSystem.add(particles);

    // 8. INTERACTIVE PARALLAX & POINTER DAMPING
    let targetRotX = 0;
    let targetRotY = 0;
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseVector.set(x, y);

      targetRotY = x * 0.35;
      targetRotX = -y * 0.28;

      // Raycast to detect hovered node in 3D
      raycaster.setFromCamera(mouseVector, camera);
      const intersects = raycaster.intersectObjects(nodeMeshStates.map(n => n.group), true);
      if (intersects.length > 0) {
        let parentGroup: THREE.Object3D | null = intersects[0].object;
        while (parentGroup && !nodeMeshStates.some(n => n.group === parentGroup)) {
          parentGroup = parentGroup.parent;
        }
        const matched = nodeMeshStates.find(n => n.group === parentGroup);
        if (matched) {
          setHoveredNode(matched.config);
          return;
        }
      }
      setHoveredNode(null);
    };

    const onPointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
      setHoveredNode(null);
    };

    container.addEventListener('mousemove', onPointerMove);
    container.addEventListener('mouseleave', onPointerLeave);

    // 9. RESIZE HANDLING
    const onResize = () => {
      if (!container || !renderer) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => onResize());
    resizeObserver.observe(container);

    // 10. ANIMATION LOOP
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let currentScale = 0.05;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsedTime = clock.getElapsedTime();

      // Soft entrance animation on initial load
      if (currentScale < 0.999) {
        currentScale = THREE.MathUtils.lerp(currentScale, 1.0, 0.045);
        orbitoSystem.scale.set(currentScale, currentScale, currentScale);
      }

      if (!prefersReducedMotion) {
        // Slow continuous core rotation & opposite lattice counter-spin
        coreGroup.rotation.y += delta * 0.24;
        coreGroup.rotation.x = Math.sin(elapsedTime * 0.4) * 0.06;
        latticeMesh.rotation.y -= delta * 0.32;

        // Gentle breathing pulse for inner luminous sphere
        const pulse = 1.0 + Math.sin(elapsedTime * 1.8) * 0.045;
        innerSphere.scale.set(pulse, pulse, pulse);

        // Orbital differential rotation
        ringGroups[0].rotation.y += delta * 0.075;
        ringGroups[1].rotation.y -= delta * 0.058;
        ringGroups[2].rotation.y += delta * 0.046;

        // Update positions of module nodes along their orbital paths
        nodeMeshStates.forEach(item => {
          item.angle += delta * item.config.speed;
          const r = item.config.radius;
          item.group.position.x = Math.cos(item.angle) * r;
          item.group.position.y = Math.sin(item.angle) * r;
          item.group.position.z = Math.sin(elapsedTime * 2.4 + item.config.initialAngle) * 0.14;
          item.group.rotation.z += delta * 0.8;

          // Scale up halo if node is hovered
          const isNodeHovered = hoveredNode?.id === item.config.id;
          const targetScale = isNodeHovered ? 1.4 : 1.0;
          item.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        });

        // Ambient particles slow drift
        particles.rotation.y += delta * 0.016;
        particles.rotation.x = Math.cos(elapsedTime * 0.15) * 0.04;

        // Smooth interactive parallax damping
        orbitoSystem.rotation.y += (targetRotY - orbitoSystem.rotation.y) * 0.07;
        orbitoSystem.rotation.x += (targetRotX - orbitoSystem.rotation.x) * 0.07;
      }

      // Render 3D Scene
      renderer.render(scene, camera);

      // Periodically project 3D node world positions to 2D screen positions for responsive tags
      const newPosMap: Record<string, { x: number; y: number; visible: boolean; depth: number }> = {};
      nodeMeshStates.forEach(item => {
        item.group.getWorldPosition(tempVec);
        const depth = tempVec.z;
        tempVec.project(camera);

        const x = ((tempVec.x + 1) * width) / 2;
        const y = ((-tempVec.y + 1) * height) / 2;
        const visible = tempVec.z < 1.0;

        newPosMap[item.config.id] = { x, y, visible, depth };
      });
      setNodeScreenPositions(newPosMap);
    };

    animate();

    // 11. CLEANUP ON UNMOUNT (Prevent any memory leaks)
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mouseleave', onPointerLeave);

      renderer.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      equatorGeo.dispose();
      equatorMat.dispose();
      subEquatorGeo.dispose();
      subEquatorMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [webglSupported, hoveredNode?.id]);

  // Front-facing prominent nodes to render as elegant screen chips
  const prominentNodes = useMemo(() => {
    return MODULE_NODES.map(node => {
      const pos = nodeScreenPositions[node.id];
      return { node, pos };
    }).filter(item => item.pos && item.pos.visible);
  }, [nodeScreenPositions]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] sm:h-[520px] lg:h-[580px] flex items-center justify-center select-none overflow-visible"
    >
      {webglSupported ? (
        <>
          {/* Main Three.js 3D WebGL Canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full block cursor-grab active:cursor-grabbing outline-none"
            aria-label="Interactive 3D representation of the ORBITO university digital operating platform"
          />

          {/* Center Brand Identity on the Core */}
          <div className="absolute pointer-events-none flex flex-col items-center justify-center text-center z-10">
            <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white/90 shadow-xs flex items-center gap-2 transform -translate-y-1">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] animate-pulse"></span>
              <img
                src="/orbito-logo.png"
                alt="ORBITO INTELLIGENCE"
                className="w-20 h-auto object-contain"
              />
            </div>
            <span className="text-[8px] font-bold text-[#4F46E5] tracking-wide mt-0.5 opacity-90 drop-shadow-2xs">
              Organisations to Operations
            </span>
          </div>

          {/* Interactive Screen-Space Module Tags (Anchored along orbits) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {prominentNodes.slice(0, 6).map(({ node, pos }) => {
              if (!pos) return null;
              const isHovered = hoveredNode?.id === node.id;
              // Dim background nodes gently based on camera depth
              const isForeground = pos.depth > 0;

              return (
                <div
                  key={node.id}
                  onClick={() => handleNodeClick(node)}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  style={{
                    transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
                    transition: 'transform 0.08s linear, opacity 0.2s ease',
                    opacity: isHovered ? 1 : isForeground ? 0.95 : 0.65
                  }}
                  className={`absolute pointer-events-auto cursor-pointer rounded-xl px-2.5 py-1 bg-white/90 backdrop-blur-md border shadow-xs flex items-center gap-1.5 transition-all duration-200 group ${
                    isHovered
                      ? 'border-[#4F46E5] ring-2 ring-indigo-500/20 scale-105 z-30 shadow-md'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: node.color }}
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-[10.5px] font-bold text-[#15172B] leading-none flex items-center gap-1">
                      {node.name}
                      <ChevronRight className="w-2.5 h-2.5 text-slate-400 group-hover:text-[#4F46E5] group-hover:translate-x-0.5 transition-all" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hovered Module Detail Spotlight Card */}
          {hoveredNode && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto animate-fade-in">
              <div
                onClick={() => handleNodeClick(hoveredNode)}
                className="px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-200 shadow-xl flex items-center gap-3 cursor-pointer hover:border-indigo-400 transition-all"
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-2xs shrink-0"
                  style={{ backgroundColor: hoveredNode.color }}
                >
                  {getNodeIcon(hoveredNode.iconName, "w-4 h-4")}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-[#15172B]">
                      {hoveredNode.name}
                    </span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-50 text-[#4F46E5]">
                      {hoveredNode.category.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#626B80] block">
                    {hoveredNode.subtitle}
                  </span>
                </div>
                <div className="pl-1 text-[#4F46E5]">
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Accessible High-Fidelity CSS 3D Fallback if WebGL is unavailable */
        <div className="relative w-80 h-80 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full bg-linear-to-tr from-[#4F46E5] to-[#7C3AED] shadow-[0_0_60px_rgba(79,70,229,0.35)] flex flex-col items-center justify-center text-white border-4 border-white/60 animate-pulse">
            <span className="font-heading font-extrabold text-lg tracking-wider">ORBITO</span>
            <span className="text-[9px] font-bold tracking-widest">INTELLIGENCE</span>
            <span className="mt-1 text-[8px] font-medium">Organisations to Operations</span>
          </div>
          <div className="absolute w-72 h-72 rounded-full border border-indigo-400/40 border-dashed animate-spin-slow"></div>
          <div className="absolute w-88 h-88 rounded-full border border-purple-400/30 animate-spin-reverse"></div>
        </div>
      )}
    </div>
  );
};
