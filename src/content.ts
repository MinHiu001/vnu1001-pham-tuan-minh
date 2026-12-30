/**
 * ============================================================================
 * TỆP CẤU HÌNH & NỘI DUNG DUY NHẤT (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Toàn bộ nội dung 6 bài thực hành và Tổng kết của Phạm Tuấn Minh (MSV: 26001362)
 * được đồng bộ từ 6 báo cáo PDF thật (public/pdfs/bai-1.pdf → bai-6.pdf).
 */

export type RouteId =
  | 'home'
  | 'bai-1'
  | 'bai-2'
  | 'bai-3'
  | 'bai-4'
  | 'bai-5'
  | 'bai-6'
  | 'tong-ket';

export interface DataTableBlock {
  headers: string[];
  rows: string[][];
}

export interface DetailBlock {
  heading: string;
  intro?: string;
  items?: Array<{
    label: string;
    body: string;
    mono?: boolean;
  }>;
  paragraphs?: string[];
  table?: DataTableBlock;
  quoteBox?: {
    label: string;
    text: string;
  };
}

export interface LessonData {
  id: Exclude<RouteId, 'home' | 'tong-ket'>;
  number: string;
  code: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  question: string;
  metricBadge: string;
  objective: string;
  stepsIntro?: string;
  steps: Array<{
    title: string;
    body: string;
  }>;
  productIntro: string;
  detailBlocks: DetailBlock[];
  takeaway: string;
  labTitle: string;
  labSubtitle: string;
  pdf: {
    fileName: string;
    fileLabel: string;
    pageCount: number;
    pagesLabel: string;
    localUrl: string;
    sections: Array<{
      range: string;
      summary: string;
    }>;
  };
  prevRoute: RouteId;
  prevLabel: string;
  nextRoute: RouteId;
  nextLabel: string;
}

export const student = {
  courseCode: 'VNU1001',
  portfolioLabel: 'VNU1001 · HỒ SƠ HỌC TẬP SỐ · HÓA DƯỢC',
  name: 'Phạm Tuấn Minh',
  wordmark: 'VNU1001 · PHẠM TUẤN MINH',
  studentId: '26001362',
  program: 'K71 Hóa dược',
  faculty: 'Khoa Hóa học, Đại học Quốc gia Hà Nội',
  fullAffiliation: 'K71 Hóa dược · Khoa Hóa học, Đại học Quốc gia Hà Nội',
  club: 'HUS Chemistry Club',
  coordinates: '21.0285°N 105.8048°E · HUS — ĐHQGHN',
  email: '26001362@hus.edu.vn',
  manifestoPrefix: 'Nếu Hóa học là ngôn ngữ của vật chất, thì Công nghệ số chính là ',
  manifestoEmphasis: 'lăng kính',
  manifestoSuffix: ' giúp chúng ta đọc vị và tái tạo thế giới phân tử ở tốc độ ánh sáng.',
  manifestoFull:
    'Nếu Hóa học là ngôn ngữ của vật chất, thì Công nghệ số chính là lăng kính giúp chúng ta đọc vị và tái tạo thế giới phân tử ở tốc độ ánh sáng.',
  footerNote:
    'Hồ sơ học tập số học phần VNU1001 tích hợp trực tiếp 6 báo cáo thực hành PDF gốc (42 trang) và 7 phòng mô phỏng tương tác chuyên ngành Hóa dược.',
};

export const navItems: Array<{id: RouteId; label: string; short: string}> = [
  {id: 'home', label: 'Trang chủ', short: 'Trang chủ'},
  {id: 'bai-1', label: 'Bài 1', short: 'Bài 1'},
  {id: 'bai-2', label: 'Bài 2', short: 'Bài 2'},
  {id: 'bai-3', label: 'Bài 3', short: 'Bài 3'},
  {id: 'bai-4', label: 'Bài 4', short: 'Bài 4'},
  {id: 'bai-5', label: 'Bài 5', short: 'Bài 5'},
  {id: 'bai-6', label: 'Bài 6', short: 'Bài 6'},
  {id: 'tong-ket', label: 'Tổng kết', short: 'Tổng kết'},
];

export const homeCopy = {
  directoryHeading: '06 bài thực hành chuyên đề',
  directoryIntro:
    'Chọn từng bài để xem mục tiêu, các bước thực hiện, bảng phân tích chi tiết, phòng mô phỏng tương tác và bản báo cáo PDF gốc của Phạm Tuấn Minh (MSV: 26001362).',
  trajectoryEyebrow: 'QUANG PHỔ LỘ TRÌNH · 06 CHẶNG THỰC HÀNH',
  trajectoryHeading: 'Sáu chặng làm chủ năng lực số ngành Hóa dược.',
  reelEyebrow: 'HỒ SƠ BÁO CÁO & MÔ PHỎNG',
  reelHeading: 'Từ quản trị tệp đến CADD, Prompt Hóa học và khung T.R.U.S.T.+',
  reelBody:
    'Mỗi tấm thẻ kính mờ mở ra trọn vẹn báo cáo PDF gốc của Phạm Tuấn Minh cùng công cụ trực quan hóa tương tác thiết kế riêng cho từng chủ đề.',
  pillars: [
    {
      code: '01',
      metric: '06 bài',
      title: 'Báo cáo thực hành thật',
      body: 'Đồng bộ từ 6 tệp PDF của Phạm Tuấn Minh (MSV 26001362): File Explorer, CADD Hóa dược, Prompt Hóa học, Trello/Docs/Drive, 3 công cụ AI & T.R.U.S.T.+',
    },
    {
      code: '02',
      metric: '42 trang',
      title: 'PDF nhúng trực tiếp',
      body: 'Xem và tải ngay cả 6 tệp báo cáo PDF gốc ngay trong từng bài và tại menu Tải PDF trên thanh điều hướng.',
    },
    {
      code: '03',
      metric: '07 lab',
      title: 'Mô phỏng tương tác',
      body: 'Trực quan hóa hệ tệp, thang chấm 100 điểm CADD/EGFR, 3 tác vụ Prompt Hóa học, Trello, Co-pilot AI và kiểm định CBAM.',
    },
  ],
};

