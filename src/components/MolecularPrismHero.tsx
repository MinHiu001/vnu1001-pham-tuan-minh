import {ArrowDown, ArrowRight, Sparkles} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {homeCopy, student, type RouteId} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp, easeOutCubic, lerp, pinProgress, range} from '../lib/math';
import {onFrame, scrollToElement} from '../lib/scroll';

/**
 * Pinned 3D Molecular Fluorescence Prism Hero (340svh).
 * Lab Fluorescence palette (#050914 obsidian + glowing Electric Cyan #22D3EE
 * & Bio-Emerald #10B981 + frosted blur glassmorphism cards).
 */

const STAGE_VH = 340;
type OpticalMode = 'molecule' | 'prism' | 'lattice';

interface AtomDef {
  pos: [number, number, number];
  kind: 'C' | 'N' | 'O' | 'H';
}

// Medicinal chemistry scaffold (quinazoline / kinase inhibitor core geometry)
const ATOMS: AtomDef[] = [
  {pos: [-1.45, 0.72, 0.08], kind: 'C'},
  {pos: [-0.42, 1.28, -0.05], kind: 'C'},
  {pos: [0.58, 0.68, 0.02], kind: 'C'},
  {pos: [0.56, -0.52, 0.08], kind: 'C'},
  {pos: [-0.46, -1.08, 0.05], kind: 'N'},
  {pos: [-1.46, -0.46, -0.02], kind: 'C'},
  {pos: [1.72, 0.96, -0.18], kind: 'N'},
  {pos: [2.36, -0.02, -0.12], kind: 'C'},
  {pos: [1.66, -0.96, 0.08], kind: 'N'},
  {pos: [-0.42, 2.32, -0.22], kind: 'O'},
  {pos: [-2.44, 1.26, 0.34], kind: 'O'},
  {pos: [-2.42, -1.04, -0.28], kind: 'H'},
  {pos: [-0.48, -2.14, 0.24], kind: 'C'},
  {pos: [3.46, -0.06, -0.28], kind: 'O'},
  {pos: [2.14, 1.98, -0.42], kind: 'H'},
  {pos: [2.04, -1.96, 0.32], kind: 'H'},
];

const BONDS: Array<[number, number, boolean]> = [
  [0, 1, true],
  [1, 2, false],
  [2, 3, true],
  [3, 4, false],
  [4, 5, true],
  [5, 0, false],
  [2, 6, false],
  [6, 7, true],
  [7, 8, false],
  [8, 3, false],
  [1, 9, true],
  [0, 10, false],
  [5, 11, false],
  [4, 12, false],
  [7, 13, true],
  [6, 14, false],
  [8, 15, false],
];

interface HeroProps {
  onNavigate: (next: RouteId) => void;
}

