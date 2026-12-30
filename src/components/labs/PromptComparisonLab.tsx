import {useState} from 'react';

type Tier = 0 | 1 | 2;

interface TaskData {
  id: string;
  label: string;
  topic: string;
  tiers: Array<{
    name: string;
    techniques: string[];
    samplePrompt: string;
    highlights: string[];
    scores: {accuracy: number; structure: number; antiHallucination: number; value: number};
  }>;
}

const TASKS: TaskData[] = [
  {
    id: 'emulsion',
    label: 'Tác vụ 1 · Hệ nhũ tương',
    topic: 'Tóm tắt bài báo tổng quan về cơ chế liên kết hóa học & sự phân tách pha (Emulsion stability & Phase separation)',
    tiers: [
      {
        name: 'Prompt Cơ bản',
        techniques: ['Yêu cầu chung'],
        samplePrompt: '“Tóm tắt bài báo khoa học về tính ổn định và sự phân tách pha trong hệ nhũ tương.”',
        highlights: [
          'Độ chính xác trung bình; dễ gom chung chi tiết phụ thành ý chính.',
          'Trả về đoạn văn xuôi dài (unstructured text), khó tra cứu nhanh.',
          'Nguy cơ ảo giác cao do AI tự diễn giải mở rộng chung chung.',
        ],
        scores: {accuracy: 48, structure: 32, antiHallucination: 35, value: 38},
      },
      {
        name: 'Prompt Cải tiến',
        techniques: ['Chia 3 phần', 'Giới hạn độ dài'],
        samplePrompt: '“Tóm tắt bài báo theo 3 gạch đầu dòng: Mục tiêu, Phương pháp phân tích nhũ tương và Kết quả chính, tối đa 250 từ.”',
        highlights: [
          'Phân biệt rõ phương pháp và kết quả thực nghiệm.',
          'Bố cục 3 phần gạch đầu dòng dễ đọc hiểu nhanh trước giờ lên lớp.',
          'Nguy cơ sai lệch giảm nhờ giới hạn số mục và dung lượng.',
        ],
        scores: {accuracy: 76, structure: 78, antiHallucination: 74, value: 72},
      },
      {
        name: 'Prompt Nâng cao',
        techniques: ['Phân vai nghiên cứu', 'Khung Research Notes', 'Ràng buộc dữ liệu gốc'],
        samplePrompt: '“Đóng vai nghiên cứu sinh Hóa lý. Trích xuất bảng biến số định lượng, cơ chế tách pha và giới hạn thí nghiệm CHỈ từ văn bản đính kèm; nêu rõ mục nào bài báo không cung cấp.”',
        highlights: [
          'Lọc trúng biến số định lượng, thông số và luận điểm trung tâm.',
          'Chuẩn hóa theo khung trích dẫn học thuật, dùng trực tiếp làm Research Notes.',
          'Nguy cơ ảo giác rất thấp vì bị ép chỉ dùng dữ liệu văn bản và khai báo thiếu sót.',
        ],
        scores: {accuracy: 96, structure: 95, antiHallucination: 94, value: 96},
      },
    ],
  },
  {
    id: 'entropy',
    label: 'Tác vụ 2 · Entropi (S)',
    topic: 'Giải thích bản chất thống kê Boltzmann (W / Ω), Định luật II Nhiệt động lực học và năng lượng tự do Gibbs',
    tiers: [
      {
        name: 'Prompt Cơ bản',
        techniques: ['Câu hỏi định nghĩa'],
        samplePrompt: '“Giải thích khái niệm Entropi trong nhiệt động lực học.”',
        highlights: [
          'Nông; lặp lại lối mòn sáo rỗng “Entropi là thước đo mức độ hỗn loạn”.',
          'Định nghĩa khô khan, khó hình dung bản chất vật lý.',
          'Chỉ dừng ở mức nhớ vẹt thi trắc nghiệm nhận biết.',
        ],
        scores: {accuracy: 42, structure: 40, antiHallucination: 60, value: 35},
      },
      {
        name: 'Prompt Cải tiến',
        techniques: ['Ngữ cảnh sinh viên', 'Ví dụ thực tế'],
        samplePrompt: '“Giải thích Entropi và chiều của quá trình tự phát cho sinh viên Hóa năm nhất kèm ví dụ đời sống và liên hệ ΔS.”',
        highlights: [
          'Làm rõ được điều kiện tự phát của phản ứng ở mức vĩ mô.',
          'Ví dụ đời sống tạo neo liên tưởng nhanh, hỗ trợ ôn thi đại cương.',
          'Chưa đi sâu tới bản chất vi mô thống kê xác suất.',
        ],
        scores: {accuracy: 74, structure: 78, antiHallucination: 80, value: 75},
      },
      {
        name: 'Prompt Nâng cao',
        techniques: ['Chain-of-Thought 4 bước', 'Thống kê Boltzmann S = k ln Ω', 'Liên hệ ΔG'],
        samplePrompt: '“Đóng vai giảng viên Hóa lý. Dẫn dắt theo 4 bước: (1) Trạng thái vi mô Ω, (2) Phương trình Boltzmann S = k·ln(Ω), (3) Vì sao diễn giải ‘hỗn loạn’ dễ gây hiểu sai, (4) Vận dụng xét dấu ΔG = ΔH − TΔS.”',
        highlights: [
          'Giải thích tận gốc cơ chế thống kê xác suất (W hay Ω), triệt tiêu lối mòn tư duy.',
          'Dẫn dắt 4 bước logic chặt chẽ tạo hệ thống nhận thức liền mạch.',
          'Hỗ trợ tư duy phân tích sâu, vận dụng giải bài tập biến thiên năng lượng Gibbs.',
        ],
        scores: {accuracy: 97, structure: 96, antiHallucination: 92, value: 98},
      },
    ],
  },
  {
    id: 'sn1sn2',
    label: 'Tác vụ 3 · Cơ chế SN1 / SN2',
    topic: 'Tạo bộ câu hỏi ôn tập Cơ chế phản ứng thế ái nhân trên carbon no (SN1 và SN2 trong Hóa hữu cơ)',
    tiers: [
      {
        name: 'Prompt Cơ bản',
        techniques: ['Tạo trắc nghiệm chung'],
        samplePrompt: '“Tạo 5 câu hỏi trắc nghiệm ôn tập về phản ứng SN1 và SN2.”',
        highlights: [
          'Độ phân hóa rất thấp; kiểm tra thuộc lòng định nghĩa, phương án nhiễu ngô nghê.',
          'Giải thích sơ sài (“A đúng vì theo sách giáo khoa…”).',
          'Câu hỏi rời rạc, phân bố ngẫu nhiên không có ma trận đề.',
        ],
        scores: {accuracy: 45, structure: 36, antiHallucination: 58, value: 34},
      },
      {
        name: 'Prompt Cải tiến',
        techniques: ['Chỉ định cấp độ', 'Yêu cầu giải thích'],
        samplePrompt: '“Tạo bộ câu hỏi vận dụng về SN1 và SN2 bao gồm ảnh hưởng bậc carbon và dung môi phân cực, kèm giải thích đáp án đúng.”',
        highlights: [
          'Câu hỏi chuẩn mực hơn, phân bố tương đối cân đối.',
          'Giải thích được đáp án đúng nhưng bỏ qua lý do các phương án còn lại sai.',
          'Thiếu các biến số phức tạp và phản ứng cạnh tranh E1/E2.',
        ],
        scores: {accuracy: 75, structure: 74, antiHallucination: 78, value: 74},
      },
      {
        name: 'Prompt Nâng cao',
        techniques: ['Ma trận 4 biến số', 'Bẫy nhận thức Carbocation', 'Mổ xẻ đáp án sai'],
        samplePrompt: '“Thiết kế ma trận câu hỏi SN1/SN2 phủ đủ lập thể, dung môi (protic/aprotic), động học và cạnh tranh tách loại. Cài phương án nhiễu đánh trúng lỗi quên chuyển vị carbocation và phân tích chi tiết vì sao từng đáp án sai.”',
        highlights: [
          'Phương án nhiễu đánh trúng điểm mù tư duy (như quên chuyển vị carbocation).',
          'Phân tích chi tiết từng bẫy nhận thức, biến đáp án thành tài liệu tự học giá trị.',
          'Bám sát toàn diện ma trận năng lực: lập thể, dung môi, động học & phản ứng cạnh tranh.',
        ],
        scores: {accuracy: 96, structure: 97, antiHallucination: 93, value: 98},
      },
    ],
  },
];

