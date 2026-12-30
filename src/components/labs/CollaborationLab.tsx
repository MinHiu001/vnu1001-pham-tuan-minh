import {ArrowRight, Check, FileVideo, MessageSquare, RotateCcw} from 'lucide-react';
import {useState} from 'react';

type ColumnId = 'todo' | 'doing' | 'done';

interface TrelloCard {
  id: string;
  title: string;
  assignee: string;
  col: ColumnId;
  checklist: Array<{label: string; done: boolean}>;
}

const INITIAL_CARDS: TrelloCard[] = [
  {
    id: 'slide',
    title: 'Thiết kế slide báo cáo dự án',
    assignee: 'Phạm Tuấn Minh (Trưởng nhóm)',
    col: 'doing',
    checklist: [
      {label: 'Lên bố cục', done: true},
      {label: 'Viết text', done: true},
      {label: 'Chèn hình ảnh', done: false},
      {label: 'Rà soát chính tả', done: false},
    ],
  },
  {
    id: 'research',
    title: 'Nghiên cứu AI trong Ngoại ngữ & Giáo dục',
    assignee: 'Thành viên A · B',
    col: 'done',
    checklist: [
      {label: 'Tổng hợp tài liệu tham khảo', done: true},
      {label: 'Viết chung trên Google Docs', done: true},
      {label: 'Góp ý Comment & Suggesting', done: true},
    ],
  },
  {
    id: 'video',
    title: 'Quay & chuẩn hóa kho video Drive',
    assignee: 'Thành viên C · D',
    col: 'todo',
    checklist: [
      {label: 'Tải lên Giáo viên 1.mov & 2.mov', done: true},
      {label: 'Tải lên Học sinh.mov & speaking.mov', done: false},
    ],
  },
];

const DRIVE_VIDEOS = [
  'Giáo viên 1.mov',
  'Giáo viên 2.mov',
  'Học sinh.mov',
  'Học sinh 2.mov',
  'speaking.mov',
];

