// Technical knowledge base compiled from FONG'S ALLWIN / ALLWIN+ High Temperature Package Dyeing Machine documentation
// Reference: Fong's National Engineering Co., Ltd. / FONG'S Europe (ALLWIN Series)

export const MACHINE_META = {
  brand: "FONG'S",
  model: "ALLWIN / ALLWIN+ HT",
  vietnameseName: "Máy Nhuộm Sợi Ống Cao Áp",
  designTemp: "140 °C",
  designPressure: "5.2 bar",
  liquorRatio: "1 : 4 (Siêu thấp)",
  material: "SUS 316Ti / 1.4571",
  tempAccuracy: "± 0.3 °C (Fuzzy Logic)",
  controller: "FONG'S FC30EX"
};

export const CATEGORIES = [
  { id: "all", label: "Tất cả (14)", color: "#38bdf8" },
  { id: "vessel", label: "Nồi chính & Sợi", color: "#0ea5e9" },
  { id: "circulation", label: "Tuần hoàn & Nhiệt", color: "#f97316" },
  { id: "chemical", label: "Hóa chất & Mẫu", color: "#a855f7" },
  { id: "control", label: "Van & Điều khiển", color: "#10b981" }
];

export const PROCESS_MODES = [
  {
    id: "io",
    label: "Nhuộm Trong → Ngoài (I→O)",
    shortLabel: "Nhuộm I→O",
    description: "Bơm REV đẩy dịch nhuộm vào tâm trục ống sợi và ép xuyên từ trong ra ngoài qua các lớp sợi.",
    temp: 130.0,
    pressure: 3.4,
    dp: 0.42,
    flowHz: 46,
    flowDir: "I→O",
    badgeColor: "#0ea5e9"
  },
  {
    id: "oi",
    label: "Nhuộm Ngoài → Trong (O→I)",
    shortLabel: "Nhuộm O→I",
    description: "Bộ đảo chiều 180° xoay chuyển dòng chảy: dịch nhuộm đi từ khoang ngoài xuyên vào tâm ống sợi, đảm bảo đều màu toàn cuộn.",
    temp: 130.0,
    pressure: 3.4,
    dp: 0.38,
    flowHz: 44,
    flowDir: "O→I",
    badgeColor: "#06b6d4"
  },
  {
    id: "dosing",
    label: "Châm hóa chất tuyến tính",
    shortLabel: "Châm hóa chất",
    description: "Bơm định lượng châm thuốc nhuộm / muối / kiềm từ Bồn hóa chất theo đường cong lập trình vào cửa hút bơm tuần hoàn.",
    temp: 80.5,
    pressure: 1.2,
    dp: 0.31,
    flowHz: 38,
    flowDir: "I→O + Dosing",
    badgeColor: "#a855f7"
  },
  {
    id: "airplus",
    label: "Giặt xả thông minh AIR+",
    shortLabel: "Rửa AIR+",
    description: "Hệ thống AIR+ kết hợp khí nén và nước cấp đẩy nhanh dịch bẩn, hạ nhiệt qua bộ trao đổi nhiệt giúp tiết kiệm đến 40% nước.",
    temp: 62.0,
    pressure: 0.8,
    dp: 0.25,
    flowHz: 35,
    flowDir: "AIR+ Rinse",
    badgeColor: "#10b981"
  },
  {
    id: "loading",
    label: "Mở nắp & Nạp giá sợi",
    shortLabel: "Nạp / Dỡ sợi",
    description: "Nồi đã xả áp về 0 bar và nhiệt độ < 85°C. Mở nắp khóa nhanh để cẩu trục nâng/hạ giá mang ống sợi (Carrier).",
    temp: 32.0,
    pressure: 0.0,
    dp: 0.0,
    flowHz: 0,
    flowDir: "Dừng bơm",
    badgeColor: "#f59e0b"
  }
];

