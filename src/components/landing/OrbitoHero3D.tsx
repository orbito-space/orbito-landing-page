import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  BookOpen,
  Activity,
  Layers,
  Calendar,
  Building,
  BarChart3,
  ShieldCheck,
  ChevronRight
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
  { id: 'attendance', name: 'Attendance', subtitle: 'Real-time Radar', category: 'Academics', color: '#4F46E5', orbitIndex: 0, initialAngle: Math.PI + 0.2, speed: 0.28, radius: 3.15, iconName: 'Activity' },
  { id: 'courses', name: 'Courses', subtitle: 'Syllabus & Units', category: 'Academics', color: '#4F46E5', orbitIndex: 1, initialAngle: 0.9, speed: -0.22, radius: 3.95, iconName: 'Layers' },
  { id: 'timetable', name: 'Timetable', subtitle: 'Class Matrix', category: 'Academics', color: '#4F46E5', orbitIndex: 1, initialAngle: Math.PI + 0.9, speed: -0.22, radius: 3.95, iconName: 'Calendar' },
  { id: 'analytics', name: 'Analytics', subtitle: 'GPA & Marks Trends', category: 'Academics', color: '#4F46E5', orbitIndex: 1, initialAngle: 2.6, speed: -0.22, radius: 3.95, iconName: 'BarChart3' },
  { id: 'events', name: 'Events', subtitle: 'Fests & Hackathons', category: 'Campus', color: '#4F46E5', orbitIndex: 2, initialAngle: 1.3, speed: 0.17, radius: 4.8, iconName: 'Calendar' },
  { id: 'services', name: 'Campus Services', subtitle: 'DSW & Facilities', category: 'Campus', color: '#4F46E5', orbitIndex: 2, initialAngle: Math.PI + 1.3, speed: 0.17, radius: 4.8, iconName: 'Building' },
  { id: 'admin', name: 'Administration', subtitle: 'TRBAC & Policies', category: 'Operations', color: '#4F46E5', orbitIndex: 2, initialAngle: 3.0, speed: 0.17, radius: 4.8, iconName: 'ShieldCheck' }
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
  
  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());

  const getNodeIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-4 h-4" />;
      case 'Activity': return <Activity className="w-4 h-4" />;
      case 'Layers': return <Layers className="w-4 h-4" />;
      case 'Calendar': return <Calendar className="w-4 h-4" />;
      case 'Building': return <Building className="w-4 h-4" />;
      case 'BarChart3': return <BarChart3 className="w-4 h-4" />;
      default: return <ShieldCheck className="w-4 h-4" />;
    }
  };

  const handleNodeClick = (node: ModuleNodeConfig) => {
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
  };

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

    // 2. LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    mainKeyLight.position.set(6, 8, 7);
    scene.add(mainKeyLight);

    const accentLight = new THREE.PointLight(0x4f46e5, 1.2, 12);
    accentLight.position.set(-3.5, 2.5, 3.5);
    scene.add(accentLight);

    // 3. MAIN ORBITO 3D ROOT GROUP
    const orbitoSystem = new THREE.Group();
    orbitoSystem.scale.setScalar(prefersReducedMotion ? 1 : 0.05);
    scene.add(orbitoSystem);

    // 4. CENTRAL OBJECT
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

    // Inner brand-colored core
    const innerGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xe8edff),
      emissive: new THREE.Color(0x4f46e5),
      emissiveIntensity: 0.08,
      roughness: 0.5,
      metalness: 0.02
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerSphere);

    // 5. THREE ORBITAL RINGS (Tilted planes at different angles)
    const ringConfigs = [
      { radius: 3.15, tiltX: Math.PI * 0.36, tiltZ: Math.PI * 0.14, color: 0xcbd5e1, opacity: 0.46 },
      { radius: 3.95, tiltX: -Math.PI * 0.32, tiltZ: Math.PI * 0.28, color: 0x94a3b8, opacity: 0.38 },
      { radius: 4.80, tiltX: Math.PI * 0.22, tiltZ: -Math.PI * 0.34, color: 0x4f46e5, opacity: 0.3 }
    ];

    const ringGroups: THREE.Group[] = [];

    ringConfigs.forEach(rc => {
      const ringGroup = new THREE.Group();
      ringGroup.rotation.x = rc.tiltX;
      ringGroup.rotation.z = rc.tiltZ;

      const ringGeo = new THREE.TorusGeometry(rc.radius, 0.012, 12, 128);
      const ringMat = new THREE.MeshBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: rc.opacity
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringGroup.add(ringMesh);

      orbitoSystem.add(ringGroup);
      ringGroups.push(ringGroup);
    });

    // 6. MODULE NODES (All 8 Core University Modules)
    interface NodeMeshState {
      group: THREE.Group;
      config: ModuleNodeConfig;
      angle: number;
    }

    const nodeMeshStates: NodeMeshState[] = [];

    MODULE_NODES.forEach(cfg => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(
        Math.cos(cfg.initialAngle) * cfg.radius,
        Math.sin(cfg.initialAngle) * cfg.radius,
        0
      );

      const sphereGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.color),
        emissive: new THREE.Color(cfg.color),
        emissiveIntensity: 0.2,
        roughness: 0.45
      });
      nodeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

      // Attach to the corresponding tilted ring group
      const targetRing = ringGroups[cfg.orbitIndex];
      targetRing.add(nodeGroup);

      nodeMeshStates.push({
        group: nodeGroup,
        config: cfg,
        angle: cfg.initialAngle
      });
    });

    // 8. RESIZE HANDLING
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

    // 9. ANIMATION LOOP
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let currentScale = prefersReducedMotion ? 1 : 0.05;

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
        // Keep the 3D model moving gently without pulsing visual effects.
        coreGroup.rotation.y += delta * 0.24;
        coreGroup.rotation.x = Math.sin(elapsedTime * 0.4) * 0.06;

        // Orbital differential rotation
        ringGroups[0].rotation.y += delta * 0.075;
        ringGroups[1].rotation.y -= delta * 0.058;
        ringGroups[2].rotation.y += delta * 0.046;

        nodeMeshStates.forEach(item => {
          item.angle += delta * item.config.speed;
          const r = item.config.radius;
          item.group.position.x = Math.cos(item.angle) * r;
          item.group.position.y = Math.sin(item.angle) * r;
          item.group.position.z = Math.sin(elapsedTime * 2.4 + item.config.initialAngle) * 0.14;
          item.group.rotation.z += delta * 0.8;
        });
      }

      // Render 3D Scene
      renderer.render(scene, camera);
    };

    animate();

    // 10. CLEANUP ON UNMOUNT
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [webglSupported]);

  return (
    <div className="w-full space-y-3">
      <div
        ref={containerRef}
        className="relative w-full h-[350px] sm:h-[390px] lg:h-[430px] flex items-center justify-center select-none overflow-hidden"
      >
        {webglSupported ? (
          <>
            <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
            <div aria-hidden="true" className="absolute pointer-events-none flex flex-col items-center justify-center text-center z-10">
              <div className="px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4F46E5]"></span>
                <span className="font-heading font-extrabold text-[12px] tracking-wider text-[#15172B]">
                  ORBITO
                </span>
              </div>
              <span className="text-[9.5px] font-semibold text-slate-600 tracking-widest uppercase mt-0.5">
                CAMPUS OS
              </span>
            </div>
          </>
        ) : (
          <div className="relative w-80 h-80 flex items-center justify-center" aria-hidden="true">
            <div className="absolute w-72 h-72 rounded-full border border-slate-200"></div>
            <div className="absolute w-60 h-60 rounded-full border border-indigo-100"></div>
            <div className="w-44 h-44 rounded-full bg-indigo-50 border border-indigo-200 shadow-sm flex items-center justify-center text-[#15172B]">
              <span className="font-heading font-extrabold text-2xl tracking-wider">ORBITO</span>
            </div>
          </div>
        )}
      </div>

      <div role="group" aria-label="Explore ORBITO platform sections" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {MODULE_NODES.map(node => (
          <button
            key={node.id}
            type="button"
            aria-label={`Open ${node.name} section`}
            onClick={() => handleNodeClick(node)}
            className="min-w-0 rounded-lg border border-slate-200 bg-white p-2 flex items-center gap-2 text-left hover:border-indigo-200 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
          >
            <span className="w-8 h-8 rounded-md bg-indigo-50 text-[#4F46E5] border border-indigo-100 flex items-center justify-center shrink-0">
              {getNodeIcon(node.iconName)}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[11px] font-semibold text-[#15172B]">{node.name}</span>
              <span className="block truncate text-[9px] text-[#626B80]">{node.subtitle}</span>
            </span>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
};
