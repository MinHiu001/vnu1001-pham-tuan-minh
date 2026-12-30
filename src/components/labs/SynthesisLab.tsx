import {ArrowRight, Check} from 'lucide-react';
import {useState} from 'react';
import {lessons, student, synthesis, type RouteId} from '../../content';

const CHECKLIST = [
  {
    id: 'cadd',
    tag: 'Nghiên cứu Hoá dược',
    title: 'Tra cứu đa kênh + Thang 100đ',
    detail: 'Áp dụng PubMed, SciFinder-n, RCSB PDB cùng bảng 5 tiêu chí khi đọc tài liệu tiếng Anh & làm khóa luận.',
  },
  {
    id: 'club',
    tag: student.club,
    title: 'Trello · Docs · Drive & 3 AI',
    detail: 'Điều phối sự kiện/hội thảo bằng Kanban, đồng soạn thảo Google Docs và thiết kế slide với Gemini + Canva.',
  },
  {
    id: 'trust',
    tag: 'Kỷ luật số',
    title: 'Tư duy trước – Công nghệ sau',
    detail: 'Giữ cây thư mục khoa học, không tải dữ liệu nghiên cứu nội bộ lên AI và khai báo minh bạch chuẩn APA 7th.',
  },
];

export function SynthesisLab({onNavigate}: {onNavigate: (next: RouteId) => void}) {
  const [activeSkillId, setActiveSkillId] = useState(synthesis.skills[0].id);
  const [doneItems, setDoneItems] = useState<string[]>(['cadd', 'club', 'trust']);

  const activeSkill =
    synthesis.skills.find((s) => s.id === activeSkillId) ?? synthesis.skills[0];

  const toggleItem = (id: string) =>
    setDoneItems((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      {/* Interactive 5-Skill -> 6-Lesson Map */}
      <div className="glass-card rounded-[20px] p-5">
        <p className="font-mono text-[0.68rem] tracking-[0.12em] text-cyan uppercase">
          Bản đồ liên kết 5 nhóm năng lực ↔ 6 bài thực hành
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {synthesis.skills.map((sk) => (
            <button
              key={sk.id}
              type="button"
              onClick={() => setActiveSkillId(sk.id)}
              className={`rounded-full px-3 py-1.5 font-mono text-[0.66rem] transition-all ${
                activeSkillId === sk.id
                  ? 'neon-cta font-semibold'
                  : 'border border-hairline bg-obsidian/70 text-ink-2 hover:border-cyan hover:text-cyan'
              }`}
            >
              {sk.title}
            </button>
          ))}
        </div>

        <p className="mt-4 rounded-[14px] border border-cyan/30 bg-cyan-soft px-4 py-3 text-[0.88rem] leading-relaxed text-ink">
          {activeSkill.body}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {lessons.map((l) => {
            const linked = activeSkill.lessons.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onNavigate(l.id)}
                className={`group rounded-[14px] border p-3 text-left transition-all ${
                  linked
                    ? 'border-cyan bg-cyan-soft text-ink shadow-[0_0_24px_-12px_rgba(34,211,238,0.6)]'
                    : 'border-hairline bg-obsidian/60 text-muted opacity-60 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[0.64rem] uppercase">
                  <span className={linked ? 'text-cyan' : ''}>Bài {l.number}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <p className="mt-1 font-display text-[0.94rem] font-semibold">{l.shortTitle}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Direction Application Plan */}
      <div className="glass-card rounded-[20px] p-5">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.68rem] tracking-[0.12em] text-emerald-bright uppercase">
            3 hướng áp dụng thực tế
          </p>
          <span className="font-mono text-[0.7rem] text-cyan tabular">{doneItems.length}/3 hướng</span>
        </div>

        <div className="mt-4 space-y-2.5">
          {CHECKLIST.map((m) => {
            const on = doneItems.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggleItem(m.id)}
                aria-pressed={on}
                className={`flex w-full items-start gap-3 rounded-[14px] border p-3.5 text-left transition-all ${
                  on ? 'border-emerald/45 bg-emerald-soft' : 'border-hairline bg-obsidian/60'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full ${
                    on ? 'neon-cta' : 'border border-hairline bg-obsidian'
                  }`}
                >
                  {on && <Check className="size-3.5" aria-hidden="true" />}
                </span>
                <div>
                  <p className="font-mono text-[0.64rem] text-emerald-bright uppercase">{m.tag}</p>
                  <p className="font-display text-[0.98rem] font-semibold text-ink">{m.title}</p>
                  <p className="mt-0.5 text-[0.82rem] leading-relaxed text-ink-2">{m.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
