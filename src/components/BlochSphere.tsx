import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { Vec3 } from '../quantum/gates';
import { rotateAroundAxis, type BlochCoords } from '../quantum/simulator';
import type { Translations } from '../i18n/translations';

export interface RotationAnimation {
  id: number;
  from: Vec3;
  to: Vec3;
  axis: Vec3;
  angle: number;
  color: string;
}

interface BlochSphereProps {
  coords: BlochCoords;
  animation: RotationAnimation | null;
  t: Translations;
}

const DEFAULT_YAW = 0.62; // radians
const DEFAULT_PITCH = 0.38; // radians
const CX = 200;
const CY = 195;
const RADIUS = 132;

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function projectPoint(
  [x, y, z]: Vec3,
  yaw: number,
  pitch: number
): { sx: number; sy: number; depth: number } {
  // Standard Bloch sphere convention:
  // +Z is up, +X points toward front-left, +Y points toward right
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  // Rotate around Z (yaw)
  const rx = -x * sinY + y * cosY;
  const ry = x * cosY + y * sinY;
  const rz = z;

  // Rotate around horizontal screen axis (pitch)
  const sy3 = rz * cosP - ry * sinP;
  const depth = rz * sinP + ry * cosP;

  // Gentle perspective projection
  const perspective = 4.2 / (4.2 - depth * 0.6);
  return {
    sx: CX + rx * RADIUS * perspective,
    sy: CY - sy3 * RADIUS * perspective,
    depth,
  };
}

function buildPolylinePath(points: Vec3[], yaw: number, pitch: number): string {
  if (points.length === 0) return '';
  return points
    .map((pt, i) => {
      const { sx, sy } = projectPoint(pt, yaw, pitch);
      return `${i === 0 ? 'M' : 'L'}${sx.toFixed(2)},${sy.toFixed(2)}`;
    })
    .join(' ');
}

function generateCirclePoints(
  plane: 'equator' | 'xz' | 'yz',
  steps = 72
): Vec3[] {
  const pts: Vec3[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    if (plane === 'equator') pts.push([Math.cos(a), Math.sin(a), 0]);
    if (plane === 'xz') pts.push([Math.cos(a), 0, Math.sin(a)]);
    if (plane === 'yz') pts.push([0, Math.cos(a), Math.sin(a)]);
  }
  return pts;
}

const EQUATOR_PTS = generateCirclePoints('equator');
const XZ_PTS = generateCirclePoints('xz');
const YZ_PTS = generateCirclePoints('yz');

