import {CheckCircle2, ShieldAlert, ShieldCheck} from 'lucide-react';
import {useState} from 'react';

const TRUST_PLUS = [
  {id: 1, code: 'T', name: 'Think First', text: 'Tự phân tích đề, phác thảo ý tưởng và đọc tài liệu nền tảng trước khi mở AI.'},
  {id: 2, code: 'R', name: 'Transparency', text: 'Ghi nhật ký prompt và khai báo rõ công cụ, mục đích dùng AI theo quy định ĐHQGHN.'},
  {id: 3, code: 'U', name: 'Verification', text: 'Kiểm chứng mọi số liệu, trích dẫn bằng giáo trình, Scopus/PubMed hoặc văn bản luật gốc.'},
  {id: 4, code: 'S', name: 'Accountability', text: 'Chịu trách nhiệm học thuật duy nhất về độ chính xác và tính trung thực bài nộp.'},
  {id: 5, code: 'T', name: 'Data Privacy', text: 'Không tải thông tin cá nhân, bảng điểm hay dữ liệu nghiên cứu chưa công bố lên AI công cộng.'},
  {id: 6, code: '+', name: 'IP Respect', text: 'Không đạo văn, không dùng trích dẫn ma; luôn truy tìm và ghi đầy đủ nguồn sơ cấp.'},
];

const CBAM_SECTORS = [
  {id: 'cement', label: 'Xi măng', inScope: true, note: 'Thuộc 6 nhóm hàng áp dụng trực tiếp CBAM (EU 2023/956 giai đoạn 2023–2026).'},
  {id: 'steel', label: 'Sắt thép', inScope: true, note: 'Thuộc 6 nhóm hàng áp dụng trực tiếp CBAM (EU 2023/956).'},
  {id: 'aluminum', label: 'Nhôm', inScope: true, note: 'Thuộc 6 nhóm hàng áp dụng trực tiếp CBAM (EU 2023/956).'},
  {id: 'fertilizer', label: 'Phân bón', inScope: true, note: 'Thuộc 6 nhóm hàng áp dụng trực tiếp CBAM (EU 2023/956).'},
  {id: 'electricity', label: 'Điện & Hydro', inScope: true, note: 'Hai nhóm còn lại trong danh mục 6 nhóm hàng CBAM giai đoạn đầu.'},
  {
    id: 'textile',
    label: 'Dệt may Việt Nam',
    inScope: false,
    note: 'PHÁT HIỆN ẢO GIÁC AI: Quy định (EU) 2023/956 CHƯA áp thuế CBAM trực tiếp lên dệt may giai đoạn 2023–2026! Ngành dệt may chịu tác động gián tiếp từ Chiến lược Dệt may Bền vững EU và rủi ro mở rộng trong tương lai.',
  },
];