export const lessons: LessonData[] = [
  {
    id: 'bai-1',
    number: '01',
    code: 'BÀI 01',
    eyebrow: 'BÀI 1 · QUẢN TRỊ DỮ LIỆU WINDOWS',
    title: 'Thao tác cơ bản với tệp tin và thư mục',
    shortTitle: 'Tệp tin & thư mục',
    question:
      'Làm sao tổ chức, sao chép, di chuyển, xóa và khôi phục tệp tin học tập một cách khoa học trên Windows File Explorer?',
    metricBadge: '12 thao tác thực hành · File Explorer · 5 trang PDF',
    objective:
      'Thành thạo các thao tác quản lý dữ liệu cơ bản trên hệ điều hành Windows thông qua File Explorer nhằm tổ chức, lưu trữ và bảo vệ tệp tin học tập một cách khoa học.',
    steps: [
      {
        title: 'Mở File Explorer và truy cập ổ đĩa/thư mục',
        body: 'Mở File Explorer (nhấn Windows + E hoặc nhấp vào biểu tượng thư mục trên thanh tác vụ) và truy cập ổ đĩa không phải ổ hệ thống (D:/E:) hoặc thư mục Documents.',
      },
      {
        title: 'Tạo cây thư mục làm việc',
        body: 'Tạo thư mục làm việc chính (ThucHanh_PhamTuanMinh) và thư mục con (TaiLieu) bên trong.',
      },
      {
        title: 'Tạo và đổi tên tệp văn bản',
        body: 'Tạo tệp văn bản mới (GhiChu.txt) và thực hiện đổi tên thành GhiChuQuanTrong.txt, giữ nguyên phần mở rộng .txt.',
      },
      {
        title: 'Sao chép tệp (Copy & Paste)',
        body: 'Thực hiện sao chép tệp (Copy & Paste / Ctrl+C, Ctrl+V) từ thư mục chính ThucHanh_PhamTuanMinh sang thư mục con TaiLieu.',
      },
      {
        title: 'Di chuyển tệp (Cut & Paste)',
        body: 'Tạo tệp DiChuyen.txt trong thư mục chính và thực hiện di chuyển (Cut & Paste / Ctrl+X, Ctrl+V) vào thư mục TaiLieu — xác nhận tệp biến mất ở vị trí cũ.',
      },
      {
        title: 'Xóa tạm thời, xóa vĩnh viễn và khôi phục',
        body: 'Thực hành xóa tệp tạm thời bằng Delete (chuyển vào Recycle Bin), xóa vĩnh viễn DiChuyen.txt bằng Shift + Delete và khôi phục GhiChuQuanTrong.txt từ Thùng rác (Restore).',
      },
    ],
    productIntro:
      'Báo cáo thực hành 5 trang ghi lại đầy đủ 12 thao tác trực quan bằng ảnh chụp màn hình trên Windows File Explorer, theo dõi chính xác vòng đời từng tệp qua thư mục chính, thư mục con TaiLieu và Recycle Bin.',
    detailBlocks: [
      {
        heading: 'Đối chiếu trạng thái tệp sau từng nhóm lệnh',
        items: [
          {
            label: 'Thư mục chính',
            body: 'ThucHanh_PhamTuanMinh/ chứa bản gốc GhiChuQuanTrong.txt và thư mục con TaiLieu/.',
            mono: true,
          },
          {
            label: 'Sao chép (Ctrl+C / V)',
            body: 'GhiChuQuanTrong.txt tồn tại độc lập ở cả ThucHanh_PhamTuanMinh/ và TaiLieu/.',
          },
          {
            label: 'Di chuyển (Ctrl+X / V)',
            body: 'DiChuyen.txt biến mất khỏi thư mục gốc và chỉ còn duy nhất bên trong TaiLieu/.',
          },
          {
            label: 'Delete vs Shift+Delete',
            body: 'Delete đưa bản sao GhiChuQuanTrong.txt vào Recycle Bin để Restore về đúng TaiLieu/; Shift+Delete xóa vĩnh viễn DiChuyen.txt bỏ qua Thùng rác.',
          },
        ],
      },
    ],
    takeaway:
      'Tổ chức thư mục theo quy ước đặt tên rõ ràng (ThucHanh_PhamTuanMinh / TaiLieu) và kiểm tra kỹ đường dẫn trước khi nhấn Shift + Delete là nền tảng để không bao giờ thất lạc dữ liệu học tập và nghiên cứu.',
    labTitle: 'Mô phỏng File Explorer & Recycle Bin (12 thao tác)',
    labSubtitle:
      'Thực hiện trực tiếp chuỗi lệnh trên cây thư mục ThucHanh_PhamTuanMinh/ và TaiLieu/ để theo dõi tức thời vị trí bản gốc, bản sao và Thùng rác.',
    pdf: {
      fileName: 'Cau_1_PhamTuanMinh_26001362.pdf',
      fileLabel: 'Câu 1.pdf — Thao tác cơ bản với tệp tin và thư mục',
      pageCount: 5,
      pagesLabel: 'BÁO CÁO GỐC / 5 TRANG',
      localUrl: '/pdfs/bai-1.pdf',
      sections: [
        {range: 'Trang 1–2', summary: 'Mở File Explorer, tạo ThucHanh_PhamTuanMinh, đổi tên GhiChuQuanTrong.txt, tạo TaiLieu.'},
        {range: 'Trang 3–4', summary: 'Sao chép (Ctrl+C/V), di chuyển DiChuyen.txt (Ctrl+X/V), phân biệt Delete và Shift+Delete.'},
        {range: 'Trang 5', summary: 'Mở Recycle Bin và khôi phục (Restore) tệp về đúng thư mục đích.'},
      ],
    },
    prevRoute: 'home',
    prevLabel: 'Trang chủ',
    nextRoute: 'bai-2',
    nextLabel: 'Bài 2 · Thông tin học thuật Hóa dược',
  },
  {
    id: 'bai-2',
    number: '02',
    code: 'BÀI 02',
    eyebrow: 'BÀI 2 · NGHIÊN CỨU HỌC THUẬT NGÀNH HOÁ DƯỢC',
    title: 'Tìm kiếm và đánh giá thông tin học thuật (Ngành Hoá dược)',
    shortTitle: 'Thông tin học thuật',
    question:
      'Làm thế nào xây dựng chiến lược truy vấn đa cơ sở dữ liệu và khung 100 điểm để xếp hạng 10 nguồn nghiên cứu về CADD & chất ức chế Tyrosine Kinase?',
    metricBadge: '10 nguồn Hoá dược · Thang 100đ (A–D) · 4 trang PDF',
    objective:
      'Xây dựng chiến lược truy vấn đa cơ sở dữ liệu chuyên ngành Hoá dược; thu thập 10 nguồn tài liệu tiêu biểu (bài báo ISI/Scopus bình duyệt, sách chuyên khảo, cơ sở dữ liệu cấu trúc mở, báo cáo FDA); áp dụng khung đánh giá định lượng 5 tiêu chuẩn (thang 100 điểm) để xếp hạng độ tin cậy của tài liệu tham khảo và trích dẫn chuẩn Harvard.',
    steps: [
      {
        title: 'Xác định chủ đề & Chiến lược từ khóa',
        body: 'Chọn đề tài về Thiết kế thuốc hỗ trợ bằng máy tính (CADD) và chất ức chế Tyrosine Kinase (EGFR, VEGFR); thiết lập cụm từ khóa tiếng Anh/tiếng Việt kết hợp thuật ngữ chuyên ngành (MeSH) và toán tử logic Boolean (AND, OR, NOT).',
      },
      {
        title: 'Khai thác đa kênh học thuật',
        body: 'Truy cập 4 kênh gồm CSDL y sinh/hóa học (PubMed/MEDLINE, SciFinder-n, Scopus, ScienceDirect), tạp chí Q1/Q2 (ACS, Elsevier), sách giáo trình chuẩn (Foye’s, Burger’s) và nguồn mở (RCSB PDB, PubChem, FDA).',
      },
      {
        title: 'Xây dựng khung tiêu chí đánh giá (Thang 100 điểm)',
        body: 'Thiết lập thang điểm 100 gồm 5 tiêu chí: Tác giả & chuyên môn (25đ), Cơ quan xuất bản & bình duyệt (25đ), Phương pháp & dữ liệu thực nghiệm (20đ), Mức độ trích dẫn (15đ), và Tính cập nhật (15đ).',
      },
      {
        title: 'Tổng hợp, chấm điểm & xếp hạng',
        body: 'Lập bảng tổng hợp 10 tài liệu đại diện, chấm điểm chi tiết và phân loại theo các mức từ A (Rất cao: 90–100đ), B (Cao: 75–89đ), C (Trung bình: 60–74đ) đến D (Thấp: <60đ).',
      },
      {
        title: 'Phân tích & Trích dẫn chuẩn Harvard',
        body: 'Rút ra bài học về danh pháp hóa học (IUPAC, CAS, SMILES) và rủi ro của các nghiên cứu mô phỏng ảo (in silico) thiếu kiểm chứng thực nghiệm (in vitro); hoàn thiện danh mục 10 tài liệu tham khảo chuẩn Harvard.',
      },
    ],
    productIntro:
      'Báo cáo chuẩn học thuật ngành Hoá dược tổng hợp 10 nguồn uy tín qua 4 kênh (6 bài báo bình duyệt, 2 giáo trình kinh điển, 1 hồ sơ phê duyệt FDA và 1 cấu trúc tinh thể RCSB PDB) đạt 7 nguồn Mức A và 3 nguồn Mức B.',
    detailBlocks: [
      {
        heading: 'Chiến lược truy vấn chuyên ngành (Search Strategy)',
        items: [
          {
            label: 'Từ khóa tiếng Anh',
            body: '("Computer-Aided Drug Design" OR "CADD" OR "Molecular Docking") AND ("Tyrosine Kinase Inhibitors" OR "EGFR") AND ("Structure-Activity Relationship" OR "SAR") AND ("Targeted Cancer Therapy")',
            mono: true,
          },
          {
            label: 'Từ khóa tiếng Việt',
            body: '("Hóa dược" OR "Thiết kế thuốc") VÀ ("Ức chế Tyrosine Kinase" OR "Kháng ung thư") VÀ ("Mô phỏng phân tử" OR "SAR")',
            mono: true,
          },
          {
            label: 'Bộ lọc chuẩn',
            body: 'Năm xuất bản 2021–2026 · Ngôn ngữ Anh/Việt · Loại hình: Peer-reviewed Articles, Reference Books, Structural Databases.',
          },
        ],
      },
      {
        heading: 'Bảng tổng hợp 10 nguồn thông tin Hoá dược & Xếp hạng',
        table: {
          headers: ['STT', 'Tài liệu & Tác giả', 'Loại hình & NXB', 'Chỉ số khoa học', 'Điểm', 'Hạng'],
          rows: [
            ['1', 'Small-Molecule Kinase Inhibitors for Cancer Therapy (Bhullar et al., 2021)', 'Springer (Molecular Cancer)', 'Scopus Q1 (IF > 27), >1.400 trích dẫn', '97/100', 'Mức A'],
            ['2', 'Design, synthesis & SAR of novel EGFR inhibitors (Zhang et al., 2022)', 'ACS (J. Med. Chem.)', 'Scopus Q1, IC50, phổ NMR/HRMS đầy đủ', '96/100', 'Mức A'],
            ['3', 'Recent advances in CADD for anticancer agents (Saldívar-González et al., 2022)', 'Elsevier (Eur. J. Med. Chem.)', 'Scopus Q1, tổng quan QSAR/Docking', '94/100', 'Mức A'],
            ['4', 'Computational design of multi-target kinase inhibitors (Li & Wang, 2023)', 'Elsevier (Bioorg. Med. Chem. Lett.)', 'Scopus Q2, Docking & Động lực phân tử MD', '88/100', 'Mức B'],
            ['5', 'PROTACs targeting oncogenic kinases (Békés et al., 2022)', 'Nature Portfolio (Nat. Rev. Drug Discov.)', 'Scopus Q1 (IF > 120), tổng quan đỉnh cao', '98/100', 'Mức A'],
            ['6', 'Nghiên cứu tổng hợp dẫn xuất quinazoline kháng ung thư (Trần & cs, 2023)', 'Tạp chí Dược học (VN)', 'Chuẩn HĐGSNN, bình duyệt kín', '83/100', 'Mức B'],
            ['7', "Foye's Principles of Medicinal Chemistry (Lemke et al., 2020)", 'Giáo trình / Wolters Kluwer', 'Giáo trình chuẩn quốc tế ngành Hoá dược', '96/100', 'Mức A'],
            ['8', "Burger's Medicinal Chemistry, Drug Discovery (Abraham & Rotella, 2021)", 'Bộ 8 tập / John Wiley & Sons', 'Bách khoa toàn thư uy tín nhất Hoá dược', '97/100', 'Mức A'],
            ['9', 'FDA Drug Approval Package: Osimertinib for NSCLC (US FDA, 2021)', 'Hồ sơ phê duyệt / U.S. FDA CDER', 'Dữ liệu thử nghiệm lâm sàng gốc', '93/100', 'Mức A'],
            ['10', 'Crystal structure of EGFR kinase domain (RCSB PDB ID: 7A2A, 2023)', 'CSDL cấu trúc mở / RCSB PDB', 'X-ray 1.85 Å, kiểm định cấu trúc tự động', '89/100', 'Mức B'],
          ],
        },
      },
      {
        heading: 'Danh mục tài liệu tham khảo tiêu biểu (Chuẩn Harvard)',
        paragraphs: [
          'Abraham, D.J. and Rotella, D.P. eds., 2021. Burger’s Medicinal Chemistry, Drug Discovery and Development. 8th ed. Hoboken: John Wiley & Sons.',
          'Békés, M., Langley, D.R. and Crews, C.M., 2022. PROTAC targeted protein degraders: the past is prologue. Nature Reviews Drug Discovery, 21(3), pp.181-200. doi:10.1038/s41573-021-00371-6.',
          'Zhang, X., Dong, Y., Zhao, L., Liu, Y. and Cheng, M., 2022. Design, synthesis, and biological evaluation of novel fourth-generation EGFR inhibitors overcoming C797S resistance mutation. Journal of Medicinal Chemistry, 65(12), pp.8456-8472. doi:10.1021/acs.jmedchem.2c00451.',
        ],
      },
    ],
    takeaway:
      'Tra cứu Hoá dược bắt buộc dùng định danh SMILES hoặc mã CAS trên SciFinder-n/PubChem để vượt rào cản danh pháp, đồng thời luôn ưu tiên các công trình có dữ liệu phổ nghiệm (NMR, HRMS, X-ray < 2.5 Å) và thử nghiệm sinh học thực tế (IC50, Ki) thay vì chỉ mô phỏng ảo in silico.',
    labTitle: 'Bảng Chấm Điểm Thang 100 (CADD & EGFR) & Bộ Ghép Truy Vấn MeSH',
    labSubtitle:
      'Nạp nhanh bất kỳ tài liệu nào trong 10 nguồn Hoá dược thật, tự kéo 5 tiêu chí (25+25+20+15+15) để xem phân hạng Mức A–D và kiểm thử công thức Boolean.',
    pdf: {
      fileName: 'Cau_2_PhamTuanMinh_26001362.pdf',
      fileLabel: 'Câu 2.pdf — Tìm kiếm & đánh giá thông tin học thuật ngành Hoá dược',
      pageCount: 4,
      pagesLabel: 'BÁO CÁO GỐC / 4 TRANG',
      localUrl: '/pdfs/bai-2.pdf',
      sections: [
        {range: 'Trang 1', summary: 'Chủ đề CADD & ức chế Tyrosine Kinase, chiến lược từ khóa Boolean và 4 kênh nguồn.'},
        {range: 'Trang 2–3', summary: 'Khung thang đo 100 điểm, bảng đánh giá 10 tài liệu (Mức A–B) và bài học danh pháp/in silico.'},
        {range: 'Trang 4', summary: 'Danh mục đầy đủ 10 tài liệu tham khảo chuẩn Harvard.'},
      ],
    },
    prevRoute: 'bai-1',
    prevLabel: 'Bài 1 · Tệp tin và thư mục',
    nextRoute: 'bai-3',
    nextLabel: 'Bài 3 · Viết prompt Hóa học',
  },
  {
    id: 'bai-3',
    number: '03',
    code: 'BÀI 03',
    eyebrow: 'BÀI 3 · PROMPT ENGINEERING CHUYÊN NGÀNH HÓA HỌC',
    title: 'Viết prompt hiệu quả cho các tác vụ học tập',
    shortTitle: 'Viết prompt',
    question:
      'Nâng cấp câu lệnh từ Cơ bản → Cải tiến → Nâng cao làm thay đổi độ sâu bản chất hóa học và khả năng kiểm chứng đầu ra của ChatGPT như thế nào?',
    metricBadge: '3 tác vụ Hóa học · 9 phiên bản Prompt · 14 trang PDF',
    objective:
      'Thiết kế, thử nghiệm và đối chiếu định tính 3 cấp độ câu lệnh (Cơ bản, Cải tiến, Nâng cao) với ChatGPT trên 3 tác vụ học thuật chuyên sâu ngành Hóa học: tóm tắt bài báo hệ nhũ tương, giải thích bản chất thống kê Entropi và tạo ma trận câu hỏi ôn tập cơ chế SN1/SN2.',
    steps: [
      {
        title: 'Tác vụ 1 — Tóm tắt tài liệu học thuật (Hệ nhũ tương)',
        body: 'Thử nghiệm 3 mức prompt trên bài báo tổng quan về cơ chế liên kết hóa học và sự phân tách pha trong hệ nhũ tương (Emulsion stability & Phase separation), ép AI trích xuất đúng biến số định lượng và không suy diễn ngoài văn bản.',
      },
      {
        title: 'Tác vụ 2 — Giải thích khái niệm phức tạp (Entropi & Nhiệt động học)',
        body: 'Từ câu hỏi cơ bản “Giải thích khái niệm Entropi”, nâng cấp thành dẫn dắt 4 bước logic đi tận gốc cơ chế thống kê Boltzmann (W hay Ω) và vận dụng giải bài tập biến thiên năng lượng tự do Gibbs.',
      },
      {
        title: 'Tác vụ 3 — Tạo bộ câu hỏi ôn tập (Cơ chế SN1 và SN2)',
        body: 'Yêu cầu xây dựng câu hỏi trắc nghiệm bám sát ma trận năng lực (lập thể, dung môi, động học, phản ứng cạnh tranh) với các phương án nhiễu gài bẫy nhận thức như quên chuyển vị carbocation.',
      },
      {
        title: 'Lập bảng so sánh 3 tác vụ',
        body: 'Đánh giá chi tiết sự cải thiện về độ chính xác học thuật, cấu trúc trực quan, nguy cơ ảo giác, tính sư phạm và giá trị tự học qua 3 bảng đối chiếu hoàn chỉnh.',
      },
    ],
    productIntro:
      'Báo cáo 14 trang lưu trữ toàn bộ ảnh chụp thử nghiệm 9 câu lệnh trên ChatGPT kèm 3 bảng so sánh tiêu chuẩn cho thấy Prompt Nâng cao (phân vai, ràng buộc dữ liệu, Chain-of-Thought) biến AI từ máy tóm tắt bề mặt thành trợ lý nghiên cứu và tự học Hóa học sắc bén.',
    detailBlocks: [
      {
        heading: 'Bảng so sánh Tác vụ 1: Tóm tắt bài báo Hệ nhũ tương & Phân tách pha',
        table: {
          headers: ['Tiêu chí', 'Prompt Cơ bản', 'Prompt Cải tiến', 'Prompt Nâng cao'],
          rows: [
            ['Độ chính xác học thuật', 'Trung bình; dễ gom chi tiết phụ thành ý chính.', 'Khá tốt; phân biệt được phương pháp và kết quả.', 'Rất cao; lọc trúng biến số, thông số định lượng và luận điểm trung tâm.'],
            ['Cấu trúc & Trực quan', 'Đoạn văn xuôi dài, khó tra cứu nhanh.', 'Chia rõ 3 phần gạch đầu dòng; dễ nắm bố cục.', 'Cấu trúc chuyên biệt cho nghiên cứu; chuẩn hóa khung trích dẫn.'],
            ['Nguy cơ ảo giác', 'Cao; dễ diễn giải mở rộng chung chung.', 'Thấp; bị giới hạn độ dài và số mục.', 'Rất thấp; ép AI chỉ dùng dữ liệu văn bản và nêu rõ thiếu sót.'],
            ['Khả năng ứng dụng', 'Chỉ nắm ý bề mặt; không dùng cho tổng quan.', 'Đạt mức đọc hiểu nhanh trước giờ lên lớp.', 'Dùng trực tiếp làm Research Notes cho CSDL nghiên cứu.'],
          ],
        },
      },
      {
        heading: 'Bảng so sánh Tác vụ 2: Giải thích Entropi (S) & Định luật II Nhiệt động lực học',
        table: {
          headers: ['Tiêu chí', 'Prompt 1 (Cơ bản)', 'Prompt 2 (Cải tiến)', 'Prompt 3 (Nâng cao)'],
          rows: [
            ['Độ sâu bản chất', 'Nông; lặp lại sáo rỗng “thước đo mức độ hỗn loạn”.', 'Trung bình khá; làm rõ điều kiện tự phát vĩ mô.', 'Sâu sắc; giải thích cơ chế thống kê xác suất (W hay Ω), triệt tiêu lối mòn.'],
            ['Tính sư phạm', 'Kém; định nghĩa khô khan, khó hình dung vật lý.', 'Tốt; ví dụ đời sống giúp tạo neo liên tưởng.', 'Rất tốt; dẫn dắt 4 bước logic chặt chẽ, mạch lạc.'],
            ['Ứng dụng môn học', 'Chỉ dừng ở nhớ vẹt thi nhận biết.', 'Hỗ trợ ôn tập thông hiểu bài thi đại cương.', 'Hỗ trợ tư duy phân tích sâu, giải bài tập năng lượng Gibbs.'],
          ],
        },
      },
      {
        heading: 'Bảng so sánh Tác vụ 3: Bộ câu hỏi ôn tập Cơ chế SN1 & SN2 (Hóa hữu cơ)',
        table: {
          headers: ['Tiêu chí', 'Prompt 1 (Cơ bản)', 'Prompt 2 (Cải tiến)', 'Prompt 3 (Nâng cao)'],
          rows: [
            ['Độ phân hóa & Độ khó', 'Rất thấp; kiểm tra thuộc lòng, nhiễu ngô nghê.', 'Trung bình; câu chuẩn nhưng đáp án sai chưa gài bẫy.', 'Cao; phương án nhiễu đánh trúng điểm mù (quên chuyển vị carbocation).'],
            ['Chất lượng giải thích', 'Chỉ nêu ngắn gọn “A đúng vì theo SGK”.', 'Giải thích đáp án đúng nhưng bỏ qua lý do các câu sai.', 'Phân tích chi tiết từng bẫy nhận thức, thành tài liệu tự học giá trị.'],
            ['Bám sát mục tiêu', 'Rời rạc, ngẫu nhiên không có ma trận đề.', 'Cân đối nhưng thiếu biến số phức tạp.', 'Bám sát ma trận: lập thể, dung môi, động học & phản ứng cạnh tranh.'],
          ],
        },
      },
    ],
    takeaway:
      'Câu lệnh nâng cao có phân vai, khung ràng buộc chống suy diễn và dẫn dắt từng bước giúp học sâu bản chất Hóa lý – Hóa hữu cơ thay vì học vẹt định nghĩa bề mặt.',
    labTitle: 'Phòng Thí Nghiệm Prompt Hóa Học (3 Tác vụ × 3 Cấp độ)',
    labSubtitle:
      'Chọn tác vụ (Nhũ tương, Entropi Boltzmann, Cơ chế SN1/SN2) và trượt giữa 3 cấp Cơ bản → Cải tiến → Nâng cao để xem chỉ số học thuật & nguy cơ ảo giác thay đổi tức thì.',
    pdf: {
      fileName: 'Cau_3_PhamTuanMinh_26001362.pdf',
      fileLabel: 'Câu 3.pdf — Viết prompt hiệu quả cho các tác vụ học tập',
      pageCount: 14,
      pagesLabel: 'BÁO CÁO GỐC / 14 TRANG',
      localUrl: '/pdfs/bai-3.pdf',
      sections: [
        {range: 'Trang 1–4', summary: 'Tác vụ 1: Tóm tắt bài báo Emulsion stability & Phase separation + Bảng so sánh.'},
        {range: 'Trang 4–8', summary: 'Tác vụ 2: Giải thích Entropi (S), thống kê Boltzmann & Định luật II + Bảng so sánh.'},
        {range: 'Trang 8–14', summary: 'Tác vụ 3: Tạo bộ câu hỏi ôn tập SN1/SN2 phân tích bẫy nhận thức + Bảng so sánh.'},
      ],
    },
    prevRoute: 'bai-2',
    prevLabel: 'Bài 2 · Thông tin học thuật',
    nextRoute: 'bai-4',
    nextLabel: 'Bài 4 · Quản trị dự án trực tuyến',
  },
  {
    id: 'bai-4',
    number: '04',
    code: 'BÀI 04',
    eyebrow: 'BÀI 4 · QUẢN TRỊ DỰ ÁN & CỘNG TÁC TRỰC TUYẾN',
    title: 'Quản trị dự án và cộng tác trực tuyến',
    shortTitle: 'Hợp tác trực tuyến',
    question:
      'Làm thế nào vận hành hệ sinh thái Trello – Google Docs – Google Drive để điều phối minh bạch một dự án nhóm số?',
    metricBadge: 'Trưởng nhóm · Trello + Docs + Drive · 8 trang PDF',
    objective:
      'Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong vai trò trưởng nhóm dự án “AI và Công nghệ số trong Ngoại ngữ và Giáo dục”.',
    steps: [
      {
        title: 'Thiết lập hệ sinh thái 3 công cụ thay thế nhắn tin rời rạc',
        body: 'Thay cho trao đổi trôi việc trên Zalo/Messenger, thống nhất dùng Trello (quản trị tiến độ), Google Docs (đồng kiến tạo nội dung) và Google Drive (lưu trữ & phân quyền).',
      },
      {
        title: 'Trực quan hóa tiến độ và phân bổ nguồn lực trên Trello',
        body: 'Xây dựng luồng To Do – Doing – Done; chia nhỏ nhiệm vụ lớn (như Thiết kế slide) thành từng Card gán người phụ trách (Assign), Checklist (Lên bố cục → Viết text → Chèn hình ảnh → Rà soát chính tả) và Comment.',
      },
      {
        title: 'Đồng kiến tạo và kiểm soát phiên bản trên Google Docs',
        body: 'Các thành viên cùng soạn thảo trên một tài liệu chung, dùng Comment và Suggesting (Đề xuất chỉnh sửa) để góp ý tránh ghi đè, theo dõi đóng góp và khôi phục qua Lịch sử chỉnh sửa.',
      },
      {
        title: 'Lưu trữ tập trung và chuẩn hóa tên tệp trên Google Drive',
        body: 'Tạo thư mục chung "video" chứa các tệp dung lượng lớn đặt tên rõ ràng ("Giáo viên 1.mov", "Giáo viên 2.mov", "Học sinh.mov", "Học sinh 2.mov", "speaking.mov") giúp cả nhóm truy cập đúng phiên bản mới nhất.',
      },
    ],
    productIntro:
      'Báo cáo 8 trang ghi lại quá trình điều phối trọn vẹn dự án “AI và Công nghệ số trong Ngoại ngữ và Giáo dục” cùng phân tích 3 thách thức thực tế và giải pháp khắc phục cho trưởng nhóm.',
    detailBlocks: [
      {
        heading: 'Hệ sinh thái công cụ cộng tác của nhóm',
        table: {
          headers: ['Loại công cụ', 'Nền tảng sử dụng', 'Nhiệm vụ cốt lõi trong dự án'],
          rows: [
            ['Quản lý dự án', 'Trello', 'Tạo bảng Kanban 3 cột To Do – Doing – Done, gán người, Checklist và hạn chót.'],
            ['Soạn thảo cộng tác', 'Google Docs', 'Tài liệu chung chỉnh sửa đồng thời, góp ý Comment/Suggesting và theo dõi lịch sử phiên bản.'],
            ['Lưu trữ & chia sẻ', 'Google Drive', 'Thư mục chung lưu tài liệu tham khảo và thư mục "video" chuẩn hóa tên tệp .mov.'],
          ],
        },
      },
      {
        heading: 'Thách thức thực tế và Giải pháp điều phối',
        table: {
          headers: ['Thách thức', 'Phân tích nguyên nhân', 'Giải pháp nhóm áp dụng'],
          rows: [
            ['Quên cập nhật tiến độ Trello', 'Thành viên ít cập nhật khiến khó nắm tiến độ thực tế, dễ chồng chéo hoặc sót việc.', 'Quy định lịch cập nhật định kỳ, phân công người nhắc tiến độ và bật Deadline/thông báo Trello.'],
            ['Xung đột khi sửa Google Docs', 'Nhiều người sửa cùng lúc dễ trùng lặp, ghi đè nhầm phần của người khác.', 'Chia rõ mục phụ trách, ưu tiên chế độ Comment & Suggesting và kiểm tra Lịch sử chỉnh sửa.'],
            ['Lưu trữ Drive thiếu khoa học', 'Nhiều kịch bản, ảnh, video dễ lẫn phiên bản cũ nếu không phân cấp.', 'Phân thư mục theo loại (Kịch bản, Hình ảnh, Video, Báo cáo), thống nhất quy tắc đặt tên & dọn tệp thừa.'],
          ],
        },
      },
    ],
    takeaway:
      'Công cụ dù hiện đại đến đâu (Trello, Google Workspace, AI) vẫn chỉ là nền tảng hỗ trợ; chìa khóa thành bại của dự án nhóm nằm ở con người — sự thấu hiểu năng lực đồng đội, tính minh bạch quy trình và giao tiếp kiên quyết nhưng mềm mỏng của trưởng nhóm.',
    labTitle: 'Không gian Điều phối Dự án (Trello · Google Docs · Drive)',
    labSubtitle:
      'Tương tác trực tiếp với bảng Kanban To Do – Doing – Done, tick Checklist để cập nhật thanh tiến độ, bật chế độ Suggesting trên Google Docs và kiểm tra thư mục video/ trên Drive.',
    pdf: {
      fileName: 'Cau_4_PhamTuanMinh_26001362.pdf',
      fileLabel: 'Câu 4.pdf — Quản trị dự án & công cụ cộng tác trực tuyến',
      pageCount: 8,
      pagesLabel: 'BÁO CÁO GỐC / 8 TRANG',
      localUrl: '/pdfs/bai-4.pdf',
      sections: [
        {range: 'Trang 1–3', summary: 'Giới thiệu vai trò Trưởng nhóm, lựa chọn 3 công cụ và vận hành bảng Trello (Checklist, Kanban).'},
        {range: 'Trang 3–5', summary: 'Đồng kiến tạo Google Docs (Comment, Lịch sử) và quản lý thư mục video/ trên Google Drive.'},
        {range: 'Trang 6–8', summary: 'Bảng phân tích 3 Thách thức – Giải pháp và kết luận về tư duy làm việc số.'},
      ],
    },
    prevRoute: 'bai-3',
    prevLabel: 'Bài 3 · Viết prompt',
    nextRoute: 'bai-5',
    nextLabel: 'Bài 5 · Sáng tạo nội dung với AI',
  },
  {
    id: 'bai-5',
    number: '05',
    code: 'BÀI 05',
    eyebrow: 'BÀI 5 · SÁNG TẠO ĐA PHƯƠNG TIỆN VỚI AI TẠO SINH',
    title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    shortTitle: 'Sáng tạo với AI',
    question:
      'Làm thế nào phối hợp 3 công cụ AI (Gemini, Bing Image Creator, Canva) để tạo bộ sản phẩm trực quan mà vẫn giữ dấu ấn biên tập và xử lý thiên kiến?',
    metricBadge: '3 công cụ AI · Mô hình Co-pilot 10/90 · 6 trang PDF',
    objective:
      'Xây dựng bộ tài liệu trực quan (Infographic/Slide) phân tích hai mặt của AI đối với giáo dục hiện đại, đồng thời trải nghiệm và đánh giá quy trình cộng tác giữa con người với ít nhất 3 công cụ AI khác nhau.',
    steps: [
      {
        title: 'Xây dựng nội dung (Google Gemini)',
        body: 'Đặt prompt phân vai chuyên gia giáo dục để phân tích 3 cơ hội và 3 thách thức của AI đối với học sinh Việt Nam kèm dẫn chứng thực tế.',
      },
      {
        title: 'Tạo hình ảnh minh họa (Bing Image Creator / DALL-E 3)',
        body: 'Thử nghiệm prompt cơ bản (“Vẽ học sinh đang học với robot.”) và tinh chỉnh sang prompt tiếng Anh chi tiết (ánh sáng, phong cách, bố cục); chọn phương án tốt nhất (số 2/4) và dùng Photoshop chỉnh lỗi chi tiết nhỏ (ngón tay thừa).',
      },
      {
        title: 'Thiết kế bố cục (Canva Magic Design)',
        body: 'Đưa nội dung và hình ảnh vào Canva để AI gợi ý mẫu slide tự động, sau đó tinh chỉnh lại font chữ tiếng Việt và bố cục.',
      },
      {
        title: 'Đánh giá & Phân tích đạo đức',
        body: 'So sánh tốc độ, độ chính xác, tính sáng tạo của 3 công cụ; ghi chú nguồn gốc ảnh AI, kiểm chứng ảo giác thông tin và xử lý thiên kiến (bias) trong hình ảnh AI tạo ra.',
      },
    ],
    productIntro:
      'Quy trình khép kín 3 công cụ AI (nhà biên kịch văn bản → họa sĩ minh họa → nhà thiết kế dàn trang) chứng minh công thức Con người + AI > Con người đơn lẻ, đồng thời chuyển đổi phân bổ thời gian sáng tạo từ 70%/30% sang 10%/90% cho vai trò Biên tập viên cấp cao (Senior Editor).',
    detailBlocks: [
      {
        heading: 'Nâng cấp Prompt tạo ảnh minh họa & Hậu kỳ Photoshop',
        items: [
          {
            label: 'Prompt Lần 1 (Cơ bản)',
            body: '“Vẽ học sinh đang học với robot.” → Kết quả đơn điệu, robot tạo cảm giác đáng sợ.',
          },
          {
            label: 'Prompt Lần 2 (Tinh chỉnh)',
            body: '“A futuristic classroom inside a library, cinematic lighting, realistic style. A Vietnamese student studying with a friendly holographic AI assistant, warm atmosphere, books floating around.”',
            mono: true,
          },
          {
            label: 'Hậu kỳ thủ công',
            body: 'Chọn phương án số 2/4 có bố cục ánh sáng tốt nhất rồi dùng Photoshop sửa lỗi thừa ngón tay của nhân vật.',
          },
        ],
      },
      {
        heading: 'Bảng so sánh hiệu quả 3 công cụ AI trong thực tế',
        table: {
          headers: ['Tiêu chí', 'Gemini (Văn bản)', 'Bing Image Creator (Ảnh)', 'Canva AI (Thiết kế)'],
          rows: [
            ['Tốc độ', 'Rất nhanh (dưới 10 giây).', 'Trung bình (15–30 giây).', 'Nhanh (tạo nhiều bản mẫu).'],
            ['Độ chính xác', 'Cao về ngữ pháp, nhưng bắt buộc kiểm chứng sự thật (fact-check).', 'Thường gặp lỗi chi tiết nhỏ (ngón tay, chữ trong ảnh).', 'Bố cục ổn nhưng hay gặp lỗi font chữ tiếng Việt.'],
            ['Tính sáng tạo', 'Phụ thuộc hoàn toàn vào chất lượng Prompt.', 'Rất cao, tạo ra nhiều phong cách nghệ thuật bất ngờ.', 'Mức trung bình, chủ yếu dựa trên mẫu có sẵn.'],
          ],
        },
      },
      {
        heading: 'Vai trò Co-pilot & 3 vấn đề đạo đức cốt lõi',
        items: [
          {
            label: 'Chuyển dịch 70/30 → 10/90',
            body: 'Trước đây mất 70% thời gian bí ý tưởng, 30% trau chuốt; nay AI rút phần ý tưởng còn 10%, dành 90% để làm “Biên tập viên cấp cao” kiểm duyệt và thổi hồn sản phẩm.',
          },
          {
            label: 'Bản quyền & Minh bạch',
            body: 'Luôn ghi chú rõ nguồn “Hình ảnh được tạo bởi AI với sự chỉ đạo của con người” do ảnh AI chưa được bảo hộ bản quyền đầy đủ.',
          },
          {
            label: 'Thiên kiến (Bias) & Ảo giác',
            body: 'Yêu cầu vẽ “một giáo sư” mặc định ra nam giới lớn tuổi da trắng — phải chỉnh prompt nhiều lần mới tạo được nữ giáo sư Á Đông; luôn kiểm chứng trích dẫn tránh ảo giác.',
          },
        ],
      },
    ],
    takeaway:
      'Con người + AI > Con người đơn lẻ: AI là đòn bẩy năng suất và thẩm mỹ mạnh mẽ, nhưng điểm tựa quyết định chiều sâu, độ chuẩn xác và công bằng văn hóa vẫn là kiến thức nền tảng và con mắt biên tập của con người.',
    labTitle: 'Mô phỏng Quy trình 3 Công cụ AI & Chuyển dịch Co-pilot 10/90',
    labSubtitle:
      'Chuyển đổi 3 bước chuỗi sáng tạo (Gemini → Bing DALL-E 3 + Photoshop → Canva), so sánh mô hình phân bổ thời gian Trước/Sau AI và kiểm thử bài toán xử lý thiên kiến (Bias).',
    pdf: {
      fileName: 'Cau_5_PhamTuanMinh_26001362.pdf',
      fileLabel: 'Câu 5.pdf — Sử dụng AI tạo sinh hỗ trợ sáng tạo nội dung',
      pageCount: 6,
      pagesLabel: 'BÁO CÁO GỐC / 6 TRANG',
      localUrl: '/pdfs/bai-5.pdf',
      sections: [
        {range: 'Trang 1–2', summary: 'Giới thiệu dự án AI trong giáo dục và Bước 1 viết nội dung bằng Google Gemini.'},
        {range: 'Trang 3–4', summary: 'Bước 2 tinh chỉnh prompt Bing Image Creator + hậu kỳ Photoshop; Bước 3 dàn trang Canva Magic Design.'},
        {range: 'Trang 5–6', summary: 'Bảng so sánh 3 công cụ AI, mô hình Senior Editor (10%/90%) và phân tích bản quyền, ảo giác, thiên kiến.'},
      ],
    },
    prevRoute: 'bai-4',
    prevLabel: 'Bài 4 · Hợp tác trực tuyến',
    nextRoute: 'bai-6',
    nextLabel: 'Bài 6 · AI có trách nhiệm',
  },
  {
    id: 'bai-6',
    number: '06',
    code: 'BÀI 06',
    eyebrow: 'BÀI 6 · ĐẠO ĐỨC SỐ & LIÊM CHÍNH HỌC THUẬT ĐHQGHN',
    title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    shortTitle: 'AI có trách nhiệm',
    question:
      'Làm sao ứng dụng AI minh bạch theo quy định ĐHQGHN, phát hiện ảo giác pháp lý và thực thi khung 6 nguyên tắc T.R.U.S.T.+?',
    metricBadge: 'Chính sách ĐHQGHN · Khung T.R.U.S.T.+ · 5 trang PDF',
    objective:
      'Phát triển năng lực ứng dụng AI minh bạch, liêm chính và giữ vững tư duy phản biện độc lập trong môi trường đại học.',
    steps: [
      {
        title: 'Nghiên cứu chính sách của nhà trường (ĐHQGHN)',
        body: 'Tìm hiểu quy định sử dụng AI của ĐHQGHN (3 mức độ cho phép, nghĩa vụ khai báo minh bạch, bảo mật dữ liệu) và lập bảng đối chiếu hành vi được phép/nghiêm cấm.',
      },
      {
        title: 'Thực hành nhiệm vụ học tập có kiểm soát',
        body: 'Dùng ChatGPT (GPT-4o) hỗ trợ lên dàn ý và viết đoạn mở đầu tiểu luận Kinh tế Môi trường (“Tác động của thuế carbon đối với năng lực cạnh tranh xuất khẩu của doanh nghiệp dệt may Việt Nam”); ghi nhật ký prompt đầy đủ.',
      },
      {
        title: 'Kiểm chứng, chỉnh sửa & trích dẫn minh bạch',
        body: 'Đối chiếu đầu ra của AI với văn bản pháp lý gốc (Quy định EU 2023/956 về CBAM) để phát hiện và sửa lỗi ảo giác thông tin; viết lại 60% văn phong, bổ sung số liệu VITAS và đính kèm tuyên bố sử dụng AI chuẩn APA 7th.',
      },
      {
        title: 'Phân tích đạo đức & Xây dựng nguyên tắc cá nhân (T.R.U.S.T.+)',
        body: 'Làm rõ ranh giới hỗ trợ/gian lận, vấn đề sở hữu trí tuệ và rủi ro lười tư duy (cognitive offloading); thiết lập bộ 6 nguyên tắc cá nhân (khung T.R.U.S.T.+) và trực quan hóa thành Infographic.',
      },
    ],
    productIntro:
      'Báo cáo 5 trang phân tích đầy đủ 3 mức quy định AI của ĐHQGHN, phát hiện lỗi ảo giác thực tế của ChatGPT về phạm vi áp dụng thuế CBAM (EU 2023/956) đối với ngành dệt may và đề xuất bộ 6 nguyên tắc cá nhân T.R.U.S.T.+.',
    detailBlocks: [
      {
        heading: 'Bảng đối chiếu quy định sử dụng AI tại ĐHQGHN',
        table: {
          headers: ['Khía cạnh', 'Hành vi được phép (Hỗ trợ)', 'Hành vi bị nghiêm cấm (Vi phạm)'],
          rows: [
            ['Tìm kiếm & Tổng hợp', 'Tóm tắt ý chính bài báo dài, gợi ý từ khóa trên Google Scholar, Scopus.', 'Dùng danh mục tài liệu tham khảo AI tự tạo mà không kiểm tra nguồn gốc.'],
            ['Viết luận & Báo cáo', 'Lập dàn ý tham khảo, sửa lỗi chính tả, cải thiện diễn đạt tiếng Anh học thuật.', 'Nhờ AI viết toàn bộ bài luận rồi sao chép nguyên văn (đạo văn AI).'],
            ['Phân tích & Lập trình', 'Giải thích lỗi cú pháp (debug), gợi ý cấu trúc hàm hoặc tối ưu mã.', 'Nộp mã nguồn do AI sinh ra hoàn toàn mà không hiểu nguyên lý vận hành.'],
            ['Trích dẫn & Khai báo', 'Ghi chú rõ công cụ AI ở Phương pháp / Lời cảm ơn / Phụ lục (APA 7th).', 'Cố tình che giấu sự can thiệp của AI hoặc nhận vơ là sáng tạo cá nhân.'],
          ],
        },
      },
      {
        heading: 'Kiểm chứng lỗi ảo giác pháp lý & Tuyên bố chuẩn APA 7th',
        items: [
          {
            label: 'Phát hiện ảo giác CBAM',
            body: 'ChatGPT gợi ý thuế CBAM của EU áp trực tiếp cho ngành dệt may. Đối chiếu Quy định (EU) 2023/956 cho thấy giai đoạn 2023–2026 CBAM chỉ áp cho 6 nhóm hàng (xi măng, sắt thép, nhôm, phân bón, điện, hydro); dệt may chỉ chịu tác động gián tiếp từ Chiến lược Dệt may Bền vững EU.',
          },
          {
            label: 'Chỉnh sửa & Tích hợp',
            body: 'Giữ khung dàn ý 3 phần nhưng sửa thành rủi ro mở rộng phạm vi CBAM trong tương lai, viết lại 60% văn phong đoạn mở đầu và tự bổ sung số liệu thực tế từ VITAS.',
          },
        ],
        quoteBox: {
          label: 'Tuyên bố sử dụng AI minh bạch (Chuẩn APA 7th)',
          text: 'Trong quá trình thực hiện tiểu luận này, tác giả đã sử dụng công cụ ChatGPT (OpenAI, phiên bản GPT-4o, truy cập ngày 08/12/2026) để hỗ trợ lên ý tưởng dàn ý sơ bộ và gợi ý diễn đạt cho phần Mở đầu. Toàn bộ số liệu thực chứng, đối chiếu quy định pháp lý quốc tế (CBAM) và nội dung phân tích chi tiết đều do tác giả tự nghiên cứu, kiểm chứng và biên soạn hoàn toàn.',
        },
      },
      {
        heading: 'Bộ 6 nguyên tắc cá nhân — Khung T.R.U.S.T.+',
        items: [
          {label: '1. Think First', body: 'Tư duy trước – Công nghệ sau: tự động não, đọc tài liệu nền tảng và hình thành quan điểm cá nhân trước khi mở AI.'},
          {label: '2. Transparency', body: 'Minh bạch tuyệt đối: lưu nhật ký prompt và khai báo rõ công cụ, mục đích sử dụng theo quy định giảng viên.'},
          {label: '3. Verification', body: 'Kiểm chứng đa nguồn: đối chiếu mọi số liệu, trích dẫn với giáo trình, Google Scholar, Scopus hoặc văn bản luật gốc.'},
          {label: '4. Accountability', body: 'Trách nhiệm giải trình: bản thân chịu trách nhiệm duy nhất về tính trung thực và chất lượng sản phẩm cuối cùng.'},
          {label: '5. Data Privacy', body: 'Bảo vệ dữ liệu & Quyền riêng tư: tuyệt đối không tải thông tin cá nhân, bảng điểm hay dữ liệu nghiên cứu nội bộ lên AI công cộng.'},
          {label: '6. IP Respect (+)', body: 'Tôn trọng sở hữu trí tuệ: không sao chép phong cách, đạo văn hay xâm phạm bản quyền; luôn truy tìm và trích dẫn nguồn sơ cấp.'},
        ],
      },
    ],
    takeaway:
      'Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật nằm ở quyền tự chủ nhận thức (cognitive autonomy) và tính minh bạch: AI có thể làm gia sư hay trợ lý biên tập, nhưng trách nhiệm kiểm chứng và tư duy cuối cùng luôn thuộc về sinh viên.',
    labTitle: 'Cổng Kiểm Định ĐHQGHN · Soi Ảo Giác CBAM & Khung T.R.U.S.T.+',
    labSubtitle:
      'Chạy thử bộ lọc pháp lý Quy định EU 2023/956 (CBAM) để tách 6 nhóm hàng thật khỏi lỗi ảo giác dệt may, đồng thời rà soát 6 nguyên tắc T.R.U.S.T.+ trước khi xuất tuyên bố APA 7th.',
    pdf: {
      fileName: 'Cau_6_PhamTuanMinh_26001362.pdf',
      fileLabel: 'Câu 6.pdf — Sử dụng AI có trách nhiệm và đạo đức học thuật',
      pageCount: 5,
      pagesLabel: 'BÁO CÁO GỐC / 5 TRANG',
      localUrl: '/pdfs/bai-6.pdf',
      sections: [
        {range: 'Trang 1–2', summary: 'Chính sách AI của ĐHQGHN (3 mức độ), bảng được phép/nghiêm cấm và nhật ký prompt GPT-4o.'},
        {range: 'Trang 3', summary: 'Bắt lỗi ảo giác thuế CBAM (EU 2023/956), chỉnh sửa 60% và mẫu tuyên bố chuẩn APA 7th.'},
        {range: 'Trang 4–5', summary: 'Phân tích đạo đức, bộ 6 nguyên tắc T.R.U.S.T.+ và Infographic tổng hợp.'},
      ],
    },
    prevRoute: 'bai-5',
    prevLabel: 'Bài 5 · Sáng tạo với AI',
    nextRoute: 'tong-ket',
    nextLabel: 'Tổng kết 6 bài học',
  },
];

