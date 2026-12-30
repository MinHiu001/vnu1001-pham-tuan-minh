import {ExternalLink} from 'lucide-react';
import {useState} from 'react';

const CRITERIA = [
  {key: 'author', label: '1. Tác giả & chuyên môn', max: 25},
  {key: 'publisher', label: '2. Cơ quan xuất bản & bình duyệt', max: 25},
  {key: 'method', label: '3. Phương pháp & dữ liệu thực nghiệm', max: 20},
  {key: 'citations', label: '4. Mức độ trích dẫn & ảnh hưởng', max: 15},
  {key: 'recency', label: '5. Tính cập nhật (2021–2026)', max: 15},
] as const;

type Scores = Record<(typeof CRITERIA)[number]['key'], number>;

const PRESETS: Array<{id: string; name: string; meta: string; scores: Scores; note: string}> = [
  {
    id: 'bekes',
    name: 'Békés et al. (2022) · PROTACs',
    meta: 'Nature Reviews Drug Discovery · IF > 120',
    scores: {author: 25, publisher: 25, method: 19, citations: 15, recency: 14},
    note: '98/100 (Mức A): Tổng quan đỉnh cao định hướng công nghệ thoái giáng protein PROTACs nhắm đích kinase.',
  },
  {
    id: 'zhang',
    name: 'Zhang et al. (2022) · EGFR',
    meta: 'Journal of Medicinal Chemistry (ACS) · Scopus Q1',
    scores: {author: 24, publisher: 25, method: 20, citations: 13, recency: 14},
    note: '96/100 (Mức A): Có đầy đủ phổ NMR/HRMS (>95% tinh khiết) và thử nghiệm sinh học IC50 vượt đột biến kháng thuốc C797S.',
  },
  {
    id: 'fda',
    name: 'FDA Osimertinib (2021)',
    meta: 'U.S. FDA Center (CDER) · Hồ sơ phê duyệt',
    scores: {author: 24, publisher: 25, method: 19, citations: 13, recency: 12},
    note: '93/100 (Mức A): Dữ liệu thử nghiệm lâm sàng gốc và đánh giá độc tính thực tế trên người.',
  },
  {
    id: 'pdb',
    name: 'RCSB PDB 7A2A (2023)',
    meta: 'Protein Data Bank · X-ray 1.85 Å',
    scores: {author: 21, publisher: 23, method: 19, citations: 11, recency: 15},
    note: '89/100 (Mức B): Tọa độ tinh thể thực độ phân giải 1.85 Å (<2.5 Å) dùng trực tiếp cho Molecular Docking.',
  },
  {
    id: 'insilico',
    name: 'Bài mô phỏng ảo thiếu in vitro',
    meta: 'Nguồn rủi ro · Chưa kiểm chứng thực nghiệm',
    scores: {author: 12, publisher: 11, method: 6, citations: 8, recency: 14},
    note: '51/100 (Mức D): Kết quả docking ảo đẹp nhưng thiếu tổng hợp thực tế và đo IC50/Ki — cần cảnh giác, không ưu tiên trích dẫn.',
  },
];

const QUERY_TERMS = [
  {id: 'cadd', label: 'CADD / Docking', expr: '("Computer-Aided Drug Design" OR "CADD" OR "Molecular Docking")'},
  {id: 'tki', label: 'Tyrosine Kinase / EGFR', expr: '("Tyrosine Kinase Inhibitors" OR "EGFR")'},
  {id: 'sar', label: 'SAR / QSAR', expr: '("Structure-Activity Relationship" OR "SAR")'},
  {id: 'cancer', label: 'Targeted Cancer Therapy', expr: '("Targeted Cancer Therapy")'},
];

