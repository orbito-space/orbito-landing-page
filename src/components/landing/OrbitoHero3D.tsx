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
  GraduationCap,
  Users,
  FileText,
  ChevronRight,
  X,
  ArrowRight
} from 'lucide-react';

// ─────────────────────────────────────────────────────
// Feature data — real ORBITO platform features
// ─────────────────────────────────────────────────────
export interface OrbitoFeature {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: 'Academics' | 'Campus' | 'Operations';
  /** Tailwind-v4 hsl token or raw hex used for 3-D node color */
  color: string;
  /** hex for category accent pill */
  accentColor: string;
  accentBg: string;
  orbitIndex: number;
  initialAngle: number;
  speed: number;
  radius: number;
  iconName: string;
  scrollTarget?: string;
}

const FEATURES: OrbitoFeature[] = [
  {
    id: 'academics',
    name: 'Courses & Materials',
    subtitle: 'Syllabus & Resources',
    description: 'Access subject syllabi, downloadable lecture notes, previous-year question papers, and faculty-shared resources — all in one organised library.',
    category: 'Academics',
    color: '#4F46E5',
    accentColor: '#4F46E5',
    accentBg: 'rgba(79,70,229,0.08)',
    orbitIndex: 0,
    initialAngle: 0.2,
    speed: 0.28,
    radius: 3.15,
    iconName: 'BookOpen',
    scrollTarget: 'academics',
  },
  {
    id: 'attendance',
    name: 'Attendance',
    subtitle: 'Real-time Radar',
    description: 'View your current attendance percentage across every subject, see threshold warnings, and run a what-if simulator before missing a class.',
    category: 'Academics',
    color: '#059669',
    accentColor: '#059669',
    accentBg: 'rgba(5,150,105,0.08)',
    orbitIndex: 0,
    initialAngle: Math.PI + 0.2,
    speed: 0.28,
    radius: 3.15,
    iconName: 'Activity',
    scrollTarget: 'academics',
  },
  {
    id: 'timetable',
    name: 'Timetable',
    subtitle: 'Class Schedule Matrix',
    description: 'Browse your weekly timetable slot-by-slot, receive live notifications for room changes, and plan study sessions around free periods.',
    category: 'Academics',
    color: '#0891B2',
    accentColor: '#0891B2',
    accentBg: 'rgba(8,145,178,0.08)',
    orbitIndex: 1,
    initialAngle: 0.9,
    speed: -0.22,
    radius: 3.95,
    iconName: 'Calendar',
    scrollTarget: 'academics',
  },
  {
    id: 'results',
    name: 'Marks & Results',
    subtitle: 'GPA & Grade Card',
    description: 'Check continuous evaluation scores, midterm results, and final grade cards. Visualise your GPA trend across semesters with analytics charts.',
    category: 'Academics',
    color: '#7C3AED',
    accentColor: '#7C3AED',
    accentBg: 'rgba(124,58,237,0.08)',
    orbitIndex: 1,
    initialAngle: Math.PI + 0.9,
    speed: -0.22,
    radius: 3.95,
    iconName: 'BarChart3',
    scrollTarget: 'academics',
  },
  {
    id: 'student-dashboard',
    name: 'Student Dashboard',
    subtitle: 'Your Academic Hub',
    description: 'A unified overview of your academic standing — today\'s classes, pending assignments, notices, and quick links to your most-used features.',
    category: 'Academics',
    color: '#D97706',
    accentColor: '#D97706',
    accentBg: 'rgba(217,119,6,0.08)',
    orbitIndex: 1,
    initialAngle: 2.6,
    speed: -0.22,
    radius: 3.95,
    iconName: 'GraduationCap',
    scrollTarget: 'academics',
  },
  {
    id: 'events',
    name: 'Events & Clubs',
    subtitle: 'Campus Life',
    description: 'Discover upcoming hackathons, fests, and club drives. Form teams, register with a QR badge, and track club memberships and leadership roles.',
    category: 'Campus',
    color: '#DB2777',
    accentColor: '#DB2777',
    accentBg: 'rgba(219,39,119,0.08)',
    orbitIndex: 2,
    initialAngle: 1.3,
    speed: 0.17,
    radius: 4.8,
    iconName: 'Sparkles',
    scrollTarget: 'campus',
  },
  {
    id: 'directory',
    name: 'Campus Directory',
    subtitle: 'Find Anyone, Anywhere',
    description: 'Search for faculty offices, HOD cabins, department desks, and student welfare counters using an interactive building map and smart search.',
    category: 'Campus',
    color: '#6366F1',
    accentColor: '#6366F1',
    accentBg: 'rgba(99,102,241,0.08)',
    orbitIndex: 2,
    initialAngle: Math.PI + 1.3,
    speed: 0.17,
    radius: 4.8,
    iconName: 'Building',
    scrollTarget: 'campus',
  },
  {
    id: 'requests',
    name: 'Student Requests',
    subtitle: 'Paperless Workflows',
    description: 'Submit and track bonafide certificates, section changes, mark appeals, and grievances through a transparent 5-stage approval pipeline.',
    category: 'Operations',
    color: '#475569',
    accentColor: '#475569',
    accentBg: 'rgba(71,85,105,0.08)',
    orbitIndex: 2,
    initialAngle: 3.0,
    speed: 0.17,
    radius: 4.8,
    iconName: 'Layers',
    scrollTarget: 'workflows',
  },
];