export function PromptComparisonLab() {
  const [taskIdx, setTaskIdx] = useState(0);
  const [tier, setTier] = useState<Tier>(2);

  const task = TASKS[taskIdx];
  const current = task.tiers[tier];

  return (
    <div className="space-y-5">
      {/* Task & Tier selectors */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {TASKS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTaskIdx(i)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[0.7rem] uppercase transition-all ${
                taskIdx === i
                  ? 'neon-cta font-semibold'
                  : 'border border-hairline bg-obsidian/70 text-ink-2 hover:border-cyan hover:text-cyan'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['1. Cơ bản', '2. Cải tiến', '3. Nâng cao'] as const).map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setTier(idx as Tier)}
              className={`rounded-full px-3 py-1.5 font-mono text-[0.68rem] uppercase transition-all ${
                tier === idx
                  ? 'border border-emerald-bright bg-emerald-soft text-emerald-bright'
                  : 'border border-hairline bg-obsidian/60 text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        {/* Prompt & Comparative Findings */}
        <div className="glass-card rounded-[20px] p-5">
          <p className="font-mono text-[0.66rem] tracking-[0.12em] text-cyan uppercase">
            {task.topic}
          </p>

          <div className="mt-4 rounded-[14px] border border-cyan/30 bg-obsidian/80 p-4">
            <div className="flex flex-wrap gap-1.5">
              {current.techniques.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[5px] border border-emerald/40 bg-emerald-soft px-2 py-0.5 font-mono text-[0.62rem] text-emerald-bright uppercase"
                >
                  + {tag}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[0.9rem] leading-relaxed italic text-ink">{current.samplePrompt}</p>
          </div>

          <ul className="mt-4 space-y-2.5 text-[0.88rem] text-ink-2">
            {current.highlights.map((line) => (
              <li key={line} className="flex gap-2.5">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_8px_#22d3ee]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quantitative telemetry readout */}
        <div className="glass-card flex flex-col justify-between rounded-[20px] p-5">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.12em] text-emerald-bright uppercase">
              Chỉ số chất lượng đầu ra · {current.name}
            </p>

            <div className="mt-5 space-y-4">
              {[
                {label: 'Độ chính xác & Chiều sâu bản chất', v: current.scores.accuracy},
                {label: 'Cấu trúc trực quan & Tính sư phạm', v: current.scores.structure},
                {label: 'Khả năng kiểm soát ảo giác AI', v: current.scores.antiHallucination},
                {label: 'Giá trị tự học / Nghiên cứu Hóa học', v: current.scores.value},
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between font-mono text-[0.72rem]">
                    <span className="text-ink-2">{bar.label}</span>
                    <span className="font-semibold text-cyan tabular">{bar.v}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-obsidian">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan to-emerald transition-[width] duration-300"
                      style={{width: `${bar.v}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 rounded-[12px] border border-hairline bg-obsidian/70 px-3.5 py-2.5 font-mono text-[0.72rem] text-ink-2">
            Công cụ thực nghiệm: <span className="text-cyan">ChatGPT</span> · Báo cáo đối chiếu trọn vẹn trong{' '}
            <span className="text-emerald-bright">Câu 3.pdf (14 trang)</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
