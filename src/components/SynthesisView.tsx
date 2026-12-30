import {ArrowLeft, CheckCircle2, FlaskConical, Home, Sparkles} from 'lucide-react';
import {student, synthesis, type RouteId} from '../content';
import {useReveals} from '../hooks/useReveals';
import {ScientificPlate} from './ScientificPlates';
import {SynthesisLab} from './labs/SynthesisLab';

export function SynthesisView({onNavigate}: {onNavigate: (next: RouteId) => void}) {
  const revealRef = useReveals<HTMLElement>();

  return (
    <article ref={revealRef} className="fluor-backdrop min-h-screen pt-24 pb-20 sm:pt-28">
      <div className="relative overflow-hidden border-b border-hairline bg-obsidian-2/75 pt-6 pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 size-80 rounded-full bg-emerald/15 blur-[110px]"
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

            <p className="mt-5 font-mono text-label text-cyan uppercase">{synthesis.eyebrow}</p>
            <h1 className="mt-2 font-display text-[clamp(2.1rem,4.8vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-ink">
              {synthesis.title}
            </h1>
            <p className="mt-4 max-w-[64ch] text-lead text-ink-2">{synthesis.lead}</p>
            <p className="mt-4 font-mono text-[0.75rem] tracking-[0.06em] text-emerald-bright uppercase">
              {student.name} · MSV {student.studentId} · {student.fullAffiliation}
            </p>
          </div>

          <div className="hidden overflow-hidden rounded-[22px] border border-cyan/30 bg-obsidian lg:block">
            <ScientificPlate id="tong-ket" className="block w-full" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] space-y-14 px-4 pt-12 sm:px-6 lg:px-10">
        {/* 1. Five Core Skills */}
        <section data-reveal>
          <p className="font-mono text-label text-cyan uppercase">Hệ thống năng lực số toàn diện</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-semibold text-ink">
            {synthesis.skillsHeading}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {synthesis.skills.map((skill, idx) => (
              <div key={skill.id} className="glass-card rounded-[24px] p-6">
                <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase">
                  <span className="text-cyan">0{idx + 1}</span>
                  <span className="text-emerald-bright">{skill.lessonsLabel}</span>
                </div>
                <h3 className="mt-4 font-display text-[1.28rem] leading-snug font-semibold text-ink">
                  {skill.title}
                </h3>
                <p className="mt-2.5 text-[0.94rem] leading-relaxed text-ink-2">{skill.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Highlights & Challenges */}
        <section data-reveal>
          <p className="font-mono text-label text-emerald-bright uppercase">Tự chiêm nghiệm quá trình</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-semibold text-ink">
            {synthesis.reflectionHeading}
          </h2>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Tâm đắc */}
            <div className="glass-accent rounded-[26px] p-6 sm:p-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-label text-cyan uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Điều em tâm đắc nhất
              </p>
              <ul className="mt-4 space-y-4">
                {synthesis.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-bright" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Khó khăn */}
            <div className="glass-card rounded-[26px] p-6 sm:p-7">
              <p className="font-mono text-label text-emerald-bright uppercase">
                Những khó khăn gặp phải
              </p>
              <div className="mt-4 space-y-4">
                {synthesis.challenges.map((ch) => (
                  <div
                    key={ch.title}
                    className="rounded-[16px] border border-hairline bg-obsidian/70 p-4"
                  >
                    <h3 className="font-display text-[1.08rem] font-semibold text-cyan">
                      {ch.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-2">{ch.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. How to Apply */}
        <section data-reveal>
          <p className="font-mono text-label text-cyan uppercase">Lộ trình vận dụng thực tiễn</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-semibold text-ink">
            {synthesis.applicationsHeading}
          </h2>
          <p className="mt-3 max-w-[66ch] text-body text-ink-2">{synthesis.applicationsIntro}</p>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {synthesis.applications.map((app) => (
              <div key={app.id} className="glass-card rounded-[24px] p-6">
                <span className="rounded-[6px] border border-emerald/40 bg-emerald-soft px-2.5 py-1 font-mono text-[0.68rem] text-emerald-bright uppercase">
                  {app.tag}
                </span>
                <h3 className="mt-4 font-display text-[1.3rem] font-semibold text-ink">
                  {app.title}
                </h3>
                <ul className="mt-3.5 space-y-3 text-[0.92rem] leading-relaxed text-ink-2">
                  {app.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Synthesis Matrix */}
        <section
          aria-labelledby="synthesis-lab-heading"
          className="glass-accent rounded-[28px] p-5 sm:p-8"
          data-reveal
        >
          <div className="border-b border-hairline pb-4">
            <p className="inline-flex items-center gap-1.5 font-mono text-label text-cyan uppercase">
              <FlaskConical className="size-3.5 text-emerald-bright" aria-hidden="true" />
              Sơ đồ tổng hợp tương tác
            </p>
            <h2
              id="synthesis-lab-heading"
              className="mt-1.5 font-display text-[1.6rem] font-semibold text-ink"
            >
              Liên kết 5 nhóm năng lực số &amp; Kế hoạch áp dụng Hoá dược
            </h2>
          </div>
          <div className="mt-6">
            <SynthesisLab onNavigate={onNavigate} />
          </div>
        </section>

        {/* Bottom navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-8">
          <button
            type="button"
            onClick={() => onNavigate('bai-6')}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-obsidian/75 px-5 py-3 font-mono text-[0.75rem] tracking-[0.08em] text-ink uppercase transition-colors hover:border-cyan hover:text-cyan"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Bài 6 · AI có trách nhiệm
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="neon-cta inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-[0.75rem] font-semibold tracking-[0.1em] uppercase transition-all"
          >
            <Home className="size-4" aria-hidden="true" />
            Về trang chủ
          </button>
        </div>
      </div>
    </article>
  );
}