export const MACHINE_COMPONENTS = [
  {
    id: "main-kier",
    code: "01",
    name: "Nồi nhuộm chính (Thân bồn áp lực)",
    enName: "Main Dye Kier / Pressure Vessel",
    category: "vessel",
    tagColor: "#0ea5e9",
    hotspot: [0.0, 2.25, 1.08],
    cameraPos: [3.8, 3.0, 4.6],
    cameraTarget: [0.0, 2.1, 0.0],
    summary: "Khoang áp lực chính bằng thép không gỉ SUS 316Ti chứa toàn bộ giá mang sợi và dung dịch nhuộm ở nhiệt độ cao tới 140°C.",
    purpose: "Là nơi diễn ra trực tiếp quá trình tiền xử lý, nhuộm màu và giặt xả cho các cuộn sợi (sợi cotton, polyester, T/C, nylon, viscose...) dưới điều kiện nhiệt độ và áp suất cao kín hoàn toàn.",
    benefits: [
      "Thiết kế thân bồn tối ưu kết hợp cụm tuần hoàn All-in-One giúp đạt tỷ lệ dung dịch siêu thấp tới 1:4 (tiết kiệm nước, hơi và hóa chất).",
      "Vật liệu thép không gỉ chuẩn châu Âu SUS 316Ti (1.4571) chống ăn mòn hóa chất tẩy trắng, kiềm, axit và thuốc nhuộm ở 140°C.",
      "Hỗ trợ cả chế độ đệm khí (Air-Pad) giúp điều chỉnh mực nước linh hoạt theo khối lượng mẻ sợi (tải bán phần)."
    ],
    specs: [
      { label: "Nhiệt độ thiết kế", value: "Tối đa 140 °C" },
      { label: "Áp suất thiết kế", value: "5.2 bar" },
      { label: "Tỷ lệ dung dịch (LLR)", value: "Thấp nhất 1 : 4" },
      { label: "Vật liệu chế tạo", value: "Inox SUS 316Ti / 1.4571" }
    ],
    sop: [
      "Kiểm tra gioăng cao su miệng nồi sạch sẽ, không dính xơ sợi trước khi đóng nắp.",
      "Đảm bảo giá mang sợi (Carrier) đã đặt khớp hoàn toàn vào bệ định vị đáy nồi trước khi cấp nước.",
      "Không bao giờ đứng sát van xả hơi hoặc mở cửa khi đồng hồ áp suất chưa về 0 bar."
    ],
    troubleshooting: [
      "Rò rỉ hơi/nước ở miệng bồn → Kiểm tra độ mòn gioăng silicon và áp lực khí nén khóa nắp.",
      "Áp suất không ổn định → Kiểm tra van đệm khí Air-Pad và van xả khí tự động trên đỉnh nồi."
    ]
  },
  {
    id: "kier-lid",
    code: "02",
    name: "Nắp nồi khóa nhanh & Khóa liên động an toàn",
    enName: "Fast-Locking Kier Lid & Triple Safety Interlock",
    category: "vessel",
    tagColor: "#38bdf8",
    hotspot: [0.0, 3.65, 0.55],
    cameraPos: [3.2, 4.4, 3.6],
    cameraTarget: [0.0, 3.45, 0.0],
    summary: "Cơ cấu nắp đậy khóa răng cưa đóng mở nhanh có đối trọng cân bằng và hệ thống khóa liên động an toàn 3 lớp.",
    purpose: "Bịt kín hoàn toàn nồi nhuộm ở áp suất làm việc lên đến 5.2 bar và cho phép công nhân đóng/mở nhanh chóng khi thay mẻ sợi bằng cẩu trục.",
    benefits: [
      "Khóa liên động an toàn 3 cấp (Nhiệt độ – Áp suất – Mực nước): hệ thống tuyệt đối không cho phép xoay mở nắp nếu nhiệt độ > 85°C hoặc áp suất nồi > 0 bar.",
      "Cơ cấu đối trọng (hoặc xi-lanh khí nén nâng xoay) giúp đóng mở nhẹ nhàng, giảm thời gian chờ giữa 2 mẻ.",
      "Tích hợp van xả khí (Air Vent), đồng hồ áp suất cơ và van an toàn cơ khí phòng quá áp."
    ],
    specs: [
      { label: "Kiểu khóa", value: "Vòng khóa nhanh (Quick-Lock Bayonet)" },
      { label: "Khóa liên động", value: "3 cấp (Temp / Pressure / Level)" },
      { label: "Nhiệt độ mở an toàn", value: "< 85 °C & 0.0 bar" },
      { label: "Cân bằng nắp", value: "Đối trọng / Trợ lực khí nén" }
    ],
    sop: [
      "Chỉ nhấn nút mở khóa nắp khi màn hình FC30EX báo đèn xanh 'SAFE TO OPEN' và kim đồng hồ cơ chỉ 0 bar.",
      "Khi đóng nắp, xác nhận chốt công tắc hành trình (Limit Switch) báo kín hoàn toàn thì bơm tuần hoàn mới chạy."
    ],
    troubleshooting: [
      "Máy báo lỗi 'Lid Not Closed' không chạy → Kiểm tra công tắc hành trình chốt khóa nắp hoặc áp suất khí nén cấp cho chốt khóa."
    ]
  },
  {
    id: "yarn-carrier",
    code: "03",
    name: "Giá mang sợi, Trục ống & Đĩa đáy Up-Right",
    enName: "Quick-Loading Carrier, Perforated Spindles & Up-Right Discs",
    category: "vessel",
    tagColor: "#f59e0b",
    hotspot: [0.0, 2.35, 0.0],
    cameraPos: [2.8, 3.2, 3.3],
    cameraTarget: [0.0, 2.3, 0.0],
    summary: "Khung thép không gỉ mang các trục đục lỗ xếp chồng ống sợi (cone/cheese) với bộ khóa chống rò rỉ độc quyền của Fong's.",
    purpose: "Giữ cố định các cuộn sợi bên trong nồi và phân phối đều dung dịch nhuộm từ đáy nồi đi qua các lỗ trên trục xuyên thấu từng lớp sợi.",
    benefits: [
      "Đĩa đáy 'Up-Right' và khóa đỉnh chống rò rỉ (Patented Leak-Proof Fastener) ngăn dịch nhuộm đi tắt (bypass) ở khe hở chân/đỉnh cuộn sợi — nguyên nhân chính gây loang đầu ống.",
      "Thiết kế nạp/dỡ nhanh (Quick-Loading) dễ dàng tháo lắp ngoài nồi bằng cẩu trục để chuẩn bị sẵn mẻ kế tiếp.",
      "Có thể hoán đổi nhiều loại giá chuyên dụng: ống sợi (package/cone), sợi con (hank), xơ rời (loose fiber) hoặc trục vải (beam)."
    ],
    specs: [
      { label: "Kiểu ống hỗ trợ", value: "Ống trụ (Cheese), Ống côn (Cone), Sợi con" },
      { label: "Công nghệ chống rò", value: "Đĩa đáy Up-Right + Khóa nén đỉnh" },
      { label: "Vật liệu trục", value: "Inox 316L đục lỗ đồng đều" },
      { label: "Tải trọng mật độ", value: "0.32 – 0.42 g/cm³ (tùy loại sợi)" }
    ],
    sop: [
      "Xếp các ống sợi có cùng tỷ trọng quấn ống trên cùng một mẻ để chênh áp đồng đều.",
      "Siết chặt khóa nén đỉnh (Locking Cap) vừa đủ ép nhẹ ống sợi kín khe nối, tránh siết quá chặt làm bẹp ống gây tắc dòng.",
      "Bật chế độ 'Mặt cắt X-Ray' hoặc 'Nạp/Dỡ sợi' ở thanh dưới để quan sát chi tiết bên trong!"
    ],
    troubleshooting: [
      "Lỗi lệch màu giữa lớp trong và lớp ngoài ống sợi → Kiểm tra tỷ trọng quấn ống, siết lại khóa đỉnh chống rò hoặc kiểm tra chu trình đảo chiều I→O / O→I."
    ]
  },
  {
    id: "rev-pump",
    code: "04",
    name: "Bơm tuần hoàn đảo chiều REV-Pump (All-in-One)",
    enName: "Integrated Reversible Centrifugal REV-Pump + Inverter",
    category: "circulation",
    tagColor: "#f97316",
    hotspot: [0.0, 0.65, 1.05],
    cameraPos: [3.0, 1.35, 3.8],
    cameraTarget: [0.0, 0.65, 0.4],
    summary: "Bơm ly tâm công suất cao gắn trực tiếp dưới đáy nồi, điều khiển bằng biến tần tạo lưu lượng dịch tuần hoàn mạnh và êm.",
    purpose: "Tạo áp lực đẩy dòng dịch nhuộm tuần hoàn liên tục qua bộ trao đổi nhiệt và xuyên qua hàng trăm lớp sợi với tốc độ đồng đều.",
    benefits: [
      "Thiết kế 'All-in-One' độc quyền của Fong's tích hợp sát đáy nồi giúp loại bỏ đường ống dài, giảm tới 25–30% diện tích sàn máy và cắt giảm mạnh thể tích nước chết.",
      "Điều khiển bằng biến tần (Frequency Inverter) kết hợp hệ thống ILC tự động điều chỉnh tốc độ vòng quay theo độ dày/mềm của từng loại sợi, tiết kiệm điện năng đáng kể.",
      "Trang bị phớt cơ khí (Mechanical Seal) chịu nhiệt độ 140°C có đường nước làm mát bảo vệ phớt."
    ],
    specs: [
      { label: "Loại bơm", value: "Ly tâm REV-Pump Inox 316" },
      { label: "Điều khiển tốc độ", value: "Biến tần (Frequency Inverter)" },
      { label: "Làm kín trục", value: "Phớt cơ khí giải nhiệt nước" },
      { label: "Tiết kiệm không gian", value: "Giảm 25–30% diện tích lắp đặt" }
    ],
    sop: [
      "Luôn kiểm tra van nước làm mát phớt cơ khí đã mở trước khi khởi động bơm tuần hoàn.",
      "Không chạy khô bơm (Dry Run): mực nước nồi phải đạt ngưỡng cho phép của cảm biến mức.",
      "Lắng nghe tiếng ồn/độ rung bất thường ở vòng bi động cơ mỗi ca làm việc."
    ],
    troubleshooting: [
      "Bơm bị rò nước ở cổ trục → Hỏng phớt cơ khí hoặc thiếu nước làm mát phớt.",
      "Lưu lượng yếu / không đủ áp → Kiểm tra bầu lọc xơ sợi bị nghẹt hoặc khí lọt trong buồng bơm (Cavitation khi nhiệt độ cao thiếu áp đệm)."
    ]
  },
  {
    id: "flow-reverser",
    code: "05",
    name: "Bộ đảo chiều dòng chảy 180°",
    enName: "180° Flow Reversal Device (I→O / O→I)",
    category: "circulation",
    tagColor: "#fb923c",
    hotspot: [-0.95, 0.85, 0.45],
    cameraPos: [-3.4, 1.5, 3.2],
    cameraTarget: [-0.85, 0.85, 0.3],
    summary: "Cơ cấu van xoay 180° điều khiển bằng khí nén tích hợp ngay trong cụm tuần hoàn để đổi hướng dòng dịch nhuộm.",
    purpose: "Chuyển đổi luân phiên hướng dòng chảy giữa Trong → Ngoài (Inside-Out) và Ngoài → Trong (Outside-In) qua cuộn sợi mà không cần dừng động cơ bơm.",
    benefits: [
      "Đảm bảo màu thấm đều tuyệt đối từ lõi ống sợi ra lớp ngoài cùng, khắc phục hoàn toàn hiện tượng đậm tâm nhạt vỏ.",
      "Hỗ trợ chế độ 'Nhuộm dòng đơn Trong → Ngoài' (Single Inside-Out trên ALLWIN+) cho các loại sợi mảnh dễ biến dạng.",
      "Kết hợp kỹ thuật Nhuộm Sóng (Wave Dyeing) tạo dao động áp suất vi mô giúp thuốc nhuộm xuyên sâu vào lõi sợi xoắn chặt."
    ],
    specs: [
      { label: "Góc xoay đảo chiều", value: "180° (Chuyển hướng tức thì)" },
      { label: "Cơ cấu dẫn động", value: "Xi-lanh xoay khí nén 5–6 bar" },
      { label: "Chế độ dòng", value: "Dual-Flow (I→O / O→I) & Single I→O" },
      { label: "Phản hồi vị trí", value: "Cảm biến từ đầu cuối (Proximity)" }
    ],
    sop: [
      "Cài đặt thời gian đảo chiều phù hợp từng loại sợi (thường 3–5 phút I→O, 2–4 phút O→I).",
      "Theo dõi chỉ thị hướng dòng chảy trên màn hình FC30EX phải trùng khớp với vị trí kim báo cơ trên bộ truyền động."
    ],
    troubleshooting: [
      "Báo lỗi 'Flow Reversal Timeout' → Áp khí nén yếu, van điện từ kẹt hoặc cảm biến hành trình bị lệch vị trí."
    ]
  },
  {
    id: "heat-exchanger",
    code: "06",
    name: "Bộ trao đổi nhiệt ống chùm tích hợp",
    enName: "Integrated Multi-Tube Heat Exchanger",
    category: "circulation",
    tagColor: "#ef4444",
    hotspot: [-1.45, 0.82, -0.35],
    cameraPos: [-4.0, 1.7, 2.2],
    cameraTarget: [-1.4, 0.85, -0.3],
    summary: "Thiết bị trao đổi nhiệt dạng ống chùm Inox tích hợp liền khối với bơm REV để gia nhiệt và làm mát gián tiếp dung dịch nhuộm.",
    purpose: "Nâng nhiệt độ dịch nhuộm lên 130–140°C bằng hơi nước bão hòa và làm nguội nhanh xuống 80°C bằng nước lạnh mà không làm hòa tan nước vào bể nhuộm.",
    benefits: [
      "Gia nhiệt gián tiếp giữ nguyên chính xác tỷ lệ dung dịch 1:4 và nồng độ thuốc nhuộm suốt cả mẻ.",
      "Hiệu suất truyền nhiệt cao: tốc độ tăng nhiệt ~4.5°C/phút (25→100°C) và làm mát ~3°C/phút (130→100°C).",
      "Kết hợp van tuyến tính điều khiển bằng thuật toán Fuzzy Logic giữ sai số nhiệt cực nhỏ chỉ ±0.3°C."
    ],
    specs: [
      { label: "Tốc độ gia nhiệt (25–100°C)", value: "~4.5 °C / phút (hơi 7 bar)" },
      { label: "Tốc độ gia nhiệt (100–130°C)", value: "~2.5 °C / phút (hơi 7 bar)" },
      { label: "Tốc độ làm mát (130–100°C)", value: "~3.0 °C / phút (nước 3 bar)" },
      { label: "Kiểm soát nhiệt", value: "Fuzzy Logic ±0.3 °C" }
    ],
    sop: [
      "Đảm bảo áp suất hơi lò hơi cấp vào ổn định ở 6–7 bar và nước làm mát đầu vào 2.5–3 bar.",
      "Định kỳ vệ sinh/tẩy cặn bên trong ống trao đổi nhiệt để tránh bám cáu cặn làm chậm tốc độ tăng nhiệt."
    ],
    troubleshooting: [
      "Tăng nhiệt quá chậm → Kiểm tra bẫy hơi (Steam Trap) bị tắc, áp suất hơi cấp tụt hoặc van hơi tuyến tính mở không hết.",
      "Nước nồi tự dâng mực bất thường → Cảnh báo thủng ống trao đổi nhiệt làm rò nước lạnh/hơi vào dịch nhuộm — cần kiểm tra áp ngay!"
    ]
  },
  {
    id: "service-tank",
    code: "07",
    name: "Bồn pha hóa chất & Thuốc nhuộm",
    enName: "Service Tank / Chemical Addition Tank",
    category: "chemical",
    tagColor: "#a855f7",
    hotspot: [2.25, 1.95, 0.65],
    cameraPos: [4.8, 2.7, 3.4],
    cameraTarget: [2.2, 1.65, 0.45],
    summary: "Bồn phụ bằng thép không gỉ trang bị mô-tơ khuấy trộn, ống gia nhiệt và vòi rửa thành bồn dùng để chuẩn bị dung dịch thuốc nhuộm/hóa chất.",
    purpose: "Hòa tan đều thuốc nhuộm, muối, kiềm (soda ash), axit hoặc chất trợ nhuộm bên ngoài nồi chính trước khi bơm định lượng đưa vào nồi áp lực.",
    benefits: [
      "Cho phép chuẩn bị hóa chất cho bước tiếp theo song song trong lúc nồi chính đang chạy ở nhiệt độ cao.",
      "Cánh khuấy cơ khí kết hợp hệ thống tuần hoàn ngược từ nồi chính đảm bảo thuốc nhuộm tan hoàn toàn 100%, không bị vón cục bám lên sợi.",
      "Vòi xịt rửa vòng miệng bồn (Rinse Ring) tự động tráng sạch lượng thuốc nhuộm dư để đảm bảo độ lặp lại ánh màu giữa các mẻ."
    ],
    specs: [
      { label: "Khuấy trộn", value: "Mô-tơ khuấy Inox tốc độ cao" },
      { label: "Gia nhiệt phụ", value: "Ống hơi trực tiếp / gián tiếp" },
      { label: "Đo mực dịch", value: "Cảm biến mức + Kính thủy" },
      { label: "Tráng rửa tự động", value: "Vòng phun nước tráng bồn" }
    ],
    sop: [
      "Hòa tan hoàn toàn thuốc nhuộm và lọc qua lưới lọc mịn trước khi đổ vào bồn hóa chất.",
      "Đóng nắp bồn khi đang khuấy hóa chất nóng hoặc kiềm/axit mạnh để tránh bắn vào người.",
      "Luôn chạy bước tráng bồn (Tank Rinse) sau mỗi lần châm để không thất thoát thuốc nhuộm."
    ],
    troubleshooting: [
      "Đốm màu trên sợi → Thuốc nhuộm chưa tan kỹ trong bồn hóa chất hoặc tốc độ châm quá nhanh."
    ]
  },
  {
    id: "dosing-pump",
    code: "08",
    name: "Bơm định lượng & Van châm tuyến tính",
    enName: "Progressive Dosing Pump & Injection System",
    category: "chemical",
    tagColor: "#c084fc",
    hotspot: [1.65, 0.72, 0.95],
    cameraPos: [3.6, 1.4, 3.3],
    cameraTarget: [1.65, 0.75, 0.7],
    summary: "Bơm cao áp chuyên dụng kết hợp van điều tiết đẩy hóa chất từ bồn phụ vào thẳng nồi nhuộm đang có áp suất cao.",
    purpose: "Tiêm/châm hóa chất và thuốc nhuộm vào hệ thống tuần hoàn chính theo các đường cong thời gian chính xác (tuyến tính, lũy tiến, lũy thoái) mà không cần giảm áp nồi chính.",
    benefits: [
      "Châm kiềm (Soda/NaOH) theo đường cong lũy tiến (Progressive Curve) giúp thuốc nhuộm hoạt tính gắn màu từ từ, triệt tiêu hoàn toàn lỗi loang màu ở màu sáng/nhạy.",
      "Hoạt động ổn định ngay cả khi nồi chính đang có áp suất 3–4 bar nhờ cột áp bơm định lượng cao hơn áp nồi.",
      "Tự động điều chỉnh theo tín hiệu từ PLC FC30EX, giảm thiểu sai sót do thao tác thủ công."
    ],
    specs: [
      { label: "Đường cong châm", value: "Tuyến tính / Lũy tiến / Lũy thoái" },
      { label: "Áp suất đẩy", value: "Lên đến 6.0 bar (vượt áp nồi)" },
      { label: "Vị trí cấp vào", value: "Cửa hút bơm tuần hoàn REV" },
      { label: "Điều khiển", value: "Biến tần / Van tỷ lệ tự động" }
    ],
    sop: [
      "Kiểm tra van đáy bồn hóa chất đã mở trước khi kích hoạt chu trình Dosing.",
      "Chọn đúng số đường cong châm (Curve 1–9) theo quy trình công nghệ phòng Lab quy định."
    ],
    troubleshooting: [
      "Hóa chất trong bồn không hụt đi khi đang chạy Dosing → Kiểm tra khí e trong bơm định lượng, van một chiều (Check Valve) bị kẹt hoặc áp nồi chính quá cao."
    ]
  },
  {
    id: "sample-pot",
    code: "09",
    name: "Nồi lấy mẫu cao áp",
    enName: "High-Temperature Sample Pot (Sampling Device)",
    category: "chemical",
    tagColor: "#ec4899",
    hotspot: [1.15, 2.05, 1.02],
    cameraPos: [3.1, 2.35, 3.2],
    cameraTarget: [1.15, 2.0, 0.8],
    summary: "Buồng nhuộm mini chịu áp lực gắn song song ngay trên thân nồi chính để lấy mẫu kiểm tra ánh màu sợi trực tiếp.",
    purpose: "Cho phép công nhân KCS lấy một cuộn/mẫu sợi nhỏ ra so màu ngay trong khi nồi chính vẫn đang chạy ở 130°C & 3.5 bar mà không phải làm nguội cả nồi.",
    benefits: [
      "Tiết kiệm hàng giờ làm nguội & gia nhiệt lại nếu cần bổ sung chỉnh màu (Redye/Add-on).",
      "Mẫu sợi trong nồi lấy mẫu nhận đúng dòng dịch nhuộm tuần hoàn từ nồi chính nên ánh màu phản ánh trung thực mẻ lớn.",
      "Có hệ thống van cách ly, van làm mát và van xả áp riêng đảm bảo an toàn tuyệt đối khi mở nắp mini."
    ],
    specs: [
      { label: "Áp suất chịu tải", value: "5.2 bar (đồng bộ nồi chính)" },
      { label: "Cơ chế cách ly", value: "Van khóa vào/ra + Van xả áp riêng" },
      { label: "Khóa an toàn", value: "Chỉ mở sau khi xả áp về 0 bar" },
      { label: "Loại mẫu", value: "Ống sợi mini / Con sợi mẫu" }
    ],
    sop: [
      "Bước 1: Đóng chặt 2 van cách ly (Inlet & Outlet) tách nồi lấy mẫu khỏi nồi chính.",
      "Bước 2: Mở van xả áp & xả nước nóng cho đến khi áp kế nồi mẫu về 0 bar và hết hơi.",
      "Bước 3: Mở nắp lấy mẫu sợi đi sấy so màu. Khi đóng lại nhớ khóa kín nắp trước khi mở lại van nối nồi chính."
    ],
    troubleshooting: [
      "CẢNH BÁO AN TOÀN: Tuyệt đối không nới tay vặn nắp nồi lấy mẫu khi chưa khóa van cách ly và xả hết áp!"
    ]
  },
  {
    id: "reserve-tank",
    code: "10",
    name: "Bồn dự trữ nước nóng (Stock / Reserve Tank)",
    enName: "Hot Water Reserve / Pre-Heating Tank",
    category: "chemical",
    tagColor: "#14b8a6",
    hotspot: [-2.15, 2.35, -1.15],
    cameraPos: [-4.8, 3.2, 2.5],
    cameraTarget: [-2.1, 2.1, -1.1],
    summary: "Bồn phụ dung tích tương đương nồi chính dùng để chứa, gia nhiệt trước nước/dịch nhuộm hoặc thu hồi nước rửa ấm.",
    purpose: "Chuẩn bị sẵn nước nóng (80–95°C) hoặc mẻ dịch tiếp theo trong lúc nồi chính đang chạy, sau đó cấp tràn nhanh (Rapid Hot Fill) vào nồi chính trong vài chục giây.",
    benefits: [
      "Rút ngắn 15–25% tổng thời gian chu kỳ mẻ nhuộm nhờ không phải chờ đun nước lạnh từ đầu trong nồi chính.",
      "Giúp giữ nhiệt sợi Polyester khi cần xả nóng – cấp nóng liên tục, tránh sốc nhiệt gây kết tủa oligomer.",
      "Tận dụng thu hồi nước làm mát ấm từ bộ trao đổi nhiệt để giảm tiêu hao hơi lò hơi."
    ],
    specs: [
      { label: "Dung tích", value: "100% thể tích làm việc nồi chính" },
      { label: "Nhiệt độ giữ nóng", value: "Lên đến 95 °C (áp suất khí quyển)" },
      { label: "Chức năng", value: "Cấp nóng nhanh / Thu hồi nước ấm" },
      { label: "Trang bị", value: "Bộ gia nhiệt, cảm biến mức & bơm cấp" }
    ],
    sop: [
      "Cài đặt bước 'Prepare Reserve Tank' tự động trong chương trình FC30EX để bồn luôn sẵn sàng trước khi nồi chính xả đáy.",
      "Kiểm tra van xả đáy bồn dự trữ sạch cặn màu nếu chuyển từ mẻ màu đậm sang mẻ màu trắng/nhạt."
    ],
    troubleshooting: [
      "Nồi chính chờ cấp nước nóng lâu → Kiểm tra công tắc mức bồn dự trữ hoặc van hơi gia nhiệt bồn phụ."
    ]
  },
  {
    id: "ilc-sensors",
    code: "11",
    name: "Cụm cảm biến chênh áp ΔP, Nhiệt độ PT100 & ILC",
    enName: "Differential Pressure (ΔP), PT100 & ILC Sensor Assembly",
    category: "control",
    tagColor: "#10b981",
    hotspot: [-0.88, 2.05, 0.82],
    cameraPos: [-2.8, 2.4, 3.2],
    cameraTarget: [-0.8, 2.0, 0.6],
    summary: "Hệ thống 'giác quan' đo chênh lệch áp suất ΔP, nhiệt độ chính xác cao PT100 và mực nước từ tính nuôi dữ liệu cho hệ thống ILC.",
    purpose: "Giám sát liên tục độ cản dòng của cuộn sợi (ΔP), nhiệt độ thực tế trong khoang nhuộm và mực dịch để PLC tự động tối ưu lưu lượng và gia nhiệt.",
    benefits: [
      "Hệ thống ILC (Intelligent Levelling Control) đọc giá trị ΔP giữa dòng I→O và O→I để tự động chỉnh tần số biến tần bơm REV — bảo vệ cấu trúc sợi mảnh không bị xù lông/biến dạng.",
      "Cảm biến nhiệt PT100 độ nhạy cao kết hợp điều khiển Fuzzy Logic giữ nhiệt độ cực phẳng (±0.3°C).",
      "Thước đo mức từ tính (Magnetic Level Gauge) giúp vận hành viên quan sát trực quan mực nước thực tế ngay cả khi mất điện."
    ],
    specs: [
      { label: "Cảm biến chênh áp", value: "ΔP Transmitter (0 – 2.5 bar)" },
      { label: "Cảm biến nhiệt", value: "PT100 Class A (sai số ±0.3°C)" },
      { label: "Hệ thống thông minh", value: "ILC (Intelligent Levelling Control)" },
      { label: "Đo mực nước", value: "Thước phao từ + Transmitter 4–20mA" }
    ],
    sop: [
      "Quan sát giá trị chênh áp ΔP khi mới chạy bơm: thường nằm trong khoảng 0.25 – 0.55 bar tùy mật độ quấn ống sợi.",
      "Nếu ΔP tăng vọt bất thường (> 0.8 bar) chứng tỏ ống sợi quấn quá chặt hoặc sợi bị trương nở, cần giảm tốc độ bơm."
    ],
    troubleshooting: [
      "Mực nước báo ảo / đứng yên → Kẹt phao từ bên trong ống đo mức, cần xả cặn van đáy ống đo mức.",
      "Giá trị ΔP về 0 dù bơm đang chạy → Xả khí ống dẫn áp của bộ đo chênh áp."
    ]
  },
  {
    id: "valve-manifold",
    code: "12",
    name: "Cụm van khí nén tiện ích & Hệ thống AIR+",
    enName: "Pneumatic Valve Bank (Steam / Water / Air-Pad / AIR+)",
    category: "control",
    tagColor: "#eab308",
    hotspot: [-1.85, 1.55, 0.95],
    cameraPos: [-4.2, 2.2, 3.6],
    cameraTarget: [-1.8, 1.45, 0.7],
    summary: "Cụm van đóng/mở bằng khí nén phân màu theo đường ống: Hơi nóng (Đỏ), Nước làm mát (Xanh dương), Nước mềm (Xanh lá), Khí nén AIR+ (Vàng).",
    purpose: "Thực thi tự động mọi lệnh cấp nước, cấp hơi gia nhiệt, làm mát, nén khí đệm áp (Air-Pad) và xả rửa thông minh AIR+ từ tủ điều khiển PLC.",
    benefits: [
      "Hệ thống rửa thông minh AIR+ (Advanced Intelligent Rinsing) bơm xung khí nén đẩy sạch nước màu ra khỏi cuộn sợi trước khi cấp nước mới, giảm mạnh lượng nước giặt xả và thời gian chu kỳ.",
      "Hệ thống đệm khí Air-Pad bơm khí nén vào đỉnh nồi tạo áp suất dương ngăn dịch nhuộm sôi tạo bọt (chống xâm thực bơm ở nhiệt độ > 100°C).",
      "Phân màu đường ống chuẩn công nghiệp giúp công nhân nhận diện tức thì khi bảo trì hoặc xử lý sự cố."
    ],
    specs: [
      { label: "Đỏ (Steam)", value: "Hơi bão hòa 6 – 7 bar" },
      { label: "Xanh dương (Cooling)", value: "Nước làm mát 2.5 – 3 bar" },
      { label: "Xanh lá (Process Water)", value: "Nước mềm cấp mẻ 3 – 4 bar" },
      { label: "Vàng (Air / AIR+)", value: "Khí nén sạch khô 6 bar" }
    ],
    sop: [
      "Trước khi vận hành ca mới, kiểm tra đồng hồ áp suất khí nén điều khiển đạt tối thiểu 5.5 – 6.0 bar và xả nước đọng ở bộ lọc khí FRL.",
      "Quan sát đèn LED báo trạng thái trên cụm van điện từ (Solenoid Valve) để kiểm tra van nào đang mở."
    ],
    troubleshooting: [
      "Van khí nén đóng không kín làm rỉ nước/hơi → Kiểm tra màng PTFE/gioăng ghế van (Valve Seat) bị mòn hoặc cặn cứng kẹt trong thân van."
    ]
  },
  {
    id: "control-cabinet",
    code: "13",
    name: "Tủ điều khiển trung tâm PLC — Fong's FC30EX",
    enName: "Central Control Cabinet & Fong's FC30EX HMI",
    category: "control",
    tagColor: "#22c55e",
    hotspot: [2.55, 1.75, 2.05],
    cameraPos: [4.8, 2.2, 4.6],
    cameraTarget: [2.4, 1.65, 1.9],
    summary: "Bộ não trung tâm điều khiển toàn bộ chu trình nhuộm tự động, biến tần bơm REV, cảnh báo an toàn và kết nối mạng trung tâm nhà máy.",
    purpose: "Lập trình công thức nhuộm (Recipe), giám sát trực quan đồ thị nhiệt độ/áp suất/ΔP theo thời gian thực và điều phối đồng bộ tất cả van, bơm, cảm biến.",
    benefits: [
      "Bộ điều khiển vi xử lý Fong's FC30EX màn hình màu TFT trực quan, lưu trữ hàng trăm chương trình nhuộm với độ lặp lại chính xác tuyệt đối.",
      "Tích hợp nút Dừng khẩn cấp (Emergency Stop) ngắt toàn bộ động cơ và đóng các van hơi về trạng thái an toàn ngay lập tức.",
      "Đèn tháp 3 màu trên đỉnh tủ (Xanh: Đang chạy | Vàng: Chờ thao tác/Lấy mẫu | Đỏ: Báo lỗi) giúp quản đốc quan sát từ xa cả phân xưởng."
    ],
    specs: [
      { label: "Bộ điều khiển", value: "FONG'S FC30EX (TFT Color HMI)" },
      { label: "Kết nối nhà máy", value: "Mạng trung tâm SCADA / ERP" },
      { label: "Tủ điện động lực", value: "Biến tần REV-Pump + PLC I/O" },
      { label: "Cấp bảo vệ tủ", value: "Inox chống ẩm xưởng nhuộm IP55" }
    ],
    sop: [
      "Kiểm tra đúng mã công thức (Recipe ID) và trọng lượng mẻ sợi trước khi nhấn START.",
      "Luôn đóng kín cửa tủ điện sau khi bảo trì để tránh hơi ẩm và hóa chất xưởng nhuộm ăn mòn bo mạch.",
      "Khi có đèn báo Vàng nhấp nháy kèm còi, kiểm tra thông báo trên màn hình (ví dụ: đến bước châm hóa chất hoặc lấy mẫu)."
    ],
    troubleshooting: [
      "Báo lỗi biến tần (Inverter Trip) → Kiểm tra quá dòng động cơ bơm REV hoặc quá nhiệt quạt giải nhiệt tủ điện."
    ]
  },
  {
    id: "lint-drain",
    code: "14",
    name: "Bầu lọc xơ sợi & Van xả nóng cao áp",
    enName: "Lint Filter Strainer & High-Temperature (HT) Drain Valve",
    category: "circulation",
    tagColor: "#64748b",
    hotspot: [0.85, 0.52, -0.95],
    cameraPos: [3.2, 1.35, -3.2],
    cameraTarget: [0.65, 0.55, -0.75],
    summary: "Bộ lọc rác/xơ sợi bảo vệ cụm tuần hoàn và van xả đáy chịu nhiệt cao cho phép xả dịch ở nhiệt độ trên 100°C.",
    purpose: "Giữ lại xơ sợi vụn, chỉ thừa không cho lọt vào cánh bơm REV hay ống trao đổi nhiệt; đồng thời xả thải nhanh nước nhuộm sau khi kết thúc bước.",
    benefits: [
      "Chức năng Xả nóng cao áp (High-Temperature Drain): xả dịch nhuộm Polyester ngay ở 125–130°C giúp đẩy toàn bộ tạp chất oligomer ra ngoài trước khi chúng kịp kết tinh bám trắng lên sợi.",
      "Rút ngắn mạnh thời gian làm nguội mẻ nhuộm Polyester.",
      "Bầu lọc xơ thiết kế nắp mở nhanh giúp vệ sinh định kỳ chỉ mất vài phút."
    ],
    specs: [
      { label: "Chức năng xả", value: "Xả thường & Xả nóng HT (> 100°C)" },
      { label: "Lưới lọc xơ", value: "Lưới Inox 316L tháo rửa nhanh" },
      { label: "Bảo vệ hệ thống", value: "Chống tắc cánh bơm & ống nhiệt" },
      { label: "Kết nối thải", value: "Ống xả thu hồi nhiệt / xử lý thải" }
    ],
    sop: [
      "Vệ sinh lưới lọc xơ sợi định kỳ sau mỗi 3–5 mẻ (đặc biệt khi nhuộm sợi Cotton nhiều xơ bông).",
      "CHÚ Ý: Chỉ mở nắp bầu lọc xơ khi nồi đã xả cạn nước và áp suất bằng 0 bar."
    ],
    troubleshooting: [
      "Xả nước đáy chậm hoặc bơm yếu áp → Lưới lọc xơ bị nghẹt đầy xơ bông, cần tháo ra rửa sạch."
    ]
  }
];
