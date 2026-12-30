import {ArrowLeft, ArrowRight, Download, ExternalLink, FileText, FlaskConical} from 'lucide-react';
import {lessons, type LessonData, type RouteId} from '../content';
import {useReveals} from '../hooks/useReveals';
import {scrollToElement} from '../lib/scroll';
import {ScientificPlate} from './ScientificPlates';
import {AcademicSourceLab} from './labs/AcademicSourceLab';
import {CollaborationLab} from './labs/CollaborationLab';
import {FileSystemLab} from './labs/FileSystemLab';
import {FlashcardEditorLab} from './labs/FlashcardEditorLab';
import {PromptComparisonLab} from './labs/PromptComparisonLab';
import {ResponsibleAiLab} from './labs/ResponsibleAiLab';

function renderLab(id: LessonData['id']) {
  switch (id) {
    case 'bai-1':
      return <FileSystemLab />;
    case 'bai-2':
      return <AcademicSourceLab />;
    case 'bai-3':
      return <PromptComparisonLab />;
    case 'bai-4':
      return <CollaborationLab />;
    case 'bai-5':
      return <FlashcardEditorLab />;
    case 'bai-6':
      return <ResponsibleAiLab />;
  }
}

interface LessonViewProps {
  lesson: LessonData;
  onNavigate: (next: RouteId) => void;
}