// Icon renderer — stable, never remounts
function FeatureIcon({ name, className = 'w-4 h-4' }: { name: string; className?: string }) {
  switch (name) {
    case 'BookOpen':     return <BookOpen className={className} />;
    case 'Activity':     return <Activity className={className} />;
    case 'Calendar':     return <Calendar className={className} />;
    case 'Sparkles':     return <Sparkles className={className} />;
    case 'Building':     return <Building className={className} />;
    case 'BarChart3':    return <BarChart3 className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'Layers':       return <Layers className={className} />;
    case 'Users':        return <Users className={className} />;
    case 'FileText':     return <FileText className={className} />;
    default:             return <ShieldCheck className={className} />;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// FeaturePanel — stable component, rendered outside the 3-D effect boundary
// ─────────────────────────────────────────────────────────────────────────────
interface FeaturePanelProps {
  feature: OrbitoFeature | null;
  onClose: () => void;
}

const FeaturePanel: React.FC<FeaturePanelProps> = ({ feature, onClose }) => {
  // Handle Escape key
  useEffect(() => {
    if (!feature) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [feature, onClose]);

  if (!feature) return null;

  const handleScrollTo = () => {
    if (feature.scrollTarget) {
      const el = document.getElementById(feature.scrollTarget);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="absolute bottom-4 left-1/2 z-30 pointer-events-auto"
      style={{ transform: 'translateX(-50%)', animation: 'orbitoFadeUp 0.22s cubic-bezier(0.16,1,0.3,1) forwards' }}
      role="dialog"
      aria-label={`${feature.name} feature details`}
    >
      <div
        className="relative flex items-start gap-3 px-4 py-3 rounded-2xl border"
        style={{
          minWidth: '290px',
          maxWidth: '340px',
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderColor: 'rgba(226,232,240,0.9)',
          boxShadow: '0 4px 24px rgba(15,23,42,0.10), 0 1px 4px rgba(15,23,42,0.06)',
        }}
      >
        {/* Icon */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
          style={{ background: feature.accentBg }}
        >
          <span style={{ color: feature.accentColor }}>
            <FeatureIcon name={feature.iconName} className="w-4.5 h-4.5" />
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[12.5px] font-bold text-[#0F172A] leading-tight truncate">
              {feature.name}
            </span>
            <span
              className="shrink-0 text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-md"
              style={{ color: feature.accentColor, background: feature.accentBg }}
            >
              {feature.category}
            </span>
          </div>
          <p className="text-[11px] text-[#475569] leading-snug">
            {feature.description}
          </p>
          {feature.scrollTarget && (
            <button
              onClick={handleScrollTo}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold"
              style={{ color: feature.accentColor }}
              aria-label={`Explore ${feature.name}`}
            >
              Explore feature <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-2.5 right-2.5 p-0.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close feature panel"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// NodeChip — screen-space tag overlaid on the 3-D canvas
// ─────────────────────────────────────────────────────────────────────────────
interface NodeChipProps {
  feature: OrbitoFeature;
  pos: { x: number; y: number; visible: boolean; depth: number };
  isSelected: boolean;
  onSelect: (f: OrbitoFeature) => void;
}

const NodeChip: React.FC<NodeChipProps> = ({ feature, pos, isSelected, onSelect }) => {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={`${feature.name}: ${feature.subtitle}`}
      onClick={() => onSelect(feature)}
      style={{
        // Use absolute pixel positioning (not transform-based) to avoid interfering
        // with the parent container; left/top anchored with a -50%/-50% offset via CSS.
        position: 'absolute',
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
        // Note: NO transition on position — position updates come from rAF, so
        // CSS transition would lag. Opacity transition only.
        opacity: isSelected ? 1 : pos.depth > 0 ? 0.95 : 0.6,
        transition: 'opacity 0.2s ease, box-shadow 0.2s ease',
        zIndex: isSelected ? 30 : 20,
        cursor: 'pointer',
        // Reset default button styles
        background: 'none',
        border: 'none',
        padding: 0,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 10px 5px 7px',
          borderRadius: '999px',
          background: isSelected
            ? 'rgba(255,255,255,0.98)'
            : 'rgba(255,255,255,0.90)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: isSelected
            ? `1.5px solid ${feature.accentColor}`
            : '1.5px solid rgba(226,232,240,0.85)',
          boxShadow: isSelected
            ? `0 0 0 3px ${feature.accentColor}22, 0 2px 8px rgba(15,23,42,0.10)`
            : '0 1px 4px rgba(15,23,42,0.07)',
          transition: 'background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease',
        }}
      >
        {/* Color dot */}
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: feature.color,
            flexShrink: 0,
            display: 'block',
          }}
        />
        {/* Label */}
        <span
          style={{
            fontSize: '10.5px',
            fontWeight: 700,
            color: isSelected ? feature.accentColor : '#1E293B',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            letterSpacing: '-0.01em',
            transition: 'color 0.18s ease',
          }}
        >
          {feature.name}
        </span>
        <ChevronRight
          style={{
            width: '10px',
            height: '10px',
            color: isSelected ? feature.accentColor : '#94A3B8',
            flexShrink: 0,
            transition: 'color 0.18s ease, transform 0.18s ease',
            transform: isSelected ? 'translateX(1px)' : 'none',
          }}
        />
      </div>
    </button>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Main OrbitoHero3D component
// ─────────────────────────────────────────────────────────────────────────────
export const OrbitoHero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());

  // Screen-space positions of 3-D nodes, updated every rAF
  const [nodeScreenPositions, setNodeScreenPositions] = useState<
    Record<string, { x: number; y: number; visible: boolean; depth: number }>
  >({});

  // selectedFeature drives the info panel — completely independent of animation
  const [selectedFeature, setSelectedFeature] = useState<OrbitoFeature | null>(null);

  // ── The KEY fix: animation reads hover state through a ref, never via deps ──
  // This ref is mutated synchronously; the useEffect doesn't need to re-run.
  const selectedIdRef = useRef<string | null>(null);

  const handleSelectFeature = useCallback((f: OrbitoFeature) => {
    setSelectedFeature(prev => (prev?.id === f.id ? null : f));
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedFeature(null);
  }, []);

  // Keep ref in sync with state — no effect deps needed
  selectedIdRef.current = selectedFeature?.id ?? null;

  // ── Three.js scene setup ──────────────────────────────────────────────────
  // IMPORTANT: this effect has NO dependency on selectedFeature / hoveredNode.
  // All hover-driven 3-D visual effects (node scale) read from selectedIdRef.
  useEffect(() => {
    if (!webglSupported) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // ── Scene & Camera ──────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    let width  = container.clientWidth  || 520;
    let height = container.clientHeight || 520;

    const camera = new THREE.PerspectiveCamera(isMobile ? 42 : 36, width / height, 0.1, 100);
    camera.position.set(0, 0.5, isMobile ? 12.8 : 10.9);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // ── Lighting ────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.6);
    rimLight.position.set(-6, -4, -4);
    scene.add(rimLight);

    const corePoint = new THREE.PointLight(0x4f46e5, 4.5, 12);
    corePoint.position.set(0, 0, 0);
    scene.add(corePoint);

    const fillPoint = new THREE.PointLight(0x06b6d4, 2.5, 14);
    fillPoint.position.set(4, -3, 3);
    scene.add(fillPoint);

    // ── Root group ─────────────────────────────────────────────────────────
    const orbitoSystem = new THREE.Group();
    orbitoSystem.scale.set(0.05, 0.05, 0.05);
    scene.add(orbitoSystem);

    // ── Central core ────────────────────────────────────────────────────────
    const coreGroup = new THREE.Group();
    orbitoSystem.add(coreGroup);

    // Outer glass shell
    const outerGeo = new THREE.SphereGeometry(1.5, 48, 48);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      metalness: 0.04,
      roughness: 0.06,
      transmission: 0.88,
      thickness: 1.4,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.96,
    });
    coreGroup.add(new THREE.Mesh(outerGeo, outerMat));

    // Inner emissive core — muted indigo (not neon)
    const innerGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x4f46e5),
      emissive: new THREE.Color(0x4338ca),
      emissiveIntensity: 0.95,
      roughness: 0.3,
      metalness: 0.12,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerSphere);

    // Lattice overlay
    const latticeGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    coreGroup.add(latticeMesh);

    // Equatorial ring
    const eqGeo = new THREE.TorusGeometry(1.32, 0.018, 16, 64);
    const eqMat = new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.55 });
    const eqRing = new THREE.Mesh(eqGeo, eqMat);
    eqRing.rotation.x = Math.PI / 2;
    coreGroup.add(eqRing);

    // ── Orbital rings ────────────────────────────────────────────────────────
    const ringConfigs = [
      { radius: 3.15, tiltX: Math.PI * 0.36, tiltZ: Math.PI * 0.14, color: 0x6366f1, opacity: 0.40 },
      { radius: 3.95, tiltX: -Math.PI * 0.32, tiltZ: Math.PI * 0.28, color: 0x818cf8, opacity: 0.35 },
      { radius: 4.80, tiltX: Math.PI * 0.22, tiltZ: -Math.PI * 0.34, color: 0x94a3b8, opacity: 0.28 },
    ];

    const ringGroups: THREE.Group[] = [];

    ringConfigs.forEach(rc => {
      const rg = new THREE.Group();
      rg.rotation.x = rc.tiltX;
      rg.rotation.z = rc.tiltZ;

      const ringGeo = new THREE.TorusGeometry(rc.radius, 0.016, 16, 128);
      const ringMat = new THREE.MeshBasicMaterial({ color: rc.color, transparent: true, opacity: rc.opacity });
      rg.add(new THREE.Mesh(ringGeo, ringMat));

      // Soft glow envelope
      const glowGeo = new THREE.TorusGeometry(rc.radius, 0.042, 8, 96);
      const glowMat = new THREE.MeshBasicMaterial({ color: rc.color, transparent: true, opacity: rc.opacity * 0.25 });
      rg.add(new THREE.Mesh(glowGeo, glowMat));

      orbitoSystem.add(rg);
      ringGroups.push(rg);
    });

    // ── Module nodes ─────────────────────────────────────────────────────────
    interface NodeState {
      group: THREE.Group;
      haloMat: THREE.MeshBasicMaterial;
      config: OrbitoFeature;
      angle: number;
    }

    const nodeStates: NodeState[] = [];
    // Pre-allocated reusable Vector3 to avoid per-frame GC pressure
    const _scaleVec = new THREE.Vector3();
    const _worldPos = new THREE.Vector3();

    FEATURES.forEach(cfg => {
      const nodeGroup = new THREE.Group();

      // Halo
      const haloGeo = new THREE.SphereGeometry(0.24, 16, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cfg.color),
        transparent: true,
        opacity: 0.3,
      });
      nodeGroup.add(new THREE.Mesh(haloGeo, haloMat));

      // Inner solid node
      const sphereGeo = new THREE.SphereGeometry(0.13, 16, 16);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.color),
        emissive: new THREE.Color(cfg.color),
        emissiveIntensity: 0.65,
        roughness: 0.3,
        metalness: 0.1,
      });
      nodeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

      // Micro satellite ring
      const microGeo = new THREE.TorusGeometry(0.26, 0.01, 8, 32);
      const microMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cfg.color),
        transparent: true,
        opacity: 0.55,
      });
      const microRing = new THREE.Mesh(microGeo, microMat);
      microRing.rotation.x = Math.PI / 3;
      nodeGroup.add(microRing);

      ringGroups[cfg.orbitIndex].add(nodeGroup);

      nodeStates.push({
        group: nodeGroup,
        haloMat,
        config: cfg,
        angle: cfg.initialAngle,
      });
    });

    // ── Particles ────────────────────────────────────────────────────────────
    const pCount = prefersReducedMotion ? 20 : isMobile ? 40 : 100;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const palette = [
      new THREE.Color('#6366f1'),
      new THREE.Color('#818cf8'),
      new THREE.Color('#94a3b8'),
      new THREE.Color('#c7d2fe'),
    ];
    for (let i = 0; i < pCount; i++) {
      const r = 2.2 + Math.random() * 4.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPos[i * 3]     = r * Math.cos(theta) * Math.cos(phi);
      pPos[i * 3 + 1] = r * Math.sin(phi);
      pPos[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);
      const c = palette[Math.floor(Math.random() * palette.length)];
      pCol[i * 3] = c.r; pCol[i * 3 + 1] = c.g; pCol[i * 3 + 2] = c.b;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    orbitoSystem.add(particles);

    // ── Parallax mouse tracking ───────────────────────────────────────────────
    let targetRotX = 0;
    let targetRotY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = x * 0.3;
      targetRotX = -y * 0.24;
    };
    const onPointerLeave = () => { targetRotX = 0; targetRotY = 0; };

    container.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('mouseleave', onPointerLeave, { passive: true });

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      if (!container || !renderer) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    // ── Animation loop ────────────────────────────────────────────────────────
    let animId: number;
    const clock = new THREE.Clock();
    let currentScale = 0.05;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Entrance scale
      if (currentScale < 0.999) {
        currentScale = THREE.MathUtils.lerp(currentScale, 1.0, 0.045);
        orbitoSystem.scale.set(currentScale, currentScale, currentScale);
      }

      if (!prefersReducedMotion) {
        coreGroup.rotation.y += delta * 0.22;
        coreGroup.rotation.x = Math.sin(elapsed * 0.38) * 0.055;
        latticeMesh.rotation.y -= delta * 0.28;

        const pulse = 1.0 + Math.sin(elapsed * 1.7) * 0.04;
        innerSphere.scale.set(pulse, pulse, pulse);

        ringGroups[0].rotation.y += delta * 0.07;
        ringGroups[1].rotation.y -= delta * 0.055;
        ringGroups[2].rotation.y += delta * 0.042;

        // Read selected id from ref — NO state dependency, NO re-run of this effect
        const selId = selectedIdRef.current;

        nodeStates.forEach(item => {
          item.angle += delta * item.config.speed;
          const r = item.config.radius;
          item.group.position.x = Math.cos(item.angle) * r;
          item.group.position.y = Math.sin(item.angle) * r;
          item.group.position.z = Math.sin(elapsed * 2.2 + item.config.initialAngle) * 0.12;
          item.group.rotation.z += delta * 0.7;

          // Scale up node if it's selected — using pre-allocated vector
          const isSelected = selId === item.config.id;
          const targetSc = isSelected ? 1.5 : 1.0;
          _scaleVec.set(targetSc, targetSc, targetSc);
          item.group.scale.lerp(_scaleVec, 0.1);

          // Boost halo opacity for selected node
          item.haloMat.opacity = THREE.MathUtils.lerp(
            item.haloMat.opacity,
            isSelected ? 0.65 : 0.30,
            0.1
          );
        });

        particles.rotation.y += delta * 0.013;
        particles.rotation.x = Math.cos(elapsed * 0.12) * 0.035;

        orbitoSystem.rotation.y += (targetRotY - orbitoSystem.rotation.y) * 0.065;
        orbitoSystem.rotation.x += (targetRotX - orbitoSystem.rotation.x) * 0.065;
      }

      renderer.render(scene, camera);

      // Project 3-D positions → 2-D screen coordinates for chip overlay
      const newMap: Record<string, { x: number; y: number; visible: boolean; depth: number }> = {};
      nodeStates.forEach(item => {
        item.group.getWorldPosition(_worldPos);
        const depth = _worldPos.z;
        _worldPos.project(camera);
        newMap[item.config.id] = {
          x: ((_worldPos.x + 1) * width) / 2,
          y: ((-_worldPos.y + 1) * height) / 2,
          visible: _worldPos.z < 1.0,
          depth,
        };
      });
      setNodeScreenPositions(newMap);
    };

    animate();

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId);
      resizeObs.disconnect();
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mouseleave', onPointerLeave);
      renderer.dispose();
      // Geometries & materials
      outerGeo.dispose(); outerMat.dispose();
      innerGeo.dispose(); innerMat.dispose();
      latticeGeo.dispose(); latticeMat.dispose();
      eqGeo.dispose(); eqMat.dispose();
      pGeo.dispose(); pMat.dispose();
    };
    // ─────────────────────────────────────────────────────────────────────────
    // CRITICAL: webglSupported is the only real dep here.
    // selectedFeature / hoveredNode are intentionally NOT in this array.
    // The animation loop reads selected state through selectedIdRef (a ref),
    // so it never needs to restart when hover/selection changes.
    // ─────────────────────────────────────────────────────────────────────────
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webglSupported]);

  // Visible chips, memoised so we don't recompute on every rAF tick
  const visibleChips = useMemo(() => {
    return FEATURES.map(f => {
      const pos = nodeScreenPositions[f.id];
      return { feature: f, pos };
    }).filter(item => item.pos?.visible);
  }, [nodeScreenPositions]);

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none"
      style={{ height: 'clamp(420px, 52vw, 580px)', overflow: 'visible' }}
    >
      {webglSupported ? (
        <>
          {/* Three.js canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ cursor: 'default', outline: 'none' }}
            aria-label="Interactive 3D visualisation of the ORBITO university platform modules"
          />

          {/* Central brand badge — stable, pointer-events-none so it never intercepts mouse */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
            aria-hidden="true"
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(255,255,255,0.95)',
                boxShadow: '0 1px 4px rgba(15,23,42,0.08)',
                transform: 'translateY(-2px)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: '#4F46E5', flexShrink: 0 }}
              />
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  color: '#0F172A',
                }}
              >
                ORBITO
              </span>
            </div>
            <span
              style={{
                fontSize: '9px',
                fontWeight: 700,
                color: '#4F46E5',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginTop: '3px',
                opacity: 0.85,
              }}
            >
              CAMPUS OS
            </span>
          </div>

          {/* Screen-space node chips overlay */}
          <div
            className="absolute inset-0"
            style={{ pointerEvents: 'none', overflow: 'hidden' }}
            aria-label="Feature navigation"
          >
            {visibleChips.map(({ feature, pos }) => (
              <NodeChip
                key={feature.id}
                feature={feature}
                pos={pos}
                isSelected={selectedFeature?.id === feature.id}
                onSelect={handleSelectFeature}
              />
            ))}
          </div>

          {/* Feature info panel — rendered OUTSIDE the overflow:hidden chips container */}
          <FeaturePanel feature={selectedFeature} onClose={handleClosePanel} />
        </>
      ) : (
        /* CSS fallback when WebGL is unavailable */
        <div className="relative w-80 h-80 flex items-center justify-center mx-auto">
          <div
            className="w-44 h-44 rounded-full flex items-center justify-center text-white border-4 border-white/60"
            style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              boxShadow: '0 0 50px rgba(79,70,229,0.3)',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: '22px',
                letterSpacing: '0.08em',
              }}
            >
              ORBITO
            </span>
          </div>
          <div className="absolute w-72 h-72 rounded-full border border-indigo-400/30 border-dashed animate-spin-slow" />
          <div className="absolute w-88 h-88 rounded-full border border-slate-300/25 animate-spin-reverse" />
          {/* Static feature pills in fallback */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-wrap gap-1.5 justify-center max-w-xs">
            {FEATURES.slice(0, 4).map(f => (
              <a
                key={f.id}
                href={`#${f.scrollTarget ?? 'academics'}`}
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(226,232,240,0.8)',
                  color: '#1E293B',
                  textDecoration: 'none',
                }}
              >
                {f.name}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Keyframe for panel entrance — injected as inline style so we don't need a global CSS change */}
      <style>{`
        @keyframes orbitoFadeUp {
          from { opacity: 0; transform: translateX(-50%) translateY(8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
};