export const synthesis = {
  eyebrow: 'II. BÀI TỔNG KẾT CHUNG CHO 6 BÀI HỌC · VNU1001',
  title: 'Tổng kết chung cho 6 bài học',
  lead: 'Qua chuỗi 6 bài thực hành từ cơ bản đến nâng cao, em đã hình thành và rèn luyện được một hệ thống năng lực số và tư duy học thuật toàn diện — kết nối chặt chẽ giữa khoa học Hoá dược và công nghệ số hiện đại.',
  skillsHeading: '1. Những kỹ năng em đã rèn luyện',
  skills: [
    {
      id: 'nen-tang',
      lessons: ['bai-1', 'bai-4'] as Array<LessonData['id']>,
      lessonsLabel: 'Bài 1 · Bài 4',
      title: 'Kỹ năng nền tảng & quản trị dữ liệu',
      body: 'Tổ chức cây thư mục khoa học, thao tác tệp tin thành thạo trên máy tính cũng như lưu trữ, phân quyền đồng bộ trên không gian đám mây (Google Drive).',
    },
    {
      id: 'nghien-cuu',
      lessons: ['bai-2', 'bai-6'] as Array<LessonData['id']>,
      lessonsLabel: 'Bài 2 · Bài 6',
      title: 'Kỹ năng nghiên cứu & thẩm định thông tin',
      body: 'Biết cách sử dụng toán tử Boolean và thuật ngữ chuyên ngành để tìm kiếm trên các cơ sở dữ liệu uy tín (PubMed, SciFinder-n, Scopus), biết chấm điểm độ tin cậy nguồn tin theo thang tiêu chí định lượng và trích dẫn chuẩn mực (Harvard, APA 7th).',
    },
    {
      id: 'cong-tac',
      lessons: ['bai-4'] as Array<LessonData['id']>,
      lessonsLabel: 'Bài 4',
      title: 'Kỹ năng cộng tác & điều phối dự án số',
      body: 'Biết phân chia công việc trực quan qua Trello (Kanban), đồng kiến tạo nội dung và kiểm soát phiên bản trên Google Docs, nâng cao khả năng giao tiếp và quản lý tiến độ nhóm.',
    },
    {
      id: 'ai-tao-sinh',
      lessons: ['bai-3', 'bai-5'] as Array<LessonData['id']>,
      lessonsLabel: 'Bài 3 · Bài 5',
      title: 'Kỹ năng làm chủ AI tạo sinh (Prompt Engineering & Đa phương tiện)',
      body: 'Biết cách cấu trúc câu lệnh nâng cao (phân vai, Few-shot, Chain-of-Thought) để khai thác chiều sâu kiến thức chuyên ngành Hóa học; đồng thời biết phối hợp linh hoạt nhiều công cụ AI (văn bản, hình ảnh, thiết kế) thành một quy trình sáng tạo khép kín.',
    },
    {
      id: 'dao-duc-so',
      lessons: ['bai-5', 'bai-6'] as Array<LessonData['id']>,
      lessonsLabel: 'Bài 5 · Bài 6',
      title: 'Tư duy phản biện & đạo đức số',
      body: 'Nhận diện rõ giới hạn của công nghệ (ảo giác AI, thiên kiến dữ liệu, trích dẫn giả), giữ vững quyền tự chủ nhận thức và tuân thủ nghiêm ngặt tính liêm chính học thuật.',
    },
  ],
  reflectionHeading: '2. Điều em tâm đắc và khó khăn gặp phải',
  highlights: [
    'Sự chuyển dịch rõ rệt trong tư duy từ việc xem AI là “máy trả lời sẵn” sang xem AI là một “cộng sự” (Co-pilot) đắc lực, còn bản thân đóng vai trò là “biên tập viên cấp cao” định hướng, kiểm duyệt và thổi hồn vào sản phẩm.',
    'Nhận ra rằng dù các công cụ số (Trello, Google Workspace, AI) hiện đại đến đâu, yếu tố quyết định thành công trong học tập và làm việc nhóm vẫn nằm ở con người: sự minh bạch trong quy trình, thấu hiểu năng lực đồng đội và tinh thần trách nhiệm với sản phẩm cuối cùng.',
    'Bộ khung nguyên tắc cá nhân T.R.U.S.T.+ và kỹ thuật Prompt nâng cao giúp em học các môn chuyên ngành khó (như Hóa lý, Hóa hữu cơ, Hóa dược) sâu sắc và có hệ thống hơn thay vì học vẹt.',
  ],
  challenges: [
    {
      title: 'Lỗi “ảo giác” và thiên kiến của AI',
      body: 'Trong quá trình làm bài, AI nhiều lần tự suy diễn thông tin chưa chính xác (như phạm vi áp dụng của thuế CBAM đối với ngành dệt may), vẽ sai chi tiết giải phẫu (thừa ngón tay), hoặc mang định kiến giới tính/chủng tộc trong hình ảnh. Em phải mất khá nhiều thời gian để kiểm chứng chéo bằng tài liệu gốc và chỉnh sửa thủ công bằng Photoshop/Canva.',
    },
    {
      title: 'Khó khăn khi phối hợp nhóm trực tuyến',
      body: 'Các thành viên đôi khi quên cập nhật trạng thái trên Trello hoặc chỉnh sửa đè lên nhau trong Google Docs, đòi hỏi người trưởng nhóm phải thường xuyên nhắc nhở và thiết lập quy tắc làm việc rõ ràng hơn.',
    },
    {
      title: 'Rào cản danh pháp và thẩm định tài liệu chuyên ngành',
      body: 'Khi tra cứu tài liệu Hóa dược, một hợp chất có nhiều tên gọi khác nhau (IUPAC, tên thương mại, mã CAS), đồng thời có nhiều bài báo mô phỏng ảo thiếu dữ liệu thực nghiệm, đòi hỏi sự cẩn trọng cao khi lọc nguồn.',
    },
  ],
  applicationsHeading: '3. Em sẽ áp dụng như thế nào?',
  applicationsIntro:
    'Trong quá trình học tập ngành Hoá dược và hoạt động ngoại khóa sắp tới, em sẽ áp dụng ngay những kiến thức và kỹ năng đã tích lũy vào 3 hướng cụ thể:',
  applications: [
    {
      id: 'hoc-tap',
      tag: 'Hướng 01',
      title: 'Trong học tập và nghiên cứu khoa học',
      points: [
        'Áp dụng quy trình tra cứu đa kênh (PubMed, SciFinder-n, RCSB PDB) kết hợp bảng đánh giá 5 tiêu chí khi làm báo cáo tiểu luận, khóa luận và đọc tài liệu tiếng Anh chuyên ngành.',
        'Luôn dùng Prompt nâng cao để phân tích cơ chế phản ứng, tự tạo bộ câu hỏi ôn thi có giải thích bẫy nhận thức, nhưng vẫn tuân thủ nguyên tắc “Tư duy trước – Công nghệ sau” và kiểm chứng mọi số liệu từ giáo trình/bài báo gốc.',
      ],
    },
    {
      id: 'clb',
      tag: 'Hướng 02',
      title: 'Trong hoạt động câu lạc bộ và dự án nhóm',
      points: [
        'Triển khai ngay hệ sinh thái Trello – Google Docs – Google Drive vào việc lập kế hoạch, quản lý tiến độ và lưu trữ tư liệu cho các sự kiện, hội thảo tại HUS Chemistry Club.',
        'Kết hợp quy trình Gemini + công cụ tạo ảnh + Canva để tối ưu thời gian thiết kế slide thuyết trình và ấn phẩm truyền thông mà vẫn giữ được dấu ấn thẩm mỹ riêng.',
      ],
    },
    {
      id: 'thoi-quen',
      tag: 'Hướng 03',
      title: 'Xây dựng thói quen làm việc số chuyên nghiệp',
      points: [
        'Duy trì cấu trúc sắp xếp tệp tin rõ ràng trên máy tính cá nhân, tuyệt đối không tải dữ liệu nghiên cứu chưa công bố hay thông tin cá nhân lên các nền tảng AI công cộng, và luôn ghi chú minh bạch việc sử dụng AI trong mọi sản phẩm học thuật.',
      ],
    },
  ],
};

export const totalPdfPages = lessons.reduce((sum, l) => sum + l.pdf.pageCount, 0);

export function getLessonById(id: RouteId): LessonData | undefined {
  return lessons.find((l) => l.id === id);
}