export function LessonView({lesson, onNavigate}: LessonViewProps) {
  const revealRef = useReveals<HTMLElement>();

  return (
    <article ref={revealRef} className="fluor-backdrop min-h-screen pt-24 pb-20 sm:pt-28">
      {/* Editorial Neon Glass Header */}
      <div className="relative overflow-hidden border-b border-hairline bg-obsidian-2/75 pt-6 pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 size-80 rounded-full bg-cyan/15 blur-[110px]"
        />
        <div className="relative mx-auto grid max-w-[1240px] gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_220px] lg:items-center lg:px-10">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.1em] text-muted uppercase transition-colors hover:text-cyan"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Về Trang chủ
            </button>

            <p className="mt-5 font-mono text-label text-cyan uppercase">{lesson.eyebrow}</p>
            <h1 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
              {lesson.title}
            </h1>
            <p className="mt-4 max-w-[58ch] font-display text-[clamp(1.05rem,1.7vw,1.35rem)] leading-snug italic text-ink-2">
              {lesson.question}
            </p>

            {/* Quick jump pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="rounded-[6px] border border-cyan/35 bg-cyan-soft px-2.5 py-1.5 font-mono text-[0.68rem] tracking-[0.08em] text-cyan uppercase">
                {lesson.metricBadge}
              </span>
              <button
                type="button"
                onClick={() => scrollToElement('#phong-mo-phong')}
                className="neon-cta inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[0.68rem] font-semibold tracking-[0.08em] uppercase transition-all"
              >
                <FlaskConical className="size-3.5" aria-hidden="true" />
                Mở mô phỏng tương tác
              </button>
              <button
                type="button"
                onClick={() => scrollToElement('#minh-chung-pdf')}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-obsidian/70 px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.08em] text-ink uppercase transition-colors hover:border-cyan hover:text-cyan"
              >
                <FileText className="size-3.5 text-emerald-bright" aria-hidden="true" />
                Xem PDF ({lesson.pdf.pageCount} trang)
              </button>
            </div>
          </div>

          <div className="hidden overflow-hidden rounded-[22px] border border-cyan/30 bg-obsidian shadow-[0_18px_45px_-26px_rgba(34,211,238,0.45)] lg:block">
            <ScientificPlate id={lesson.id} className="block w-full" />
          </div>
        </div>
      </div>

      {/* Quick Lesson Switcher Strip */}
      <div className="border-b border-hairline bg-obsidian/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center gap-1.5 overflow-x-auto px-4 py-3 sm:px-6 lg:px-10">
          {lessons.map((item) => {
            const active = item.id === lesson.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.06em] uppercase transition-all ${
                  active
                    ? 'neon-cta font-semibold'
                    : 'border border-hairline bg-obsidian-2 text-muted hover:border-cyan hover:text-cyan'
                }`}
              >
                {item.number} · {item.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1240px] space-y-14 px-4 pt-12 sm:px-6 lg:px-10">
        {/* 1. Objective & Steps */}
        <div className="grid gap-8 lg:grid-cols-[310px_1fr]">
          <aside className="space-y-6" data-reveal>
            <div className="glass-card rounded-[24px] p-6">
              <p className="font-mono text-label text-cyan uppercase">Mục tiêu</p>
              <p className="mt-3 text-body text-ink">{lesson.objective}</p>
            </div>

            <div className="glass-accent rounded-[24px] p-6">
              <p className="font-mono text-label text-emerald-bright uppercase">Bài học cốt lõi</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed font-medium text-ink">
                {lesson.takeaway}
              </p>
            </div>
          </aside>

          <div className="min-w-0 space-y-10">
            {/* Steps */}
            <section data-reveal>
              <p className="font-mono text-label text-cyan uppercase">Quy trình thực hành</p>
              <h2 className="mt-2 font-display text-[1.75rem] font-semibold text-ink">
                Các bước thực hiện
              </h2>
              {lesson.stepsIntro && (
                <p className="mt-3 text-body text-ink-2">{lesson.stepsIntro}</p>
              )}
              <ol className="mt-5 space-y-3.5">
                {lesson.steps.map((step, idx) => (
                  <li key={step.title} className="glass-card flex gap-4 rounded-[20px] p-5">
                    <span className="neon-cta inline-flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[0.75rem] font-semibold tabular">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[1.08rem] font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-body text-ink-2">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Product, Comparison Tables & Evidence Details */}
            <section className="space-y-6" data-reveal>
              <div>
                <p className="font-mono text-label text-emerald-bright uppercase">Kết quả &amp; Dữ liệu đối chiếu</p>
                <h2 className="mt-2 font-display text-[1.75rem] font-semibold text-ink">
                  Sản phẩm và phân tích chi tiết
                </h2>
                <p className="mt-3 text-body text-ink-2">{lesson.productIntro}</p>
              </div>

              {lesson.detailBlocks.map((block) => (
                <div key={block.heading} className="glass-card rounded-[24px] p-5 sm:p-7">
                  <h3 className="font-display text-[1.28rem] font-semibold text-cyan">
                    {block.heading}
                  </h3>
                  {block.intro && <p className="mt-2.5 text-body text-ink-2">{block.intro}</p>}

                  {block.items && (
                    <dl className="mt-4 divide-y divide-hairline">
                      {block.items.map((item) => (
                        <div
                          key={item.label}
                          className="grid gap-1.5 py-3.5 first:pt-1 last:pb-0 sm:grid-cols-[200px_1fr] sm:gap-4"
                        >
                          <dt className="font-mono text-[0.76rem] font-semibold text-emerald-bright">
                            {item.label}
                          </dt>
                          <dd
                            className={
                              item.mono
                                ? 'break-words font-mono text-[0.82rem] text-cyan-bright'
                                : 'text-[0.94rem] leading-relaxed text-ink-2'
                            }
                          >
                            {item.body}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {block.table && (
                    <div className="mt-4 overflow-x-auto rounded-[16px] border border-hairline">
                      <table className="w-full min-w-[580px] border-collapse text-left text-[0.84rem]">
                        <thead>
                          <tr className="border-b border-hairline bg-obsidian-3/85">
                            {block.table.headers.map((h) => (
                              <th
                                key={h}
                                className="px-3.5 py-3 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-cyan uppercase"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline/70">
                          {block.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors hover:bg-cyan-soft/45"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-3 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-ink'
                                      : cell.includes('Mức A') || cell.includes('/100')
                                        ? 'font-mono font-semibold text-emerald-bright tabular'
                                        : 'text-ink-2'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {block.quoteBox && (
                    <div className="mt-5 rounded-[16px] border border-emerald/40 bg-emerald-soft p-4">
                      <p className="font-mono text-[0.68rem] font-semibold tracking-[0.1em] text-emerald-bright uppercase">
                        {block.quoteBox.label}
                      </p>
                      <blockquote className="mt-2 text-[0.9rem] leading-relaxed italic text-ink">
                        “{block.quoteBox.text}”
                      </blockquote>
                    </div>
                  )}

                  {block.paragraphs && (
                    <div className="mt-4 space-y-3">
                      {block.paragraphs.map((p) => (
                        <p key={p} className="text-[0.9rem] leading-relaxed text-ink-2">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          </div>
        </div>

        {/* 2. Interactive Visualize Lab */}
        <section
          id="phong-mo-phong"
          aria-labelledby="lab-heading"
          className="glass-accent scroll-mt-24 rounded-[28px] p-5 sm:p-8"
          data-reveal
        >
          <div className="flex flex-col gap-2 border-b border-hairline pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-label text-cyan uppercase">
                <FlaskConical className="size-3.5 text-emerald-bright" aria-hidden="true" />
                Phòng mô phỏng tương tác · Bài {lesson.number}
              </p>
              <h2 id="lab-heading" className="mt-2 font-display text-[1.65rem] font-semibold text-ink">
                {lesson.labTitle}
              </h2>
            </div>
            <p className="max-w-[46ch] text-[0.88rem] leading-relaxed text-ink-2">
              {lesson.labSubtitle}
            </p>
          </div>

          <div className="mt-6">{renderLab(lesson.id)}</div>
        </section>

        {/* 3. Local Embedded Real PDF Report */}
        <section
          id="minh-chung-pdf"
          aria-labelledby="pdf-heading"
          className="glass-panel scroll-mt-24 rounded-[28px] p-5 sm:p-8"
          data-reveal
        >
          <div className="border-b border-hairline pb-4">
            <p className="font-mono text-label text-emerald-bright uppercase">
              Báo cáo PDF gốc · Phạm Tuấn Minh (26001362)
            </p>
            <h2 id="pdf-heading" className="mt-1.5 font-display text-[1.55rem] font-semibold text-ink">
              {lesson.pdf.fileLabel}
            </h2>
          </div>

          <div className="mt-6 grid gap-7 lg:grid-cols-[1.4fr_1fr]">
            {/* Left: Embedded local PDF */}
            <div className="overflow-hidden rounded-[20px] border border-cyan/30 bg-obsidian">
              <iframe
                src={lesson.pdf.localUrl}
                title={`Xem báo cáo PDF: ${lesson.pdf.fileLabel}`}
                loading="lazy"
                className="h-[480px] w-full sm:h-[580px]"
              />
            </div>

            {/* Right: Outline & Direct Download / Open */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block rounded-[6px] border border-cyan/40 bg-cyan-soft px-2.5 py-1 font-mono text-[0.7rem] tracking-[0.12em] text-cyan uppercase">
                  {lesson.pdf.pagesLabel}
                </span>
                <h3 className="mt-4 font-display text-[1.35rem] font-semibold text-ink">
                  Mục lục trang báo cáo
                </h3>

                <ul className="mt-4 space-y-3">
                  {lesson.pdf.sections.map((sec) => (
                    <li
                      key={sec.range}
                      className="rounded-[16px] border border-hairline bg-obsidian/70 p-4"
                    >
                      <p className="font-mono text-[0.74rem] font-semibold text-emerald-bright uppercase">
                        {sec.range}
                      </p>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-ink-2">{sec.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 border-t border-hairline pt-5">
                <a
                  href={lesson.pdf.localUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-full border border-hairline-strong bg-obsidian/75 px-5 py-3 font-mono text-[0.74rem] tracking-[0.06em] text-ink uppercase transition-colors hover:border-cyan hover:text-cyan"
                >
                  <span>Mở toàn màn hình PDF</span>
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={lesson.pdf.localUrl}
                  download={lesson.pdf.fileName}
                  className="neon-cta flex items-center justify-between rounded-full px-5 py-3 font-mono text-[0.74rem] font-semibold tracking-[0.08em] uppercase transition-all"
                >
                  <span>Tải xuống {lesson.pdf.fileName}</span>
                  <Download className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Prev / Next Lesson Pagination */}
        <nav
          aria-label="Điều hướng giữa các bài"
          className="flex flex-col gap-3 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <button
            type="button"
            onClick={() => onNavigate(lesson.prevRoute)}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-obsidian/75 px-5 py-3 font-mono text-[0.75rem] tracking-[0.08em] text-ink uppercase transition-colors hover:border-cyan hover:text-cyan"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {lesson.prevLabel}
          </button>

          <button
            type="button"
            onClick={() => onNavigate(lesson.nextRoute)}
            className="neon-cta inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-[0.75rem] font-semibold tracking-[0.1em] uppercase transition-all"
          >
            {lesson.nextLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </article>
  );
}
