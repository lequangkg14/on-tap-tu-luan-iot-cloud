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
        title: "Khái niệm điện toán đám mây và ưu điểm",
        question: "Giải thích khái niệm 'điện toán đám mây' và nêu những ưu điểm của việc sử dụng điện toán đám mây.",
        summaryPoints: [
          "Khái niệm: cung cấp tài nguyên tính toán, lưu trữ, nền tảng và phần mềm dưới dạng dịch vụ qua Internet theo nhu cầu.",
          "Người dùng khai thác tài nguyên ảo hóa mà không cần vận hành hạ tầng phức tạp bên dưới.",
          "Giảm tối đa chi phí đầu tư phần cứng và nhân lực quản trị; tốc độ nhanh, giá rẻ (hiệu suất cải thiện 10–20% so với PC).",
          "Truy cập mọi lúc mọi nơi qua trình duyệt; mở rộng linh hoạt, tin cậy cao; dễ bảo trì nâng cấp; tối ưu chi phí theo ngày/tuần/tháng."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm:</strong> Cung cấp tài nguyên <span class='kw'>tính toán, lưu trữ, nền tảng và phần mềm</span> dưới dạng dịch vụ qua <span class='kw'>Internet theo nhu cầu</span>. Người dùng khai thác tài nguyên ảo hóa mà không cần vận hành hạ tầng phức tạp bên dưới." },
          { type: "ul", items: [
            "<strong>Chi phí &amp; nhân lực:</strong> Giảm tối đa chi phí đầu tư phần cứng và nhân lực quản trị.",
            "<strong>Tốc độ &amp; hiệu suất:</strong> Tốc độ xử lý nhanh, giá rẻ (hiệu suất cải thiện <span class='kw'>10–20% so với PC</span>).",
            "<strong>Tiện lợi:</strong> Truy cập mọi lúc, mọi nơi qua <span class='kw'>trình duyệt</span>.",
            "<strong>Linh hoạt &amp; tin cậy:</strong> Mở rộng linh hoạt, độ tin cậy cao, dễ bảo trì và nâng cấp.",
            "<strong>Tối ưu chi phí:</strong> Trả theo mức sử dụng (<span class='kw'>ngày / tuần / tháng</span>)."
          ]}
        ]
      },
      {
        id: "c-2",
        code: "Câu 2",
        group: "CORE",
        points: null,
        title: "Kiến trúc cơ bản của hệ thống điện toán đám mây",
        question: "Mô tả kiến trúc cơ bản của một hệ thống điện toán đám mây và diễn giải vai trò của các thành phần chính.",
        summaryPoints: [
          "Dựa trên nền tảng ảo hóa, gồm Client phía người dùng, Controller quản lý hạ tầng và 5 lớp tương tác chính.",
          "Hạ tầng (Infrastructure & Storage): phần cứng như dịch vụ, chia sẻ & tái sử dụng theo yêu cầu.",
          "Lưu trữ (Storage): tách dữ liệu khỏi xử lý để lưu trữ từ xa (Google BigTable, Amazon SimpleDB).",
          "Cloud Runtime: môi trường phát triển, web hosting, khung ứng dụng.",
          "Dịch vụ (Cloud Services): Simple Queue Service, Google Maps, thanh toán Amazon.",
          "Ứng dụng (Application): phần mềm hoàn chỉnh, không cần cài đặt hay bảo trì cục bộ."
        ],
        blocks: [
          { type: "p", html: "Hệ thống dựa trên nền tảng <span class='kw'>ảo hóa</span>, gồm các lớp tương tác chính (cùng <span class='kw'>Client</span> phía người dùng và <span class='kw'>Controller</span> quản lý hạ tầng):" },
          { type: "figure", src: "assets/cloud_q2_architecture.png", caption: "Hình 1. Kiến trúc cơ bản của hệ thống Điện toán đám mây trên nền tảng ảo hóa (5 lớp tương tác)." },
          { type: "ul", items: [
            "<strong>Hạ tầng (Infrastructure &amp; Storage):</strong> Phần cứng cung cấp như dịch vụ, chia sẻ và tái sử dụng theo yêu cầu, giúp giảm chi phí vận hành.",
            "<strong>Lưu trữ (Storage):</strong> Tách dữ liệu khỏi quá trình xử lý để lưu trữ từ xa (như <span class='kw'>Google BigTable, Amazon SimpleDB</span>).",
            "<strong>Cloud Runtime:</strong> Môi trường phát triển ứng dụng và quản lý yêu cầu phần cứng/phần mềm (web hosting, khung ứng dụng).",
            "<strong>Dịch vụ (Cloud Services):</strong> Các thành phần độc lập kết hợp thực thi ứng dụng trên mạng (<span class='kw'>Simple Queue Service, Google Maps, thanh toán Amazon</span>).",
            "<strong>Ứng dụng (Application):</strong> Phần mềm hoàn chỉnh phục vụ người dùng cuối, không cần cài đặt hay bảo trì cục bộ."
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
          "Đặc điểm: Public do NCC bên ngoài duy trì rộng rãi qua Internet; Private xây dựng riêng trên nền ảo hóa nội bộ.",
          "Ưu điểm: Public giảm chi phí, không cần mua thiết bị; Private kiểm soát tối đa dữ liệu, bảo mật, chất lượng dịch vụ.",
          "Nhược điểm: Public lo ngại an ninh, hiệu suất, lệ thuộc API; Private dễ gây xáo trộn cơ cấu CNTT truyền thống.",
          "Ứng dụng: Public cho ứng dụng tạm thời/kiểm thử; Private cho ứng dụng thường trú, yêu cầu đặc thù về chất lượng & vị trí dữ liệu."
        ],
        blocks: [
          { type: "p", html: "Sự khác biệt chính nằm ở <span class='kw'>quyền kiểm soát hạ tầng, mức độ bảo mật</span> và tính chất ứng dụng triển khai:" },
          {
            type: "table",
            headers: ["Tiêu chí", "Đám mây công cộng (Public Cloud)", "Đám mây riêng tư (Private Cloud)"],
            rows: [
              ["Đặc điểm", "Do nhà cung cấp bên ngoài duy trì, cung cấp rộng rãi qua Internet.", "Hạ tầng và dịch vụ xây dựng riêng cho một tổ chức trên nền ảo hóa nội bộ."],
              ["Ưu điểm", "Giảm chi phí, tăng hiệu quả CNTT, không cần mua thêm thiết bị.", "Kiểm soát tối đa dữ liệu, bảo mật, chất lượng dịch vụ; điều chuyển tài nguyên nội bộ linh hoạt."],
              ["Nhược điểm", "Lo ngại mất an ninh, hiệu suất, thiếu tin cậy và nguy cơ lệ thuộc API nhà cung cấp.", "Có thể gây xáo trộn cho cơ cấu tổ chức CNTT truyền thống của doanh nghiệp."],
              ["Ứng dụng phù hợp", "Ứng dụng có tính tạm thời (tránh mua thiết bị) hoặc môi trường kiểm thử, phát triển theo nhu cầu.", "Ứng dụng thường trú, hoặc có yêu cầu đặc thù về chất lượng dịch vụ và vị trí dữ liệu."]
            ]
          }
        ]
      },
      {
        id: "c-4",
        code: "Câu 4",
        group: "CORE",
        points: null,
        title: "Các mô hình dịch vụ (IaaS, PaaS, SaaS) và ví dụ",
        question: "Trình bày các mô hình dịch vụ điện toán đám mây (IaaS, PaaS, SaaS), sự khác nhau giữa chúng và ví dụ.",
        summaryPoints: [
          "IaaS (Hạ tầng): cung cấp CPU, lưu trữ, mạng; KH tự quản lý HĐH, lưu trữ, tường lửa, cân bằng tải, ứng dụng (Amazon EC2, IBM Blue Cloud, Sun Grid).",
          "PaaS (Nền tảng): cung cấp nền tảng & công cụ phát triển; KH chỉ quản lý ứng dụng nhưng ràng buộc công nghệ NCC (GAE, Force.com, IBM IT Factory, Yahoo Pipes).",
          "SaaS (Phần mềm): phần mềm hoàn chỉnh trên Cloud; NCC quản lý toàn bộ (Google Apps/Docs, Salesforce.com, Dropbox, Mediafire, Bkav Cloud)."
        ],
        blocks: [
          { type: "figure", src: "assets/cloud_q4_service_models.png", caption: "Hình 2. Phân định trách nhiệm quản lý: On-premises, IaaS, PaaS và SaaS." },
          { type: "ul", items: [
            "<strong>IaaS (Hạ tầng):</strong> Cung cấp <span class='kw'>CPU, lưu trữ, mạng</span>. Khách hàng tự quản lý HĐH, lưu trữ, tường lửa, cân bằng tải và ứng dụng. <em>Ví dụ:</em> <span class='kw'>Amazon EC2, IBM Blue Cloud, Sun Grid</span>.",
            "<strong>PaaS (Nền tảng):</strong> Cung cấp nền tảng và công cụ phát triển. Khách hàng chỉ quản lý ứng dụng (nhưng <span class='kw'>bị ràng buộc công nghệ nhà cung cấp</span>). <em>Ví dụ:</em> <span class='kw'>Google App Engine (GAE), Force.com, IBM IT Factory, Yahoo Pipes</span>.",
            "<strong>SaaS (Phần mềm):</strong> Cung cấp phần mềm hoàn chỉnh chạy trên Cloud; nhà cung cấp quản lý toàn bộ, người dùng chỉ sử dụng. <em>Ví dụ:</em> <span class='kw'>Google Apps (Gmail, Google Docs), Salesforce.com, Dropbox, Mediafire, Bkav Cloud</span>."
          ]},
          { type: "callout", kind: "tip", html: "<strong>Mẹo nhớ nhanh:</strong> <span class='kw'>IaaS</span> = thuê hạ tầng tự cài HĐH · <span class='kw'>PaaS</span> = thuê nền tảng code ứng dụng · <span class='kw'>SaaS</span> = dùng phần mềm hoàn chỉnh." }
        ]
      },
      {
        id: "c-5",
        code: "Câu 5",
        group: "DEPLOY",
        points: null,
        title: "Thách thức triển khai, quản lý ĐTĐM và biện pháp khắc phục",
        question: "Nêu những thách thức chính mà tổ chức phải đối mặt khi triển khai và quản lý môi trường điện toán đám mây. Đề xuất các biện pháp khắc phục.",
        summaryPoints: [
          "Thách thức: lo ngại an ninh/riêng tư/mất dữ liệu; phụ thuộc tính sẵn dùng Internet/băng thông.",
          "Lệ thuộc NCC (khó chuyển đổi do khác API); rào cản nhân lực CNTT, nhận thức lãnh đạo, chính sách, vốn, xáo trộn mô hình cũ (tại Việt Nam).",
          "Biện pháp: thẩm định năng lực tài chính, an ninh & dự phòng (mạng, điện, kế hoạch khẩn cấp).",
          "Kiểm soát bảo mật chặt (mã hóa, tách dữ liệu, vị trí dữ liệu); chọn Private/Hybrid cho dữ liệu quan trọng; đào tạo nhân lực & nâng cao nhận thức."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Thách thức chính:</strong> Lo ngại <span class='kw'>an ninh, riêng tư và mất dữ liệu</span>; phụ thuộc tính sẵn dùng và đường truyền <span class='kw'>Internet/băng thông</span>; lệ thuộc nhà cung cấp (khó chuyển đổi do <span class='kw'>khác biệt API</span>); rào cản <span class='kw'>nhân lực CNTT, nhận thức lãnh đạo, chính sách, vốn</span> và xáo trộn mô hình cũ (tại Việt Nam).",
            "<strong>Biện pháp khắc phục:</strong> Thẩm định năng lực tài chính, an ninh và yêu cầu <span class='kw'>phương án dự phòng</span> (mạng, điện, kế hoạch khẩn cấp); kiểm soát bảo mật chặt chẽ (<span class='kw'>mã hóa, tách dữ liệu, kiểm soát vị trí dữ liệu</span>); chọn <span class='kw'>Private/Hybrid Cloud</span> cho dữ liệu quan trọng; đào tạo nhân lực và nâng cao nhận thức."
          ]}
        ]
      },
      {
        id: "c-6",
        code: "Câu 6",
        group: "DEPLOY",
        points: null,
        title: "So sánh AWS, Microsoft Azure và Google Cloud Platform (GCP)",
        question: "Phân tích và so sánh AWS, Microsoft Azure và GCP về tính năng, khả năng mở rộng và giá cả. Đưa ra lựa chọn phù hợp.",
        summaryPoints: [
          "AWS: ra đời đầu tiên, hệ dịch vụ rộng nhất (EC2, S3, SimpleDB, SQS), Auto Scaling, trả theo thời gian/giảm giá đặt trước.",
          "Azure: HĐH đám mây trên ảo hóa MS, tích hợp .NET, SQL, SharePoint, Office Live; mạnh hệ Windows, mô hình lai, ưu đãi bản quyền.",
          "Google Cloud (GAE): PaaS cho Python/Java/PHP trên BigTable, GFS, DataStore; miễn phí 1GB lưu trữ & 5 triệu pageview/tháng; vượt mức trả thực dùng, đặt ngưỡng tối đa theo tuần; hạn chế phụ thuộc công nghệ Google.",
          "Lựa chọn theo nhu cầu; nên thử gói miễn phí & công cụ tính giá trước khi quyết định."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>AWS:</strong> Ra đời đầu tiên, hệ dịch vụ rộng nhất (<span class='kw'>EC2, S3, SimpleDB, SQS</span>). Mở rộng linh hoạt (<span class='kw'>Auto Scaling</span>); giá trả theo thời gian sử dụng, giảm giá khi đặt trước dài hạn.",
            "<strong>Microsoft Azure:</strong> Hệ điều hành đám mây trên ảo hóa Microsoft; tích hợp <span class='kw'>.NET, SQL, SharePoint, Office Live</span>. Mạnh cho doanh nghiệp dùng hệ sinh thái Windows và mô hình lai; có ưu đãi bản quyền cho khách hàng Microsoft.",
            "<strong>Google Cloud (GAE):</strong> Nền tảng PaaS cho ứng dụng web (<span class='kw'>Python, Java, PHP</span>) trên <span class='kw'>BigTable, GFS, DataStore</span>; tự động mở rộng. Có gói miễn phí (<span class='kw'>1GB lưu trữ, 5 triệu pageview/tháng</span>), vượt mức trả theo thực dùng, đặt được ngưỡng tối đa theo tuần. <em>Hạn chế:</em> phụ thuộc công nghệ Google."
          ]},
          { type: "callout", kind: "info", html: "<strong>Lựa chọn nhà cung cấp:</strong> <span class='kw'>AWS</span> khi cần dịch vụ đa dạng, trưởng thành · <span class='kw'>Azure</span> khi đã dùng Windows/Office/.NET · <span class='kw'>Google Cloud</span> khi cần phát triển web nhanh, chi phí thấp, xử lý dữ liệu lớn. Nên thử gói miễn phí và công cụ tính giá để so sánh trước khi quyết định." }
        ]
      },
      {
        id: "c-7",
        code: "Câu 7",
        group: "DEPLOY",
        points: null,
        title: "Di chuyển ứng dụng từ on-premises lên đám mây",
        question: "Trình bày các bước cần thiết để di chuyển một ứng dụng từ môi trường on-premises sang đám mây, lợi ích và thách thức.",
        summaryPoints: [
          "(1) Đánh giá ứng dụng, dữ liệu, hạ tầng hiện có; (2) Chọn mô hình, dịch vụ và nhà cung cấp.",
          "(3) Lập kế hoạch chi phí, bảo mật, thời gian, dự phòng.",
          "(4) Chuyển dữ liệu/ứng dụng (nguyên trạng, chỉnh sửa nhỏ hoặc viết lại), kết nối nội bộ qua Secure Data Connector của Google nếu cần.",
          "(5) Kiểm thử hiệu năng, bảo mật, tương thích; (6) Chuyển đổi chính thức, giám sát, tối ưu chi phí & đào tạo.",
          "Lợi ích (giảm phí đầu tư, hiệu suất, bảo trì, mở rộng) & Thách thức (an ninh, băng thông, lệ thuộc NCC) theo Mục 1 và 5."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Bước 1:</strong> Đánh giá ứng dụng, dữ liệu và hạ tầng hiện có.",
            "<strong>Bước 2:</strong> Chọn mô hình (Public/Private/Hybrid), dịch vụ (IaaS/PaaS/SaaS) và nhà cung cấp.",
            "<strong>Bước 3:</strong> Lập kế hoạch chi phí, bảo mật, thời gian và phương án dự phòng.",
            "<strong>Bước 4:</strong> Chuyển dữ liệu và ứng dụng (chuyển nguyên trạng, chỉnh sửa nhỏ hoặc viết lại cho phù hợp đám mây), kết nối với hệ thống nội bộ khi cần (như <span class='kw'>Secure Data Connector của Google</span>).",
            "<strong>Bước 5:</strong> Kiểm thử hiệu năng, bảo mật, tương thích.",
            "<strong>Bước 6:</strong> Chuyển đổi chính thức, giám sát, tối ưu chi phí và đào tạo người dùng."
          ]},
          { type: "p", html: "<strong>Lợi ích và thách thức:</strong> Tương ứng với lợi ích (giảm chi phí đầu tư, tăng hiệu suất, dễ bảo trì, mở rộng) và thách thức (an ninh, băng thông, lệ thuộc nhà cung cấp) đã nêu ở <span class='kw'>Câu 1 và Câu 5</span>." }
        ]
      },
      {
        id: "c-8",
        code: "Câu 8",
        group: "DEPLOY",
        points: null,
        title: "Mô hình điện toán đám mây lai (Hybrid Cloud)",
        question: "Trình bày khái niệm 'mô hình điện toán đám mây lai', lợi ích và thách thức.",
        summaryPoints: [
          "Khái niệm: kết hợp Public Cloud và Private Cloud; đưa nghiệp vụ/dữ liệu không quan trọng ra Public, giữ dữ liệu tối quan trọng trong Private.",
          "Lợi ích: tận dụng ưu thế cả hai mô hình (tiết kiệm chi phí cho tác vụ tạm thời, bảo mật & đảm bảo chất lượng dịch vụ cho dữ liệu cốt lõi).",
          "Thách thức: khó khăn khi triển khai cùng một ứng dụng trên cả hai môi trường sao cho kết nối và trao đổi dữ liệu hiệu quả."
        ],
        blocks: [
          { type: "p", html: "<strong>Khái niệm:</strong> Kết hợp <span class='kw'>Public Cloud</span> và <span class='kw'>Private Cloud</span>; đưa nghiệp vụ/dữ liệu không quan trọng ra Public Cloud và giữ <span class='kw'>dữ liệu tối quan trọng</span> trong Private Cloud." },
          { type: "ul", items: [
            "<strong>Lợi ích:</strong> Tận dụng ưu thế cả hai mô hình (tiết kiệm chi phí cho tác vụ tạm thời, đồng thời bảo mật và đảm bảo chất lượng dịch vụ cho dữ liệu cốt lõi).",
            "<strong>Thách thức:</strong> Khó khăn khi triển khai <span class='kw'>cùng một ứng dụng trên cả hai môi trường</span> sao cho kết nối và trao đổi dữ liệu hiệu quả."
          ]}
        ]
      },
      {
        id: "c-9",
        code: "Câu 9",
        group: "ADV",
        points: null,
        title: "Dự đoán tương lai của điện toán đám mây",
        question: "Đưa ra các dự đoán về tương lai của điện toán đám mây và vai trò trong các ngành công nghiệp và cuộc sống hàng ngày.",
        summaryPoints: [
          "Xu hướng mô hình: Đám mây lai (Hybrid Cloud) là tương lai gần của CNTT.",
          "Vai trò chung: cơn sóng thần công nghệ, nhân tố chuyển đổi kinh doanh, hướng tới mọi thứ như một dịch vụ.",
          "Xu hướng công nghệ: AI/Big Data, Edge, Serverless, Multi-cloud, bảo mật & tuân thủ.",
          "Theo ngành: tài chính–ngân hàng, y tế, giáo dục, sản xuất (IoT/phân tích dữ liệu), chính phủ điện tử."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Xu hướng mô hình:</strong> <span class='kw'>Đám mây lai (Hybrid Cloud)</span> được dự đoán là tương lai gần của CNTT.",
            "<strong>Vai trò chung:</strong> Được ví như <span class='kw'>cơn sóng thần công nghệ</span>, là nhân tố thúc đẩy chuyển đổi kinh doanh, hướng tới việc mọi thứ cần thiết trong cuộc sống đều có thể cung cấp như một dịch vụ.",
            "<strong>Xu hướng công nghệ:</strong> Kết hợp với <span class='kw'>AI và dữ liệu lớn, điện toán biên (edge), serverless và đa đám mây (multi-cloud)</span>; bảo mật và tuân thủ ngày càng được chú trọng.",
            "<strong>Theo ngành:</strong> Tài chính - ngân hàng (xử lý giao dịch, bảo mật), y tế (lưu trữ hồ sơ, chẩn đoán từ xa), giáo dục (học trực tuyến), sản xuất (IoT, phân tích dữ liệu), chính phủ (dịch vụ công điện tử)."
          ]}
        ]
      },
      {
        id: "c-10",
        code: "Câu 10",
        group: "ADV",
        points: null,
        title: "Các bước đăng ký tài khoản AWS / Azure / Google Cloud",
        question: "Các bước đăng ký AWS account / Microsoft Azure account / Google Cloud account.",
        summaryPoints: [
          "AWS: aws.amazon.com → Create an AWS account → email/mật khẩu/tên → liên hệ → thẻ → xác minh SĐT → gói Basic miễn phí → AWS Console.",
          "Azure: azure.microsoft.com → Start free → tài khoản MS → thông tin, xác minh SĐT, thẻ → đồng ý → Azure Portal (sinh viên có Azure for Students).",
          "Google Cloud: cloud.google.com → Get started for free → tài khoản Google → quốc gia, đồng ý → thẻ xác minh → Cloud Console & tạo project đầu tiên.",
          "Lưu ý chung: cần email, SĐT, thẻ Visa/Mastercard; nên đặt cảnh báo ngân sách tránh phát sinh phí."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>AWS:</strong> Vào <span class='kw'>aws.amazon.com</span> → Create an AWS account → nhập email, mật khẩu, tên tài khoản → khai báo thông tin liên hệ → nhập thẻ thanh toán → xác minh số điện thoại → chọn gói hỗ trợ (Basic miễn phí) → đăng nhập AWS Console.",
            "<strong>Microsoft Azure:</strong> Vào <span class='kw'>azure.microsoft.com</span> → Start free → đăng nhập hoặc tạo tài khoản Microsoft → khai báo thông tin, xác minh điện thoại → xác minh thẻ → đồng ý điều khoản → vào Azure Portal. <em>Sinh viên có thể dùng <span class='kw'>Azure for Students</span> (xác minh email trường).</em>",
            "<strong>Google Cloud:</strong> Vào <span class='kw'>cloud.google.com</span> → Get started for free → đăng nhập tài khoản Google → chọn quốc gia, đồng ý điều khoản → nhập thông tin thanh toán để xác minh → vào Cloud Console và tạo project đầu tiên."
          ]},
          { type: "callout", kind: "info", html: "<strong>Lưu ý chung:</strong> Cần email, số điện thoại và thẻ quốc tế (Visa/Mastercard); tài khoản mới thường có ưu đãi dùng thử, nên đặt <span class='kw'>cảnh báo ngân sách</span> để tránh phát sinh phí." }
        ]
      },
      {
        id: "c-11",
        code: "Câu 11",
        group: "ADV",
        points: null,
        title: "Ví dụ về dịch vụ Cloud đã từng sử dụng",
        question: "Nêu ví dụ về dịch vụ Cloud mà anh/chị đã từng sử dụng.",
        summaryPoints: [
          "Lưu trữ & Văn phòng: Dropbox, Mediafire, Flickr, Google Docs.",
          "Webmail & Bảo mật: Gmail, Yahoo Mail, Hotmail, Bkav Cloud.",
          "Nền tảng & Hạ tầng: Google App Engine, Amazon S3/EC2, Windows Azure."
        ],
        blocks: [
          { type: "p", html: "Có thể chọn các dịch vụ phổ biến được nhắc trong tài liệu để trình bày theo trải nghiệm cá nhân:" },
          { type: "ul", items: [
            "<strong>Lưu trữ &amp; Văn phòng:</strong> <span class='kw'>Dropbox, Mediafire, Flickr, Google Docs</span>.",
            "<strong>Webmail &amp; Bảo mật:</strong> <span class='kw'>Gmail, Yahoo Mail, Hotmail, Bkav Cloud</span>.",
            "<strong>Nền tảng &amp; Hạ tầng:</strong> <span class='kw'>Google App Engine, Amazon S3/EC2, Windows Azure</span>."
          ]}
        ]
      },
      {
        id: "c-12",
        code: "Câu 12",
        group: "ADV",
        points: null,
        title: "Kỹ thuật ảo hóa trong điện toán đám mây",
        question: "Trình bày kỹ thuật ảo hóa trong điện toán đám mây.",
        summaryPoints: [
          "Khái niệm: nền tảng cốt lõi của ĐTĐM, tầng trung gian gom tài nguyên rời rạc thành khối tổng thể phân bổ theo nhu cầu; trọng tâm ảo hóa máy chủ.",
          "3 phương pháp phổ biến: ảo hóa máy chủ (Server Virtualization), ảo hóa ứng dụng (Application Virtualization), ảo hóa lưu trữ (nhắc tới công nghệ Hyper-V).",
          "Lợi ích: tăng tỷ lệ sử dụng & hợp nhất tài nguyên, giảm điện năng, tiết kiệm không gian, khắc phục rủi ro, giảm chi phí vận hành/bảo dưỡng."
        ],
        blocks: [
          { type: "ul", items: [
            "<strong>Khái niệm:</strong> Nền tảng cốt lõi của ĐTĐM, tạo tầng trung gian giữa phần cứng và phần mềm để <span class='kw'>gom tài nguyên rời rạc thành khối tổng thể</span> phân bổ theo nhu cầu. Trọng tâm là <span class='kw'>ảo hóa máy chủ</span> (một máy vật lý thành nhiều máy ảo độc lập).",
            "<strong>Phương pháp phổ biến:</strong> <span class='kw'>Ảo hóa máy chủ (Server Virtualization), ảo hóa ứng dụng (Application Virtualization), ảo hóa lưu trữ</span> (tài liệu nhắc đến công nghệ <span class='kw'>Hyper-V</span>).",
            "<strong>Lợi ích:</strong> Tăng tỷ lệ sử dụng và hợp nhất tài nguyên, giảm điện năng, tiết kiệm không gian, khắc phục rủi ro và giảm chi phí vận hành/bảo dưỡng."
          ]}
        ]
      },
      {
        id: "c-13",
        code: "Câu 13",
        group: "ADV",
        points: null,
        title: "Nguy cơ bảo mật và các biện pháp bảo mật",
        question: "Trình bày các nguy cơ bảo mật và các biện pháp bảo mật trong điện toán đám mây.",
        summaryPoints: [
          "Nguy cơ: dữ liệu tập trung bên thứ ba dễ bị chiếm dụng; mất tính riêng tư; mất dữ liệu vĩnh viễn khi dịch vụ ngừng; mất kiểm soát vị trí lưu trữ.",
          "7 nguyên tắc Gartner cho SaaS: (1) Kiểm soát quyền truy cập đặc quyền; (2) Tuân thủ quy tắc & kiểm nghiệm bảo mật bên ngoài; (3) Kiểm soát vị trí lưu trữ dữ liệu.",
          "(4) Tách dữ liệu & mã hóa được chuyên gia kiểm duyệt; (5) Giám sát & ứng phó kịp thời; (6) Thiết kế cấu trúc bảo mật phù hợp; (7) Đảm bảo an ninh vật lý tại trung tâm dữ liệu."
        ],
        blocks: [
          { type: "p", html: "<strong>Nguy cơ bảo mật:</strong> Dữ liệu tập trung trên hạ tầng bên thứ ba dễ bị <span class='kw'>chiếm dụng</span> nếu bị tấn công; <span class='kw'>mất tính riêng tư</span> (khai thác sai mục đích); <span class='kw'>mất dữ liệu vĩnh viễn</span> khi dịch vụ ngừng hoạt động; <span class='kw'>mất kiểm soát vị trí lưu trữ</span>." },
          { type: "p", html: "<strong>Biện pháp bảo mật (7 nguyên tắc Gartner cho SaaS):</strong>" },
          { type: "ul", items: [
            "<strong>(1)</strong> <span class='kw'>Kiểm soát quyền truy cập đặc quyền</span>.",
            "<strong>(2)</strong> Tuân thủ quy tắc và <span class='kw'>kiểm nghiệm bảo mật từ bên ngoài</span>.",
            "<strong>(3)</strong> <span class='kw'>Kiểm soát vị trí lưu trữ dữ liệu</span>.",
            "<strong>(4)</strong> <span class='kw'>Tách dữ liệu và áp dụng mã hóa</span> được chuyên gia kiểm duyệt.",
            "<strong>(5)</strong> <span class='kw'>Giám sát và ứng phó kịp thời</span>.",
            "<strong>(6)</strong> <span class='kw'>Thiết kế cấu trúc bảo mật</span> phù hợp.",
            "<strong>(7)</strong> Đảm bảo <span class='kw'>an ninh vật lý tại trung tâm dữ liệu</span> (kèm kiểm tra an ninh và kế hoạch khẩn cấp của nhà cung cấp)."
          ]}
        ]
      }
    ]
  }
};