export function ResponsibleAiLab() {
  const [checked, setChecked] = useState<number[]>([1, 2, 3, 4, 5, 6]);
  const [sectorId, setSectorId] = useState<string>('textile');

  const toggle = (id: number) =>
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const ready = checked.length === TRUST_PLUS.length;
  const sector = CBAM_SECTORS.find((s) => s.id === sectorId) ?? CBAM_SECTORS[5];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: 6-principle T.R.U.S.T.+ gate */}
      <div className="glass-card rounded-[20px] p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[0.68rem] tracking-[0.12em] text-cyan uppercase">
            Cổng rà soát 6 nguyên tắc khung T.R.U.S.T.+
          </p>
          <span className="rounded-full border border-emerald/40 bg-emerald-soft px-3 py-1 font-mono text-[0.7rem] font-semibold text-emerald-bright tabular">
            {checked.length} / 6 đạt
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {TRUST_PLUS.map((p) => {
            const on = checked.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => toggle(p.id)}
                aria-pressed={on}
                className={`flex w-full items-start gap-3 rounded-[14px] border px-3.5 py-2.5 text-left text-[0.84rem] transition-all ${
                  on
                    ? 'border-cyan/45 bg-cyan-soft text-ink'
                    : 'border-hairline bg-obsidian/65 text-ink-2 hover:border-cyan/30'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.68rem] font-semibold ${
                    on ? 'neon-cta' : 'border border-hairline bg-obsidian text-muted'
                  }`}
                >
                  {p.code}
                </span>
                <div>
                  <p className="font-mono text-[0.72rem] font-semibold text-cyan uppercase">
                    {p.id}. {p.name}
                  </p>
                  <p className="mt-0.5 text-[0.82rem] leading-snug text-ink-2">{p.text}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-2.5 rounded-[14px] border border-emerald/35 bg-obsidian/75 px-3.5 py-2.5 text-[0.82rem]">
          {ready ? (
            <ShieldCheck className="size-5 shrink-0 text-emerald-bright" aria-hidden="true" />
          ) : (
            <ShieldAlert className="size-5 shrink-0 text-cyan" aria-hidden="true" />
          )}
          <span className="text-ink-2">
            {ready
              ? 'Đạt đủ 6/6 nguyên tắc T.R.U.S.T.+ — sẵn sàng đính kèm Tuyên bố sử dụng AI chuẩn APA 7th.'
              : `Còn ${6 - checked.length} nguyên tắc chưa xác nhận theo chính sách ĐHQGHN.`}
          </span>
        </div>
      </div>

      {/* Right: CBAM EU 2023/956 Hallucination Auditor */}
      <div className="glass-card flex flex-col justify-between rounded-[20px] p-5">
        <div>
          <p className="font-mono text-[0.68rem] tracking-[0.12em] text-emerald-bright uppercase">
            Kiểm chứng Ảo giác Pháp lý · Quy định (EU) 2023/956 (CBAM)
          </p>
          <p className="mt-1.5 text-[0.84rem] text-ink-2">
            Chọn một nhóm ngành để đối chiếu xem có nằm trong diện chịu thuế CBAM trực tiếp giai đoạn 2023–2026 hay không:
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {CBAM_SECTORS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSectorId(s.id)}
                className={`rounded-full px-3 py-1.5 font-mono text-[0.68rem] transition-all ${
                  sectorId === s.id
                    ? s.inScope
                      ? 'neon-cta font-semibold'
                      : 'border border-cyan bg-cyan-soft font-semibold text-cyan'
                    : 'border border-hairline bg-obsidian/70 text-ink-2 hover:border-cyan'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div
            className={`mt-4 rounded-[16px] border p-4 ${
              sector.inScope
                ? 'border-emerald/45 bg-emerald-soft'
                : 'border-cyan/60 bg-obsidian/90 shadow-[0_0_26px_-12px_rgba(34,211,238,0.55)]'
            }`}
          >
            <div className="flex items-center gap-2 font-mono text-[0.72rem] font-semibold uppercase">
              <CheckCircle2
                className={`size-4 ${sector.inScope ? 'text-emerald-bright' : 'text-cyan'}`}
                aria-hidden="true"
              />
              <span className={sector.inScope ? 'text-emerald-bright' : 'text-cyan'}>
                {sector.inScope
                  ? 'HỢP LỆ · TRONG PHẠM VI CBAM 2023–2026'
                  : 'CẢNH BÁO ẢO GIÁC AI · CẦN CHỈNH SỬA'}
              </span>
            </div>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-ink">{sector.note}</p>
          </div>
        </div>

        <div className="mt-5 rounded-[14px] border border-hairline bg-obsidian/75 p-4">
          <p className="font-mono text-[0.64rem] tracking-[0.12em] text-cyan uppercase">
            3 mức phân loại chính sách AI — ĐHQGHN
          </p>
          <ul className="mt-2 space-y-1.5 text-[0.8rem] text-ink-2">
            <li>
              <strong className="text-ink">Mức 1 (Cấm hoàn toàn):</strong> Thi tập trung, đánh giá năng lực cốt lõi.
            </li>
            <li>
              <strong className="text-ink">Mức 2 (Có giới hạn):</strong> Gợi ý dàn ý, sửa ngữ pháp, tóm tắt tài liệu.
            </li>
            <li>
              <strong className="text-ink">Mức 3 (Tích hợp sâu):</strong> Lập trình, phân tích dữ liệu lớn — bắt buộc giải trình.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
