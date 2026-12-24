// Dữ liệu ôn tập chuẩn xác cho 2 môn tự luận: TEL1482 & Điện toán đám mây
window.STUDY_DATA = {
  tel1482: {
    id: "tel1482",
    shortName: "TEL1482",
    name: "Kỹ thuật thông tin vô tuyến trong IoT (TEL1482)",
    subtitle: "TEL1482 · 75 phút · Đề đóng · 4 câu (10 điểm)",
    examMinutes: 75,
    groups: [
      { id: "ALL", label: "Tất cả (16)" },
      { id: "A", label: "Nhóm A (2đ)" },
      { id: "B", label: "Nhóm B (2đ)" },
      { id: "C", label: "Nhóm C (3đ)" },
      { id: "D", label: "Nhóm D (3đ)" }
    ],
    questions: [
      // ================= NHÓM A =================
      {
        id: "t-a1",
        code: "A1",
        group: "A",
        points: 2,
        title: "So sánh RFID và NFC",
        question: "Lập bảng so sánh RFID và NFC theo 4 tiêu chí: chuẩn hóa, tần số hoạt động, khoảng cách hoạt động, tốc độ truyền.",
        summaryPoints: [
          "Chuẩn hóa: RFID (ISO/IEC 18000, EPCglobal) vs. NFC (ISO/IEC 14443, 18092, NFC Forum).",
          "Tần số: RFID (LF 125–134 kHz, HF 13,56 MHz, UHF 860–960 MHz) vs. NFC (13,56 MHz).",
          "Khoảng cách: RFID (vài cm đến 10–15 m) vs. NFC (≤ 4 cm, thường 1–4 cm).",
          "Tốc độ: RFID (vài kbps – ~640 kbps) vs. NFC (106 / 212 / 424 kbps, tối đa ~848 kbps)."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Tiêu chí", "RFID", "NFC"],
            rows: [
              ["Chuẩn hóa", "ISO/IEC 18000, EPCglobal (UHF)", "ISO/IEC 14443, ISO/IEC 18092, NFC Forum"],
              ["Tần số hoạt động", "LF (125–134 kHz), HF (13,56 MHz), UHF (860–960 MHz)", "13,56 MHz (băng HF)"],
              ["Khoảng cách hoạt động", "Vài cm (LF/HF) đến 10–15 m (UHF thụ động/chủ động)", "Rất gần: ≤ 4 cm (thường 1–4 cm)"],
              ["Tốc độ truyền", "Vài kbps đến ~640 kbps (tùy băng tần và chuẩn)", "106 kbps, 212 kbps, 424 kbps (tối đa ~848 kbps)"]
            ]
          }
        ]
      },
      {
        id: "t-a2",
        code: "A2",
        group: "A",
        points: 2,
        title: "So sánh LoRaWAN và Sigfox",
        question: "Lập bảng so sánh LoRaWAN và Sigfox theo 4 tiêu chí: chuẩn hóa, tần số hoạt động, khoảng cách hoạt động, tốc độ truyền.",
        summaryPoints: [
          "Chuẩn hóa: LoRaWAN (LoRa Alliance, lớp vật lý LoRa Semtech) vs. Sigfox (UnaBiz / ETSI UNB – LTN).",
          "Tần số: LoRaWAN (868/915/433/920–923 MHz) vs. Sigfox (868/902/920 MHz ISM).",
          "Khoảng cách: LoRaWAN (~2–5 km đô thị, 10–15+ km thoáng) vs. Sigfox (~3–10 km đô thị, 30–50 km thoáng).",
          "Tốc độ: LoRaWAN (~0,3–50 kbps) vs. Sigfox (100 bps EU hoặc 600 bps US)."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Tiêu chí", "LoRaWAN", "Sigfox"],
            rows: [
              ["Chuẩn hóa", "LoRa Alliance (lớp vật lý LoRa độc quyền của Semtech)", "Sigfox (UnaBiz) / ETSI (chuẩn UNB – LTN)"],
              ["Tần số hoạt động", "ISM không cấp phép: 868 MHz (EU), 915 MHz (US), 433 / 920–923 MHz", "ISM không cấp phép: 868 MHz (EU), 902 MHz (US), 920 MHz"],
              ["Khoảng cách hoạt động", "~2–5 km (đô thị), ~10–15+ km (vùng thoáng)", "~3–10 km (đô thị), ~30–50 km (vùng thoáng)"],
              ["Tốc độ truyền", "~0,3 – 50 kbps (tùy SF và băng thông)", "Rất thấp: 100 bps (EU) hoặc 600 bps (US)"]
            ]
          }
        ]
      },
      {
        id: "t-a3",
        code: "A3",
        group: "A",
        points: 2,
        title: "So sánh BLE và ZigBee",
        question: "Lập bảng so sánh Bluetooth Low Energy (BLE) và ZigBee theo 4 tiêu chí.",
        summaryPoints: [
          "Chuẩn hóa: BLE (Bluetooth SIG, mở rộng IEEE 802.15.1) vs. ZigBee (CSA trên PHY/MAC IEEE 802.15.4).",
          "Tần số: BLE (2,4 GHz ISM, 40 kênh cách 2 MHz) vs. ZigBee (2,4 GHz 16 kênh, 868/915 MHz).",
          "Khoảng cách: BLE (~10–50 m; ~100+ m Coded PHY) vs. ZigBee (~10–100 m mỗi chặng, mở rộng Mesh).",
          "Tốc độ: BLE (125 kbps / 1 Mbps / 2 Mbps) vs. ZigBee (250 kbps / 20 kbps / 40 kbps)."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Tiêu chí", "BLE (Bluetooth Low Energy)", "ZigBee"],
            rows: [
              ["Chuẩn hóa", "Bluetooth SIG (mở rộng từ IEEE 802.15.1)", "Connectivity Standards Alliance (CSA), trên PHY/MAC IEEE 802.15.4"],
              ["Tần số hoạt động", "2,4 GHz ISM (40 kênh, cách nhau 2 MHz)", "2,4 GHz ISM (16 kênh), 868 MHz (EU), 915 MHz (US)"],
              ["Khoảng cách hoạt động", "~10–50 m (chuẩn 4.x/5.x); ~100+ m với BLE Coded PHY", "~10–100 m mỗi chặng; mở rộng nhờ mạng lưới (Mesh)"],
              ["Tốc độ truyền", "125 kbps (Coded), 1 Mbps (1M PHY), 2 Mbps (2M PHY)", "250 kbps (2,4 GHz), 20 kbps (868 MHz), 40 kbps (915 MHz)"]
            ]
          }
        ]
      },
      {
        id: "t-a4",
        code: "A4",
        group: "A",
        points: 2,
        title: "So sánh Z-Wave và 6LoWPAN",
        question: "Lập bảng so sánh Z-Wave và 6LoWPAN theo 4 tiêu chí.",
        summaryPoints: [
          "Chuẩn hóa: Z-Wave (Z-Wave Alliance, ITU-T G.9959) vs. 6LoWPAN (IETF RFC 4944/6282/6775 trên IEEE 802.15.4).",
          "Tần số: Z-Wave (Sub-GHz ~868,42 / 908,42 / 921,4 MHz) vs. 6LoWPAN (2,4 GHz hoặc Sub-GHz 868/915 MHz).",
          "Khoảng cách: Z-Wave (~30–100 m, tối đa 4 hop Mesh) vs. 6LoWPAN (~10–100 m/chặng, Mesh/RPL).",
          "Tốc độ: Z-Wave (9,6 / 40 / 100 kbps) vs. 6LoWPAN (tối đa 250 kbps ở 2,4 GHz)."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Tiêu chí", "Z-Wave", "6LoWPAN"],
            rows: [
              ["Chuẩn hóa", "Z-Wave Alliance (ITU-T G.9959)", "IETF (RFC 4944, RFC 6282, RFC 6775) chạy trên IEEE 802.15.4"],
              ["Tần số hoạt động", "Sub-GHz: ~868,42 MHz (EU), ~908,42 MHz (US), ~921,4 MHz", "Tùy lớp vật lý dưới: 2,4 GHz hoặc Sub-GHz 868/915 MHz"],
              ["Khoảng cách hoạt động", "~30–100 m (tối đa 4 hop trong mạng Mesh)", "~10–100 m mỗi chặng (mở rộng qua định tuyến Mesh/RPL)"],
              ["Tốc độ truyền", "9,6 kbps, 40 kbps, 100 kbps (Z-Wave Plus)", "Tối đa 250 kbps ở 2,4 GHz (giảm thực tế do nén/phân mảnh IPv6)"]
            ]
          }
        ]
      },

      // ================= NHÓM B =================
      {
        id: "t-b1",
        code: "B1",
        group: "B",
        points: 2,
        title: "Dung lượng kênh Shannon",
        question: "Dung lượng kênh (Shannon) là gì và có ý nghĩa gì? Hai yếu tố nào quyết định? Trên kênh fading còn cố định không?",
        summaryPoints: [
          "Định nghĩa: tốc độ truyền dữ liệu cực đại (bit/s) với xác suất lỗi bit → 0 khi dùng mã hóa thích hợp.",
          "Công thức: C = B · log₂(1 + S/N) (S/N theo thang tuyến tính).",
          "2 yếu tố quyết định: Băng thông kênh (B) và tỷ số tín hiệu trên tạp âm (S/N hay SNR).",
          "Trên kênh fading: SNR γ(t) biến thiên nên C(t) không cố định (xét ergodic capacity hoặc outage capacity)."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm &amp; ý nghĩa:</strong> Dung lượng kênh Shannon (C) là <span class='kw'>tốc độ truyền dữ liệu cực đại (bit/s)</span> mà kênh có thể đạt được với <span class='kw'>xác suất lỗi bit tiến tới 0</span> khi dùng mã hóa thích hợp. Đây là giới hạn lý thuyết tối đa cho mọi hệ thống truyền tin." },
          { type: "formula", html: "C = B · log<sub>2</sub>(1 + S/N)", note: "S/N (SNR) tính theo thang tuyến tính, B là băng thông kênh (Hz)" },
          { type: "ul", items: [
            "<strong>Hai yếu tố quyết định:</strong> <span class='kw'>Băng thông kênh (B)</span> và <span class='kw'>tỷ số tín hiệu trên tạp âm (S/N hay SNR)</span>.",
            "<strong>Trên kênh fading:</strong> Do SNR tức thời γ(t) biến thiên theo thời gian nên C(t) = B·log<sub>2</sub>(1 + γ(t)) <span class='kw'>không phải con số cố định</span> mà là đại lượng ngẫu nhiên (thường đánh giá qua dung lượng trung bình – <em>ergodic capacity</em> hoặc dung lượng dừng – <em>outage capacity</em>)."
          ]}
        ]
      },
      {
        id: "t-b2",
        code: "B2",
        group: "B",
        points: 2,
        title: "Link budget (Ngân sách đường truyền)",
        question: "Link budget là gì? Nêu các thành phần chính, điều kiện để liên kết hoạt động và ý nghĩa của link margin.",
        summaryPoints: [
          "Khái niệm: bảng tổng hợp công suất phát, độ lợi, suy hao và độ nhạy thu dọc đường truyền.",
          "Công thức: P_RX = P_TX + G_TX − L_TX − L_path − L_misc + G_RX − L_RX.",
          "Điều kiện hoạt động: P_RX ≥ P_RX,min (công suất thu ≥ độ nhạy máy thu).",
          "Link margin: M = P_RX − P_RX,min (dB), phần dự phòng chống fading/mưa/nhiễu."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm:</strong> Bảng tổng hợp toàn bộ <span class='kw'>công suất phát, độ lợi anten, suy hao dọc đường truyền và độ nhạy máy thu</span> để đánh giá liên kết vô tuyến có đạt yêu cầu hay không." },
          { type: "formula", html: "P<sub>RX</sub> = P<sub>TX</sub> + G<sub>TX</sub> − L<sub>TX</sub> − L<sub>path</sub> − L<sub>misc</sub> + G<sub>RX</sub> − L<sub>RX</sub>", note: "Đơn vị: dBm / dB / dBi" },
          { type: "ul", items: [
            "<strong>Thành phần chính:</strong> Công suất phát (<span class='kw'>P<sub>TX</sub></span>), độ lợi anten phát/thu (<span class='kw'>G<sub>TX</sub>, G<sub>RX</sub></span>), suy hao cáp/đầu nối/khí quyển/vật cản (<span class='kw'>L<sub>TX</sub>, L<sub>path</sub>, L<sub>misc</sub>, L<sub>RX</sub></span>), và độ nhạy máy thu (<span class='kw'>P<sub>RX,min</sub></span>).",
            "<strong>Điều kiện hoạt động:</strong> <span class='kw'>P<sub>RX</sub> ≥ P<sub>RX,min</sub></span>.",
            "<strong>Ý nghĩa Link Margin:</strong> <span class='kw'>M = P<sub>RX</sub> − P<sub>RX,min</sub> (dB)</span> là phần công suất dự phòng giúp liên kết vẫn ổn định khi có fading, mưa, nhiễu hoặc suy hao phát sinh."
          ]}
        ]
      },
      {
        id: "t-b3",
        code: "B3",
        group: "B",
        points: 2,
        title: "Fading đa đường và các mô hình kênh",
        question: "Fading đa đường là gì? Vì sao không có LoS trội thì biên độ có phân bố Rayleigh; khi có LoS mạnh dùng mô hình nào? Tham số m của Nakagami-m?",
        summaryPoints: [
          "Fading đa đường: dao động nhanh biên độ/pha do các tia phản xạ, nhiễu xạ, tán xạ giao thoa cộng/triệt tiêu.",
          "Rayleigh: không có LoS trội, pha đều [0, 2π) → 2 thành phần Gauss trực giao I/Q → biên độ Rayleigh.",
          "Có LoS mạnh: dùng mô hình Rician (hệ số K) hoặc Nakagami-m.",
          "Nakagami-m (m ≥ 0,5): 0,5 ≤ m < 1 nặng hơn Rayleigh; m = 1 là Rayleigh; m > 1 nhẹ hơn; m → ∞ là AWGN."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Fading đa đường &amp; nguyên nhân:</strong> Sự dao động nhanh biên độ và pha tín hiệu thu do các tia sóng <span class='kw'>phản xạ, nhiễu xạ, tán xạ</span> qua nhiều đường khác nhau đến giao thoa cộng hoặc triệt tiêu tại máy thu.",
            "<strong>Vì sao là Rayleigh khi không có LoS trội:</strong> Tổng nhiều tia đa đường độc lập có pha phân bố đều trên <span class='kw'>[0, 2π)</span> tạo thành hai thành phần trực giao I và Q phân bố Gauss (theo định lý giới hạn trung tâm) → biên độ tuân theo <span class='kw'>phân bố Rayleigh</span>.",
            "<strong>Khi có LoS mạnh:</strong> Dùng mô hình <span class='kw'>Rician</span> (có thêm hệ số K = công suất LoS / công suất đa đường tán xạ) hoặc <span class='kw'>Nakagami-m</span>.",
            "<strong>Tham số m của Nakagami-m (m ≥ 0,5):</strong> Cho biết mức độ khắc nghiệt của fading: <span class='kw'>0,5 ≤ m &lt; 1</span> nặng hơn Rayleigh; <span class='kw'>m = 1</span> tương đương Rayleigh; <span class='kw'>m &gt; 1</span> nhẹ hơn (có LoS/ít tán xạ hơn); <span class='kw'>m → ∞</span> tiến tới kênh không fading (AWGN)."
          ]}
        ]
      },
      {
        id: "t-b4",
        code: "B4",
        group: "B",
        points: 2,
        title: "Phân biệt dB, dBm, dBi và lý do dùng thang dB",
        question: "Phân biệt các đơn vị dB, dBm và dBi. Vì sao kỹ sư vô tuyến dùng thang dB thay vì watt?",
        summaryPoints: [
          "dB: tỷ số tương đối giữa 2 công suất: 10·log₁₀(P₂/P₁) hoặc 20·log₁₀(V₂/V₁).",
          "dBm: công suất tuyệt đối quy chiếu theo 1 mW: 10·log₁₀(P(mW)/1 mW).",
          "dBi: độ lợi định hướng anten so với anten đẳng hướng lý tưởng (isotropic).",
          "Dùng dB vì: biến thiên nhiều bậc độ lớn & biến phép nhân/chia thành cộng/trừ đơn giản."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Đơn vị", "Ý nghĩa & Quy chiếu", "Công thức"],
            rows: [
              ["dB (decibel)", "Tỷ số tương đối giữa hai mức công suất (hoặc điện áp cùng trở kháng).", "10·log₁₀(P₂ / P₁) hoặc 20·log₁₀(V₂ / V₁)"],
              ["dBm", "Mức công suất tuyệt đối quy chiếu theo 1 mW.", "P (dBm) = 10·log₁₀(P (mW) / 1 mW)"],
              ["dBi", "Độ lợi định hướng anten so với anten đẳng hướng lý tưởng (isotropic).", "G (dBi) = 10·log₁₀(G / Gᵢₛₒ)"]
            ]
          },
          { type: "p", html: "<strong>Vì sao dùng thang dB thay vì watt:</strong> Tín hiệu vô tuyến biến thiên qua rất nhiều bậc độ lớn (từ vài W đến pW/fW); đồng thời các phép <span class='kw'>nhân/chia</span> độ lợi và suy hao nối tiếp trên thang tuyến tính trở thành <span class='kw'>phép cộng/trừ đơn giản</span> trong thang logarit dB." }
        ]
      },

      // ================= NHÓM C =================
      {
        id: "t-c1",
        code: "C1",
        group: "C",
        points: 3,
        title: "Phân tập (Diversity) và các kỹ thuật kết hợp",
        question: "Phân tập là gì? Các loại phân tập chính, vì sao chống fading và điều kiện hiệu quả. So sánh SC, EGC, MRC.",
        summaryPoints: [
          "Khái niệm: gửi/nhận nhiều bản sao tín hiệu qua các nhánh độc lập.",
          "3 loại chính: không gian (nhiều anten), thời gian (phát lại/interleaving), tần số (đa sóng mang/nhảy tần).",
          "Chống fading & điều kiện: xác suất tất cả L nhánh cùng fading giảm còn pᴸ; nhánh ít tương quan & SNR tương đương.",
          "So sánh SC (đơn giản nhất, kém nhất), EGC (đồng pha cộng đều), MRC (tối ưu nhất γ = Σγᵢ, phức tạp nhất)."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Khái niệm &amp; 3 loại chính:</strong> Gửi/nhận nhiều bản sao tín hiệu qua các nhánh kênh độc lập. Gồm: <span class='kw'>phân tập không gian</span> (nhiều anten), <span class='kw'>thời gian</span> (phát lại, interleaving, mã hóa), và <span class='kw'>tần số</span> (đa sóng mang, nhảy tần).",
            "<strong>Vì sao chống fading:</strong> Nếu xác suất 1 nhánh fading sâu là p (p ≪ 1), xác suất cả L nhánh cùng fading đồng thời giảm mạnh còn <span class='kw'>p<sup>L</sup></span>.",
            "<strong>Điều kiện hiệu quả:</strong> Các nhánh phải <span class='kw'>ít tương quan (gần độc lập)</span> và có <span class='kw'>SNR trung bình tương đương nhau</span>."
          ]},
          {
            type: "table",
            headers: ["Kỹ thuật", "Nguyên lý hoạt động", "Hiệu năng", "Độ phức tạp"],
            rows: [
              ["SC (Selection Combining)", "Chỉ chọn 1 nhánh có SNR tức thời lớn nhất.", "Thấp nhất trong 3 kỹ thuật.", "Đơn giản nhất (1 mạch giải điều chế)."],
              ["EGC (Equal Gain Combining)", "Đồng pha các nhánh rồi cộng với trọng số bằng nhau.", "Tốt hơn SC, kém MRC khi SNR chênh lệch lớn.", "Trung bình (cần đồng bộ pha, không cần biên độ)."],
              ["MRC (Maximal Ratio Combining)", "Đồng pha, nhân trọng số tỷ lệ thuận biên độ kênh (chia phương sai nhiễu) rồi cộng.", "Tối ưu nhất (SNR ngõ ra cực đại: γ_total = Σγᵢ).", "Cao nhất (cần ước lượng cả biên độ và pha)."]
            ]
          }
        ]
      },
      {
        id: "t-c2",
        code: "C2",
        group: "C",
        points: 3,
        title: "CSI, Water-filling và Channel Inversion",
        question: "CSI là gì? Ba mức biết CSI thích nghi được gì? Giải thích Water-filling (hiệu quả ở chế độ SNR nào?) và Channel Inversion trên Rayleigh.",
        summaryPoints: [
          "CSI: thông tin mô tả đặc tính kênh hiện tại (suy hao, pha, SNR) giữa phát và thu.",
          "3 mức CSI: Không có (cố định) | CSIR (cân bằng, MRC) | CSIT+CSIR (thích nghi công suất, điều chế, beamforming).",
          "Water-filling: Pᵢ = max(0, μ − 1/γᵢ) — có ích nhất ở chế độ SNR thấp đến trung bình.",
          "Channel Inversion: Rayleigh fading sâu làm P → ∞ → khắc phục bằng Truncated Channel Inversion."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>CSI là gì:</strong> Thông tin mô tả đặc tính hiện tại của kênh truyền (hệ số suy hao, pha, nhiễu/SNR) giữa máy phát và máy thu.",
            "<strong>Không có CSI:</strong> Khó thích nghi; dùng điều chế/mã hóa và công suất phát cố định.",
            "<strong>Chỉ máy thu biết (CSIR):</strong> Cân bằng kênh, tách sóng kết hợp (coherent) và kết hợp tối ưu như <span class='kw'>MRC</span>.",
            "<strong>Cả phát và thu biết (CSIT + CSIR):</strong> Máy phát thích nghi <span class='kw'>công suất, bậc điều chế, mã hóa và beamforming/tiền mã hóa</span>.",
            "<strong>Water-filling:</strong> <span class='kw'>P<sub>i</sub> = max(0, μ − 1/γ<sub>i</sub>)</span> — kênh tốt nhận nhiều công suất, kênh xấu (đáy cao hơn μ) bị cắt (P<sub>i</sub> = 0)."
          ]},
          { type: "callout", kind: "warn", html: "<strong>Lưu ý quan trọng (dễ nhầm):</strong> Water-filling <span class='kw'>có ích nhất ở chế độ SNR thấp đến trung bình (low-to-moderate SNR)</span>. Ở SNR rất cao, 1/γᵢ ≈ 0 nên phân bổ tiến về chia đều công suất, gần như không hơn phát cố định." },
          { type: "figure", src: "assets/tel1482_c2_waterfilling.png", caption: "Hình 1. Minh họa nguyên lý phân bổ công suất Water-filling (dồn công suất vào kênh tốt, cắt kênh xấu)." },
          { type: "p", html: "<strong>Channel Inversion (Đảo kênh) &amp; Rayleigh:</strong> Phát công suất tỷ lệ nghịch độ lợi kênh để giữ SNR thu không đổi. Trên kênh <span class='kw'>Rayleigh</span>, fading sâu (độ lợi → 0) làm công suất phát cần thiết <span class='kw'>tiến tới vô cùng</span>. <strong>Xử lý:</strong> dùng <span class='kw'>Truncated Channel Inversion</span> (chỉ đảo kênh khi vượt ngưỡng γ₀; dưới ngưỡng thì ngưng phát)." }
        ]
      },
      {
        id: "t-c3",
        code: "C3",
        group: "C",
        points: 3,
        title: "Relay vô tuyến (DF và AF)",
        question: "Relay là gì và vì sao dùng? So sánh DF và AF. Lợi ích chính từ đâu? Vì sao relay 2 chặng thường không tăng bậc phân tập? Hạn chế?",
        summaryPoints: [
          "Relay: nút trung gian chuyển tiếp từ nguồn đến đích khi đường trực tiếp yếu/bị che khuất.",
          "AF (đơn giản, trễ thấp, khuếch đại cả nhiễu) vs. DF (loại nhiễu chặng 1, trễ/phức tạp cao, lan truyền lỗi).",
          "Lợi ích chính: lợi ích suy hao đường truyền (path-loss gain) do chia nhỏ khoảng cách (d⁻ᵅ).",
          "Relay 2 chặng không tăng bậc phân tập (vẫn = 1) vì đích chỉ nhận 1 đường nối tiếp; hạn chế: tăng trễ, tốn tài nguyên."
        ],
        blocks: [
          { type: "p", html: "<strong>Relay là gì &amp; vì sao dùng:</strong> Nút trung gian nhận tín hiệu từ nguồn (Source) và chuyển tiếp tới đích (Destination) khi đường truyền trực tiếp yếu, xa hoặc bị che khuất." },
          {
            type: "table",
            headers: ["Tiêu chí", "AF (Amplify-and-Forward)", "DF (Decode-and-Forward)"],
            rows: [
              ["Nguyên lý", "Khuếch đại tín hiệu thu được rồi phát tiếp.", "Giải mã, mã hóa lại rồi mới phát tiếp."],
              ["Ưu điểm", "Đơn giản, độ trễ thấp, không cần giải mã.", "Loại bỏ nhiễu chặng 1 trước khi phát lại chặng 2."],
              ["Nhược điểm", "Khuếch đại cả nhiễu nền từ chặng 1.", "Phức tạp hơn, trễ cao hơn; giải mã sai gây lan truyền lỗi."]
            ]
          },
          { type: "ul", items: [
            "<strong>Lợi ích chính:</strong> Đến từ <span class='kw'>lợi ích suy hao đường truyền (path-loss gain)</span> nhờ chia nhỏ khoảng cách (suy hao giảm theo luật d<sup>−α</sup>).",
            "<strong>Vì sao relay 2 chặng không tăng bậc phân tập:</strong> Đích chỉ nhận qua <span class='kw'>1 chuỗi nối tiếp duy nhất</span> (không kết hợp đường trực tiếp), nên bậc phân tập vẫn bằng <span class='kw'>1</span> và bị giới hạn bởi chặng yếu hơn.",
            "<strong>Hạn chế:</strong> Tăng độ trễ truyền, tốn khe thời gian/tần số (half-duplex), tăng chi phí và độ phức tạp điều phối."
          ]}
        ]
      },
      {
        id: "t-c4",
        code: "C4",
        group: "C",
        points: 3,
        title: "BER, điều chế BPSK và so sánh AWGN với Rayleigh",
        question: "BER là gì? Nguyên lý BPSK. So sánh AWGN và Rayleigh cùng Eb/N0 về tín hiệu thu, BER và tốc độ giảm đường cong; hệ quả thiết kế?",
        summaryPoints: [
          "BER: tỷ lệ số bit thu sai trên tổng số bit truyền đi.",
          "BPSK: 2 pha ngược nhau 180° (0 và π, tương ứng +A và −A), chống nhiễu tốt nhất trong nhị phân.",
          "AWGN giảm nhanh theo hàm mũ Q(√(2Eb/N0)); Rayleigh giảm chậm đại số ≈ 1/(4γ̄b) do fading sâu.",
          "Hệ quả thiết kế: cần link margin lớn, phân tập (MIMO/MRC), mã sửa lỗi (ECC/interleaving)."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>BER là gì:</strong> <span class='kw'>Bit Error Rate</span> – tỷ lệ số bit thu sai trên tổng số bit truyền đi.",
            "<strong>Nguyên lý BPSK:</strong> Biểu diễn 2 bit (0 và 1) bằng <span class='kw'>2 pha ngược nhau 180°</span> (0 và π, biên độ +A và −A), có khoảng cách Euclide lớn nhất giữa 2 điểm nhị phân."
          ]},
          {
            type: "table",
            headers: ["Tiêu chí (cùng Eᵦ/N₀)", "Kênh AWGN", "Kênh Rayleigh fading"],
            rows: [
              ["Tín hiệu thu", "Biên độ kênh cố định, chỉ cộng thêm nhiễu trắng Gauss.", "Nhân với hệ số fading h (phân bố Rayleigh) rồi cộng nhiễu."],
              ["Công thức BER", "Q(√(2Eᵦ/N₀)) = ½·erfc(√(Eᵦ/N₀))", "½·(1 − √(γ̄ᵦ/(1+γ̄ᵦ))) ≈ 1/(4γ̄ᵦ) ở SNR cao"],
              ["BER & tốc độ giảm", "Thấp hơn nhiều; giảm rất nhanh theo hàm mũ.", "Cao hơn nhiều; giảm chậm theo hàm đại số bậc nhất."]
            ]
          },
          { type: "figure", src: "assets/tel1482_c4_ber_bpsk.png", caption: "Hình 2. So sánh đường cong BER theo Eᵦ/N₀ của BPSK trên kênh AWGN và kênh Rayleigh fading (chênh ≈ 17,2 dB tại BER = 10⁻³)." },
          { type: "p", html: "<strong>Hệ quả thiết kế:</strong> Không thể dùng biên SNR nhỏ như AWGN; cần <span class='kw'>link margin lớn</span>, <span class='kw'>phân tập (MIMO/MRC)</span>, <span class='kw'>mã sửa lỗi (ECC/interleaving)</span> và điều chế thích nghi." }
        ]
      },

      // ================= NHÓM D =================
      {
        id: "t-d1",
        code: "D1",
        group: "D",
        points: 3,
        title: "TinyML trên vi điều khiển",
        question: "TinyML là gì? Vì sao chạy trên MCU thay vì đám mây? Nêu ứng dụng, 3 kỹ thuật nén mô hình và công cụ/framework triển khai.",
        summaryPoints: [
          "Khái niệm: chạy mô hình ML trực tiếp trên vi điều khiển (MCU) RAM/Flash nhỏ, công suất thấp.",
          "Lý do: giảm độ trễ, tiết kiệm pin radio, giảm băng thông, tăng riêng tư, hoạt động offline.",
          "3 kỹ thuật nén: Quantization (float32→int8), Pruning (cắt tỉa), Knowledge Distillation (teacher–student).",
          "Công cụ: TFLM / LiteRT, Edge Impulse, STM32Cube.AI, CMSIS-NN."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Khái niệm:</strong> Triển khai và chạy mô hình học máy (ML) trực tiếp trên <span class='kw'>vi điều khiển (MCU)</span> RAM/Flash nhỏ, công suất thấp, chạy pin.",
            "<strong>Vì sao không gửi lên đám mây:</strong> <span class='kw'>Giảm độ trễ</span> (real-time), <span class='kw'>tiết kiệm năng lượng vô tuyến</span>, giảm băng thông/chi phí mạng, tăng quyền riêng tư và chạy được khi mất Internet.",
            "<strong>Ứng dụng:</strong> Phát hiện bất thường rung động/âm thanh máy móc (bảo trì dự đoán), nhận diện từ khóa/cử chỉ, phát hiện té ngã, phân loại cảm biến môi trường.",
            "<strong>Quantization (Lượng tử hóa):</strong> Giảm độ chính xác bit (<span class='kw'>float32 → int8</span>) để giảm bộ nhớ và tăng tốc.",
            "<strong>Pruning (Cắt tỉa):</strong> Loại bỏ trọng số/kết nối/nơ-ron ít đóng góp.",
            "<strong>Knowledge Distillation:</strong> Huấn luyện mô hình nhỏ (<span class='kw'>student</span>) bắt chước mô hình lớn (<span class='kw'>teacher</span>).",
            "<strong>Công cụ/framework:</strong> <span class='kw'>TFLM / LiteRT, Edge Impulse, STM32Cube.AI (X-CUBE-AI), CMSIS-NN</span>."
          ]}
        ]
      },
      {
        id: "t-d2",
        code: "D2",
        group: "D",
        points: 3,
        title: "Hệ thống IoT giám sát an toàn trạm sạc xe điện (Wi-Fi)",
        question: "Mô tả kiến trúc hệ thống dùng Wi-Fi. Giải thích infrastructure mode, vai trò WPA2/WPA3, điều khiển theo sự kiện theo ngưỡng, và lý do không chỉ dựa vào Wi-Fi.",
        summaryPoints: [
          "Sơ đồ: Cảm biến → Node ESP32 → AP (Infrastructure) → Server/Cloud → Dashboard (kèm nhánh bảo vệ độc lập).",
          "Infrastructure mode: kết nối tập trung qua AP. WPA2/WPA3: mã hóa & xác thực, chống nghe lén/giả mạo.",
          "Event-driven threshold control: chỉ gửi/xử lý khi vượt ngưỡng → phản ứng nhanh, giảm tải mạng.",
          "Bổ sung bắt buộc: mạch ngắt phần cứng (relay/contactor), còi/đèn tại chỗ, UPS/pin, kênh dự phòng (4G/LoRa/dây)."
        ],
        blocks: [
          { type: "figure", src: "assets/tel1482_d2_ev_architecture.png", caption: "Hình 3. Sơ đồ khối kiến trúc hệ thống IoT giám sát an toàn trạm sạc xe điện dùng Wi-Fi (kèm bảo vệ độc lập)." },
          { type: "ul", items: [
            "<strong>Infrastructure mode &amp; WPA2/WPA3:</strong> Các node kết nối tập trung qua <span class='kw'>Access Point (AP)</span> để định tuyến và quản lý. <span class='kw'>WPA2/WPA3</span> mã hóa và xác thực, chống nghe lén/giả mạo lệnh điều khiển.",
            "<strong>Điều khiển theo sự kiện theo ngưỡng:</strong> Chỉ gửi cảnh báo/kích hoạt khi đại lượng (nhiệt độ, khói, dòng rò) <span class='kw'>vượt ngưỡng an toàn</span>. <em>Lợi ích:</em> phản ứng nhanh, giảm tải mạng, tiết kiệm tài nguyên.",
            "<strong>Vì sao không chỉ dựa vào Wi-Fi &amp; cần bổ sung:</strong> Wi-Fi phụ thuộc điện lưới/AP, dễ nhiễu 2,4 GHz hoặc rớt mạng khi cháy nổ. Cần bổ sung: <span class='kw'>mạch ngắt phần cứng độc lập (relay/contactor/rò đất)</span>, <span class='kw'>còi/đèn tại chỗ</span>, <span class='kw'>UPS/pin dự phòng</span> và <span class='kw'>kênh dự phòng (4G/GSM, LoRa, cáp dây)</span>."
          ]}
        ]
      },
      {
        id: "t-d3",
        code: "D3",
        group: "D",
        points: 3,
        title: "Tiêu thụ năng lượng radio IoT và 4 kỹ thuật tối ưu",
        question: "Vì sao pin hao chủ yếu do 'sẵn sàng' chứ không phải 'phát'? Mô tả các trạng thái radio và vai trò 4 kỹ thuật Send-on-Delta, Heartbeat, ESP-NOW, Deep Sleep.",
        summaryPoints: [
          "Lý do: xung phát TX rất ngắn; còn chờ/lắng nghe (RX/Idle) kéo dài nên năng lượng tích lũy lớn hơn nhiều.",
          "4 trạng thái radio: TX (cao, ngắn) → RX (lâu tốn pin) → Idle/Listen → Sleep/Deep Sleep (cỡ μA).",
          "Send-on-Delta (tránh phát dư thừa) | Heartbeat (tránh gửi dày/dò tìm).",
          "ESP-NOW (bỏ overhead TCP/IP & AP) | Deep Sleep (tắt MCU/radio khi không làm việc)."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Vì sao pin hao do 'sẵn sàng':</strong> Xung phát (TX) công suất cao nhưng rất ngắn; nếu radio liên tục bật <span class='kw'>RX/Idle chờ tín hiệu</span> trong thời gian dài, điện năng tích lũy sẽ lớn hơn nhiều.",
            "<strong>Trạng thái radio:</strong> <span class='kw'>TX</span> (phát, cao, ngắn) → <span class='kw'>RX</span> (thu/lắng nghe) → <span class='kw'>Idle/Listen</span> (chờ) → <span class='kw'>Sleep/Deep Sleep</span> (tắt CPU/RF, cỡ μA)."
          ]},
          {
            type: "table",
            headers: ["Kỹ thuật", "Vai trò / Cách hoạt động", "Lãng phí được giải quyết"],
            rows: [
              ["Send-on-Delta", "Chỉ gửi khi dữ liệu thay đổi vượt ngưỡng Δ.", "Phát dư thừa các giá trị không đổi."],
              ["Heartbeat", "Gửi gói định kỳ thưa báo thiết bị còn sống.", "Tránh gửi quá dày hoặc dò tìm liên tục."],
              ["ESP-NOW", "Truyền trực tiếp không cần bắt tay TCP/IP hay AP.", "Overhead kết nối và duy trì liên kết Wi-Fi."],
              ["Deep Sleep", "Đưa MCU & radio ngủ sâu giữa các chu kỳ đo.", "Tiêu thụ khi chạy rỗi / lắng nghe vô ích."]
            ]
          }
        ]
      },
      {
        id: "t-d4",
        code: "D4",
        group: "D",
        points: 3,
        title: "LoRa, LoRaWAN và hệ số trải phổ (SF)",
        question: "LoRa và LoRaWAN là gì? So sánh LoRaWAN với Wi-Fi và 4G/5G. Hệ số trải phổ (SF) là gì; SF thấp và SF cao khác nhau thế nào?",
        summaryPoints: [
          "LoRa: điều chế lớp vật lý (CSS). LoRaWAN: giao thức MAC & kiến trúc mạng (End-device → Gateway → NS → AS).",
          "LoRaWAN (xa 15+ km, rất chậm 0,3–50 kbps, pin nhiều năm) vs. Wi-Fi (gần, cao) vs. 4G/5G (rộng, rất cao, tốn pin).",
          "SF (SF7–SF12): số bit trải trên mỗi symbol chirp.",
          "SF cao (xa hơn, chậm hơn, ToA dài hơn, tốn năng lượng/bản tin hơn) ngược lại với SF thấp."
        ],
        blocks: [
          { type: "p", html: "<strong>LoRa vs. LoRaWAN:</strong> <span class='kw'>LoRa</span> là kỹ thuật điều chế lớp vật lý (<span class='kw'>Chirp Spread Spectrum – CSS</span>). <span class='kw'>LoRaWAN</span> là giao thức lớp MAC và kiến trúc mạng phía trên (End-device → Gateway → Network Server → Application Server) quản lý bảo mật, Class A/B/C, ADR." },
          {
            type: "table",
            headers: ["Tiêu chí", "LoRaWAN", "Wi-Fi", "4G / 5G"],
            rows: [
              ["Tầm phủ", "Rất xa (~vài km – 15+ km)", "Ngắn (~vài chục m)", "Rộng (trăm m – nhiều km)"],
              ["Tốc độ", "Rất thấp (~0,3 – 50 kbps)", "Cao (chục Mbps – Gbps)", "Cao–cực cao (Mbps – Gbps)"],
              ["Công suất", "Rất thấp (pin nhiều năm)", "Trung bình – cao", "Cao"],
              ["Ứng dụng", "Nông nghiệp, đồng hồ điện/nước", "Camera, smart home băng rộng", "Video HD/4K, xe kết nối"]
            ]
          },
          { type: "p", html: "<strong>Hệ số trải phổ (SF):</strong> Số bit thông tin trải trên mỗi symbol chirp (<span class='kw'>SF7 đến SF12</span>), quyết định độ dài chirp và khả năng chống nhiễu." },
          {
            type: "table",
            headers: ["So sánh SF", "Tầm phủ", "Tốc độ bit", "Thời gian phát (ToA)", "Năng lượng / bản tin"],
            rows: [
              ["SF thấp (SF7)", "Ngắn hơn", "Cao hơn", "Ngắn hơn", "Thấp hơn"],
              ["SF cao (SF12)", "Xa hơn (độ nhạy tốt hơn)", "Thấp hơn", "Dài hơn", "Lớn hơn (phát lâu hơn)"]
            ]
          }
        ]
      }
    ]
  },

  // ============================================================================
  // MÔN 2: ĐIỆN TOÁN ĐÁM MÂY
  // ============================================================================
  cloud: {
    id: "cloud",
    shortName: "Điện toán đám mây",
    name: "Điện toán đám mây",
    subtitle: "Tự luận · 60 phút · Đề đóng · 3 câu (ôn đủ 13 câu)",
    examMinutes: 60,
    groups: [
      { id: "ALL", label: "Tất cả (13)" },
      { id: "CORE", label: "Cốt lõi (C1–C4)" },
      { id: "DEPLOY", label: "Triển khai (C5–C8)" },
      { id: "ADV", label: "Nâng cao (C9–C13)" }
    ],
    questions: [
      {
        id: "c-1",
        code: "Câu 1",
        group: "CORE",
        points: null,
        title: "Khái niệm và ưu điểm của Điện toán đám mây",
        question: "Giải thích khái niệm 'điện toán đám mây' và nêu những ưu điểm của việc sử dụng điện toán đám mây.",
        summaryPoints: [
          "Khái niệm: cung cấp tài nguyên máy tính qua Internet theo nhu cầu, trả theo mức dùng (pay-as-you-go).",
          "Chi phí thấp & Co giãn linh hoạt (Scalability).",
          "Cập nhật & Tốc độ; Cộng tác mọi lúc mọi nơi.",
          "Chịu lỗi & Độ tin cậy cao (SLA 99,9%+); Chuyên môn hóa bảo mật."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm:</strong> Mô hình cung cấp các tài nguyên máy tính (máy chủ, lưu trữ, CSDL, mạng, phần mềm...) qua <span class='kw'>Internet theo nhu cầu</span>, trả tiền theo mức sử dụng thực tế (<span class='kw'>pay-as-you-go</span>)." },
          { type: "ul", items: [
            "<strong>Chi phí thấp:</strong> Không cần mua phần cứng ban đầu; chỉ trả tài nguyên thực dùng.",
            "<strong>Co giãn linh hoạt (Scalability):</strong> Tăng/giảm tài nguyên nhanh theo lưu lượng.",
            "<strong>Cập nhật &amp; Tốc độ:</strong> Triển khai trong vài phút; nhà cung cấp tự bảo trì, vá lỗi.",
            "<strong>Cộng tác mọi lúc, mọi nơi:</strong> Truy cập từ bất kỳ thiết bị nào có Internet.",
            "<strong>Chịu lỗi &amp; Độ tin cậy cao:</strong> Sao lưu đa vùng, hoạt động liên tục (<span class='kw'>SLA 99,9%+</span>).",
            "<strong>Chuyên môn hóa bảo mật:</strong> Đầu tư đội ngũ và công nghệ bảo mật chuyên sâu."
          ]},
          { type: "callout", kind: "tip", html: "<strong>Mẹo nhớ nhanh:</strong> <span class='kw'>6 chữ C</span> — Chi phí · Co giãn · Cập nhật · Cộng tác · Chịu lỗi · Chuyên môn hóa bảo mật." }
        ]
      },
      {
        id: "c-2",
        code: "Câu 2",
        group: "CORE",
        points: null,
        title: "Kiến trúc cơ bản của hệ thống Điện toán đám mây",
        question: "Mô tả kiến trúc cơ bản của một hệ thống điện toán đám mây và diễn giải vai trò của các thành phần chính.",
        summaryPoints: [
          "Gồm 2 phần chính kết nối qua mạng Internet: Front-end và Back-end.",
          "Front-end (người dùng): thiết bị đầu cuối, trình duyệt web, app client.",
          "Back-end (nhà cung cấp): Application, Service (IaaS/PaaS/SaaS), Runtime & Storage, Infrastructure.",
          "2 thành phần xuyên suốt: Management (giám sát, phân bổ, tính cước) & Security (xác thực, mã hóa, tường lửa)."
        ],
        blocks: [
          { type: "figure", src: "assets/cloud_q2_architecture.png", caption: "Hình 1. Sơ đồ kiến trúc cơ bản của hệ thống Điện toán đám mây (Front-end và Back-end)." },
          { type: "ul", items: [
            "<strong>Front-end (Phía người dùng):</strong> Thiết bị đầu cuối, trình duyệt web, ứng dụng client → giao diện tương tác.",
            "<strong>Application (Ứng dụng):</strong> Phần mềm hoặc API cung cấp tính năng cho người dùng.",
            "<strong>Service (Dịch vụ):</strong> Các mô hình <span class='kw'>IaaS, PaaS, SaaS</span> xử lý theo yêu cầu.",
            "<strong>Runtime &amp; Storage:</strong> Môi trường thực thi mã nguồn và lưu trữ dữ liệu quy mô lớn.",
            "<strong>Infrastructure (Hạ tầng):</strong> Máy chủ vật lý, mạng và lớp ảo hóa (<span class='kw'>Hypervisor</span>).",
            "<strong>Management (Quản lý):</strong> Giám sát hiệu năng, phân bổ tài nguyên, tính cước (billing).",
            "<strong>Security (Bảo mật):</strong> Xác thực, phân quyền, mã hóa dữ liệu và tường lửa ở mọi lớp."
          ]}
        ]
      },
      {
        id: "c-3",
        code: "Câu 3",
        group: "CORE",
        points: null,
        title: "So sánh Public Cloud và Private Cloud",
        question: "So sánh điện toán đám mây công cộng và riêng tư. Đưa ra ứng dụng phù hợp cho mỗi loại.",
        summaryPoints: [
          "Sở hữu: bên thứ 3 (AWS/Azure/GCP) vs. một tổ chức duy nhất.",
          "Hạ tầng: multi-tenant (dùng chung) vs. single-tenant (cách ly riêng).",
          "Chi phí: OpEx (thấp, theo mức dùng) vs. CapEx (cao, tự đầu tư).",
          "Ứng dụng: web/app/startup/dev-test vs. ngân hàng/y tế/chính phủ/dữ liệu mật."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Tiêu chí", "Public Cloud (Công cộng)", "Private Cloud (Riêng tư)"],
            rows: [
              ["Quyền sở hữu", "Nhà cung cấp thứ 3 (AWS, Azure, GCP) vận hành.", "Một tổ chức duy nhất sở hữu và vận hành."],
              ["Chia sẻ hạ tầng", "Dùng chung vật lý (multi-tenant).", "Dành riêng (single-tenant), cách ly hoàn toàn."],
              ["Chi phí", "Thấp, trả theo mức dùng (OpEx).", "Cao, đầu tư phần cứng & vận hành (CapEx)."],
              ["Bảo mật & Kiểm soát", "Tốt nhưng ít kiểm soát sâu vật lý.", "Kiểm soát tối đa, dễ tuân thủ pháp lý."],
              ["Khả năng mở rộng", "Gần như vô hạn, tự động co giãn.", "Giới hạn bởi hạ tầng vật lý đã đầu tư."],
              ["Ứng dụng phù hợp", "Web, app di động, startup, dev/test, dữ liệu công khai.", "Ngân hàng, tài chính, y tế, chính phủ, dữ liệu mật."]
            ]
          }
        ]
      },
      {
        id: "c-4",
        code: "Câu 4",
        group: "CORE",
        points: null,
        title: "Các mô hình dịch vụ Cloud (IaaS, PaaS, SaaS)",
        question: "Trình bày IaaS, PaaS, SaaS, sự khác nhau giữa chúng và ví dụ dịch vụ phổ biến.",
        summaryPoints: [
          "IaaS: NCC quản lý đến ảo hóa; KH quản lý OS, middleware, data, app (EC2, GCE, Azure VM).",
          "PaaS: NCC quản lý đến runtime/OS; KH chỉ lo code và dữ liệu (App Engine, Elastic Beanstalk, Heroku).",
          "SaaS: NCC quản lý toàn bộ; KH chỉ dùng và cấu hình (Gmail, M365, Zoom, Salesforce).",
          "Mẹo nhớ: thuê mặt bằng/xe tự lái (IaaS) · thuê bếp tự nấu (PaaS) · vào nhà hàng ăn ngay (SaaS)."
        ],
        blocks: [
          { type: "figure", src: "assets/cloud_q4_service_models.png", caption: "Hình 2. Phân định trách nhiệm quản lý: On-premises, IaaS, PaaS và SaaS." },
          {
            type: "table",
            headers: ["Mô hình", "Nhà cung cấp quản lý", "Khách hàng quản lý", "Ví dụ phổ biến"],
            rows: [
              ["IaaS (Hạ tầng)", "Máy chủ, lưu trữ, mạng, ảo hóa.", "OS, middleware, dữ liệu, ứng dụng.", "AWS EC2, GCE, Azure VM."],
              ["PaaS (Nền tảng)", "Hạ tầng + OS, runtime, CSDL.", "Mã nguồn (code) và dữ liệu.", "App Engine, Elastic Beanstalk, Heroku."],
              ["SaaS (Phần mềm)", "Toàn bộ từ hạ tầng đến ứng dụng.", "Sử dụng qua web/app, cấu hình user.", "Gmail, M365, Zoom, Salesforce."]
            ]
          },
          { type: "callout", kind: "tip", html: "<strong>Mẹo nhớ nhanh:</strong> <span class='kw'>IaaS</span> = thuê mặt bằng/xe tự lái; <span class='kw'>PaaS</span> = thuê nhà bếp sẵn có tự nấu; <span class='kw'>SaaS</span> = vào nhà hàng gọi món ăn ngay." }
        ]
      },
      {
        id: "c-5",
        code: "Câu 5",
        group: "DEPLOY",
        points: null,
        title: "Thách thức khi triển khai Cloud và biện pháp",
        question: "Nêu những thách thức chính khi triển khai và quản lý môi trường Cloud, đề xuất biện pháp khắc phục.",
        summaryPoints: [
          "Bảo mật & quyền riêng tư → Mã hóa, MFA, IAM.",
          "Khó kiểm soát chi phí → Cảnh báo ngân sách, Reserved Instances, FinOps.",
          "Vendor Lock-in → Docker, Kubernetes, Multi-cloud.",
          "Thiếu nhân sự → Đào tạo, chứng chỉ Cloud. Downtime → Multi-AZ/Region, DR."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Thách thức chính", "Biện pháp khắc phục"],
            rows: [
              ["Bảo mật & Quyền riêng tư dữ liệu", "Mã hóa dữ liệu (lưu & truyền), MFA, phân quyền tối thiểu (IAM)."],
              ["Khó kiểm soát chi phí (vượt ngân sách)", "Cảnh báo ngân sách, tắt tài nguyên rỗi, Reserved Instances, FinOps."],
              ["Phụ thuộc nhà cung cấp (Vendor Lock-in)", "Dùng công nghệ mở (Docker, Kubernetes), chiến lược Multi-cloud."],
              ["Thiếu hụt nhân sự có kỹ năng", "Đào tạo IT nội bộ, cấp chứng chỉ Cloud, hợp tác tư vấn."],
              ["Rủi ro ngừng dịch vụ (Downtime)", "Dự phòng đa vùng (Multi-AZ/Region), sao lưu & khôi phục thảm họa (DR)."]
            ]
          }
        ]
      },
      {
        id: "c-6",
        code: "Câu 6",
        group: "DEPLOY",
        points: null,
        title: "So sánh AWS, Microsoft Azure và Google Cloud (GCP)",
        question: "Phân tích và so sánh AWS, Azure, GCP về tính năng, khả năng mở rộng và giá cả; chọn nhà cung cấp và giải thích.",
        summaryPoints: [
          "AWS: thị phần lớn nhất (>200 dịch vụ), Region phủ rộng nhất, ổn định; giá phức tạp hơn.",
          "Azure: tích hợp cực tốt hệ sinh thái Microsoft (Windows, Office 365, AD), mạnh Hybrid Cloud.",
          "GCP: dẫn đầu Big Data, AI/ML (BigQuery, TensorFlow), Kubernetes; giá cạnh tranh (Sustained Use)."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Tiêu chí", "AWS (Amazon)", "Microsoft Azure", "Google Cloud (GCP)"],
            rows: [
              ["Thế mạnh & Tính năng", "Thị phần lớn nhất, >200 dịch vụ, ổn định cao.", "Tích hợp mạnh Microsoft (Windows, Office 365, AD).", "Dẫn đầu Big Data, AI/ML (BigQuery, TensorFlow), K8s."],
              ["Khả năng mở rộng", "Rất cao, Region phủ rộng nhất toàn cầu.", "Rất cao, mạnh mô hình Hybrid Cloud.", "Rất cao, hạ tầng cáp quang riêng của Google."],
              ["Giá cả", "Cạnh tranh, cấu trúc phức tạp; có gói trả trước.", "Linh hoạt; ưu đãi lớn nếu có bản quyền MS.", "Cạnh tranh nhất, tự giảm giá Sustained Use."]
            ]
          },
          { type: "callout", kind: "info", html: "<strong>Gợi ý chọn:</strong> <span class='kw'>AWS</span> (ổn định, đa dạng, toàn cầu) · <span class='kw'>Azure</span> (đang dùng Windows/Office 365) · <span class='kw'>GCP</span> (tập trung dữ liệu lớn, AI)." }
        ]
      },
      {
        id: "c-7",
        code: "Câu 7",
        group: "DEPLOY",
        points: null,
        title: "Quy trình di chuyển ứng dụng từ On-premises lên Cloud",
        question: "Trình bày các bước cần thiết để di chuyển ứng dụng từ on-premises sang Cloud, lợi ích và thách thức.",
        summaryPoints: [
          "6 bước: (1) Đánh giá → (2) Lập kế hoạch → (3) Thiết kế kiến trúc → (4) Di chuyển thử nghiệm → (5) Kiểm thử → (6) Vận hành & Tối ưu.",
          "Chiến lược: Rehost (Lift-and-Shift), Replatform, Refactor.",
          "Lợi ích: tiết kiệm bảo trì, mở rộng tốt, sẵn sàng cao. Thách thức: downtime, lộ/mất dữ liệu, đổi kiến trúc."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>1. Đánh giá (Assessment):</strong> Rà soát ứng dụng, dữ liệu, chi phí, mục tiêu.",
            "<strong>2. Lập kế hoạch (Planning):</strong> Chọn NCC, mô hình &amp; chiến lược (<span class='kw'>Rehost, Replatform, Refactor</span>).",
            "<strong>3. Thiết kế kiến trúc Cloud:</strong> Mạng, bảo mật, phân quyền, sao lưu.",
            "<strong>4. Di chuyển thử nghiệm (Pilot/Migration):</strong> Chuyển phần nhỏ kiểm tra lỗi trước khi chuyển toàn bộ.",
            "<strong>5. Kiểm thử (Testing):</strong> Kiểm tra hiệu năng, tính năng, bảo mật.",
            "<strong>6. Vận hành &amp; Tối ưu (Optimization):</strong> Chuyển giao, giám sát và tối ưu chi phí."
          ]},
          { type: "p", html: "<strong>Lợi ích:</strong> Tiết kiệm chi phí bảo trì hạ tầng cũ, mở rộng dễ, tính sẵn sàng cao. | <strong>Thách thức:</strong> <span class='kw'>Downtime</span>, rủi ro mất/lộ dữ liệu khi truyền tải, thay đổi kiến trúc mã nguồn." }
        ]
      },
      {
        id: "c-8",
        code: "Câu 8",
        group: "DEPLOY",
        points: null,
        title: "Mô hình Điện toán đám mây lai (Hybrid Cloud)",
        question: "Trình bày khái niệm 'mô hình điện toán đám mây lai', lợi ích và thách thức.",
        summaryPoints: [
          "Khái niệm: kết hợp Public Cloud + Private Cloud (hoặc on-premises) qua kết nối bảo mật.",
          "Lợi ích: bảo mật dữ liệu nhạy cảm trên Private + mở rộng rẻ/xử lý đột biến (cloud bursting) trên Public.",
          "Thách thức: kiến trúc phức tạp, khó đồng bộ, tốn phí đường truyền bảo mật, cần nhân sự giỏi."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm:</strong> Kết hợp giữa <span class='kw'>Public Cloud</span> và <span class='kw'>Private Cloud</span> (hoặc on-premises), cho phép chia sẻ và di chuyển dữ liệu/ứng dụng linh hoạt qua kết nối bảo mật." },
          { type: "ul", items: [
            "<strong>Lợi ích:</strong> Lưu dữ liệu nhạy cảm trên Private + tận dụng khả năng mở rộng và chi phí rẻ của Public (xử lý lưu lượng đột biến – <span class='kw'>cloud bursting</span>).",
            "<strong>Thách thức:</strong> Kiến trúc phức tạp, khó quản lý đồng bộ, tốn chi phí duy trì đường truyền bảo mật và đòi hỏi kỹ sư chuyên môn cao."
          ]}
        ]
      },
      {
        id: "c-9",
        code: "Câu 9",
        group: "ADV",
        points: null,
        title: "Tương lai và vai trò của Điện toán đám mây",
        question: "Dự đoán tương lai của điện toán đám mây và vai trò trong công nghiệp & đời sống hàng ngày.",
        summaryPoints: [
          "Xu hướng: AI tạo sinh (Generative AI) & ML dưới dạng dịch vụ đám mây.",
          "Edge Computing kết hợp Cloud giảm độ trễ cho IoT.",
          "Serverless, Multi-cloud / Hybrid Cloud, và Green Cloud (tiết kiệm năng lượng).",
          "Vai trò: hạ tầng thiết yếu như điện/nước cho cả doanh nghiệp và đời sống hằng ngày."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>AI tạo sinh (Generative AI) &amp; ML:</strong> Tích hợp sâu dưới dạng dịch vụ đám mây.",
            "<strong>Điện toán biên (Edge Computing):</strong> Kết hợp Cloud để giảm độ trễ cho IoT.",
            "<strong>Serverless &amp; Multi-cloud / Hybrid:</strong> Tối ưu vận hành, không lo quản lý máy chủ.",
            "<strong>Đám mây xanh (Green Cloud):</strong> Tiết kiệm năng lượng và bảo mật tự động."
          ]},
          { type: "p", html: "<strong>Vai trò:</strong> Trở thành hạ tầng thiết yếu như <span class='kw'>điện, nước</span> — thúc đẩy chuyển đổi số trong công nghiệp và vận hành học tập, thanh toán, mạng xã hội, giải trí hằng ngày." }
        ]
      },
      {
        id: "c-10",
        code: "Câu 10",
        group: "ADV",
        points: null,
        title: "Các bước đăng ký tài khoản AWS / Azure / GCP",
        question: "Trình bày các bước đăng ký AWS account / Microsoft Azure account / Google Cloud account.",
        summaryPoints: [
          "1. Vào trang chủ và chọn tạo tài khoản miễn phí (Free Tier).",
          "2. Nhập email, tạo mật khẩu và xác minh email.",
          "3. Điền thông tin cá nhân/tổ chức và chọn loại tài khoản.",
          "4. Nhập thẻ thanh toán quốc tế (Visa/Mastercard) xác minh danh tính.",
          "5. Xác thực OTP số điện thoại và chọn gói Basic Support miễn phí."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>1.</strong> Truy cập trang chủ (<span class='kw'>aws.amazon.com / azure.microsoft.com / cloud.google.com</span>), chọn tạo tài khoản <em>Free Tier</em>.",
            "<strong>2.</strong> Nhập địa chỉ email, tạo mật khẩu và xác minh email.",
            "<strong>3.</strong> Điền thông tin cá nhân/tổ chức và chọn loại tài khoản.",
            "<strong>4.</strong> Nhập <span class='kw'>thẻ thanh toán quốc tế (Visa/Mastercard)</span> xác minh danh tính (trừ thử rất nhỏ rồi hoàn lại).",
            "<strong>5.</strong> Xác thực số điện thoại qua <span class='kw'>mã OTP</span> và chọn gói <em>Basic Support</em> miễn phí."
          ]}
        ]
      },
      {
        id: "c-11",
        code: "Câu 11",
        group: "ADV",
        points: null,
        title: "Ví dụ dịch vụ Cloud đã từng sử dụng",
        question: "Nêu ví dụ về dịch vụ Cloud mà anh/chị đã từng sử dụng.",
        summaryPoints: [
          "Trả lời theo 3 ý: Tên dịch vụ → Thuộc mô hình nào → Lợi ích thực tế.",
          "Google Drive / OneDrive (SaaS): lưu trữ, sao lưu, làm việc nhóm online.",
          "Gmail / Microsoft 365 (SaaS): email, soạn thảo trực tuyến không cần cài nặng.",
          "Google Colab (PaaS/SaaS) hoặc Firebase: chạy Python/AI, lưu CSDL cho đồ án."
        ],
        blocks: [
          { type: "callout", kind: "tip", html: "Công thức trả lời 3 ý: <strong>Tên dịch vụ → Thuộc mô hình nào → Lợi ích thực tế</strong>." },
          { type: "ul", items: [
            "<strong>Google Drive / OneDrive (<span class='kw'>SaaS</span>):</strong> Lưu trữ, sao lưu tài liệu học tập, chia sẻ làm việc nhóm mọi lúc mọi nơi.",
            "<strong>Gmail / Microsoft 365 (<span class='kw'>SaaS</span>):</strong> Gửi email, soạn thảo văn bản trực tuyến không cần cài phần mềm nặng.",
            "<strong>Google Colab (<span class='kw'>PaaS/SaaS</span>) / Firebase:</strong> Chạy code Python/AI hoặc lưu CSDL đồ án mà không cần tự dựng máy chủ."
          ]}
        ]
      },
      {
        id: "c-12",
        code: "Câu 12",
        group: "ADV",
        points: null,
        title: "Kỹ thuật ảo hóa (Virtualization)",
        question: "Trình bày kỹ thuật ảo hóa trong điện toán đám mây.",
        summaryPoints: [
          "Khái niệm: tạo phiên bản ảo (VM, mạng ảo, ổ cứng ảo) chạy nhiều OS độc lập trên 1 máy chủ vật lý.",
          "Hypervisor: phần mềm quản lý máy ảo, phân bổ CPU/RAM/ổ cứng và cô lập các VM.",
          "Type 1 (Bare-metal: ESXi, Hyper-V, KVM) vs. Type 2 (Hosted: VirtualBox, VMware Workstation).",
          "Vai trò: tối ưu phần cứng, tiết kiệm điện, tạo/xóa/di chuyển nhanh, cô lập lỗi."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm:</strong> Tạo phiên bản ảo (<span class='kw'>VM, mạng ảo, ổ cứng ảo</span>) từ phần cứng vật lý, cho phép nhiều hệ điều hành chạy đồng thời và độc lập trên cùng 1 máy chủ." },
          { type: "p", html: "<strong>Thành phần cốt lõi – Hypervisor:</strong> Nằm giữa phần cứng và máy ảo, phân bổ CPU/RAM/ổ cứng và đảm bảo các máy ảo không can thiệp nhau." },
          {
            type: "table",
            headers: ["Loại Hypervisor", "Vị trí cài đặt & Ví dụ", "Đặc điểm & Ứng dụng"],
            rows: [
              ["Type 1 (Bare-metal)", "Cài trực tiếp lên phần cứng (VMware ESXi, Hyper-V, KVM).", "Hiệu năng cao, dùng trong trung tâm dữ liệu Cloud."],
              ["Type 2 (Hosted)", "Cài trên hệ điều hành chủ (VirtualBox, VMware Workstation).", "Dễ cài đặt, dùng học tập và thử nghiệm."]
            ]
          },
          { type: "p", html: "<strong>Vai trò:</strong> Tối ưu hiệu suất phần cứng, tiết kiệm điện, tạo/xóa/di chuyển máy chủ nhanh và <span class='kw'>cô lập lỗi</span> giữa các khách hàng." }
        ]
      },
      {
        id: "c-13",
        code: "Câu 13",
        group: "ADV",
        points: null,
        title: "Nguy cơ và biện pháp bảo mật trên Cloud",
        question: "Trình bày các nguy cơ bảo mật và các biện pháp bảo mật trong điện toán đám mây.",
        summaryPoints: [
          "Rò rỉ/mất dữ liệu → Mã hóa (at rest & in transit), sao lưu tự động.",
          "Cấu hình sai (Misconfiguration) → Kiểm tra tự động, an toàn mặc định.",
          "Đánh cắp tài khoản (phishing) → MFA, phân quyền tối thiểu (IAM / Least Privilege).",
          "DDoS/API không an toàn → WAF, chống DDoS, xác thực API. Nội bộ → Audit Logging."
        ],
        blocks: [
          {
            type: "table",
            headers: ["Nguy cơ bảo mật phổ biến", "Biện pháp bảo mật tương ứng"],
            rows: [
              ["Rò rỉ / Mất mát dữ liệu: lộ khóa, lỗi hệ thống.", "Mã hóa (Encryption at rest & in transit), sao lưu tự động."],
              ["Cấu hình sai (Misconfiguration): mở công khai dữ liệu.", "Kiểm tra tự động thường xuyên, nguyên tắc an toàn mặc định."],
              ["Đánh cắp tài khoản: phishing, mật khẩu yếu.", "Bắt buộc MFA, phân quyền tối thiểu (IAM / Least Privilege)."],
              ["Tấn công DDoS & API không an toàn.", "Tường lửa ứng dụng web (WAF), chống DDoS, xác thực API."],
              ["Mối đe dọa nội bộ (Insider Threat).", "Ghi nhật ký giám sát (Audit Logging), thu hồi quyền ngay khi nghỉ."]
            ]
          }
        ]
      }
    ]
  }
};
