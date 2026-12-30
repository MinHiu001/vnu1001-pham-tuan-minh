import type {RouteId} from '../content';

/**
 * Fluorescent dark-lab vector specimen plates for all 6 new Phạm Tuấn Minh
 * reports + Tổng kết. Pure SVG with Electric Cyan (#22D3EE) & Bio-Emerald (#10B981)
 * over deep obsidian (#081123).
 */
export function ScientificPlate({id, className = ''}: {id: Exclude<RouteId, 'home'>; className?: string}) {
  switch (id) {
    case 'bai-1':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Sơ đồ thư mục ThucHanh_PhamTuanMinh và Recycle Bin" className={className}>
          <rect width="360" height="440" fill="#081123" />
          <g stroke="#22d3ee" strokeOpacity="0.08" strokeWidth="1">
            {Array.from({length: 10}, (_, i) => (
              <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="440" />
            ))}
            {Array.from({length: 12}, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 40} x2="360" y2={i * 40} />
            ))}
          </g>
          <rect x="34" y="64" width="292" height="64" rx="10" fill="#0e1e36" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M52 84h22l6 6h22v22H52z" fill="#22d3ee" fillOpacity="0.2" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="114" y="92" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fill="#eef7fb" fontWeight="600">ThucHanh_PhamTuanMinh/</text>
          <text x="114" y="112" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#67e8f9">GhiChuQuanTrong.txt · ROOT</text>

          <path d="M180 128 V166 M108 166 H252 M108 166 V198 M252 166 V198" fill="none" stroke="#10b981" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="180" cy="166" r="4" fill="#22d3ee" />

          <rect x="34" y="198" width="148" height="106" rx="10" fill="#0e1e36" stroke="#10b981" strokeOpacity="0.45" />
          <text x="48" y="222" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#34d399" fontWeight="600">TaiLieu/</text>
          <rect x="48" y="234" width="120" height="24" rx="5" fill="#103647" stroke="#22d3ee" strokeOpacity="0.35" />
          <text x="56" y="250" fontFamily="JetBrains Mono, monospace" fontSize="9.2" fill="#eef7fb">GhiChuQuanTrong</text>
          <rect x="48" y="266" width="120" height="24" rx="5" fill="#0f2c33" stroke="#10b981" strokeOpacity="0.45" />
          <text x="56" y="282" fontFamily="JetBrains Mono, monospace" fontSize="9.2" fill="#67e8f9">DiChuyen.txt</text>

          <rect x="196" y="198" width="130" height="106" rx="10" fill="#0b1629" stroke="#22d3ee" strokeOpacity="0.3" strokeDasharray="4 3" />
          <text x="210" y="222" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#94b2c7" fontWeight="600">Recycle Bin</text>
          <path d="M238 256 C210 280, 178 280, 172 256" fill="none" stroke="#22d3ee" strokeWidth="1.8" />
          <polygon points="172,256 179,264 167,266" fill="#22d3ee" />
          <text x="208" y="288" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#34d399">Restore → TaiLieu</text>

          <line x1="34" y1="346" x2="326" y2="346" stroke="#22d3ee" strokeOpacity="0.2" />
          <text x="34" y="370" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#7d9ab0" letterSpacing="1.2">12 THAO TÁC · WINDOWS EXPLORER</text>
          <text x="34" y="394" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#22d3ee">CTRL+C · CTRL+X · SHIFT+DEL</text>
        </svg>
      );

    case 'bai-2':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Biểu đồ thang 100 điểm đánh giá 10 nguồn Hoá dược CADD và Tyrosine Kinase" className={className}>
          <rect width="360" height="440" fill="#081123" />
          <g transform="translate(180 185)" fill="none">
            {[28, 56, 84, 112].map((r) => (
              <polygon
                key={r}
                points={[0, 1, 2, 3, 4]
                  .map((k) => {
                    const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
                    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
                  })
                  .join(' ')}
                stroke="#22d3ee"
                strokeOpacity={r === 112 ? 0.35 : 0.14}
              />
            ))}
            {/* Békés et al. (2022) PROTACs: 98/100 */}
            <polygon
              points={[25, 25, 19, 15, 14]
                .map((v, k) => {
                  const maxes = [25, 25, 20, 15, 15];
                  const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
                  const r = (v / maxes[k]) * 110;
                  return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
                })
                .join(' ')}
              fill="#22d3ee"
              fillOpacity="0.18"
              stroke="#22d3ee"
              strokeWidth="2.2"
            />
            {[25, 25, 19, 15, 14].map((v, k) => {
              const maxes = [25, 25, 20, 15, 15];
              const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
              const r = (v / maxes[k]) * 110;
              return <circle key={k} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r="4.2" fill="#34d399" />;
            })}
          </g>
          <text x="180" y="56" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#eef7fb">TÁC GIẢ (25đ)</text>
          <text x="308" y="152" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#eef7fb">NXB (25đ)</text>
          <text x="275" y="294" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#eef7fb">THỰC NGHIỆM</text>
          <text x="86" y="294" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#eef7fb">TRÍCH DẪN</text>
          <text x="50" y="152" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#eef7fb">CẬP NHẬT</text>

          <line x1="34" y1="336" x2="326" y2="336" stroke="#22d3ee" strokeOpacity="0.2" />
          <text x="34" y="362" fontFamily="JetBrains Mono, monospace" fontSize="9.8" fill="#7d9ab0" letterSpacing="1">CADD · EGFR / TYROSINE KINASE</text>
          <text x="34" y="392" fontFamily="Fraunces, Georgia, serif" fontSize="24" fill="#22d3ee">98 / 100</text>
          <text x="158" y="390" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#34d399">MỨC A · 10 NGUỒN</text>
        </svg>
      );

    case 'bai-3':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Sơ đồ 3 tác vụ Prompt Hóa học Nhũ tương, Entropi và cơ chế SN1 SN2" className={className}>
          <rect width="360" height="440" fill="#081123" />
          <rect x="34" y="54" width="292" height="54" rx="10" fill="#0e1e36" stroke="#22d3ee" strokeOpacity="0.25" />
          <text x="48" y="76" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#7d9ab0">TÁC VỤ 01 · CƠ BẢN → NÂNG CAO</text>
          <text x="48" y="96" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#eef7fb">Hệ nhũ tương &amp; Phân tách pha</text>

          <rect x="34" y="122" width="292" height="54" rx="10" fill="#0e1e36" stroke="#22d3ee" strokeOpacity="0.5" />
          <text x="48" y="144" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#34d399">TÁC VỤ 02 · THỐNG KÊ BOLTZMANN</text>
          <text x="48" y="164" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#eef7fb">Entropi S = k ln Ω &amp; Gibbs</text>

          <rect x="34" y="190" width="292" height="62" rx="10" fill="#0f3445" stroke="#22d3ee" strokeWidth="1.8" />
          <text x="48" y="214" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#67e8f9">TÁC VỤ 03 · MA TRẬN ÔN TẬP HỮU CƠ</text>
          <text x="48" y="236" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fill="#eef7fb" fontWeight="600">Cơ chế SN1 / SN2 · Bẫy Carbocation</text>

          {/* Accuracy uplift curve */}
          <g transform="translate(42 276)">
            <line x1="0" y1="54" x2="276" y2="54" stroke="#67e8f9" strokeOpacity="0.2" />
            <path d="M12 46 Q 130 34, 264 6" fill="none" stroke="#34d399" strokeWidth="2.5" />
            <circle cx="12" cy="46" r="4.5" fill="#7d9ab0" />
            <circle cx="138" cy="26" r="4.5" fill="#22d3ee" />
            <circle cx="264" cy="6" r="5.5" fill="#34d399" />
          </g>

          <line x1="34" y1="358" x2="326" y2="358" stroke="#22d3ee" strokeOpacity="0.2" />
          <text x="34" y="384" fontFamily="JetBrains Mono, monospace" fontSize="10.2" fill="#22d3ee">9 PROMPT CHATGPT · 14 TRANG PDF</text>
        </svg>
      );

    case 'bai-4':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Bảng Trello 3 cột To Do Doing Done và Google Docs Drive" className={className}>
          <rect width="360" height="440" fill="#081123" />
          {[
            {x: 34, title: 'TO DO', cards: 2, active: false},
            {x: 136, title: 'DOING', cards: 2, active: true},
            {x: 238, title: 'DONE', cards: 3, active: false},
          ].map((col) => (
            <g key={col.title}>
              <rect
                x={col.x}
                y="60"
                width="88"
                height="244"
                rx="10"
                fill={col.active ? '#0f2d3e' : '#0e1b31'}
                stroke={col.active ? '#22d3ee' : '#32526a'}
                strokeOpacity={col.active ? 0.75 : 0.45}
              />
              <text x={col.x + 44} y="82" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill={col.active ? '#67e8f9' : '#34d399'} fontWeight="600">
                {col.title}
              </text>
              {Array.from({length: col.cards}, (_, idx) => (
                <rect
                  key={idx}
                  x={col.x + 10}
                  y={98 + idx * 58}
                  width="68"
                  height="44"
                  rx="6"
                  fill={col.active && idx === 0 ? '#22d3ee' : '#142642'}
                  fillOpacity={col.active && idx === 0 ? 0.25 : 1}
                  stroke={col.active && idx === 0 ? '#22d3ee' : '#2a4663'}
                />
              ))}
            </g>
          ))}
          <line x1="34" y1="342" x2="326" y2="342" stroke="#22d3ee" strokeOpacity="0.2" />
          <text x="34" y="368" fontFamily="JetBrains Mono, monospace" fontSize="9.8" fill="#7d9ab0">TRƯỞNG NHÓM · DỰ ÁN AI &amp; GIÁO DỤC</text>
          <text x="34" y="392" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#34d399">TRELLO · GOOGLE DOCS · DRIVE</text>
        </svg>
      );

    case 'bai-5':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Chuỗi 3 công cụ AI Gemini, Bing DALL-E 3 và Canva Magic Design" className={className}>
          <rect width="360" height="440" fill="#081123" />
          {[
            {y: 58, badge: '01 · GEMINI', title: 'Biên kịch nội dung', c: '#22d3ee'},
            {y: 146, badge: '02 · BING / DALL-E 3', title: 'Tạo ảnh + Photoshop', c: '#34d399'},
            {y: 234, badge: '03 · CANVA MAGIC', title: 'Dàn trang & Font VN', c: '#67e8f9'},
          ].map((node, idx) => (
            <g key={node.badge}>
              <rect x="40" y={node.y} width="280" height="62" rx="12" fill="#0e1f38" stroke={node.c} strokeOpacity="0.55" />
              <text x="56" y={node.y + 24} fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill={node.c}>{node.badge}</text>
              <text x="56" y={node.y + 46} fontFamily="Fraunces, Georgia, serif" fontSize="16" fill="#eef7fb">{node.title}</text>
              {idx < 2 && <line x1="180" y1={node.y + 62} x2="180" y2={node.y + 88} stroke="#22d3ee" strokeWidth="1.8" strokeDasharray="3 3" />}
            </g>
          ))}
          <rect x="40" y="314" width="280" height="22" rx="11" fill="#0e1f38" stroke="#22d3ee" strokeOpacity="0.3" />
          <rect x="40" y="314" width="28" height="22" rx="11" fill="#22d3ee" />
          <rect x="72" y="314" width="248" height="22" rx="11" fill="#10b981" fillOpacity="0.35" />
          <text x="40" y="356" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#7d9ab0">10% Ý TƯỞNG · 90% SENIOR EDITOR</text>
          <text x="40" y="386" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#22d3ee">CO-PILOT · KIỂM SOÁT BIAS &amp; BẢN QUYỀN</text>
        </svg>
      );

    case 'bai-6':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Khiên 6 nguyên tắc khung T.R.U.S.T.+ và chính sách AI ĐHQGHN" className={className}>
          <rect width="360" height="440" fill="#081123" />
          <path
            d="M180 52 L280 94 V190 C280 258 232 304 180 328 C128 304 80 258 80 190 V94 Z"
            fill="#0d1e36"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          <path
            d="M180 74 L258 108 V188 C258 242 221 280 180 301 C139 280 102 242 102 188 V108 Z"
            fill="#10b981"
            fillOpacity="0.1"
            stroke="#34d399"
            strokeOpacity="0.45"
          />
          {[
            {x: 142, y: 146, l: 'T'},
            {x: 218, y: 146, l: 'R'},
            {x: 132, y: 202, l: 'U'},
            {x: 180, y: 186, l: 'S'},
            {x: 228, y: 202, l: 'T'},
            {x: 180, y: 252, l: '+'},
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="16" fill={i % 2 === 0 ? '#22d3ee' : '#10b981'} fillOpacity="0.22" stroke={i % 2 === 0 ? '#22d3ee' : '#34d399'} strokeWidth="1.5" />
              <text x={pt.x} y={pt.y + 5} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600" fill="#eef7fb">
                {pt.l}
              </text>
            </g>
          ))}
          <line x1="34" y1="358" x2="326" y2="358" stroke="#22d3ee" strokeOpacity="0.2" />
          <text x="34" y="384" fontFamily="JetBrains Mono, monospace" fontSize="10.2" fill="#34d399">ĐHQGHN · EU CBAM 2023/956 · APA 7TH</text>
        </svg>
      );

    case 'tong-ket':
      return (
        <svg viewBox="0 0 360 440" role="img" aria-label="Bản đồ liên kết 5 năng lực số và HUS Chemistry Club" className={className}>
          <rect width="360" height="440" fill="#081123" />
          <g transform="translate(180 185)">
            <circle r="108" fill="none" stroke="#22d3ee" strokeOpacity="0.22" strokeDasharray="4 5" />
            <polygon
              points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45"
              fill="#0e1f38"
              stroke="#22d3ee"
              strokeWidth="1.8"
            />
            <polygon points="0,-54 47,27 -47,27" fill="#10b981" fillOpacity="0.16" stroke="#34d399" strokeWidth="1.5" />
            {[
              {x: 0, y: -90, l: '01'},
              {x: 78, y: -45, l: '02'},
              {x: 78, y: 45, l: '03'},
              {x: 0, y: 90, l: '04'},
              {x: -78, y: 45, l: '05'},
              {x: -78, y: -45, l: '06'},
            ].map((node, i) => (
              <g key={node.l}>
                <circle cx={node.x} cy={node.y} r="15" fill={i % 2 === 0 ? '#22d3ee' : '#10b981'} />
                <text x={node.x} y={node.y + 4} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600" fill="#041019">
                  {node.l}
                </text>
              </g>
            ))}
            <text x="0" y="6" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="16" fill="#eef7fb">HUS</text>
          </g>
          <line x1="34" y1="358" x2="326" y2="358" stroke="#22d3ee" strokeOpacity="0.2" />
          <text x="34" y="384" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#22d3ee">5 NĂNG LỰC SỐ · HUS CHEMISTRY CLUB</text>
        </svg>
      );
  }
}