export function AcademicSourceLab() {
  const [scores, setScores] = useState<Scores>(PRESETS[0].scores);
  const [activePreset, setActivePreset] = useState<string>('bekes');
  const [activeTerms, setActiveTerms] = useState<string[]>(['cadd', 'tki', 'sar', 'cancer']);

  const total = CRITERIA.reduce((s, c) => s + scores[c.key], 0);
  const tier =
    total >= 90
      ? {code: 'Mức A — Rất cao (90–100đ)', tone: 'text-emerald-bright'}
      : total >= 75
        ? {code: 'Mức B — Cao (75–89đ)', tone: 'text-cyan'}
        : total >= 60
          ? {code: 'Mức C — Trung bình (60–74đ)', tone: 'text-ink'}
          : {code: 'Mức D — Thấp (<60đ · Cảnh giác)', tone: 'text-muted'};

  const toggleTerm = (id: string) =>
    setActiveTerms((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    );

  const builtQuery = QUERY_TERMS.filter((t) => activeTerms.includes(t.id))
    .map((t) => t.expr)
    .join(' AND ');

  const polygonPoints = CRITERIA.map((c, idx) => {
    const angle = -Math.PI / 2 + (idx * Math.PI * 2) / 5;
    const r = (scores[c.key] / c.max) * 76;
    return `${(105 + Math.cos(angle) * r).toFixed(1)},${(100 + Math.sin(angle) * r).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      {/* Left: 100-point Medicinal Chemistry Rubric */}
      <div className="glass-card rounded-[20px] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[0.68rem] tracking-[0.12em] text-cyan uppercase">
            Khung định lượng 100 điểm · 5 tiêu chuẩn Hoá dược
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActivePreset(p.id);
                setScores(p.scores);
              }}
              className={`rounded-full px-3 py-1.5 font-mono text-[0.64rem] transition-all ${
                activePreset === p.id
                  ? 'neon-cta font-semibold'
                  : 'border border-hairline bg-obsidian/70 text-ink-2 hover:border-cyan hover:text-cyan'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="mt-5 grid items-center gap-5 sm:grid-cols-[205px_1fr]">
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 210 205" className="w-[198px]" role="img" aria-label="Biểu đồ 5 tiêu chí thang 100 điểm">
              {[0.25, 0.5, 0.75, 1].map((lvl) => (
                <polygon
                  key={lvl}
                  points={[0, 1, 2, 3, 4]
                    .map((idx) => {
                      const a = -Math.PI / 2 + (idx * Math.PI * 2) / 5;
                      const r = lvl * 76;
                      return `${(105 + Math.cos(a) * r).toFixed(1)},${(100 + Math.sin(a) * r).toFixed(1)}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke="#22d3ee"
                  strokeOpacity={lvl === 1 ? 0.35 : 0.14}
                />
              ))}
              <polygon points={polygonPoints} fill="#22d3ee" fillOpacity="0.2" stroke="#22d3ee" strokeWidth="2.2" />
              {CRITERIA.map((c, idx) => {
                const a = -Math.PI / 2 + (idx * Math.PI * 2) / 5;
                const r = (scores[c.key] / c.max) * 76;
                return <circle key={c.key} cx={105 + Math.cos(a) * r} cy={100 + Math.sin(a) * r} r="4" fill="#34d399" />;
              })}
            </svg>
            <div className="text-center">
              <p className="font-display text-[2rem] leading-none font-semibold text-cyan tabular">
                {total} / 100
              </p>
              <p className={`mt-1.5 font-mono text-[0.68rem] uppercase ${tier.tone}`}>{tier.code}</p>
            </div>
          </div>

          <div className="space-y-3">
            {CRITERIA.map((c) => (
              <label key={c.key} className="block">
                <div className="flex items-center justify-between font-mono text-[0.72rem]">
                  <span className="text-ink">{c.label}</span>
                  <span className="font-semibold text-cyan tabular">
                    {scores[c.key]} / {c.max}đ
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={c.max}
                  step={1}
                  value={scores[c.key]}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setScores((prev) => ({...prev, [c.key]: Number(e.target.value)}));
                  }}
                  className="mt-1 w-full accent-cyan-400"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-[14px] border border-cyan/25 bg-cyan-soft px-3.5 py-2.5 text-[0.84rem] text-ink-2">
          {PRESETS.find((p) => p.id === activePreset)?.note ??
            'Đang chấm điểm tùy chỉnh theo khung 100 điểm Hoá dược (Mức A: 90–100đ, Mức B: 75–89đ, Mức C: 60–74đ, Mức D: <60đ).'}
        </div>
      </div>

      {/* Right: Boolean MeSH Query Builder & 4 Channels */}
      <div className="glass-card flex flex-col justify-between rounded-[20px] p-5">
        <div>
          <p className="font-mono text-[0.68rem] tracking-[0.12em] text-emerald-bright uppercase">
            Bộ ghép truy vấn MeSH + Toán tử Boolean
          </p>
          <p className="mt-1.5 text-[0.82rem] text-ink-2">
            Bật/tắt các cụm từ khóa chuyên ngành để xem độ thu hẹp truy vấn trên PubMed &amp; SciFinder-n:
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {QUERY_TERMS.map((t) => {
              const on = activeTerms.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTerm(t.id)}
                  aria-pressed={on}
                  className={`rounded-full px-3 py-1.5 font-mono text-[0.66rem] uppercase transition-all ${
                    on
                      ? 'border border-cyan bg-cyan-soft text-cyan'
                      : 'border border-hairline bg-obsidian/60 text-muted hover:text-ink'
                  }`}
                >
                  {on ? '✓ ' : '+ '}
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-[14px] border border-hairline bg-obsidian/80 p-3.5 font-mono text-[0.74rem] leading-relaxed text-cyan-bright">
            {builtQuery}
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between font-mono text-[0.72rem]">
              <span className="text-ink-2">Độ đặc hiệu Hoá dược (Precision)</span>
              <span className="font-semibold text-emerald-bright tabular">
                {Math.min(96, 32 + activeTerms.length * 16)}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-obsidian">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan to-emerald transition-[width] duration-300"
                style={{width: `${Math.min(96, 32 + activeTerms.length * 16)}%`}}
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[0.66rem] text-ink-2">
            <div className="rounded-[10px] border border-hairline bg-obsidian/60 p-2.5">
              <span className="text-cyan">CSDL Y sinh:</span> PubMed, SciFinder-n, Scopus
            </div>
            <div className="rounded-[10px] border border-hairline bg-obsidian/60 p-2.5">
              <span className="text-emerald-bright">Tạp chí Q1:</span> J. Med. Chem., EJMC
            </div>
            <div className="rounded-[10px] border border-hairline bg-obsidian/60 p-2.5">
              <span className="text-cyan">Giáo trình:</span> Foye’s, Burger’s (8 tập)
            </div>
            <div className="rounded-[10px] border border-hairline bg-obsidian/60 p-2.5">
              <span className="text-emerald-bright">Nguồn mở:</span> RCSB PDB, PubChem, FDA
            </div>
          </div>
        </div>

        <a
          href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(builtQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-cyan/50 bg-cyan-soft px-4 py-2.5 font-mono text-[0.72rem] tracking-[0.08em] text-cyan uppercase transition-colors hover:bg-cyan hover:text-obsidian"
        >
          Chạy thử truy vấn trên PubMed
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
