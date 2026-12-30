import {ArrowUp, ChevronDown, Download, FileText, Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {lessons, navItems, student, totalPdfPages, type RouteId} from '../content';
import {useFitText} from '../hooks/useFitText';
import {scrollToTop} from '../lib/scroll';

/** Luminous molecular prism emblem */
function PrismMark({className = ''}: {className?: string}) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="prism-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <polygon
        points="14,3 24.5,21.5 3.5,21.5"
        fill="rgba(34,211,238,0.08)"
        stroke="url(#prism-grad)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14.5" r="2.8" fill="url(#prism-grad)" />
      <line x1="14" y1="3" x2="14" y2="11.7" stroke="#67e8f9" strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="16.4" y1="15.8" x2="24.5" y2="21.5" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="11.6" y1="15.8" x2="3.5" y2="21.5" stroke="#67e8f9" strokeWidth="1.2" strokeOpacity="0.65" />
    </svg>
  );
}

interface HeaderProps {
  route: RouteId;
  onNavigate: (next: RouteId) => void;
}

export function Header({route, onNavigate}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);
  const pdfMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (pdfMenuRef.current && !pdfMenuRef.current.contains(e.target as Node)) {
        setPdfOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPdfOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleNav = (id: RouteId) => {
    setOpen(false);
    setPdfOpen(false);
    if (id === route) {
      scrollToTop(false);
    } else {
      onNavigate(id);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-obsidian/74 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex min-w-0 items-center gap-2.5 text-left"
          aria-label={`${student.name} · ${student.courseCode} — Về trang chủ`}
        >
          <PrismMark className="size-7 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
          <span className="truncate font-display text-[1.02rem] font-semibold tracking-[-0.02em] text-ink">
            {student.name}
          </span>
          <span className="hidden rounded-[5px] border border-cyan/35 bg-cyan-soft px-2 py-0.5 font-mono text-[0.65rem] tracking-[0.12em] text-cyan uppercase sm:inline-block">
            {student.courseCode}
          </span>
        </button>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-3 py-1.5 font-mono text-[0.72rem] tracking-[0.08em] uppercase transition-all duration-200 ${
                  active
                    ? 'neon-cta font-semibold'
                    : 'text-ink-2 hover:bg-cyan-soft hover:text-cyan'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Real 6-PDF Quick Download Dropdown */}
          <div ref={pdfMenuRef} className="relative ml-2">
            <button
              type="button"
              onClick={() => setPdfOpen((v) => !v)}
              aria-expanded={pdfOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan-soft px-3.5 py-1.5 font-mono text-[0.72rem] tracking-[0.1em] text-cyan uppercase transition-all duration-200 hover:border-cyan hover:bg-cyan/20"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Tải PDF (6)
              <ChevronDown
                className={`size-3.5 transition-transform duration-200 ${pdfOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {pdfOpen && (
              <div className="glass-panel absolute right-0 mt-2.5 w-80 rounded-[20px] p-3">
                <p className="px-2.5 py-1.5 font-mono text-[0.65rem] tracking-[0.14em] text-cyan uppercase">
                  6 Báo cáo PDF gốc ({totalPdfPages} trang)
                </p>
                <ul className="mt-1 space-y-1">
                  {lessons.map((l) => (
                    <li key={l.id}>
                      <a
                        href={l.pdf.localUrl}
                        download={l.pdf.fileName}
                        onClick={() => setPdfOpen(false)}
                        className="flex items-center justify-between gap-2 rounded-[12px] px-2.5 py-2 text-[0.82rem] text-ink-2 transition-colors hover:bg-cyan-soft hover:text-ink"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <FileText className="size-3.5 shrink-0 text-emerald" aria-hidden="true" />
                          <span className="truncate">
                            Bài {Number(l.number)} · {l.shortTitle}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[0.65rem] text-cyan tabular">
                          {l.pdf.pageCount} tr
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? 'Đóng danh mục' : 'Mở danh mục'}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-cyan/35 bg-cyan-soft px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.1em] text-cyan uppercase"
          >
            {open ? <X className="size-3.5" /> : <Menu className="size-3.5" />}
            {open ? 'Đóng' : 'Mục lục'}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-t border-hairline bg-obsidian/96 backdrop-blur-2xl transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[620px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-3 px-4 py-4">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`min-h-[44px] rounded-[14px] px-3.5 py-2.5 text-left font-mono text-[0.75rem] tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? 'neon-cta font-semibold'
                      : 'border border-hairline bg-obsidian-2 text-ink-2 hover:border-cyan/40 hover:text-cyan'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="border-t border-hairline pt-3">
            <p className="font-mono text-[0.65rem] tracking-[0.12em] text-emerald uppercase">
              Tải nhanh 6 PDF báo cáo gốc
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {lessons.map((l) => (
                <a
                  key={l.id}
                  href={l.pdf.localUrl}
                  download={l.pdf.fileName}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-hairline bg-obsidian-2 px-2.5 py-2 font-mono text-[0.66rem] text-cyan"
                >
                  <Download className="size-3" aria-hidden="true" />
                  Bài {Number(l.number)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer({onNavigate}: {onNavigate: (next: RouteId) => void}) {
  const wordmarkRef = useFitText<HTMLParagraphElement>();

  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-obsidian-2 pt-16 pb-10">
      {/* Subtle blurred fluorescent rim behind footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-56 w-[46rem] -translate-x-1/2 rounded-full bg-cyan/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-56 w-[36rem] rounded-full bg-emerald/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.35fr_1fr_auto] md:items-end">
          <div>
            <p className="font-mono text-label text-cyan uppercase">{student.portfolioLabel}</p>
            <h2 className="mt-3 font-display text-[1.75rem] leading-tight text-ink">
              {student.name}
            </h2>
            <p className="mt-2 font-mono text-[0.8125rem] text-ink-2">
              MSV: <span className="tabular font-semibold text-cyan">{student.studentId}</span> ·{' '}
              {student.fullAffiliation}
            </p>
            <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted">
              {student.footerNote}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-label text-emerald uppercase">Liên hệ &amp; Hồ sơ PDF</p>
            <p className="font-mono text-[0.875rem] text-ink">
              <a
                href={`mailto:${student.email}`}
                className="underline decoration-cyan/50 underline-offset-4 transition-colors hover:text-cyan"
              >
                {student.email}
              </a>
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('bai-1')}
                className="neon-cta inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[0.72rem] font-semibold tracking-[0.1em] uppercase transition-all"
              >
                Mở Bài 1 → 6
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tong-ket')}
                className="rounded-full border border-hairline bg-obsidian/70 px-4 py-2 font-mono text-[0.72rem] tracking-[0.1em] text-ink uppercase transition-colors hover:border-cyan hover:text-cyan"
              >
                Xem Tổng kết
              </button>
            </div>
          </div>

          <div className="flex md:justify-end">
            <button
              type="button"
              onClick={() => scrollToTop(false)}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-obsidian/70 px-4 py-2.5 font-mono text-[0.72rem] tracking-[0.12em] text-ink uppercase transition-colors hover:border-cyan hover:text-cyan"
            >
              Lên đầu trang
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Measured edge-to-edge architectural wordmark */}
        <div className="overflow-hidden border-y border-hairline py-4" aria-hidden="true">
          <p
            ref={wordmarkRef}
            style={{fontOpticalSizing: 'none'}}
            className="inline-block font-display leading-[0.86] font-semibold tracking-[-0.03em] whitespace-nowrap text-cyan/14 select-none"
          >
            {student.wordmark}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 font-mono text-[0.72rem] tracking-[0.08em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>
            {student.coordinates} · {student.club}
          </span>
          <span>6 bài thực hành · {totalPdfPages} trang báo cáo PDF gốc</span>
        </div>
      </div>
    </footer>
  );
}
