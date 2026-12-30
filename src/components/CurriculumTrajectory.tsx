import {ArrowRight} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {homeCopy, lessons, totalPdfPages, type RouteId} from '../content';
import {clamp, easeOutCubic, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';

/**
 * Scrolltide Drawn Path pattern in Lab Fluorescence Neon style.
 * Six hexagonal molecular stations connected by a glowing cyan-emerald curve
 * inked directly by scroll progress.
 */

const SECTION_VH = 340;
const WINDOW = [0.06, 0.92] as const;

const NODES = [
  {x: 110, y: 270, code: '01', label: 'Tệp & thư mục'},
  {x: 310, y: 120, code: '02', label: 'Hoá dược CADD'},
  {x: 520, y: 280, code: '03', label: 'Prompt Hóa học'},
  {x: 725, y: 118, code: '04', label: 'Trello & Docs'},
  {x: 925, y: 276, code: '05', label: 'Sáng tạo 3 AI'},
  {x: 1100, y: 138, code: '06', label: 'Khung T.R.U.S.T.+'},
];

const LEGS = [
  `M 60 270 L ${NODES[0].x} ${NODES[0].y} C 165 270, 210 120, ${NODES[1].x} ${NODES[1].y}`,
  `M ${NODES[1].x} ${NODES[1].y} C 395 120, 435 280, ${NODES[2].x} ${NODES[2].y}`,
  `M ${NODES[2].x} ${NODES[2].y} C 600 280, 645 118, ${NODES[3].x} ${NODES[3].y}`,
  `M ${NODES[3].x} ${NODES[3].y} C 805 118, 845 276, ${NODES[4].x} ${NODES[4].y}`,
  `M ${NODES[4].x} ${NODES[4].y} C 998 276, 1028 138, ${NODES[5].x} ${NODES[5].y}`,
  `M ${NODES[5].x} ${NODES[5].y} Q 1142 138, 1168 190`,
];

const FIRST_PAGES = lessons[0].pdf.pageCount;

export function CurriculumTrajectory({onNavigate}: {onNavigate: (next: RouteId) => void}) {
  const rootRef = useRef<HTMLElement>(null);
  const legRefs = useRef<SVGPathElement[]>([]);
  const riderRef = useRef<SVGGElement>(null);
  const pagesRef = useRef<HTMLSpanElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let lastP = -1;
    let current = 0;

    return onFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const u = range(p, ...WINDOW) * LEGS.length;
      const s = clamp(Math.floor(u), 0, lessons.length - 1);
      if (s !== current) {
        current = s;
        setActiveIdx(s);
      }

      legRefs.current.forEach((path, i) => {
        if (!path) return;
        const k = easeOutCubic(clamp(u - i));
        path.style.strokeDashoffset = String(1 - k);
        if (i === s && riderRef.current) {
          const pt = path.getPointAtLength(path.getTotalLength() * k);
          riderRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        }
      });

      if (pagesRef.current) {
        const progressPages = Math.round(easeOutCubic(range(p, ...WINDOW)) * totalPdfPages);
        pagesRef.current.textContent = String(Math.max(FIRST_PAGES, progressPages));
      }
    });
  }, []);

  const currentLesson = lessons[activeIdx];

  return (
    <section
      ref={rootRef}
      id="lo-trinh"
      aria-labelledby="trajectory-title"
      className="relative bg-obsidian-2"
      style={{height: `${SECTION_VH}svh`}}
    >
      <div className="lab-grid sticky top-0 flex h-screen-s flex-col overflow-hidden bg-obsidian-2 px-4 pt-20 pb-6 sm:px-6 lg:px-10 lg:pt-24">
        {/* Ambient blurred fluorescent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-cyan/10 blur-[130px]"
        />

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-label text-cyan uppercase">{homeCopy.trajectoryEyebrow}</p>
            <h2 id="trajectory-title" className="mt-2.5 max-w-[26ch] font-display text-display text-ink">
              {homeCopy.trajectoryHeading}
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono text-label text-muted uppercase" aria-live="off">
            <span>
              Chặng <strong className="tabular text-cyan">0{activeIdx + 1}</strong> / 06
            </span>
            <span>
              Báo cáo gốc{' '}
              <strong ref={pagesRef} className="tabular text-emerald-bright">
                {FIRST_PAGES}
              </strong>{' '}
              / {totalPdfPages} trang
            </span>
          </div>
        </div>

        {/* SVG Neon Drawn Pathway */}
        <div className="relative mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 items-center">
          <svg
            viewBox="0 0 1220 390"
            className="h-auto max-h-full w-full"
            role="img"
            aria-label="Lộ trình quang phổ sáu bài thực hành VNU1001"
          >
            <defs>
              <linearGradient id="neon-path-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
              <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {LEGS.map((d, i) => (
              <path
                key={`ghost-${i}`}
                d={d}
                fill="none"
                stroke="#67e8f9"
                strokeOpacity="0.16"
                strokeWidth="2"
                strokeDasharray="4 7"
              />
            ))}

            {LEGS.map((d, i) => (
              <path
                key={`leg-${i}`}
                ref={(el) => {
                  if (el) legRefs.current[i] = el;
                }}
                d={d}
                pathLength={1}
                fill="none"
                stroke="url(#neon-path-grad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="1 1"
                strokeDashoffset="1"
                filter="url(#neon-glow)"
              />
            ))}

            {NODES.map((node, i) => {
              const reached = i <= activeIdx;
              const isCurrent = i === activeIdx;
              return (
                <g
                  key={node.code}
                  transform={`translate(${node.x} ${node.y})`}
                  className="cursor-pointer"
                  onClick={() => onNavigate(lessons[i].id)}
                >
                  {isCurrent && (
                    <circle r="36" fill="#22d3ee" fillOpacity="0.16" filter="url(#neon-glow)" />
                  )}
                  <polygon
                    points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12"
                    fill={isCurrent ? '#22d3ee' : reached ? '#0d2e3d' : '#0b162a'}
                    stroke={isCurrent ? '#67e8f9' : reached ? '#10b981' : '#32526a'}
                    strokeWidth={isCurrent ? '2.4' : '1.5'}
                  />
                  <text
                    y="4.5"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="12"
                    fontWeight="600"
                    fill={isCurrent ? '#041019' : reached ? '#67e8f9' : '#7d9ab0'}
                  >
                    {node.code}
                  </text>
                  <text
                    y={i % 2 === 0 ? 44 : -34}
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="11.5"
                    fill={isCurrent ? '#eef7fb' : '#8aa6bb'}
                    fontWeight={isCurrent ? '600' : '400'}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            <g ref={riderRef} transform={`translate(${NODES[0].x} ${NODES[0].y})`}>
              <circle r="13" fill="#22d3ee" opacity="0.28" filter="url(#neon-glow)" />
              <circle r="5" fill="#eef7fb" />
            </g>
          </svg>
        </div>

        {/* Active Station Frosted Readout Bar */}
        <div className="glass-card relative mx-auto grid w-full max-w-[1440px] gap-4 rounded-[22px] p-4 sm:px-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8">
          <div className="flex items-center gap-3">
            <span className="rounded-[6px] border border-cyan/45 bg-cyan-soft px-2.5 py-1 font-mono text-label text-cyan uppercase">
              {currentLesson.code}
            </span>
            <span className="font-mono text-label text-muted uppercase">
              {currentLesson.metricBadge}
            </span>
          </div>

          <div key={activeIdx} className="animate-[leg-in_0.45s_cubic-bezier(0.16,1,0.3,1)]" aria-live="polite">
            <h3 className="font-display text-[1.15rem] font-semibold text-ink md:text-[1.35rem]">
              Bài {currentLesson.number}: {currentLesson.title}
            </h3>
            <p className="mt-1 text-[0.9rem] text-ink-2">{currentLesson.question}</p>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <div className="flex gap-1.5" aria-hidden="true">
              {lessons.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-6 rounded-full transition-colors duration-300 ${
                    i <= activeIdx ? 'bg-cyan shadow-[0_0_10px_#22d3ee]' : 'bg-hairline'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate(currentLesson.id)}
              className="neon-cta inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[0.72rem] font-semibold tracking-[0.1em] uppercase transition-all"
            >
              Mở Bài {currentLesson.number}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
