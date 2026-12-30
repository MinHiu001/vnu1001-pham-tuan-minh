import {Copy, FileText, Folder, RotateCcw, Scissors, Trash2} from 'lucide-react';
import {useState} from 'react';

interface FileNode {
  id: string;
  name: string;
  location: 'root' | 'tailieu' | 'trash';
  originalLocation?: 'root' | 'tailieu';
  content: string;
  role: 'Bản gốc' | 'Bản sao' | 'Tệp di chuyển';
}

const INITIAL_FILES: FileNode[] = [
  {
    id: 'orig-note',
    name: 'GhiChu.txt',
    location: 'root',
    content: 'Tài liệu thực hành File Explorer — Phạm Tuấn Minh (26001362)',
    role: 'Bản gốc',
  },
];

export function FileSystemLab() {
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);
  const [hasTailieu, setHasTailieu] = useState(false);
  const [renamed, setRenamed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editedCopy, setEditedCopy] = useState(false);
  const [movedDone, setMovedDone] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    'Khởi tạo thư mục chính Documents/ThucHanh_PhamTuanMinh/ với tệp GhiChu.txt.',
  ]);

  const pushLog = (entry: string) => setLogs((prev) => [entry, ...prev].slice(0, 6));

  const stepRenameAndFolder = () => {
    setHasTailieu(true);
    setRenamed(true);
    setFiles((prev) =>
      prev.map((f) => (f.id === 'orig-note' ? {...f, name: 'GhiChuQuanTrong.txt'} : f)),
    );
    pushLog('Bước 6–7: Đổi tên GhiChu.txt → GhiChuQuanTrong.txt và tạo thư mục con TaiLieu/.');
  };

  const stepCopy = () => {
    if (!renamed) stepRenameAndFolder();
    if (copied) return;
    setCopied(true);
    setFiles((prev) => [
      ...prev.map((f) => (f.id === 'orig-note' ? {...f, name: 'GhiChuQuanTrong.txt'} : f)),
      {
        id: 'copy-note',
        name: 'GhiChuQuanTrong.txt',
        location: 'tailieu',
        content: 'Tài liệu thực hành File Explorer — Phạm Tuấn Minh (26001362)',
        role: 'Bản sao',
      },
    ]);
    pushLog('Bước 8 (Ctrl+C / Ctrl+V): Sao chép GhiChuQuanTrong.txt sang TaiLieu/. Hiện có 2 bản độc lập.');
  };

  const stepEditCopy = () => {
    if (!files.some((f) => f.id === 'copy-note' && f.location === 'tailieu')) return;
    setEditedCopy(true);
    setFiles((prev) =>
      prev.map((f) =>
        f.id === 'copy-note'
          ? {...f, content: 'Đã chỉnh sửa bản sao trong TaiLieu/ — bản gốc ở thư mục chính giữ nguyên.'}
          : f,
      ),
    );
    pushLog('Kiểm chứng: Sửa bản sao trong TaiLieu/ không làm thay đổi bản gốc ở ThucHanh_PhamTuanMinh/.');
  };

  const stepCreateAndMove = () => {
    if (!hasTailieu) setHasTailieu(true);
    if (!movedDone) {
      setMovedDone(true);
      setFiles((prev) => [
        ...prev,
        {
          id: 'move-file',
          name: 'DiChuyen.txt',
          location: 'tailieu',
          content: 'Đã cắt từ ThucHanh_PhamTuanMinh/ sang TaiLieu/ bằng Ctrl+X / Ctrl+V.',
          role: 'Tệp di chuyển',
        },
      ]);
      pushLog('Bước 9 (Ctrl+X / Ctrl+V): Tạo DiChuyen.txt rồi di chuyển vào TaiLieu/ — biến mất ở thư mục chính.');
    }
  };

  const stepSoftDelete = () => {
    if (!files.some((f) => f.id === 'copy-note' && f.location === 'tailieu')) return;
    setFiles((prev) =>
      prev.map((f) =>
        f.id === 'copy-note' ? {...f, location: 'trash', originalLocation: 'tailieu'} : f,
      ),
    );
    pushLog('Bước 10 (Delete): Đưa GhiChuQuanTrong.txt từ TaiLieu/ vào Recycle Bin (có thể Restore).');
  };

  const stepRestore = () => {
    if (!files.some((f) => f.id === 'copy-note' && f.location === 'trash')) return;
    setFiles((prev) =>
      prev.map((f) =>
        f.id === 'copy-note' ? {...f, location: f.originalLocation ?? 'tailieu'} : f,
      ),
    );
    pushLog('Bước 12 (Restore): Khôi phục GhiChuQuanTrong.txt từ Recycle Bin về đúng thư mục TaiLieu/.');
  };

  const stepPermanentDelete = () => {
    if (!files.some((f) => f.id === 'move-file' && f.location === 'tailieu')) return;
    setFiles((prev) => prev.filter((f) => f.id !== 'move-file'));
    pushLog('Bước 11 (Shift + Delete): Xóa vĩnh viễn DiChuyen.txt — bỏ qua Recycle Bin, không thể khôi phục.');
  };

  const resetAll = () => {
    setFiles(INITIAL_FILES);
    setHasTailieu(false);
    setRenamed(false);
    setCopied(false);
    setEditedCopy(false);
    setMovedDone(false);
    setLogs(['Đã đặt lại mô phỏng về thư mục Documents/ThucHanh_PhamTuanMinh/.']);
  };

  const rootFiles = files.filter((f) => f.location === 'root');
  const tailieuFiles = files.filter((f) => f.location === 'tailieu');
  const trashFiles = files.filter((f) => f.location === 'trash');
  const hasCopyInTailieu = tailieuFiles.some((f) => f.id === 'copy-note');
  const hasCopyInTrash = trashFiles.some((f) => f.id === 'copy-note');
  const hasMoveInTailieu = tailieuFiles.some((f) => f.id === 'move-file');

  const btn =
    'inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-hairline bg-obsidian/70 px-3.5 py-2 font-mono text-[0.7rem] tracking-[0.05em] text-ink transition-colors hover:border-cyan hover:text-cyan disabled:cursor-not-allowed disabled:opacity-35';

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {label: 'ThucHanh_PhamTuanMinh/', value: rootFiles.length},
          {label: 'Thư mục con TaiLieu/', value: tailieuFiles.length},
          {label: 'Recycle Bin', value: trashFiles.length},
          {label: 'Tổng bản đang sống', value: rootFiles.length + tailieuFiles.length},
        ].map((m) => (
          <div key={m.label} className="glass-card rounded-[16px] px-4 py-3">
            <p className="truncate font-mono text-[0.64rem] tracking-[0.08em] text-muted uppercase">{m.label}</p>
            <p className="mt-1 font-display text-[1.6rem] leading-none font-semibold text-cyan tabular">
              {m.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={stepRenameAndFolder} disabled={renamed} className={btn}>
          <Folder className="size-3.5 text-cyan" aria-hidden="true" />
          Đổi tên + Tạo TaiLieu/
        </button>
        <button type="button" onClick={stepCopy} disabled={copied} className={btn}>
          <Copy className="size-3.5 text-cyan" aria-hidden="true" />
          Ctrl+C / Ctrl+V
        </button>
        <button type="button" onClick={stepEditCopy} disabled={!hasCopyInTailieu || editedCopy} className={btn}>
          <FileText className="size-3.5 text-emerald-bright" aria-hidden="true" />
          Sửa bản sao
        </button>
        <button type="button" onClick={stepCreateAndMove} disabled={movedDone} className={btn}>
          <Scissors className="size-3.5 text-cyan" aria-hidden="true" />
          Ctrl+X / Ctrl+V (DiChuyen.txt)
        </button>
        <button type="button" onClick={stepSoftDelete} disabled={!hasCopyInTailieu} className={btn}>
          <Trash2 className="size-3.5 text-cyan" aria-hidden="true" />
          Delete (Recycle Bin)
        </button>
        <button type="button" onClick={stepRestore} disabled={!hasCopyInTrash} className={btn}>
          <RotateCcw className="size-3.5 text-emerald-bright" aria-hidden="true" />
          Restore (Khôi phục)
        </button>
        <button type="button" onClick={stepPermanentDelete} disabled={!hasMoveInTailieu} className={btn}>
          <Trash2 className="size-3.5 text-emerald-bright" aria-hidden="true" />
          Shift+Delete (Vĩnh viễn)
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="neon-cta inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[0.7rem] font-semibold tracking-[0.06em] uppercase"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Đặt lại
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {title: 'ThucHanh_PhamTuanMinh/', sub: 'Thư mục làm việc chính', list: rootFiles, dashed: false},
          {
            title: 'ThucHanh_PhamTuanMinh/TaiLieu/',
            sub: hasTailieu ? 'Thư mục con đã tạo' : 'Chưa tạo (bấm bước đầu)',
            list: tailieuFiles,
            dashed: !hasTailieu,
          },
          {title: 'Recycle Bin (Thùng rác)', sub: 'Lưu tệp xóa tạm bằng Delete', list: trashFiles, dashed: true},
        ].map((pane) => (
          <div
            key={pane.title}
            className={`rounded-[20px] border p-4 ${
              pane.dashed
                ? 'border-dashed border-hairline bg-obsidian/55'
                : 'glass-card'
            }`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2.5">
              <div className="min-w-0">
                <p className="truncate font-mono text-[0.72rem] font-semibold text-cyan">{pane.title}</p>
                <p className="text-[0.75rem] text-muted">{pane.sub}</p>
              </div>
              <span className="shrink-0 font-mono text-[0.7rem] text-emerald-bright tabular">
                {pane.list.length} tệp
              </span>
            </div>

            <div className="mt-3 min-h-[116px] space-y-2.5">
              {pane.list.length === 0 ? (
                <p className="py-7 text-center font-mono text-[0.72rem] text-muted">Trống</p>
              ) : (
                pane.list.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-[12px] border border-cyan/30 bg-cyan-soft px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.78rem] font-semibold text-ink">{f.name}</span>
                      <span className="rounded-[5px] border border-emerald/40 bg-emerald-soft px-1.5 py-0.5 font-mono text-[0.6rem] text-emerald-bright uppercase">
                        {f.role}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.78rem] leading-snug text-ink-2">{f.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-[16px] px-4 py-3">
        <p className="font-mono text-[0.65rem] tracking-[0.12em] text-cyan uppercase">
          Nhật ký thao tác File Explorer
        </p>
        <ul className="mt-2 space-y-1 font-mono text-[0.74rem] text-ink-2">
          {logs.map((entry, idx) => (
            <li key={`${idx}-${entry}`} className={idx === 0 ? 'font-medium text-ink' : 'opacity-65'}>
              {idx === 0 ? '▸ ' : '· '}
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
