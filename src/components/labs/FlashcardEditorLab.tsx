import {useState} from 'react';

type ToolId = 'gemini' | 'bing' | 'canva';

const TOOLS: Array<{
  id: ToolId;
  step: string;
  name: string;
  role: string;
  speed: number;
  accuracy: number;
  creativity: number;
  summary: string;
  humanFix: string;
}> = [
  {
    id: 'gemini',
    step: 'Bước 01',
    name: 'Google Gemini',
    role: 'Nhà biên kịch nội dung',
    speed: 96,
    accuracy: 80,
    creativity: 74,
    summary: 'Phân vai chuyên gia giáo dục phân tích 3 cơ hội và 3 thách thức của AI đối với học sinh Việt Nam dưới 10 giây.',
    humanFix: 'Bắt buộc kiểm chứng sự thật (fact-check) và lọc bỏ dẫn chứng bị AI ảo giác.',
  },
  {
    id: 'bing',
    step: 'Bước 02',
    name: 'Bing Image Creator (DALL-E 3)',
    role: 'Họa sĩ minh họa',
    speed: 68,
    accuracy: 62,
    creativity: 95,
    summary: 'Tinh chỉnh từ prompt đơn điệu sang prompt tiếng Anh chi tiết ánh sáng điện ảnh (Vietnamese student + friendly holographic AI).',
    humanFix: 'Chọn phương án 2/4, dùng Photoshop sửa lỗi thừa ngón tay và điều chỉnh prompt để khử thiên kiến giới tính/chủng tộc.',
  },
  {
    id: 'canva',
    step: 'Bước 03',
    name: 'Canva Magic Design',
    role: 'Nhà thiết kế dàn trang',
    speed: 86,
    accuracy: 72,
    creativity: 68,
    summary: 'Đề xuất nhanh nhiều mẫu bố cục slide tự động từ nội dung Gemini và hình ảnh đã hậu kỳ.',
    humanFix: 'Chỉnh sửa lại lỗi font chữ tiếng Việt, cân đối khoảng trắng và giữ dấu ấn thẩm mỹ riêng.',
  },
];

export function FlashcardEditorLab() {
  const [toolId, setToolId] = useState<ToolId>('bing');
  const [workflowMode, setWorkflowMode] = useState<'before' | 'copilot'>('copilot');
  const [biasFixed, setBiasFixed] = useState(true);

  const tool = TOOLS.find((t) => t.id === toolId) ?? TOOLS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      {/* Left: 3-Tool Pipeline & Benchmarks */}
      <div className="glass-card rounded-[20px] p-5">
        <p className="font-mono text-[0.68rem] tracking-[0.12em] text-cyan uppercase">
          Chuỗi sáng tạo khép kín 3 công cụ AI
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setToolId(t.id)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[0.68rem] uppercase transition-all ${
                toolId === t.id
                  ? 'neon-cta font-semibold'
                  : 'border border-hairline bg-obsidian/70 text-ink-2 hover:border-cyan hover:text-cyan'
              }`}
            >
              {t.step} · {t.name}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-[14px] border border-cyan/30 bg-obsidian/75 p-4">
          <p className="font-mono text-[0.68rem] text-emerald-bright uppercase">{tool.role}</p>
          <p className="mt-1.5 text-[0.9rem] text-ink">{tool.summary}</p>
          <p className="mt-2.5 border-t border-hairline pt-2.5 text-[0.84rem] text-ink-2">
            <strong className="text-cyan">Can thiệp của Senior Editor:</strong> {tool.humanFix}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {[
            {label: 'Tốc độ tạo sinh', v: tool.speed},
            {label: 'Độ chính xác chi tiết (không lỗi)', v: tool.accuracy},
            {label: 'Tính sáng tạo đa dạng', v: tool.creativity},
          ].map((m) => (
            <div key={m.label}>
              <div className="flex justify-between font-mono text-[0.72rem]">
                <span className="text-ink-2">{m.label}</span>
                <span className="font-semibold text-cyan tabular">{m.v}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-obsidian">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan to-emerald transition-[width] duration-300"
                  style={{width: `${m.v}%`}}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: 70/30 -> 10/90 Co-pilot Shift & Bias Fix */}
      <div className="flex flex-col justify-between gap-4">
        <div className="glass-card rounded-[20px] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[0.68rem] tracking-[0.12em] text-emerald-bright uppercase">
              Phân bổ thời gian sáng tạo
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setWorkflowMode('before')}
                className={`rounded-full px-2.5 py-1 font-mono text-[0.62rem] uppercase ${
                  workflowMode === 'before'
                    ? 'border border-cyan bg-cyan-soft text-cyan'
                    : 'border border-hairline text-muted'
                }`}
              >
                Trước đây
              </button>
              <button
                type="button"
                onClick={() => setWorkflowMode('copilot')}
                className={`rounded-full px-2.5 py-1 font-mono text-[0.62rem] uppercase ${
                  workflowMode === 'copilot'
                    ? 'neon-cta font-semibold'
                    : 'border border-hairline text-muted'
                }`}
              >
                Co-pilot AI
              </button>
            </div>
          </div>

          <div className="mt-4 flex h-9 overflow-hidden rounded-full border border-hairline bg-obsidian">
            <div
              className="flex items-center justify-center bg-cyan/30 font-mono text-[0.7rem] font-semibold text-cyan transition-[width] duration-500"
              style={{width: workflowMode === 'before' ? '70%' : '10%'}}
            >
              {workflowMode === 'before' ? '70%' : '10%'}
            </div>
            <div
              className="flex items-center justify-center bg-emerald/35 font-mono text-[0.7rem] font-semibold text-emerald-bright transition-[width] duration-500"
              style={{width: workflowMode === 'before' ? '30%' : '90%'}}
            >
              {workflowMode === 'before' ? '30%' : '90% Senior Editor'}
            </div>
          </div>

          <p className="mt-3 text-[0.84rem] leading-relaxed text-ink-2">
            {workflowMode === 'before'
              ? 'Trước đây tốn 70% thời gian bí ý tưởng & tìm tư liệu, chỉ còn 30% trau chuốt sản phẩm.'
              : 'Nay AI rút giai đoạn khởi tạo ý tưởng xuống 10%, giải phóng 90% thời gian để người học đóng vai Biên tập viên cấp cao kiểm duyệt & thổi hồn.'}
          </p>
        </div>

        <div className="glass-card rounded-[20px] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[0.68rem] tracking-[0.12em] text-cyan uppercase">
              Kiểm soát Thiên kiến (Bias) &amp; Ghi nguồn
            </p>
            <button
              type="button"
              onClick={() => setBiasFixed((v) => !v)}
              className="rounded-full border border-cyan/40 bg-cyan-soft px-3 py-1 font-mono text-[0.62rem] text-cyan uppercase"
            >
              {biasFixed ? 'Đã khử Bias' : 'Prompt mặc định'}
            </button>
          </div>
          <p className="mt-3 text-[0.84rem] leading-relaxed text-ink-2">
            {biasFixed
              ? 'Prompt tinh chỉnh rõ bối cảnh văn hóa → tạo hình nữ giáo sư Á Đông & sinh viên Việt Nam thân thiện, kèm ghi chú minh bạch “Hình ảnh được tạo bởi AI với sự chỉ đạo của con người”.'
              : 'Prompt ngắn “vẽ một giáo sư” khiến mô hình mặc định sinh ảnh nam giới lớn tuổi da trắng do thiên kiến dữ liệu huấn luyện.'}
          </p>
        </div>
      </div>
    </div>
  );
}
