// Tự động sinh bởi build_podcast.py
window.PODCAST_DATA = {
  "tel1482": [
    {
      "id": "t-a1",
      "code": "A1",
      "title": "So sánh RFID và NFC",
      "audio": "audio/tel1482/t-a1.mp3",
      "transcript": "Câu A1: So sánh RFID và NFC theo 4 tiêu chí. Thứ nhất về chuẩn hóa: RFID dùng chuẩn ISO/IEC 18000 và EPCglobal cho UHF. Còn NFC dùng ISO/IEC 14443, ISO/IEC 18092 và NFC Forum. Thứ hai về tần số hoạt động: RFID phủ rộng 3 băng gồm LF từ 125 đến 134 kHz, HF là 13,56 MHz và UHF từ 860 đến 960 MHz. Trong khi đó NFC chỉ hoạt động ở đúng một tần số 13,56 MHz. Thứ ba về khoảng cách: RFID đi được từ vài cm đến khoảng 10 đến 15 mét ở UHF. Còn NFC rất gần, nhỏ hơn hoặc bằng 4 cm, thường chỉ từ 1 đến 4 cm. Thứ tư về tốc độ truyền: RFID từ vài kbps đến khoảng 640 kbps. NFC đạt 106, 212 hoặc 424 kbps, tối đa khoảng 848 kbps ở một số chế độ. Mẹo nhớ nhanh: NFC là nhánh gần và bảo mật hơn của RFID ở băng 13,56 MHz."
    },
    {
      "id": "t-a2",
      "code": "A2",
      "title": "So sánh LoRaWAN và Sigfox",
      "audio": "audio/tel1482/t-a2.mp3",
      "transcript": "Câu A2: So sánh LoRaWAN và Sigfox theo 4 tiêu chí. Về chuẩn hóa: LoRaWAN do LoRa Alliance chuẩn hóa, trên lớp vật lý LoRa độc quyền của Semtech. Còn Sigfox do Sigfox UnaBiz và ETSI chuẩn hóa theo công nghệ UNB, LTN. Về tần số: cả hai đều dùng băng ISM không cấp phép. LoRaWAN dùng 868 MHz ở EU, 915 MHz ở US, và 433 hoặc 920 đến 923 MHz tùy vùng. Sigfox dùng 868 MHz ở EU, 902 MHz ở US và 920 MHz tùy vùng. Về khoảng cách: LoRaWAN đạt 2 đến 5 km trong đô thị, 10 đến 15 km trở lên ở vùng thoáng. Sigfox còn xa hơn: 3 đến 10 km trong đô thị và 30 đến 50 km ở vùng thoáng. Về tốc độ truyền: LoRaWAN từ 0,3 đến 50 kbps tùy hệ số trải phổ SF và băng thông. Sigfox rất thấp, chỉ 100 bps ở EU hoặc 600 bps ở US. Tóm lại: Sigfox truyền cực xa nhưng cực chậm, còn LoRaWAN linh hoạt tốc độ hơn."
    },
    {
      "id": "t-a3",
      "code": "A3",
      "title": "So sánh BLE và ZigBee",
      "audio": "audio/tel1482/t-a3.mp3",
      "transcript": "Câu A3: So sánh Bluetooth Low Energy, viết tắt BLE, và ZigBee theo 4 tiêu chí. Về chuẩn hóa: BLE do Bluetooth SIG phát triển, mở rộng từ IEEE 802.15.1. Còn ZigBee do Connectivity Standards Alliance, viết tắt CSA, xây dựng trên nền PHY và MAC của IEEE 802.15.4. Về tần số: BLE chạy ở băng 2,4 GHz ISM với 40 kênh cách nhau 2 MHz. ZigBee chạy ở 2,4 GHz với 16 kênh, ngoài ra còn có 868 MHz ở EU và 915 MHz ở US. Về khoảng cách: BLE chuẩn đạt 10 đến 50 mét, lên hơn 100 mét với Coded PHY. ZigBee đạt 10 đến 100 mét mỗi chặng và mở rộng xa hơn nhờ mạng lưới Mesh. Về tốc độ: BLE nhanh hơn, gồm 125 kbps ở chế độ Coded, 1 Mbps và 2 Mbps. ZigBee tối đa 250 kbps ở 2,4 GHz, 20 kbps ở 868 MHz và 40 kbps ở 915 MHz."
    },
    {
      "id": "t-a4",
      "code": "A4",
      "title": "So sánh Z-Wave và 6LoWPAN",
      "audio": "audio/tel1482/t-a4.mp3",
      "transcript": "Câu A4: So sánh Z-Wave và 6LoWPAN theo 4 tiêu chí. Về chuẩn hóa: Z-Wave thuộc Z-Wave Alliance theo chuẩn ITU-T G.9959. Còn 6LoWPAN do IETF chuẩn hóa qua các RFC 4944, 6282 và 6775, chạy trên IEEE 802.15.4. Về tần số: Z-Wave hoạt động ở dải Sub-GHz như 868,42 MHz ở EU, 908,42 MHz ở US và 921,4 MHz tùy nước. 6LoWPAN phụ thuộc lớp vật lý bên dưới, phổ biến là 2,4 GHz hoặc Sub-GHz 868 và 915 MHz. Về khoảng cách: Z-Wave đạt 30 đến 100 mét mỗi chặng, tối đa 4 hop trong mạng Mesh. 6LoWPAN đạt 10 đến 100 mét mỗi chặng và mở rộng qua định tuyến Mesh và RPL. Về tốc độ: Z-Wave có các mức 9,6 kbps, 40 kbps và 100 kbps ở bản Z-Wave Plus. 6LoWPAN tối đa 250 kbps ở băng 2,4 GHz, nhưng thực tế giảm do nén và phân mảnh tiêu đề IPv6."
    },
    {
      "id": "t-b1",
      "code": "B1",
      "title": "Dung lượng kênh Shannon",
      "audio": "audio/tel1482/t-b1.mp3",
      "transcript": "Câu B1: Dung lượng kênh Shannon. Đầu tiên là khái niệm: dung lượng kênh Shannon, ký hiệu C, là tốc độ truyền dữ liệu cực đại tính bằng bps mà kênh truyền đạt được với xác suất lỗi bit tiến tới 0 khi dùng mã hóa thích hợp. Nó là giới hạn lý thuyết tối đa của mọi hệ thống truyền tin. Công thức cần nhớ: C bằng B nhân logarit cơ số 2 của 1 cộng S chia N, trong đó S trên N là SNR tính theo thang tuyến tính. Hai yếu tố quyết định dung lượng là: băng thông kênh B và tỷ số tín hiệu trên tạp âm SNR. Ý cuối cùng: khi kênh có fading thì dung lượng không còn là một con số cố định. Vì SNR tức thời biến thiên theo thời gian nên dung lượng tức thời là một đại lượng ngẫu nhiên. Khi đó người ta thường xét dung lượng trung bình hoặc dung lượng dừng, tức outage capacity."
    },
    {
      "id": "t-b2",
      "code": "B2",
      "title": "Link budget (Ngân sách đường truyền)",
      "audio": "audio/tel1482/t-b2.mp3",
      "transcript": "Câu B2: Link budget, hay ngân sách đường truyền. Link budget là bảng tổng hợp toàn bộ công suất phát, độ lợi anten, các loại suy hao dọc đường truyền và độ nhạy máy thu để đánh giá một liên kết vô tuyến có hoạt động tốt hay không. Công thức tính theo thang dB: công suất thu bằng công suất phát, cộng độ lợi anten phát, trừ suy hao phía phát, trừ suy hao đường truyền, trừ suy hao phụ, cộng độ lợi anten thu và trừ suy hao phía thu. Điều kiện để liên kết hoạt động là công suất thu thực tế phải lớn hơn hoặc bằng độ nhạy máy thu. Cuối cùng, link margin bằng công suất thu trừ độ nhạy máy thu, tính bằng dB. Đây là phần công suất dự phòng giúp liên kết vẫn ổn định khi gặp fading, mưa, nhiễu hoặc suy hao phát sinh ngoài dự tính."
    },
    {
      "id": "t-b3",
      "code": "B3",
      "title": "Fading đa đường và các mô hình kênh",
      "audio": "audio/tel1482/t-b3.mp3",
      "transcript": "Câu B3: Fading đa đường và các mô hình kênh. Fading đa đường là sự dao động nhanh biên độ và pha tín hiệu thu, do các tia sóng bị phản xạ, nhiễu xạ, tán xạ qua nhiều đường truyền khác nhau rồi đến máy thu giao thoa cộng hoặc triệt tiêu nhau. Vì sao khi không có đường truyền thẳng LoS trội thì biên độ có phân bố Rayleigh? Vì tổng nhiều tia đa đường độc lập có pha phân bố đều từ 0 đến 2 pi, theo định lý giới hạn trung tâm sẽ tạo ra hai thành phần vuông góc I và Q phân bố Gauss, từ đó biên độ tuân theo phân bố Rayleigh. Khi có tia LoS mạnh, ta dùng mô hình Rician với hệ số K, hoặc mô hình Nakagami-m. Tham số m của Nakagami-m có miền giá trị m lớn hơn hoặc bằng 0,5, cho biết độ khắc nghiệt của fading: m từ 0,5 đến nhỏ hơn 1 là fading nặng hơn Rayleigh; m bằng 1 tương đương Rayleigh; m lớn hơn 1 là fading nhẹ hơn; và khi m tiến ra vô cùng thì kênh tiến về AWGN không fading."
    },
    {
      "id": "t-b4",
      "code": "B4",
      "title": "Phân biệt dB, dBm, dBi và lý do dùng thang dB",
      "audio": "audio/tel1482/t-b4.mp3",
      "transcript": "Câu B4: Phân biệt dB, dBm, dBi và lý do kỹ sư vô tuyến dùng thang dB. Thứ nhất, dB hay decibel là đơn vị tỷ số tương đối giữa hai mức công suất, bằng 10 lần log cơ số 10 của P2 chia P1, hoặc 20 log của tỷ số điện áp cùng trở kháng. Thứ hai, dBm là mức công suất tuyệt đối quy chiếu theo 1 mW, tính bằng 10 log cơ số 10 của công suất mW chia cho 1 mW. Thứ ba, dBi là độ lợi định hướng của anten so với anten đẳng hướng lý tưởng isotropic. Vì sao dùng thang dB thay vì watt? Có hai lý do: một là tín hiệu vô tuyến biến thiên qua rất nhiều bậc độ lớn, từ vài watt xuống pico watt. Hai là khi mắc nối tiếp nhiều khối độ lợi và suy hao, phép nhân chia trên thang tuyến tính sẽ biến thành phép cộng trừ cực kỳ đơn giản trên thang dB."
    },
    {
      "id": "t-c1",
      "code": "C1",
      "title": "Phân tập (Diversity) và các kỹ thuật kết hợp",
      "audio": "audio/tel1482/t-c1.mp3",
      "transcript": "Câu C1: Phân tập Diversity và ba kỹ thuật kết hợp SC, EGC, MRC. Phân tập là gửi hoặc nhận nhiều bản sao tín hiệu mang cùng thông tin qua các nhánh kênh độc lập. Ba loại chính là phân tập không gian dùng nhiều anten, phân tập thời gian như phát lại và interleaving, và phân tập tần số như đa sóng mang hoặc nhảy tần. Vì sao chống được fading? Nếu xác suất một nhánh bị fading sâu là p rất nhỏ, thì xác suất tất cả L nhánh cùng fading sâu giảm mạnh xuống còn p mũ L. Điều kiện để hiệu quả là các nhánh phải ít tương quan, gần độc lập, và có SNR trung bình tương đương nhau. So sánh ba kỹ thuật kết hợp: Một là SC, Selection Combining: chỉ chọn nhánh có SNR lớn nhất. Đơn giản nhất vì chỉ cần 1 mạch thu, nhưng hiệu năng kém nhất. Hai là EGC, Equal Gain Combining: đồng pha các nhánh rồi cộng với trọng số bằng nhau. Hiệu năng tốt hơn SC nhưng kém MRC khi SNR chênh lệch lớn; độ phức tạp trung bình vì không cần ước lượng biên độ. Ba là MRC, Maximal Ratio Combining: đồng pha rồi nhân trọng số tỷ lệ thuận biên độ kênh chia phương sai nhiễu rồi cộng lại. MRC đạt SNR ngõ ra cực đại và tối ưu nhất, nhưng cũng phức tạp nhất vì cần ước lượng chính xác cả biên độ và pha từng nhánh."
    },
    {
      "id": "t-c2",
      "code": "C2",
      "title": "CSI, Water-filling và Channel Inversion",
      "audio": "audio/tel1482/t-c2.mp3",
      "transcript": "Câu C2: Thông tin trạng thái kênh CSI, kỹ thuật Water-filling và Channel Inversion. CSI là thông tin mô tả đặc tính kênh truyền hiện tại như suy hao, pha và SNR giữa phát và thu. Với 3 trường hợp: khi không có CSI thì dùng điều chế, mã hóa và công suất cố định. Khi chỉ máy thu biết CSIR thì máy thu cân bằng kênh, tách sóng kết hợp và dùng MRC. Khi cả phát và thu đều biết CSIT và CSIR thì máy phát có thể thích nghi công suất, bậc điều chế, mã hóa và beamforming. Về Water-filling, hay nguyên lý đổ nước: công suất phân bổ cho kênh i bằng giá trị lớn nhất giữa 0 và hiệu của mực nước muy trừ 1 chia gamma i. Kênh tốt nhận nhiều công suất, kênh fading sâu bị cắt công suất bằng 0. Điểm cực kỳ quan trọng dễ nhầm trong đề thi: Water-filling có ích nhất ở chế độ SNR thấp đến trung bình. Vì ở SNR rất cao, số hạng 1 chia gamma i gần bằng 0, lúc đó Water-filling tiến về chia đều công suất nên không hơn nhiều so với phát cố định. Cuối cùng là Channel Inversion, hay đảo kênh: chọn công suất tỷ lệ nghịch độ lợi kênh để giữ SNR thu không đổi. Trên kênh Rayleigh, khi fading sâu độ lợi tiến về 0 thì công suất phát cần thiết tiến tới vô cùng. Cách xử lý là dùng Truncated Channel Inversion: chỉ đảo kênh khi độ lợi vượt ngưỡng, kênh quá xấu thì tạm ngưng phát."
    },
    {
      "id": "t-c3",
      "code": "C3",
      "title": "Relay vô tuyến (DF và AF)",
      "audio": "audio/tel1482/t-c3.mp3",
      "transcript": "Câu C3: Relay vô tuyến, so sánh DF và AF. Relay là nút trung gian nhận tín hiệu từ nguồn rồi chuyển tiếp đến đích khi đường truyền trực tiếp yếu, xa hoặc bị che khuất. So sánh hai kiểu: AF, Amplify-and-Forward, khuếch đại tín hiệu thu rồi phát tiếp. Ưu điểm là đơn giản, độ trễ thấp, không cần giải mã. Nhược điểm là khuếch đại cả nhiễu nền chặng một. DF, Decode-and-Forward, giải mã tín hiệu rồi mã hóa lại trước khi phát tiếp. Ưu điểm là loại bỏ nhiễu chặng một. Nhược điểm là phức tạp, trễ cao hơn, và nếu giải mã sai sẽ gây lan truyền lỗi. Lợi ích chính của relay đến từ lợi ích suy hao đường truyền, tức path-loss gain, nhờ chia nhỏ khoảng cách lớn thành các chặng ngắn hơn. Vì sao relay hai chặng thông thường không tăng bậc phân tập? Vì nút đích chỉ nhận tín hiệu qua một chuỗi nối tiếp duy nhất, không kết hợp đường trực tiếp, nên bậc phân tập vẫn bằng 1 và bị giới hạn bởi chặng yếu hơn. Hạn chế của relay là tăng trễ truyền, tốn khe thời gian hoặc tần số ở chế độ bán song công, và tăng chi phí điều phối."
    },
    {
      "id": "t-c4",
      "code": "C4",
      "title": "BER, điều chế BPSK và so sánh AWGN với Rayleigh",
      "audio": "audio/tel1482/t-c4.mp3",
      "transcript": "Câu C4: BER, điều chế BPSK và so sánh kênh AWGN với Rayleigh fading. BER là Bit Error Rate, tức tỷ lệ số bit thu sai trên tổng số bit truyền đi. Điều chế BPSK biểu diễn hai bit 0 và 1 bằng hai pha ngược nhau 180 độ, tương ứng biên độ cộng A và trừ A. Nhờ khoảng cách Euclide lớn nhất giữa hai điểm chòm sao nhị phân nên BPSK chống nhiễu tốt. So sánh ở cùng tỷ số Eb trên N0: trên kênh AWGN, biên độ kênh cố định và chỉ bị cộng nhiễu trắng Gauss, nên BER giảm rất nhanh theo hàm mũ. Còn trên kênh Rayleigh, tín hiệu bị nhân với hệ số fading biến thiên rồi mới cộng nhiễu, nên BER cao hơn nhiều và giảm chậm theo hàm đại số, xấp xỉ 1 chia 4 lần gamma trung bình. Hệ quả đối với thiết kế hệ thống: ta không thể dùng biên SNR nhỏ như AWGN, mà bắt buộc phải thiết kế link margin lớn, kết hợp phân tập như MIMO hoặc MRC, mã sửa lỗi kênh và điều chế thích nghi."
    },
    {
      "id": "t-d1",
      "code": "D1",
      "title": "TinyML trên vi điều khiển",
      "audio": "audio/tel1482/t-d1.mp3",
      "transcript": "Câu D1: TinyML trên vi điều khiển. TinyML là kỹ thuật triển khai và chạy mô hình học máy trực tiếp trên vi điều khiển MCU có RAM và Flash nhỏ, công suất thấp, chạy pin. Vì sao nên chạy trên MCU thay vì gửi lên đám mây? Vì giúp giảm độ trễ để phản hồi thời gian thực, tiết kiệm năng lượng vô tuyến, giảm băng thông và chi phí mạng, tăng quyền riêng tư dữ liệu và vẫn chạy được khi mất Internet. Ứng dụng thực tế gồm phát hiện bất thường rung động máy móc, nhận diện từ khóa hoặc cử chỉ, phát hiện té ngã và phân loại cảm biến môi trường. Ba kỹ thuật nén mô hình cần nhớ là: một, Quantization hay lượng tử hóa, giảm độ chính xác bit ví dụ từ float 32 xuống int 8. Hai, Pruning hay cắt tỉa, loại bỏ trọng số hoặc nơ-ron ít đóng góp. Ba, Knowledge Distillation hay chưng cất tri thức, cho mô hình nhỏ học theo mô hình lớn. Các công cụ triển khai phổ biến là TFLM hay LiteRT, Edge Impulse, STM32Cube.AI và CMSIS-NN."
    },
    {
      "id": "t-d2",
      "code": "D2",
      "title": "Hệ thống IoT giám sát an toàn trạm sạc xe điện (Wi-Fi)",
      "audio": "audio/tel1482/t-d2.mp3",
      "transcript": "Câu D2: Hệ thống IoT giám sát an toàn trạm sạc xe điện dùng Wi-Fi. Về kiến trúc: các cảm biến nhiệt độ, khói, dòng điện, điện áp và dòng rò nối về node MCU Wi-Fi như ESP32 qua ADC, I2C hoặc GPIO. Node kết nối với Access Point theo chế độ cơ sở hạ tầng, rồi gửi dữ liệu qua MQTT hoặc HTTPS lên Server Cloud để hiển thị cảnh báo trên ứng dụng hoặc Dashboard. Trong chế độ cơ sở hạ tầng, các thiết bị quản lý và định tuyến tập trung qua Access Point. Bảo mật WPA2 và WPA3 giúp mã hóa đường truyền và xác thực thiết bị, chống nghe lén hoặc giả mạo lệnh điều khiển. Điều khiển theo sự kiện theo ngưỡng nghĩa là node chỉ gửi cảnh báo ngay khi thông số vượt ngưỡng an toàn thay vì gửi liên tục, giúp phản ứng nhanh, giảm tải mạng và tiết kiệm năng lượng. Vì sao không chỉ dựa vào Wi-Fi? Vì Wi-Fi phụ thuộc điện lưới và Access Point, dễ nhiễu băng 2,4 GHz và có thể mất mạng đúng lúc cháy nổ. Khi triển khai thực tế cần bổ sung: mạch ngắt an toàn phần cứng độc lập như relay và contactor, còi đèn báo tại chỗ, nguồn dự phòng UPS hoặc pin, và kênh truyền dự phòng như 4G, GSM hoặc LoRa."
    },
    {
      "id": "t-d3",
      "code": "D3",
      "title": "Tiêu thụ năng lượng radio IoT và 4 kỹ thuật tối ưu",
      "audio": "audio/tel1482/t-d3.mp3",
      "transcript": "Câu D3: Tiêu thụ năng lượng radio IoT và bốn kỹ thuật tối ưu. Vì sao nói pin hao chủ yếu do sẵn sàng chứ không phải do phát? Vì xung phát TX tuy công suất cao nhưng thời gian cực ngắn. Ngược lại, nếu radio cứ bật chế độ chờ và lắng nghe RX hoặc Idle trong thời gian dài, năng lượng tích lũy theo thời gian sẽ lớn hơn rất nhiều. Bốn trạng thái năng lượng của radio là: TX khi phát, RX khi thu hoặc lắng nghe, Idle khi chờ tín hiệu, và Sleep hoặc Deep Sleep khi tắt gần hết mạch, chỉ ăn cỡ μA. Bốn kỹ thuật tối ưu và nguồn lãng phí được giải quyết gồm: Một là Send-on-Delta: chỉ gửi khi dữ liệu thay đổi vượt ngưỡng Delta, giúp tránh phát dư thừa dữ liệu không đổi. Hai là Heartbeat: gửi gói tin định kỳ thưa báo thiết bị còn sống, giúp cân bằng giữa phát hiện mất kết nối và tránh gửi quá dày. Ba là ESP-NOW: truyền không dây trực tiếp không cần bắt tay TCP/IP hay Access Point, loại bỏ overhead kết nối. Bốn là Deep Sleep: đưa vi điều khiển và radio ngủ sâu giữa các chu kỳ đo, loại bỏ năng lượng chờ rỗi vô ích."
    },
    {
      "id": "t-d4",
      "code": "D4",
      "title": "LoRa, LoRaWAN và hệ số trải phổ (SF)",
      "audio": "audio/tel1482/t-d4.mp3",
      "transcript": "Câu D4: LoRa, LoRaWAN và hệ số trải phổ SF. LoRa là kỹ thuật điều chế lớp vật lý dựa trên trải phổ chirp CSS để truyền xa với công suất thấp. Còn LoRaWAN là giao thức lớp MAC và kiến trúc mạng phía trên LoRa, gồm thiết bị đầu cuối, Gateway, Network Server và Application Server, quản lý bảo mật, các lớp Class A, B, C và ADR. So sánh nhanh: LoRaWAN phủ rất xa trên 15 km, tốc độ rất thấp từ 0,3 đến 50 kbps, pin dùng nhiều năm, hợp cho cảm biến nông nghiệp và đồng hồ điện nước. Wi-Fi phủ ngắn vài chục mét nhưng tốc độ cao, hợp camera và smart home. Còn 4G/5G phủ rộng, tốc độ cực cao nhưng tốn pin, hợp video HD và xe kết nối. Hệ số trải phổ SF từ SF7 đến SF12 là số bit thông tin trải trên mỗi symbol chirp. SF càng cao thì tầm phủ càng xa nhờ độ nhạy thu tốt hơn, nhưng tốc độ bit giảm xuống, thời gian phát trên không ToA dài hơn và năng lượng tiêu thụ cho mỗi bản tin lớn hơn. Ngược lại, SF thấp truyền nhanh hơn, ít tốn năng lượng mỗi gói nhưng tầm phủ ngắn hơn."
    }
  ],
  "cloud": [
    {
      "id": "c-1",
      "code": "Câu 1",
      "title": "Khái niệm và ưu điểm của Điện toán đám mây",
      "audio": "audio/cloud/c-1.mp3",
      "transcript": "Câu 1: Khái niệm và ưu điểm của Điện toán đám mây. Khái niệm: Điện toán đám mây là mô hình cung cấp tài nguyên máy tính như máy chủ, lưu trữ, cơ sở dữ liệu, mạng và phần mềm qua Internet theo nhu cầu sử dụng, với cơ chế trả tiền theo mức dùng thực tế, gọi là pay as you go. Để nhớ nhanh 6 ưu điểm, bạn cứ nhớ mẹo 6 chữ C: Một là Chi phí thấp, không cần mua phần cứng ban đầu. Hai là Co giãn linh hoạt, dễ tăng giảm tài nguyên theo lưu lượng. Ba là Cập nhật và tốc độ, triển khai dịch vụ trong vài phút. Bốn là Cộng tác mọi lúc mọi nơi, chỉ cần có Internet. Năm là Chịu lỗi và độ tin cậy cao, sao lưu đa vùng với SLA trên 99,9 phần trăm. Sáu là Chuyên môn hóa bảo mật nhờ đội ngũ và công nghệ bảo mật chuyên sâu của nhà cung cấp."
    },
    {
      "id": "c-2",
      "code": "Câu 2",
      "title": "Kiến trúc cơ bản của hệ thống Điện toán đám mây",
      "audio": "audio/cloud/c-2.mp3",
      "transcript": "Câu 2: Kiến trúc cơ bản của hệ thống Điện toán đám mây. Kiến trúc gồm 2 phần chính kết nối với nhau qua mạng Internet. Thứ nhất là Front-end phía người dùng, gồm thiết bị đầu cuối, trình duyệt web và ứng dụng client, đóng vai trò giao diện để gửi yêu cầu và tương tác. Thứ hai là Back-end phía nhà cung cấp, nơi xử lý và lưu trữ thực sự, gồm 6 thành phần: Application cung cấp phần mềm và API; Service gồm các mô hình IaaS, PaaS, SaaS; Runtime và Storage chạy mã nguồn và lưu dữ liệu lớn; Infrastructure gồm máy chủ vật lý, mạng và lớp ảo hóa Hypervisor. Cùng hai thành phần chạy xuyên suốt là Management để giám sát, phân bổ tài nguyên, tính cước; và Security để xác thực, phân quyền, mã hóa và tường lửa ở mọi lớp."
    },
    {
      "id": "c-3",
      "code": "Câu 3",
      "title": "So sánh Public Cloud và Private Cloud",
      "audio": "audio/cloud/c-3.mp3",
      "transcript": "Câu 3: So sánh đám mây công cộng Public Cloud và đám mây riêng tư Private Cloud. Về quyền sở hữu: Public do bên thứ ba như AWS, Azure, GCP vận hành. Private do một tổ chức duy nhất sở hữu và vận hành. Về hạ tầng: Public dùng chung nhiều khách hàng, gọi là multi-tenant. Private dành riêng một tổ chức, single-tenant, cách ly hoàn toàn. Về chi phí: Public thấp, trả theo mức dùng theo dạng chi phí vận hành. Private cao vì phải tự đầu tư phần cứng và đội ngũ. Về bảo mật và kiểm soát: Private kiểm soát tối đa, dễ tuân thủ quy định pháp lý. Public mở rộng gần như vô hạn, còn Private bị giới hạn bởi phần cứng đã đầu tư. Ứng dụng phù hợp: Public hợp cho website, app di động, startup và môi trường kiểm thử. Private hợp cho ngân hàng, tài chính, y tế, cơ quan chính phủ và dữ liệu mật."
    },
    {
      "id": "c-4",
      "code": "Câu 4",
      "title": "Các mô hình dịch vụ IaaS, PaaS, SaaS",
      "audio": "audio/cloud/c-4.mp3",
      "transcript": "Câu 4: Ba mô hình dịch vụ điện toán đám mây là IaaS, PaaS và SaaS. Một là IaaS, hạ tầng như dịch vụ: nhà cung cấp quản lý máy chủ, lưu trữ, mạng và ảo hóa. Khách hàng quản lý hệ điều hành, middleware, dữ liệu và ứng dụng. Ví dụ: AWS EC2, Google Compute Engine, Azure VM. Hai là PaaS, nền tảng như dịch vụ: nhà cung cấp lo từ hạ tầng đến hệ điều hành, runtime và cơ sở dữ liệu. Khách hàng chỉ cần viết code và quản lý dữ liệu. Ví dụ: Google App Engine, AWS Elastic Beanstalk, Heroku. Ba là SaaS, phần mềm như dịch vụ: nhà cung cấp lo toàn bộ, khách hàng chỉ mở trình duyệt hoặc app để dùng. Ví dụ: Gmail, Microsoft 365, Zoom, Salesforce. Mẹo nhớ cực nhanh: IaaS như thuê mặt bằng hay xe tự lái, PaaS như thuê nhà bếp sẵn có để tự nấu, còn SaaS như vào nhà hàng gọi món ăn ngay."
    },
    {
      "id": "c-5",
      "code": "Câu 5",
      "title": "Thách thức khi triển khai Cloud và biện pháp",
      "audio": "audio/cloud/c-5.mp3",
      "transcript": "Câu 5: Năm thách thức chính khi triển khai Cloud và biện pháp khắc phục. Một là bảo mật và quyền riêng tư dữ liệu: khắc phục bằng mã hóa dữ liệu, xác thực đa yếu tố MFA và phân quyền tối thiểu IAM. Hai là khó kiểm soát chi phí vượt ngân sách: đặt cảnh báo ngân sách, tắt tài nguyên không dùng, dùng gói cam kết và tối ưu FinOps. Ba là phụ thuộc nhà cung cấp, Vendor Lock-in: dùng công nghệ mở như Docker, Kubernetes và chiến lược đa đám mây Multi-cloud. Bốn là thiếu nhân sự có kỹ năng: đào tạo đội ngũ IT nội bộ, cấp chứng chỉ Cloud và hợp tác tư vấn. Năm là rủi ro ngừng dịch vụ Downtime: triển khai dự phòng đa vùng và xây dựng kế hoạch sao lưu, khôi phục thảm họa DR."
    },
    {
      "id": "c-6",
      "code": "Câu 6",
      "title": "So sánh AWS, Microsoft Azure và GCP",
      "audio": "audio/cloud/c-6.mp3",
      "transcript": "Câu 6: So sánh AWS, Microsoft Azure và Google Cloud Platform, viết tắt GCP. AWS có thị phần lớn nhất, hơn 200 dịch vụ, độ ổn định cao và mạng lưới vùng phủ rộng nhất toàn cầu. Giá cạnh tranh nhưng cấu trúc giá khá phức tạp. Microsoft Azure tích hợp cực tốt với hệ sinh thái Microsoft như Windows Server, Office 365 và Active Directory, rất mạnh về mô hình lai Hybrid Cloud và có ưu đãi lớn nếu doanh nghiệp đã có bản quyền Microsoft. Google Cloud dẫn đầu về dữ liệu lớn, AI và ML với BigQuery, TensorFlow và Kubernetes, tận dụng hạ tầng cáp quang riêng của Google và tự động giảm giá khi dùng liên tục. Gợi ý chọn khi viết bài: chọn AWS nếu cần ổn định và đa dạng dịch vụ; chọn Azure nếu đang dùng Microsoft; chọn GCP nếu tập trung dữ liệu lớn và AI."
    },
    {
      "id": "c-7",
      "code": "Câu 7",
      "title": "Quy trình di chuyển ứng dụng từ On-premises lên Cloud",
      "audio": "audio/cloud/c-7.mp3",
      "transcript": "Câu 7: Sáu bước di chuyển ứng dụng từ On-premises lên Cloud. Bước 1, Đánh giá: rà soát hiện trạng ứng dụng, dữ liệu, chi phí và mục tiêu. Bước 2, Lập kế hoạch: chọn nhà cung cấp, mô hình và chiến lược như Rehost, Replatform hoặc Refactor. Bước 3, Thiết kế kiến trúc Cloud: mạng, bảo mật, phân quyền và sao lưu. Bước 4, Di chuyển thử nghiệm: chuyển phần nhỏ để kiểm tra lỗi trước rồi mới chuyển toàn bộ. Bước 5, Kiểm thử: kiểm tra hiệu năng, tính năng và bảo mật. Bước 6, Vận hành và tối ưu: chuyển giao người dùng, giám sát liên tục và tối ưu chi phí. Lợi ích là giảm phí bảo trì hạ tầng cũ, mở rộng dễ và nâng cao tính sẵn sàng. Thách thức là thời gian gián đoạn downtime, rủi ro mất hoặc lộ dữ liệu khi truyền tải và thay đổi kiến trúc mã nguồn."
    },
    {
      "id": "c-8",
      "code": "Câu 8",
      "title": "Mô hình Điện toán đám mây lai (Hybrid Cloud)",
      "audio": "audio/cloud/c-8.mp3",
      "transcript": "Câu 8: Mô hình điện toán đám mây lai Hybrid Cloud. Khái niệm: là mô hình kết hợp giữa Public Cloud và Private Cloud hoặc hạ tầng tại chỗ on-premises, cho phép dữ liệu và ứng dụng chia sẻ, di chuyển linh hoạt qua kết nối bảo mật. Lợi ích là vừa giữ được độ bảo mật cao của Private Cloud cho dữ liệu nhạy cảm, vừa tận dụng khả năng mở rộng và chi phí rẻ của Public Cloud để xử lý lưu lượng đột biến, gọi là cloud bursting. Thách thức là kiến trúc phức tạp, khó quản lý đồng bộ hai môi trường, tốn chi phí duy trì đường truyền bảo mật và đòi hỏi đội ngũ kỹ thuật chuyên môn cao."
    },
    {
      "id": "c-9",
      "code": "Câu 9",
      "title": "Tương lai và vai trò của Điện toán đám mây",
      "audio": "audio/cloud/c-9.mp3",
      "transcript": "Câu 9: Dự đoán tương lai và vai trò của Điện toán đám mây. Bốn xu hướng tương lai nổi bật gồm: tích hợp sâu AI tạo sinh và học máy dưới dạng dịch vụ đám mây; phát triển mạnh điện toán biên Edge Computing kết hợp Cloud để giảm độ trễ cho IoT; mở rộng kiến trúc không máy chủ Serverless cùng xu hướng Multi-cloud và Hybrid Cloud; và chú trọng đám mây xanh Green Cloud tiết kiệm năng lượng. Về vai trò: Cloud đang trở thành hạ tầng thiết yếu giống như điện và nước. Trong công nghiệp, nó giúp doanh nghiệp chuyển đổi số nhanh chóng. Trong đời sống, nó vận hành học tập trực tuyến, thanh toán điện tử, mạng xã hội và giải trí mỗi ngày."
    },
    {
      "id": "c-10",
      "code": "Câu 10",
      "title": "Các bước đăng ký tài khoản AWS / Azure / GCP",
      "audio": "audio/cloud/c-10.mp3",
      "transcript": "Câu 10: Năm bước đăng ký tài khoản AWS, Microsoft Azure hoặc Google Cloud. Bước 1: truy cập trang chủ chính thức và chọn tạo tài khoản miễn phí Free Tier. Bước 2: nhập email, tạo mật khẩu và xác minh email. Bước 3: điền thông tin cá nhân hoặc tổ chức và chọn loại tài khoản. Bước 4: nhập thẻ thanh toán quốc tế Visa hoặc Mastercard để xác minh danh tính, hệ thống chỉ trừ thử số tiền rất nhỏ rồi hoàn lại. Bước 5: xác thực số điện thoại qua mã OTP và chọn gói hỗ trợ miễn phí Basic Support để hoàn tất."
    },
    {
      "id": "c-11",
      "code": "Câu 11",
      "title": "Ví dụ dịch vụ Cloud đã từng sử dụng",
      "audio": "audio/cloud/c-11.mp3",
      "transcript": "Câu 11: Nêu ví dụ về dịch vụ Cloud đã từng sử dụng. Khi làm bài tự luận, bạn trả lời theo 3 ý gọn gàng: tên dịch vụ, thuộc mô hình nào, và lợi ích thực tế. Ví dụ một: Google Drive hoặc OneDrive thuộc mô hình SaaS, dùng lưu trữ, sao lưu tài liệu và làm việc nhóm trực tuyến mọi lúc mọi nơi. Ví dụ hai: Gmail hoặc Microsoft 365 thuộc mô hình SaaS, giúp gửi email và soạn thảo văn bản không cần cài đặt nặng trên máy. Ví dụ ba: Google Colab hoặc Firebase, dùng chạy code Python, AI hoặc lưu cơ sở dữ liệu cho đồ án môn học mà không cần tự dựng máy chủ."
    },
    {
      "id": "c-12",
      "code": "Câu 12",
      "title": "Kỹ thuật ảo hóa (Virtualization)",
      "audio": "audio/cloud/c-12.mp3",
      "transcript": "Câu 12: Kỹ thuật ảo hóa trong điện toán đám mây. Ảo hóa là kỹ thuật tạo ra phiên bản ảo như máy ảo VM, mạng ảo, ổ cứng ảo từ phần cứng vật lý, cho phép nhiều hệ điều hành chạy đồng thời và độc lập trên cùng một máy chủ. Thành phần cốt lõi là Hypervisor, phần mềm nằm giữa phần cứng và máy ảo để phân bổ CPU, RAM, ổ cứng và cô lập các máy ảo. Có 2 loại Hypervisor: Type 1 hay bare-metal, cài trực tiếp lên phần cứng như VMware ESXi, Microsoft Hyper-V và KVM, hiệu năng cao chuyên dùng trong trung tâm dữ liệu. Type 2 hay hosted, cài trên hệ điều hành chủ như VirtualBox và VMware Workstation, thường dùng để học tập và thử nghiệm. Vai trò của ảo hóa là tối ưu hiệu suất phần cứng, tiết kiệm điện, tạo xóa máy chủ nhanh và cô lập lỗi giữa các khách hàng."
    },
    {
      "id": "c-13",
      "code": "Câu 13",
      "title": "Nguy cơ và biện pháp bảo mật trên Cloud",
      "audio": "audio/cloud/c-13.mp3",
      "transcript": "Câu 13: Năm nguy cơ bảo mật phổ biến và biện pháp bảo mật tương ứng trên Cloud. Một là rò rỉ hoặc mất mát dữ liệu: đối phó bằng mã hóa dữ liệu cả khi lưu lẫn khi truyền, và sao lưu định kỳ tự động. Hai là cấu hình sai Misconfiguration: kiểm tra bảo mật tự động thường xuyên và giữ nguyên tắc an toàn mặc định. Ba là đánh cắp tài khoản do lừa đảo phishing: bắt buộc xác thực đa yếu tố MFA và phân quyền tối thiểu IAM. Bốn là tấn công DDoS và API không an toàn: dùng tường lửa ứng dụng web WAF, chống DDoS và xác thực chặt chẽ mọi API. Năm là mối đe dọa nội bộ: ghi nhật ký giám sát toàn bộ hoạt động và thu hồi quyền truy cập ngay khi nhân sự nghỉ việc."
    }
  ]
};