export function CollaborationLab() {
  const [cards, setCards] = useState<TrelloCard[]>(INITIAL_CARDS);
  const [docsMode, setDocsMode] = useState<'suggesting' | 'direct'>('suggesting');

  const toggleCheck = (cardId: string, itemIdx: number) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id !== cardId) return c;
        const nextList = c.checklist.map((it, idx) =>
          idx === itemIdx ? {...it, done: !it.done} : it,
        );
        const allDone = nextList.every((x) => x.done);
        return {...c, checklist: nextList, col: allDone ? 'done' : c.col === 'todo' ? 'doing' : c.col};
      }),
    );
  };

  const advanceCard = (cardId: string) => {
    const order: ColumnId[] = ['todo', 'doing', 'done'];
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId ? {...c, col: order[(order.indexOf(c.col) + 1) % order.length]} : c,
      ),
    );
  };

  return (
    <div className="space-y-5">
      {/* Top 3-column Trello Kanban */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[0.7rem] tracking-[0.12em] text-cyan uppercase">
          1. Bảng Trello: To Do – Doing – Done (Bấm tick Checklist để cập nhật thanh tiến độ)
        </p>
        <button
          type="button"
          onClick={() => setCards(INITIAL_CARDS)}
          className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-muted uppercase hover:text-cyan"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Đặt lại bảng
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            {id: 'todo', label: 'To Do · Việc cần làm'},
            {id: 'doing', label: 'Doing · Đang triển khai'},
            {id: 'done', label: 'Done · Đã nghiệm thu'},
          ] as Array<{id: ColumnId; label: string}>
        ).map((col) => {
          const items = cards.filter((c) => c.col === col.id);
          return (
            <div key={col.id} className="glass-card rounded-[20px] p-4">
              <div className="flex items-center justify-between border-b border-hairline pb-2.5">
                <span className="font-mono text-[0.72rem] font-semibold text-cyan uppercase">
                  {col.label}
                </span>
                <span className="font-mono text-[0.68rem] text-emerald-bright tabular">
                  {items.length}
                </span>
              </div>

              <div className="mt-3 min-h-[140px] space-y-3">
                {items.length === 0 ? (
                  <p className="py-8 text-center font-mono text-[0.72rem] text-muted">Không có thẻ</p>
                ) : (
                  items.map((card) => {
                    const doneCount = card.checklist.filter((x) => x.done).length;
                    const pct = Math.round((doneCount / card.checklist.length) * 100);
                    return (
                      <div key={card.id} className="rounded-[14px] border border-hairline bg-obsidian/75 p-3.5">
                        <p className="text-[0.88rem] font-semibold text-ink">{card.title}</p>
                        <p className="mt-0.5 font-mono text-[0.66rem] text-muted">{card.assignee}</p>

                        <div className="mt-2.5 flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-obsidian-3">
                            <div
                              className="h-full bg-gradient-to-r from-cyan to-emerald transition-[width] duration-300"
                              style={{width: `${pct}%`}}
                            />
                          </div>
                          <span className="font-mono text-[0.64rem] text-cyan tabular">{pct}%</span>
                        </div>

                        <ul className="mt-2.5 space-y-1.5">
                          {card.checklist.map((item, idx) => (
                            <li key={item.label}>
                              <button
                                type="button"
                                onClick={() => toggleCheck(card.id, idx)}
                                className="flex w-full items-center gap-2 text-left text-[0.78rem] text-ink-2 hover:text-ink"
                              >
                                <span
                                  className={`inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border ${
                                    item.done
                                      ? 'border-emerald bg-emerald text-obsidian'
                                      : 'border-hairline bg-obsidian'
                                  }`}
                                >
                                  {item.done && <Check className="size-3" aria-hidden="true" />}
                                </span>
                                <span className={item.done ? 'line-through opacity-60' : ''}>
                                  {item.label}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => advanceCard(card.id)}
                          className="mt-3 inline-flex items-center gap-1 font-mono text-[0.64rem] tracking-[0.06em] text-cyan uppercase hover:underline"
                        >
                          Kéo sang cột kế
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom: Google Docs Suggesting + Google Drive video/ */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass-card rounded-[20px] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-cyan uppercase">
              <MessageSquare className="size-3.5" aria-hidden="true" />
              2. Google Docs · Tránh xung đột chỉnh sửa
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setDocsMode('suggesting')}
                className={`rounded-full px-2.5 py-1 font-mono text-[0.62rem] uppercase ${
                  docsMode === 'suggesting'
                    ? 'neon-cta font-semibold'
                    : 'border border-hairline text-muted'
                }`}
              >
                Comment &amp; Suggesting
              </button>
              <button
                type="button"
                onClick={() => setDocsMode('direct')}
                className={`rounded-full px-2.5 py-1 font-mono text-[0.62rem] uppercase ${
                  docsMode === 'direct'
                    ? 'border border-cyan bg-cyan-soft text-cyan'
                    : 'border border-hairline text-muted'
                }`}
              >
                Sửa đè trực tiếp
              </button>
            </div>
          </div>

          <p className="mt-3 rounded-[12px] border border-hairline bg-obsidian/75 p-3 text-[0.84rem] leading-relaxed text-ink-2">
            {docsMode === 'suggesting'
              ? 'An toàn: Mọi góp ý hiển thị dưới dạng đề xuất kèm tên thành viên và lưu dấu mốc trong Lịch sử chỉnh sửa (Version History) để khôi phục bất kỳ lúc nào.'
              : 'Rủi ro cao: Nhiều thành viên cùng sửa trực tiếp dễ ghi đè nhầm phần nội dung của nhau và làm mất dữ liệu quan trọng.'}
          </p>
        </div>

        <div className="glass-card rounded-[20px] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-emerald-bright uppercase">
            <FileVideo className="size-3.5" aria-hidden="true" />
            3. Google Drive · Thư mục chuẩn hóa “video/”
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {DRIVE_VIDEOS.map((file) => (
              <span
                key={file}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-emerald/35 bg-emerald-soft px-3 py-1.5 font-mono text-[0.72rem] text-ink"
              >
                <FileVideo className="size-3.5 text-emerald-bright" aria-hidden="true" />
                {file}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
