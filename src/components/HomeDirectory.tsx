import {ArrowRight, GraduationCap} from 'lucide-react';
import {homeCopy, lessons, synthesis, type RouteId} from '../content';
import {useReveals} from '../hooks/useReveals';

export function HomeDirectory({onNavigate}: {onNavigate: (next: RouteId) => void}) {
  const ref = useReveals<HTMLElement>();

  return (
    <section
      ref={ref}
      id="muc-luc"
      aria-labelledby="directory-title"
      className="relative overflow-hidden border-t border-hairline bg-obsidian px-4 py-24 sm:px-6 lg:px-10 lg:py-32"
    >
      {/* Ambient blurred laboratory glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-6rem] size-[28rem] rounded-full bg-cyan/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[-6rem] size-[28rem] rounded-full bg-emerald/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1440px]">
        <div
          className="grid gap-6 border-b border-hairline pb-10 lg:grid-cols-[1fr_1.2fr] lg:items-end"
          data-reveal
        >
          <div>
            <p className="font-mono text-label text-cyan uppercase">MỤC LỤC TRỰC TIẾP</p>
            <h2 id="directory-title" className="mt-3 font-display text-display text-ink">
              {homeCopy.directoryHeading}
            </h2>
          </div>
          <p className="max-w-[58ch] text-body text-ink-2">{homeCopy.directoryIntro}</p>
        </div>

        {/* 3x2 Frosted Neon Cards */}
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson, idx) => (
            <li key={lesson.id} data-reveal style={{['--i' as string]: idx}}>
              <button
                type="button"
                onClick={() => onNavigate(lesson.id)}
                className="glass-card group flex h-full w-full flex-col justify-between rounded-[28px] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60 hover:shadow-[0_22px_55px_-30px_rgba(34,211,238,0.45)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-[6px] border border-cyan/35 bg-cyan-soft px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.14em] text-cyan uppercase">
                      BÀI {lesson.number}
                    </span>
                    <span className="font-mono text-[0.7rem] tracking-[0.06em] text-emerald-bright tabular">
                      {lesson.pdf.pageCount} trang PDF
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.4rem] leading-snug font-semibold text-ink transition-colors group-hover:text-cyan">
                    {lesson.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-2">
                    {lesson.question}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[0.72rem] tracking-[0.1em] text-cyan uppercase">
                  <span>Đọc báo cáo &amp; mở Lab</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </li>
          ))}
        </ol>

        {/* Centered Tổng kết featured frosted glass card */}
        <div className="mt-8 flex justify-center" data-reveal>
          <button
            type="button"
            onClick={() => onNavigate('tong-ket')}
            className="glass-accent group flex w-full max-w-[46rem] flex-col gap-5 rounded-[28px] p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="neon-cta inline-flex size-12 shrink-0 items-center justify-center rounded-2xl">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-label text-emerald-bright uppercase">PHẦN II · NHÌN LẠI</p>
                <h3 className="mt-1 font-display text-[1.55rem] font-semibold text-ink">
                  {synthesis.title}
                </h3>
                <p className="mt-1.5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-2">
                  5 nhóm năng lực số, bài học Co-pilot &amp; T.R.U.S.T.+ và kế hoạch áp dụng vào nghiên cứu Hóa dược &amp; HUS Chemistry Club.
                </p>
              </div>
            </div>
            <span className="neon-cta inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-2.5 font-mono text-[0.72rem] font-semibold tracking-[0.12em] uppercase sm:self-center">
              Xem tổng kết
              <ArrowRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
