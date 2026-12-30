import {ArrowUpRight} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {homeCopy, lessons, synthesis, type RouteId} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {ScientificPlate} from './ScientificPlates';

const SECTION_VH = 360;

interface ReelItem {
  id: Exclude<RouteId, 'home'>;
  tag: string;
  title: string;
  body: string;
}

const REEL_ITEMS: ReelItem[] = [
  ...lessons.map((l) => ({
    id: l.id,
    tag: `${l.code} · ${l.pdf.pageCount} TRANG`,
    title: l.shortTitle,
    body: l.question,
  })),
  {
    id: 'tong-ket',
    tag: 'TỔNG KẾT · 5 NĂNG LỰC',
    title: synthesis.title,
    body: 'Hệ thống 5 nhóm năng lực số, bài học tâm đắc, khó khăn thực tế và kế hoạch áp dụng tại HUS Chemistry Club.',
  },
];

export function PracticeReel({onNavigate}: {onNavigate: (next: RouteId) => void}) {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<HTMLLIElement[]>([]);
  const plateRefs = useRef<HTMLDivElement[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    let lastP = -1;

    return onFrame(() => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) return;
      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const vw = window.innerWidth;
      const k = range(p, 0.04, 0.96);
      const travel = Math.max(0, track.offsetLeft + track.scrollWidth - vw * 0.92);
      track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

      const rects = cardRefs.current.map((card) => (card ? card.getBoundingClientRect() : null));
      let nearest = 0;
      let best = Infinity;

      rects.forEach((r, i) => {
        const card = cardRefs.current[i];
        const plate = plateRefs.current[i];
        if (!r || !card) return;
        const off = (r.left + r.width / 2 - vw * 0.62) / vw;
        const a = clamp(Math.abs(off) * 1.45);
        card.style.opacity = String(1 - a * 0.45);
        card.style.transform = `scale(${1 - a * 0.06})`;
        if (plate && !reducedRef.current) {
          plate.style.transform = `translate3d(${off * -36}px, 0, 0) scale(1.08)`;
        }
        if (Math.abs(off) < best) {
          best = Math.abs(off);
          nearest = i;
        }
      });

      if (barRef.current) barRef.current.style.transform = `scaleX(${k})`;
      if (countRef.current) countRef.current.textContent = `0${nearest + 1}`;
    });
  }, []);

  return (
    <section
      ref={rootRef}
      id="danh-muc-cuon"
      aria-labelledby="reel-title"
      className="relative bg-obsidian"
      style={{height: `${SECTION_VH}svh`}}
    >
      <div className="fluor-backdrop sticky top-0 flex h-screen-s flex-col justify-center overflow-hidden pt-16 md:flex-row md:items-center md:justify-start md:pt-0">
        <div className="relative z-20 shrink-0 px-4 sm:px-6 md:flex md:h-full md:w-[32vw] md:flex-col md:justify-center md:bg-gradient-to-r md:from-obsidian md:via-obsidian md:via-85% md:to-obsidian/0 md:pr-12 md:pl-[5vw]">
          <p className="font-mono text-label text-cyan uppercase">{homeCopy.reelEyebrow}</p>
          <h2 id="reel-title" className="mt-3 font-display text-display text-ink">
            {homeCopy.reelHeading}
          </h2>
          <p className="mt-4 max-w-[30ch] text-body text-ink-2 max-md:hidden">{homeCopy.reelBody}</p>
          <div
            className="mt-7 flex items-center gap-4 font-mono text-label text-muted uppercase max-md:hidden"
            aria-hidden="true"
          >
            <span>
              <span ref={countRef} className="tabular font-semibold text-cyan">
                01
              </span>{' '}
              / 0{REEL_ITEMS.length}
            </span>
            <span className="relative h-px w-32 bg-hairline">
              <span
                ref={barRef}
                className="absolute inset-0 origin-left bg-gradient-to-r from-cyan to-emerald"
                style={{transform: 'scaleX(0)'}}
              />
            </span>
          </div>
        </div>

        <ol
          ref={trackRef}
          className="mt-7 flex gap-5 pl-4 will-change-transform sm:pl-6 md:mt-0 md:gap-7 md:pl-0"
        >
          {REEL_ITEMS.map((entry, i) => (
            <li
              key={entry.id}
              ref={(el) => {
                if (el) cardRefs.current[i] = el;
              }}
              className="w-[74vw] shrink-0 origin-bottom sm:w-[46vw] md:w-[clamp(16.5rem,23vw,22rem)]"
            >
              <button
                type="button"
                onClick={() => onNavigate(entry.id)}
                className="group block w-full text-left"
              >
                <figure>
                  <div className="relative aspect-[9/11] overflow-hidden rounded-[22px] border border-hairline bg-obsidian-2 transition-all duration-300 group-hover:border-cyan group-hover:shadow-[0_0_32px_-12px_rgba(34,211,238,0.5)]">
                    <div
                      ref={(el) => {
                        if (el) plateRefs.current[i] = el;
                      }}
                      className="size-full will-change-transform"
                    >
                      <ScientificPlate id={entry.id} className="size-full object-cover" />
                    </div>
                    <span className="absolute top-3 left-3 rounded-[6px] border border-cyan/35 bg-obsidian/80 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.12em] text-cyan uppercase backdrop-blur-md">
                      {entry.tag}
                    </span>
                    <span className="neon-cta absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <figcaption className="mt-4 flex gap-3.5">
                    <span className="font-mono text-label text-emerald-bright tabular">0{i + 1}</span>
                    <span>
                      <span className="block font-display text-[1.15rem] font-semibold text-ink transition-colors group-hover:text-cyan">
                        {entry.title}
                      </span>
                      <span className="mt-1 block text-[0.875rem] leading-relaxed text-ink-2">
                        {entry.body}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