export function BlochSphere({ coords, animation, t }: BlochSphereProps) {
  const [yaw, setYaw] = useState(DEFAULT_YAW);
  const [pitch, setPitch] = useState(DEFAULT_PITCH);
  const [displayVec, setDisplayVec] = useState<Vec3>([coords.x, coords.y, coords.z]);
  const [trail, setTrail] = useState<Vec3[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const lastAnimIdRef = useRef<number>(0);

  // Sync smoothly when a new rotation animation is triggered
  useEffect(() => {
    if (!animation) {
      setDisplayVec([coords.x, coords.y, coords.z]);
      setTrail([]);
      return;
    }

    if (animation.id === lastAnimIdRef.current) return;
    lastAnimIdRef.current = animation.id;

    const duration = 680;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const eased = easeInOutCubic(rawT);

      const currentAngle = animation.angle * eased;
      const vec = rotateAroundAxis(animation.from, animation.axis, currentAngle);
      setDisplayVec(vec);

      // Build geodesic arc trail from start to current angle
      const samples = 24;
      const arc: Vec3[] = [];
      for (let i = 0; i <= samples; i++) {
        const frac = (i / samples) * currentAngle;
        arc.push(rotateAroundAxis(animation.from, animation.axis, frac));
      }
      setTrail(arc);

      if (rawT < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayVec(animation.to);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [animation, coords.x, coords.y, coords.z]);

  // Keep in sync when coords reset directly without animation
  useEffect(() => {
    if (!animation) {
      setDisplayVec([coords.x, coords.y, coords.z]);
      setTrail([]);
    }
  }, [coords.x, coords.y, coords.z, animation]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, yaw, pitch };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setYaw(dragStartRef.current.yaw - dx * 0.009);
    setPitch(
      Math.max(-1.25, Math.min(1.25, dragStartRef.current.pitch + dy * 0.009))
    );
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleResetView = () => {
    setYaw(DEFAULT_YAW);
    setPitch(DEFAULT_PITCH);
  };

  // Projected elements
  const projectedOrigin = useMemo(() => projectPoint([0, 0, 0], yaw, pitch), [yaw, pitch]);
  const projectedTip = useMemo(() => projectPoint(displayVec, yaw, pitch), [displayVec, yaw, pitch]);
  const projectedShadow = useMemo(
    () => projectPoint([displayVec[0], displayVec[1], 0], yaw, pitch),
    [displayVec, yaw, pitch]
  );

  const axisEndpoints = useMemo(() => {
    const ext = 1.18;
    return [
      { label: '|0⟩', vec: [0, 0, ext] as Vec3, color: '#e9d5ff' },
      { label: '|1⟩', vec: [0, 0, -ext] as Vec3, color: '#c4b5fd' },
      { label: '|+⟩', vec: [ext, 0, 0] as Vec3, color: '#f0abfc' },
      { label: '|-⟩', vec: [-ext, 0, 0] as Vec3, color: '#94a3b8' },
      { label: '|+i⟩', vec: [0, ext, 0] as Vec3, color: '#c084fc' },
      { label: '|-i⟩', vec: [0, -ext, 0] as Vec3, color: '#94a3b8' },
    ].map((item) => ({
      ...item,
      ...projectPoint(item.vec, yaw, pitch),
    }));
  }, [yaw, pitch]);

  const equatorPath = useMemo(() => buildPolylinePath(EQUATOR_PTS, yaw, pitch), [yaw, pitch]);
  const xzPath = useMemo(() => buildPolylinePath(XZ_PTS, yaw, pitch), [yaw, pitch]);
  const yzPath = useMemo(() => buildPolylinePath(YZ_PTS, yaw, pitch), [yaw, pitch]);
  const trailPath = useMemo(() => buildPolylinePath(trail, yaw, pitch), [trail, yaw, pitch]);

  const axisLine = (a: Vec3, b: Vec3) => {
    const pa = projectPoint(a, yaw, pitch);
    const pb = projectPoint(b, yaw, pitch);
    return { x1: pa.sx, y1: pa.sy, x2: pb.sx, y2: pb.sy };
  };

  const zLine = axisLine([0, 0, -1], [0, 0, 1]);
  const xLine = axisLine([-1, 0, 0], [1, 0, 0]);
  const yLine = axisLine([0, -1, 0], [0, 1, 0]);

  const thetaDeg = ((coords.theta * 180) / Math.PI).toFixed(1);
  const phiDeg = ((coords.phi * 180) / Math.PI).toFixed(1);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-2 flex w-full items-center justify-between px-1">
        <span className="text-xs font-medium text-purple-200/80">{t.blochHint}</span>
        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex items-center gap-1 rounded-lg border border-purple-500/30 bg-purple-500/10 px-2.5 py-1 text-xs font-medium text-purple-200 transition hover:border-fuchsia-400/50 hover:bg-fuchsia-500/15"
        >
          <RotateCcw className="h-3 w-3" />
          {t.resetView}
        </button>
      </div>

      <div className="relative w-full max-w-[390px] select-none overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0d081a]/90 p-2 shadow-inner">
        <svg
          viewBox="0 0 400 390"
          className={`w-full h-auto touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={t.blochTitle}
        >
          <defs>
            <radialGradient id="blochSphereFill" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#4c1d95" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#090612" stopOpacity="0.45" />
            </radialGradient>
            <linearGradient id="stateVecGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0abfc" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <filter id="glowSoft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer sphere silhouette */}
          <circle
            cx={CX}
            cy={CY}
            r={RADIUS}
            fill="url(#blochSphereFill)"
            stroke="rgba(192, 132, 252, 0.38)"
            strokeWidth="1.5"
          />

          {/* Meridians and Equator */}
          <path d={xzPath} fill="none" stroke="rgba(148, 163, 184, 0.16)" strokeWidth="1" strokeDasharray="3 4" />
          <path d={yzPath} fill="none" stroke="rgba(148, 163, 184, 0.16)" strokeWidth="1" strokeDasharray="3 4" />
          <path d={equatorPath} fill="none" stroke="rgba(192, 132, 252, 0.4)" strokeWidth="1.25" strokeDasharray="5 4" />

          {/* Axes */}
          <line {...zLine} stroke="rgba(216, 180, 254, 0.42)" strokeWidth="1.2" />
          <line {...xLine} stroke="rgba(240, 171, 252, 0.32)" strokeWidth="1.1" />
          <line {...yLine} stroke="rgba(192, 132, 252, 0.32)" strokeWidth="1.1" />

          {/* Active rotation axis indicator during animation */}
          {animation && (
            (() => {
              const p1 = projectPoint(
                [-animation.axis[0] * 1.15, -animation.axis[1] * 1.15, -animation.axis[2] * 1.15],
                yaw,
                pitch
              );
              const p2 = projectPoint(
                [animation.axis[0] * 1.15, animation.axis[1] * 1.15, animation.axis[2] * 1.15],
                yaw,
                pitch
              );
              return (
                <line
                  x1={p1.sx}
                  y1={p1.sy}
                  x2={p2.sx}
                  y2={p2.sy}
                  stroke={animation.color}
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                />
              );
            })()
          )}

          {/* Geodesic rotation trail */}
          {trailPath && (
            <path
              d={trailPath}
              fill="none"
              stroke={animation?.color ?? '#d946ef'}
              strokeWidth="2.5"
              strokeOpacity="0.72"
              strokeLinecap="round"
              filter="url(#glowSoft)"
            />
          )}

          {/* Dashed drop line to equatorial plane */}
          <line
            x1={projectedOrigin.sx}
            y1={projectedOrigin.sy}
            x2={projectedShadow.sx}
            y2={projectedShadow.sy}
            stroke="rgba(217, 70, 239, 0.35)"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <line
            x1={projectedTip.sx}
            y1={projectedTip.sy}
            x2={projectedShadow.sx}
            y2={projectedShadow.sy}
            stroke="rgba(217, 70, 239, 0.35)"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <circle
            cx={projectedShadow.sx}
            cy={projectedShadow.sy}
            r="3"
            fill="rgba(217, 70, 239, 0.55)"
          />

          {/* Center origin dot */}
          <circle cx={projectedOrigin.sx} cy={projectedOrigin.sy} r="3" fill="#e9d5ff" fillOpacity="0.7" />

          {/* State vector arrow */}
          <line
            x1={projectedOrigin.sx}
            y1={projectedOrigin.sy}
            x2={projectedTip.sx}
            y2={projectedTip.sy}
            stroke="url(#stateVecGrad)"
            strokeWidth="3.8"
            strokeLinecap="round"
            filter="url(#glowSoft)"
          />
          <circle
            cx={projectedTip.sx}
            cy={projectedTip.sy}
            r="7.5"
            fill="#f0abfc"
            stroke="#581c87"
            strokeWidth="2"
            filter="url(#glowSoft)"
          />

          {/* Axis labels */}
          {axisEndpoints.map((pt) => (
            <text
              key={pt.label}
              x={pt.sx}
              y={pt.sy + 4}
              textAnchor="middle"
              fill={pt.color}
              fontSize="13"
              fontWeight="600"
              className="font-mono"
              style={{
                opacity: pt.depth < -0.5 ? 0.55 : 0.96,
              }}
            >
              {pt.label}
            </text>
          ))}
        </svg>

        {/* Live Bloch coordinates & angles pill bar */}
        <div className="mt-1 grid grid-cols-2 gap-2 border-t border-purple-500/15 pt-2.5 px-2 pb-1 text-[11px] font-mono">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-sans">
              {t.blochCoordsLabel}
            </span>
            <span className="text-purple-200">
              ({coords.x.toFixed(2)}, {coords.y.toFixed(2)}, {coords.z.toFixed(2)})
            </span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-sans">
              {t.anglesLabel}
            </span>
            <span className="text-fuchsia-200">
              θ={thetaDeg}° · φ={phiDeg}°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