export function MolecularPrismHero({onNavigate}: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beat0Ref = useRef<HTMLDivElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const beat2Ref = useRef<HTMLDivElement>(null);
  const apronRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef<HTMLSpanElement>(null);
  const waveRef = useRef<HTMLSpanElement>(null);
  const stageBarRef = useRef<HTMLSpanElement>(null);

  const [mode, setMode] = useState<OpticalMode>('molecule');
  const modeRef = useRef<OpticalMode>(mode);
  modeRef.current = mode;

  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const pointer = {x: 0, y: 0, tx: 0, ty: 0};
    const hoverCapable = window.matchMedia('(hover: hover)').matches;
    const onMove = (e: PointerEvent) => {
      if (!hoverCapable || reducedRef.current) return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, {passive: true});

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let rootGroup: THREE.Group | null = null;
    let moleculeGroup: THREE.Group | null = null;
    let prismGroup: THREE.Group | null = null;
    let raysGroup: THREE.Group | null = null;
    let latticeMesh: THREE.LineSegments | null = null;
    let orbitalRings: THREE.Mesh[] = [];
    let ctx2d: CanvasRenderingContext2D | null = null;

    const syncSize = () => {
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (renderer && camera) {
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      } else {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
    };

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0.15, 11.2);

      // Fluorescence dark-lab studio lighting
      scene.add(new THREE.AmbientLight(0x88c8dc, 0.75));
      const key = new THREE.DirectionalLight(0x67e8f9, 2.2);
      key.position.set(5, 7, 6);
      scene.add(key);
      const emeraldRim = new THREE.DirectionalLight(0x10b981, 2.0);
      emeraldRim.position.set(-6, -4, 5);
      scene.add(emeraldRim);
      const backLight = new THREE.PointLight(0x22d3ee, 2.6, 20);
      backLight.position.set(0, 0, -4);
      scene.add(backLight);

      rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1) Fluorescent Pharmacophore Molecule
      moleculeGroup = new THREE.Group();
      rootGroup.add(moleculeGroup);

      const atomMaterials: Record<AtomDef['kind'], THREE.MeshPhysicalMaterial> = {
        C: new THREE.MeshPhysicalMaterial({
          color: 0x162b42,
          emissive: 0x082338,
          emissiveIntensity: 0.45,
          roughness: 0.22,
          metalness: 0.45,
          clearcoat: 0.85,
        }),
        N: new THREE.MeshPhysicalMaterial({
          color: 0x22d3ee,
          emissive: 0x0891b2,
          emissiveIntensity: 0.75,
          roughness: 0.14,
          metalness: 0.2,
          clearcoat: 1,
        }),
        O: new THREE.MeshPhysicalMaterial({
          color: 0x10b981,
          emissive: 0x059669,
          emissiveIntensity: 0.8,
          roughness: 0.14,
          metalness: 0.18,
          clearcoat: 1,
        }),
        H: new THREE.MeshPhysicalMaterial({
          color: 0xcffafe,
          emissive: 0x22d3ee,
          emissiveIntensity: 0.3,
          roughness: 0.25,
          metalness: 0.1,
        }),
      };

      const atomRadius: Record<AtomDef['kind'], number> = {
        C: 0.23,
        N: 0.26,
        O: 0.25,
        H: 0.14,
      };

      const sphereGeo = new THREE.SphereGeometry(1, 28, 28);
      ATOMS.forEach((a) => {
        const m = new THREE.Mesh(sphereGeo, atomMaterials[a.kind]);
        m.scale.setScalar(atomRadius[a.kind]);
        m.position.set(a.pos[0], a.pos[1], a.pos[2]);
        moleculeGroup!.add(m);
      });

      const bondMat = new THREE.MeshStandardMaterial({
        color: 0x3b6680,
        emissive: 0x0e334a,
        emissiveIntensity: 0.35,
        roughness: 0.32,
        metalness: 0.35,
      });
      const doubleBondMat = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x0891b2,
        emissiveIntensity: 0.65,
        roughness: 0.2,
        metalness: 0.3,
      });

      const addCylinderBond = (a: THREE.Vector3, b: THREE.Vector3, radius: number, mat: THREE.Material) => {
        const dir = new THREE.Vector3().subVectors(b, a);
        const len = dir.length();
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 12), mat);
        cyl.position.copy(a).addScaledVector(dir, 0.5);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        moleculeGroup!.add(cyl);
      };

      BONDS.forEach(([ia, ib, isDouble]) => {
        const pA = new THREE.Vector3(...ATOMS[ia].pos);
        const pB = new THREE.Vector3(...ATOMS[ib].pos);
        if (!isDouble) {
          addCylinderBond(pA, pB, 0.048, bondMat);
        } else {
          const dir = new THREE.Vector3().subVectors(pB, pA).normalize();
          const perp = new THREE.Vector3(0, 0, 1).cross(dir);
          if (perp.lengthSq() < 0.001) perp.set(0, 1, 0);
          perp.normalize().multiplyScalar(0.068);
          addCylinderBond(pA.clone().add(perp), pB.clone().add(perp), 0.036, doubleBondMat);
          addCylinderBond(pA.clone().sub(perp), pB.clone().sub(perp), 0.036, bondMat);
        }
      });

      // Glowing fluorescence electron orbital rings
      [
        {r: 2.75, tube: 0.014, rx: 0.4, ry: 0.2, color: 0x22d3ee, op: 0.42},
        {r: 3.35, tube: 0.012, rx: -0.55, ry: 0.7, color: 0x10b981, op: 0.36},
        {r: 3.9, tube: 0.009, rx: 0.9, ry: -0.35, color: 0x67e8f9, op: 0.25},
      ].forEach(({r, tube, rx, ry, color, op}) => {
        const torus = new THREE.Mesh(
          new THREE.TorusGeometry(r, tube, 10, 96),
          new THREE.MeshBasicMaterial({color, transparent: true, opacity: op}),
        );
        torus.rotation.set(rx, ry, 0);
        orbitalRings.push(torus);
        moleculeGroup!.add(torus);
      });

      // 2) Luminous Frosted Optical Prism
      prismGroup = new THREE.Group();
      rootGroup.add(prismGroup);

      const prismGeo = new THREE.CylinderGeometry(3.45, 3.45, 4.1, 3, 1);
      const prismGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x22d3ee,
        emissive: 0x06293d,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.1,
        roughness: 0.08,
        metalness: 0.05,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const prismSolid = new THREE.Mesh(prismGeo, prismGlassMat);
      prismSolid.rotation.z = Math.PI / 6;
      prismGroup.add(prismSolid);

      const prismEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(prismGeo),
        new THREE.LineBasicMaterial({color: 0x22d3ee, transparent: true, opacity: 0.65}),
      );
      prismEdges.rotation.z = Math.PI / 6;
      prismGroup.add(prismEdges);

      // 3) Fluorescent Refraction Rays (White -> Cyan / Bio-Emerald)
      raysGroup = new THREE.Group();
      rootGroup.add(raysGroup);

      const incidentGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-6.8, 0.95, 0),
        new THREE.Vector3(-1.85, 0.28, 0),
      ]);
      raysGroup.add(
        new THREE.Line(
          incidentGeo,
          new THREE.LineBasicMaterial({color: 0xeef7fb, transparent: true, opacity: 0.5}),
        ),
      );

      const rayOffsets = [-1.45, -0.75, -0.15, 0.45, 1.05, 1.65];
      rayOffsets.forEach((dy, idx) => {
        const g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-1.85, 0.28, 0),
          new THREE.Vector3(1.65, dy * 0.25, (idx - 2.5) * 0.15),
          new THREE.Vector3(6.8, dy * 1.45, (idx - 2.5) * 0.42),
        ]);
        const line = new THREE.Line(
          g,
          new THREE.LineBasicMaterial({
            color: idx % 2 === 0 ? 0x22d3ee : 0x10b981,
            transparent: true,
            opacity: 0.34 + idx * 0.06,
          }),
        );
        raysGroup!.add(line);
      });

      // 4) Digital Wireframe Lattice
      const latticeGeo = new THREE.IcosahedronGeometry(3.9, 1);
      latticeMesh = new THREE.LineSegments(
        new THREE.WireframeGeometry(latticeGeo),
        new THREE.LineBasicMaterial({
          color: 0x34d399,
          transparent: true,
          opacity: 0.1,
        }),
      );
      rootGroup.add(latticeMesh);
    } catch {
      renderer = null;
      ctx2d = canvas.getContext('2d');
    }

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    let lastP = -1;
    let lastMode: OpticalMode = modeRef.current;

    const draw2dFallback = (p: number, timeSec: number) => {
      if (!ctx2d) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = canvas.width / Math.max(1, w);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.clearRect(0, 0, w, h);

      const isDesktop = w >= 900;
      const cx = isDesktop ? lerp(w * 0.68, w * 0.52, p) : w * 0.5;
      const cy = isDesktop ? h * 0.52 : h * 0.42;
      const scale = Math.min(w, h) * (isDesktop ? 0.145 : 0.115);
      const rot = p * Math.PI * 1.45 + (reducedRef.current ? 0 : timeSec * 0.22);

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(rot * 0.35);
      const pr = scale * lerp(2.1, 2.75, range(p, 0.15, 0.65));
      ctx2d.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
        const x = Math.cos(a) * pr;
        const y = Math.sin(a) * pr;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(34, 211, 238, 0.08)';
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(34, 211, 238, 0.65)';
      ctx2d.lineWidth = 1.6;
      ctx2d.stroke();
      ctx2d.restore();

      const proj = ATOMS.map((a) => {
        const x1 = a.pos[0] * Math.cos(rot) - a.pos[2] * Math.sin(rot);
        const z1 = a.pos[0] * Math.sin(rot) + a.pos[2] * Math.cos(rot);
        const y1 = a.pos[1] * Math.cos(0.32) - z1 * Math.sin(0.32);
        return {x: cx + x1 * scale * 0.72, y: cy - y1 * scale * 0.72, kind: a.kind};
      });

      ctx2d.strokeStyle = 'rgba(34, 211, 238, 0.45)';
      ctx2d.lineWidth = 2;
      BONDS.forEach(([ia, ib]) => {
        ctx2d!.beginPath();
        ctx2d!.moveTo(proj[ia].x, proj[ia].y);
        ctx2d!.lineTo(proj[ib].x, proj[ib].y);
        ctx2d!.stroke();
      });

      proj.forEach((pt) => {
        ctx2d!.beginPath();
        ctx2d!.arc(pt.x, pt.y, pt.kind === 'H' ? 4 : 7.5, 0, Math.PI * 2);
        ctx2d!.fillStyle =
          pt.kind === 'C' ? '#1e3a52' : pt.kind === 'O' ? '#10b981' : '#22d3ee';
        ctx2d!.fill();
      });
    };

    const unsub = onFrame((time) => {
      const root = rootRef.current;
      if (!root) return;
      const {p, rect} = pinProgress(root);
      if (rect.bottom < -120) return;

      const tSec = time * 0.001;
      const currentMode = modeRef.current;
      pointer.x = lerp(pointer.x, pointer.tx, 0.06);
      pointer.y = lerp(pointer.y, pointer.ty, 0.06);

      if (renderer && scene && camera && rootGroup && moleculeGroup && prismGroup && raysGroup && latticeMesh) {
        const isDesktop = canvas.clientWidth >= 900;
        const drift = reducedRef.current ? 0 : tSec;

        const targetX = isDesktop ? lerp(2.15, 0.15, easeOutCubic(range(p, 0.08, 0.48))) : 0;
        const targetY = isDesktop ? lerp(0.05, 0.2, p) : lerp(0.95, 0.35, p);

        rootGroup.position.set(targetX + pointer.x * 0.18, targetY - pointer.y * 0.14, 0);

        const zoom = lerp(11.4, 8.9, easeOutCubic(range(p, 0.05, 0.55)));
        const liftOut = range(p, 0.82, 1);
        camera.position.set(pointer.x * 0.35, 0.15 + liftOut * 1.4, zoom + liftOut * 2.2);
        camera.lookAt(targetX * 0.42, targetY * 0.4, 0);

        moleculeGroup.rotation.y = p * Math.PI * 1.85 + drift * 0.24 + pointer.x * 0.25;
        moleculeGroup.rotation.x = 0.24 + Math.sin(p * Math.PI) * 0.42 + pointer.y * 0.16;
        const molScale =
          currentMode === 'molecule' ? 1.06 : currentMode === 'prism' ? 0.94 : 0.86;
        moleculeGroup.scale.setScalar(molScale * (isDesktop ? 1 : 0.78));

        const prismOpen = easeOutCubic(range(p, 0.12, 0.52));
        const prismBoost = currentMode === 'prism' ? 1.18 : 1;
        prismGroup.rotation.y = -p * Math.PI * 0.85 - drift * 0.12;
        prismGroup.rotation.x = lerp(0.28, 0.04, prismOpen);
        prismGroup.scale.setScalar(lerp(0.96, 1.24, prismOpen) * prismBoost * (isDesktop ? 1 : 0.76));

        const rayStrength =
          currentMode === 'prism'
            ? 1.25
            : lerp(0.55, 1.15, easeOutCubic(range(p, 0.16, 0.58)));
        raysGroup.scale.set(1, rayStrength, 1);
        raysGroup.rotation.z = lerp(-0.08, 0.12, p);

        const latticeAlpha =
          currentMode === 'lattice'
            ? 0.46
            : lerp(0.08, 0.38, easeOutCubic(range(p, 0.5, 0.82)));
        (latticeMesh.material as THREE.LineBasicMaterial).opacity = latticeAlpha;
        latticeMesh.rotation.y = -p * Math.PI * 0.6 + drift * 0.08;
        latticeMesh.rotation.x = p * 0.5;
        latticeMesh.scale.setScalar((isDesktop ? 1 : 0.76) * lerp(0.92, 1.14, range(p, 0.48, 0.85)));

        orbitalRings.forEach((ring, i) => {
          ring.rotation.z = drift * (0.18 + i * 0.08) * (i % 2 === 0 ? 1 : -1) + p * (1.2 + i * 0.5);
        });

        renderer.render(scene, camera);
      } else {
        draw2dFallback(p, tSec);
      }

      if (Math.abs(p - lastP) < 0.00005 && currentMode === lastMode) return;
      lastP = p;
      lastMode = currentMode;

      const b0Out = easeOutCubic(range(p, 0.12, 0.28));
      if (beat0Ref.current) {
        beat0Ref.current.style.opacity = String(1 - b0Out);
        beat0Ref.current.style.transform = `translate3d(0, ${-b0Out * 42}px, 0)`;
        beat0Ref.current.style.pointerEvents = b0Out > 0.6 ? 'none' : 'auto';
      }

      const b1In = easeOutCubic(range(p, 0.22, 0.36));
      const b1Out = easeOutCubic(range(p, 0.56, 0.68));
      const b1Vis = b1In * (1 - b1Out);
      if (beat1Ref.current) {
        beat1Ref.current.style.opacity = String(b1Vis);
        beat1Ref.current.style.transform = `translate3d(0, ${(1 - b1In) * 32 - b1Out * 34}px, 0)`;
        beat1Ref.current.style.pointerEvents = b1Vis > 0.35 ? 'auto' : 'none';
      }

      const b2In = easeOutCubic(range(p, 0.62, 0.76));
      const b2Out = easeOutCubic(range(p, 0.9, 1));
      const b2Vis = b2In * (1 - b2Out);
      if (beat2Ref.current) {
        beat2Ref.current.style.opacity = String(b2Vis);
        beat2Ref.current.style.transform = `translate3d(0, ${(1 - b2In) * 28 - b2Out * 28}px, 0)`;
        beat2Ref.current.style.pointerEvents = b2Vis > 0.35 ? 'auto' : 'none';
      }

      const apron = easeOutCubic(range(p, 0.88, 1));
      if (apronRef.current) {
        apronRef.current.style.transform = `translate3d(0, ${(1 - apron) * 100}%, 0)`;
      }

      const theta = lerp(14.2, 68.5, p);
      const lambda = lerp(488.0, 525.0, easeOutCubic(range(p, 0.15, 0.85)));
      if (angleRef.current) angleRef.current.textContent = `${theta.toFixed(1)}°`;
      if (waveRef.current) waveRef.current.textContent = `${lambda.toFixed(1)} nm`;
      if (stageBarRef.current) stageBarRef.current.style.transform = `scaleX(${clamp(p)})`;
    });

    return () => {
      unsub();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      renderer?.dispose();
    };
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      aria-label="Giới thiệu Hồ sơ học tập số Phạm Tuấn Minh"
      className="relative bg-obsidian"
      style={{height: `${STAGE_VH}svh`}}
    >
      <div className="fluor-backdrop lab-grid sticky top-0 h-screen-s overflow-hidden">
        {/* Soft Blurred Fluorescence Orbs behind glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-[34rem] rounded-full bg-cyan/18 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8rem] bottom-[-6rem] size-[36rem] rounded-full bg-emerald/16 blur-[140px]"
        />

        {/* 3D Procedural Fluorescence Molecule Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        />

        {/* Scientific HUD Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-20 bottom-4 sm:inset-x-6 lg:inset-x-10"
        >
          <div className="brackets absolute inset-0 text-cyan/30" />

          <div className="absolute top-3 left-3.5 hidden font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase sm:block">
            <p className="font-medium text-cyan">
              {student.courseCode} · {student.program}
            </p>
            <p className="mt-0.5 text-ink-2">MSV {student.studentId}</p>
          </div>

          <div className="absolute top-3 right-3.5 text-right font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase">
            <p>
              GÓC KHÚC XẠ <span ref={angleRef} className="tabular font-semibold text-cyan">14.2°</span>
            </p>
            <p className="mt-0.5 hidden sm:block">
              PHỔ HUỲNH QUANG λ <span ref={waveRef} className="tabular text-emerald-bright">488.0 nm</span>
            </p>
          </div>

          {/* Bottom-center progress bar (wide desktop) */}
          <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase xl:flex">
            <span>{student.coordinates}</span>
            <span className="relative h-px w-20 bg-hairline">
              <span
                ref={stageBarRef}
                className="absolute inset-0 origin-left bg-gradient-to-r from-cyan to-emerald"
                style={{transform: 'scaleX(0)'}}
              />
            </span>
          </div>

          {/* Bottom-right scroll cue */}
          <div className="absolute right-3.5 bottom-3 flex items-center gap-1.5 font-mono text-[0.65rem] tracking-[0.12em] text-cyan uppercase">
            <span className="hidden sm:inline">Cuộn để khúc xạ</span>
            <span className="sm:hidden">Cuộn</span>
            <ArrowDown className="size-3 animate-bounce motion-reduce:animate-none" />
          </div>
        </div>

        {/* Interactive Optical Mode Controls */}
        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-1.5 sm:left-9 lg:left-14">
          {(
            [
              {id: 'molecule', label: 'Phân tử'},
              {id: 'prism', label: 'Lăng kính'},
              {id: 'lattice', label: 'Lưới số'},
            ] as Array<{id: OpticalMode; label: string}>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              aria-pressed={mode === item.id}
              className={`rounded-full px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.08em] uppercase transition-all duration-200 sm:px-3 sm:text-[0.65rem] ${
                mode === item.id
                  ? 'neon-cta font-semibold'
                  : 'border border-hairline bg-obsidian/70 text-ink-2 backdrop-blur-md hover:border-cyan hover:text-cyan'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* BEAT 0: Opening Frosted Glass Hero Identity */}
        <div
          ref={beat0Ref}
          className="absolute inset-0 z-10 flex items-end pb-20 pt-24 md:items-center md:pb-12"
        >
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="glass-panel max-w-[39rem] rounded-[28px] p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 font-mono text-label text-cyan uppercase">
                <Sparkles className="size-3.5 text-emerald-bright" aria-hidden="true" />
                {student.portfolioLabel}
              </p>

              <h1 className="mt-3 font-display text-hero font-semibold text-ink">
                {student.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[0.78rem] tracking-[0.04em] text-ink-2">
                <span className="rounded-[6px] border border-cyan/45 bg-cyan-soft px-2.5 py-0.5 font-semibold text-cyan tabular">
                  MSV: {student.studentId}
                </span>
                <span className="font-medium text-emerald-bright">{student.program}</span>
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
                <span>{student.faculty}</span>
              </div>

              <p className="mt-5 max-w-[46ch] text-body text-ink-2">
                “{student.manifestoPrefix}
                <em className="serif-emphasis">{student.manifestoEmphasis}</em>
                {student.manifestoSuffix}”
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('bai-1')}
                  className="neon-cta inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-[0.75rem] font-semibold tracking-[0.12em] uppercase transition-all duration-200"
                >
                  Vào Bài 1
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToElement('#lo-trinh')}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-obsidian/55 px-5 py-3 font-mono text-[0.75rem] tracking-[0.12em] text-ink uppercase backdrop-blur-md transition-colors duration-200 hover:border-cyan hover:text-cyan"
                >
                  Xem 06 bài thực hành
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BEAT 1: Manifesto Statement in Frosted Neon Focus */}
        <div
          ref={beat1Ref}
          style={{opacity: 0, pointerEvents: 'none'}}
          className="absolute inset-0 z-10 flex items-center justify-center px-6 pt-24 pb-16 sm:px-10"
        >
          <div className="glass-accent max-w-[56rem] rounded-[30px] p-7 text-center sm:p-10 md:p-12">
            <p className="font-mono text-label text-cyan uppercase">
              TUYÊN NGÔN HÓA DƯỢC &amp; CÔNG NGHỆ SỐ · MSV {student.studentId}
            </p>
            <blockquote className="mt-5 font-display text-[clamp(1.45rem,3.3vw,2.75rem)] leading-[1.22] tracking-[-0.02em] text-ink">
              “{student.manifestoPrefix}
              <em className="serif-emphasis">{student.manifestoEmphasis}</em>
              {student.manifestoSuffix}”
            </blockquote>
            <p className="mt-6 font-mono text-[0.75rem] tracking-[0.1em] text-emerald-bright uppercase">
              {student.name} — {student.fullAffiliation}
            </p>
          </div>
        </div>

        {/* BEAT 2: Digital Reconstruction Summary Metrics */}
        <div
          ref={beat2Ref}
          style={{opacity: 0, pointerEvents: 'none'}}
          className="absolute inset-0 z-10 flex items-center justify-center px-5 pt-28 pb-16 sm:px-10"
        >
          <div className="w-full max-w-[66rem]">
            <p className="text-center font-mono text-[0.65rem] tracking-[0.14em] text-cyan uppercase sm:text-label">
              KIẾN TRÚC HỒ SƠ HỌC TẬP SỐ · {student.courseCode}
            </p>
            <div className="mt-3.5 grid gap-3 sm:mt-5 md:grid-cols-3 md:gap-4">
              {homeCopy.pillars.map((item) => (
                <div
                  key={item.code}
                  className="glass-panel rounded-[22px] p-4 md:rounded-[26px] md:p-6"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-label text-emerald-bright">{item.code}</span>
                    <span className="font-display text-[1.55rem] leading-none font-semibold text-cyan tabular md:text-[2rem]">
                      {item.metric}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[1.08rem] text-ink md:mt-4 md:text-[1.2rem]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink-2 md:mt-2 md:text-[0.9rem]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Apron handoff into Section 2 (#081022) */}
        <div
          ref={apronRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-obsidian-2"
          style={{transform: 'translate3d(0, 100%, 0)'}}
        />
      </div>
    </section>
  );
}
