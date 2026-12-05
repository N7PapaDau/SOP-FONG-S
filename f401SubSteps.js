// Detailed PLC Main Step Icons & Nested Sub-Steps extracted from D:\AI\education 3d\fong's 401.pdf
// Maps each Main Step ID in f401DyeingDemo.js -> { icon, subSteps: [...] } in 3 languages (vi / bn / ko)

export const SUBSTEP_UI = {
  vi: {
    subStepsLabel: 'Các bước phụ chi tiết bên trong (PLC FC30EX)',
    cabinetBtn: 'Màn hình tủ',
    machineBtn: 'Xem máy 3D',
    cabinetTitle: 'Chuyển góc nhìn giữa Màn hình tủ điều khiển FC30EX và toàn bộ máy 3D',
    backMachineBtn: 'Quay lại máy 3D',
    cabInfoBtn: 'Cấu tạo tủ 12',
    hmiIdleCta: '▶ CHẠM MỞ QUY TRÌNH F401',
    runningTag: 'ĐANG CHỌN',
    hmiPrev: '◄ LÙI',
    hmiNext: 'TIẾP ►',
    hmiDetailOpen: 'ℹ CHẠM MÀN HÌNH XEM CHI TIẾT',
    hmiDetailClose: '✕ ĐÓNG CHI TIẾT'
  },
  bn: {
    subStepsLabel: 'বিস্তারিত সাব-স্টেপ তালিকা (PLC FC30EX)',
    cabinetBtn: 'কন্ট্রোল স্ক্রিন',
    machineBtn: '3D মেশিন',
    cabinetTitle: 'FC30EX কন্ট্রোল স্ক্রিন এবং 3D মেশিন ভিউ পরিবর্তন করুন',
    backMachineBtn: '3D মেশিনে ফিরুন',
    cabInfoBtn: 'প্যানেল ১২ তথ্য',
    hmiIdleCta: '▶ F401 প্রসেস খুলতে টাচ করুন',
    runningTag: 'নির্বাচিত',
    hmiPrev: '◄ আগে',
    hmiNext: 'পরে ►',
    hmiDetailOpen: 'ℹ বিস্তারিত দেখতে টাচ করুন',
    hmiDetailClose: '✕ বিস্তারিত বন্ধ'
  },
  ko: {
    subStepsLabel: '세부 하위 스텝 (PLC FC30EX 내부)',
    cabinetBtn: '제어반 화면',
    machineBtn: '3D 설비 보기',
    cabinetTitle: 'FC30EX 제어반 화면과 전체 3D 설비 화면 전환',
    backMachineBtn: '3D 설비로 복귀',
    cabInfoBtn: '제어반 12 정보',
    hmiIdleCta: '▶ 터치하여 F401 공정 열기',
    runningTag: '선택됨',
    hmiPrev: '◄ 이전',
    hmiNext: '다음 ►',
    hmiDetailOpen: 'ℹ 화면 터치: 상세 보기',
    hmiDetailClose: '✕ 상세 닫기'
  }
};

// Reusable standard Fong's 401 speed sub-step (781: Percent Speed)
const SUB_SPEED_95 = {
  code: '781',
  icon: 'speed',
  focusId: 'rev-pump',
  param: 'I-O 10m · 95%',
  i18n: {
    vi: 'Percent Speed: Bơm REV chạy Trong→Ngoài (I-O) 10 phút tốc độ 95%',
    bn: 'Percent Speed: REV পাম্প I-O ৯৫% গতিতে ১০ মিনিট',
    ko: 'Percent Speed: REV 펌프 I-O 95% 속도 10분 순환'
  }
};

export const F401_STEP_DETAILS = {
  // ================= ① BLEACHING (001–024) =================
  'b-002': {
    icon: 'fill',
    subSteps: [
      { code: '001', icon: 'start', focusId: 'control-cabinet', param: 'Program Start', i18n: { vi: 'Program Start: Khởi động chương trình 1602 Yarn Bleaching', bn: 'Program Start: ১৬০২ ব্লিচিং প্রোগ্রাম শুরু', ko: 'Program Start: 1602 표백 프로그램 시작' } },
      { code: '701', icon: 'fill', focusId: 'valve-manifold', param: 'Cool Water 75%', i18n: { vi: 'Fill: Cấp nước lạnh mức 75%, xả khí bọt (venting) 1.0 phút', bn: 'Fill: ৭৫% ঠান্ডা পানি ভর্তি ও ১ মিনিট ভেন্টিং', ko: 'Fill: 냉수 75% 급수 및 1.0분 에어 벤트' } },
      { code: '653', icon: 'wait-dt1', focusId: 'service-tank', param: 'Wait DT1', i18n: { vi: 'Wait DT1: Kiểm tra tín hiệu bồn hóa chất DT1 sẵn sàng', bn: 'Wait DT1: DT1 ট্যাংক রেডি সিগন্যাল অপেক্ষা', ko: 'Wait DT1: DT1 조제 탱크 준비 대기' } },
      { code: '673', icon: 'wait-pt', focusId: 'reserve-tank', param: 'Wait PT', i18n: { vi: 'Wait PT: Kiểm tra tín hiệu bồn dự trữ PT sẵn sàng', bn: 'Wait PT: PT ট্যাংক রেডি সিগন্যাল অপেক্ষা', ko: 'Wait PT: PT 예열 탱크 준비 대기' } }
    ]
  },
  'b-005': {
    icon: 'inject',
    subSteps: [
      { code: '751', icon: 'mix', focusId: 'service-tank', param: 'DT1 Fill 60%', i18n: { vi: 'DT1 Qty. F/R: Cấp nước 60% vào bồn DT1 & bật cánh khuấy', bn: 'DT1 Qty. F/R: DT1-এ ৬০% পানি ও মিক্সার চালু', ko: 'DT1 Qty. F/R: DT1 60% 급수 및 교반기 가동' } },
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 1', i18n: { vi: 'Preparationcall DT1: Gọi Prep 1 (Đổ tay PERENIN AS 785.3 g)', bn: 'Call DT1: Prep 1 কল (হাতে PERENIN AS ৭৮৫.৩ গ্রাম)', ko: 'Call DT1: Prep 1 호출 (PERENIN AS 785.3 g 수동)' } },
      { code: '516', icon: 'ready', focusId: 'control-cabinet', param: 'ReadyDT1 · P1', i18n: { vi: 'Prep. DT1 ready!: Công nhân xác nhận đã đổ xong Prep 1', bn: 'ReadyDT1: Prep 1 দেওয়া শেষ নিশ্চিত করুন', ko: 'ReadyDT1: Prep 1 투입 완료 확인' } },
      { code: '753', icon: 'inject', focusId: 'dosing-pump', param: 'Inj. DT1 · Rinse 3x', i18n: { vi: 'DT1 Injection: Bơm định lượng đẩy Prep 1 vào nồi & tráng 3 lần', bn: 'DT1 Injection: পাম্প দিয়ে ইনজেক্ট ও ৩ বার রিন্স', ko: 'DT1 Injection: 정량 펌프 투입 및 3회 린스' } },
      { code: '676', icon: 'call-pt', focusId: 'reserve-tank', param: 'CallPT · Prep 2', i18n: { vi: 'Preparationcall PT: Gọi trước Prep 2 (CERAFIL+NaOH) vào PT (Tank 1)', bn: 'CallPT: PT ট্যাংকে Prep 2 আগে থেকেই কল', ko: 'CallPT: PT 탱크에 Prep 2(NaOH) 사전 호출' } }
    ]
  },
  'b-007': {
    icon: 'drain',
    subSteps: [
      { code: '744', icon: 'runtime', focusId: 'main-kier', param: 'Keep 2Bar · 15m', i18n: { vi: 'Runtime: Chạy tuần hoàn thấm ướt 15.0 phút ở áp 2 bar', bn: 'Runtime: ২ bar চাপে ১৫ মিনিট সার্কুলেট', ko: 'Runtime: 2 bar 가압 15.0분 침적 순환' } },
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 3', i18n: { vi: 'Preparationcall DT1: Gọi sẵn H2O2 (Prep 3) vào bồn DT1', bn: 'Call DT1: DT1-এ H2O2 (Prep 3) কল', ko: 'Call DT1: DT1에 과산화수소(Prep 3) 호출' } },
      { code: '731', icon: 'drain', focusId: 'lint-drain', param: 'Drain Valve 1 · 1m', i18n: { vi: 'Drain: Mở van xả đáy 1 xả bỏ nước thấm ướt ban đầu', bn: 'Drain: বটম ড্রেন ভালভ ১ দিয়ে পানি খালি', ko: 'Drain: 하부 배수 밸브 1 개방 배수' } },
      SUB_SPEED_95
    ]
  },
  'b-008': {
    icon: 'pt-fill',
    subSteps: [
      { code: '554', icon: 'ready-pt', focusId: 'reserve-tank', param: 'ReadyPT · P2', i18n: { vi: 'Prep. PT ready!: Xác nhận bồn PT đã pha xong Prep 2 (MPS-L)', bn: 'ReadyPT: PT-তে Prep 2 প্রস্তুত নিশ্চিত', ko: 'ReadyPT: PT 탱크 Prep 2 준비 완료 확인' } },
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'PT -> Kier 48% · 3x', i18n: { vi: 'Level In (PT): Đẩy nhanh Prep 2 vào nồi mực 48%, tráng PT 3 lần', bn: 'Level In (PT): ৪৮% লেভেলে PT থেকে ভর্তি ও ৩ বার রিন্স', ko: 'Level In (PT): 수위 48% 급수 및 PT 3회 린스' } },
      SUB_SPEED_95
    ]
  },
  'b-009': {
    icon: 'heat',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: '60°C · Hold 1.0m', i18n: { vi: 'Temperature Control: Mở van hơi gia nhiệt nồi lên 60°C (giữ 1 phút)', bn: 'Temp Control: স্টিম দিয়ে ৬০°C গরম (১ মিনিট)', ko: 'Temp Control: 증기 가열 60°C 승온 (1분 유지)' } },
      SUB_SPEED_95
    ]
  },
  'b-010': {
    icon: 'inject',
    subSteps: [
      { code: '516', icon: 'ready', focusId: 'service-tank', param: 'ReadyDT1 · P3', i18n: { vi: 'Prep. DT1 ready!: Xác nhận H2O2 35% (Prep 3) đã sẵn sàng ở DT1', bn: 'ReadyDT1: DT1-এ H2O2 (Prep 3) প্রস্তুত', ko: 'ReadyDT1: DT1 과산화수소(Prep 3) 준비 확인' } },
      { code: '753', icon: 'inject', focusId: 'dosing-pump', param: 'Inj. DT1 · Rinse 1x', i18n: { vi: 'DT1 Injection: Bơm định lượng châm H2O2 vào nồi 60°C, tráng 1 lần', bn: 'DT1 Injection: ৬০°C কিয়ারে H2O2 ইনজেক্ট (১ বার রিন্স)', ko: 'DT1 Injection: 60°C 본체로 H2O2 주입 (1회 린스)' } },
      SUB_SPEED_95
    ]
  },
  'b-012': {
    icon: 'heat',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: '2.4°C/m -> 104°C', i18n: { vi: 'Temp Ramp (011): Tăng nhiệt 2.4°C/phút từ 60°C lên đỉnh 104°C', bn: 'Temp Ramp: ২.৪°C/মি. হারে ১০৪°C পর্যন্ত গরম', ko: 'Temp Ramp: 2.4°C/분 속도로 104°C까지 승온' } },
      { code: '741', icon: 'runtime', focusId: 'main-kier', param: '104°C · Hold 30m', i18n: { vi: 'Temp Hold (012): Giữ ổn định 104°C (±0.3°C) trong 30.0 phút (2 bar)', bn: 'Temp Hold: ১০৪°C-এ ৩০ মিনিট ব্লিচিং (২ bar)', ko: 'Temp Hold: 104°C 30.0분 고온 표백 유지 (2 bar)' } },
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 5', i18n: { vi: 'Call DT1: Gọi sẵn Catalase (Prep 5) vào DT1 trong khi giữ nhiệt', bn: 'Call DT1: DT1-এ Catalase (Prep 5) প্রস্তুত', ko: 'Call DT1: 유지 중 DT1에 효소(Prep 5) 사전 호출' } },
      { code: '676', icon: 'call-pt', focusId: 'reserve-tank', param: 'CallPT · Prep 4', i18n: { vi: 'CallPT + 761 PT Fill 40%: Gọi sẵn Axit (Prep 4) vào bồn PT', bn: 'CallPT: PT-তে অ্যাসিড (Prep 4) প্রস্তুত', ko: 'CallPT: PT 탱크에 초산(Prep 4) 사전 호출' } }
    ]
  },
  'b-013': {
    icon: 'ht-drain',
    subSteps: [
      { code: '732', icon: 'ht-drain', focusId: 'lint-drain', param: 'HT_DrnVa_1 · 1m', i18n: { vi: 'High Temp. Drain: Mở van xả nóng cao áp xả dịch tẩy ở >95°C', bn: 'HT Drain: উচ্চ তাপমাত্রায় হট ড্রেন ভালভ খোলা', ko: 'HT Drain: 고온 배수 밸브 개방 (95°C 이상 배출)' } },
      SUB_SPEED_95
    ]
  },
  'b-016': {
    icon: 'sample',
    subSteps: [
      { code: '701', icon: 'fill', focusId: 'valve-manifold', param: 'Cool Water 88%', i18n: { vi: 'Fill (014): Cấp nước lạnh 88%, xả khí 1.0 phút', bn: 'Fill: ৮৮% ঠান্ডা পানি ভর্তি (ভেন্টিং ১ মি.)', ko: 'Fill: 냉수 88% 급수 (1분 배기)' } },
      { code: '744', icon: 'runtime', focusId: 'main-kier', param: 'Keep 2Bar · 15m', i18n: { vi: 'Runtime (015): Chạy rửa lạnh 15.0 phút ở áp 2 bar', bn: 'Runtime: ১৫ মিনিট ঠান্ডা পানিতে ধোয়া', ko: 'Runtime: 15.0분 냉수 수세 순환' } },
      { code: '823', icon: 'sample', focusId: 'kier-lid', param: 'Sample Alert 1m', i18n: { vi: 'Sample (016): Bật còi vàng kiểm tra độ trắng sợi', bn: 'Sample: সাদা মান চেকের জন্য অ্যালার্ট', ko: 'Sample: 표백 백도 샘플 확인 알림' } },
      { code: '731', icon: 'drain', focusId: 'lint-drain', param: 'Drain + Wait PT', i18n: { vi: 'Drain (017): Xả đáy & chờ tín hiệu bồn PT (Prep 4)', bn: 'Drain: ড্রেন ও PT রেডি অপেক্ষা', ko: 'Drain: 배수 후 PT(Prep 4) 대기' } }
    ]
  },
  'b-018': {
    icon: 'pt-fill',
    subSteps: [
      { code: '554', icon: 'ready-pt', focusId: 'reserve-tank', param: 'ReadyPT · P4', i18n: { vi: 'Prep. PT ready!: Xác nhận Axit axetic (Prep 4) sẵn sàng ở PT', bn: 'ReadyPT: PT-তে অ্যাসিড (Prep 4) রেডি', ko: 'ReadyPT: PT 초산(Prep 4) 준비 확인' } },
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'PT -> Kier 88% · 1x', i18n: { vi: 'Level In (PT): Bơm Prep 4 từ PT vào nồi mực 88%, tráng 1 lần', bn: 'Level In (PT): PT থেকে ৮৮% লেভেলে অ্যাসিড ভর্তি', ko: 'Level In (PT): PT에서 88% 급수 (1회 린스)' } },
      { code: '744', icon: 'runtime', focusId: 'main-kier', param: 'Hold 10.0 min', i18n: { vi: 'Runtime (019): Chạy trung hòa kiềm 10.0 phút + Wait DT1', bn: 'Runtime: ১০ মিনিট অ্যাসিড নিউট্রালাইজেশন', ko: 'Runtime: 10.0분 알칼리 중화 순환' } }
    ]
  },
  'b-020': {
    icon: 'inject',
    subSteps: [
      { code: '516', icon: 'ready', focusId: 'service-tank', param: 'ReadyDT1 · P5', i18n: { vi: 'Prep. DT1 ready!: Xác nhận Catalase (Prep 5) sẵn sàng ở DT1', bn: 'ReadyDT1: DT1-এ Catalase (Prep 5) রেডি', ko: 'ReadyDT1: DT1 효소(Prep 5) 준비 확인' } },
      { code: '753', icon: 'inject', focusId: 'dosing-pump', param: 'Inj. DT1 · Rinse 3x', i18n: { vi: 'DT1 Injection: Châm Catalase vào nồi & tráng DT1 3 lần', bn: 'DT1 Injection: Catalase ইনজেক্ট ও ৩ বার রিন্স', ko: 'DT1 Injection: 효소 주입 및 DT1 3회 린스' } },
      { code: '744', icon: 'runtime', focusId: 'main-kier', param: 'Hold 10.0 min', i18n: { vi: 'Runtime (021): Chạy khử H2O2 dư 10.0 phút (bảo vệ màu nhuộm)', bn: 'Runtime: ১০ মিনিট অবশিষ্ট H2O2 ধ্বংস', ko: 'Runtime: 10.0분 잔류 과산화수소 분해' } }
    ]
  },
  'b-024': {
    icon: 'ph',
    subSteps: [
      { code: '124', icon: 'colour', focusId: 'kier-lid', param: 'Colour Alert 1m', i18n: { vi: 'Colour (022) + 676 CallPT: Kiểm tra màu trắng & gọi sẵn Muối (Prep 6) ở PT', bn: 'Colour + CallPT: চেক ও PT-তে লবণ (Prep 6) কল', ko: 'Colour + CallPT: 백도 확인 및 PT 망초(Prep 6) 호출' } },
      { code: '731', icon: 'dt1-mix', focusId: 'lint-drain', param: 'Drain + DT1 65°C', i18n: { vi: 'Drain (023) + 757 DT1 Mix&Heat 65°C: Xả đáy & làm ấm sẵn DT1', bn: 'Drain + DT1 65°C: ড্রেন ও DT1 ৬৫°C প্রি-হিট', ko: 'Drain + DT1 65°C: 배수 및 DT1 65°C 예열 교반' } },
      { code: '127', icon: 'ph', focusId: 'kier-lid', param: 'Check pH! (6.5–7.0)', i18n: { vi: 'Check pH (024): Còi báo công nhân đo pH trung tính & test H2O2 = 0', bn: 'Check pH: অপারেটর pH (৬.৫–৭.০) ও H2O2 = ০ টেস্ট করুন', ko: 'Check pH: 작업자 pH(6.5~7.0) 및 H2O2=0 필수 확인' } }
    ]
  },

  // ================= ② DYEING (025–047 + SOP-30m) =================
  'step-025': {
    icon: 'pt-fill',
    subSteps: [
      { code: '554', icon: 'ready-pt', focusId: 'reserve-tank', param: 'ReadyPT · Salt 134.6kg', i18n: { vi: 'Prep. PT ready!: Xác nhận TADS đã hòa tan 134.6 kg muối (Prep 6) ở PT', bn: 'ReadyPT: PT-তে ১৩৪.৬ কেজি লবণ (Prep 6) প্রস্তুত', ko: 'ReadyPT: PT 탱크 망초 134.6 kg(Prep 6) 용해 확인' } },
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'PT -> Kier 48% · 3x', i18n: { vi: 'Level In (PT): Cấp nước muối từ PT vào nồi mực 48%, tráng PT 3 lần', bn: 'Level In (PT): PT থেকে ৪৮% লবণ পানি ভর্তি (৩ বার রিন্স)', ko: 'Level In (PT): PT 망초수 48% 급수 및 3회 린스' } },
      SUB_SPEED_95
    ]
  },
  'step-027': {
    icon: 'multidos',
    subSteps: [
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 7 (MAN)', i18n: { vi: 'Preparationcall DT1 (026): Đổ tay Leveling + 3 mã màu (TADC tạm ngưng!)', bn: 'Call DT1: হাতে লেভেলিং ও ৩টি রঙ DT1-এ দিন (TADC বন্ধ)', ko: 'Call DT1: 균염제 + 염료 3종 전량 수동 투입 (TADC 미사용)' } },
      { code: '516', icon: 'ready', focusId: 'control-cabinet', param: 'ReadyDT1 · P7', i18n: { vi: 'Prep. DT1 ready!: Lọc kỹ thuốc nhuộm, xác nhận ReadyDT1 trên tủ FC30EX', bn: 'ReadyDT1: রঙ ছেঁকে ঢেলে FC30EX-এ ReadyDT1 চাপুন', ko: 'ReadyDT1: 염료 여과 투입 후 FC30EX ReadyDT1 확인' } },
      { code: '752', icon: 'multidos', focusId: 'dosing-pump', param: 'DT1 Multidos · Rinse 3x', i18n: { vi: 'DT1 Multidos (027): Bơm châm thuốc nhuộm BLACK vào nồi & tráng DT1 3 lần', bn: 'DT1 Multidos: ডাইস্টাফ ইনজেক্ট ও DT1 ৩ বার রিন্স', ko: 'DT1 Multidos: BLACK 염료 투입 및 DT1 3회 린스' } },
      SUB_SPEED_95
    ]
  },
  'step-028': {
    icon: 'heat',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: 'Temp 60°C · 2 Bar', i18n: { vi: 'Temperature Control: Nâng & giữ ổn định 60°C (Keep 2 Bar)', bn: 'Temp Control: ৬০°C তাপমাত্রা স্থির রাখা (২ Bar)', ko: 'Temp Control: 60°C 승온 및 정온 유지 (2 Bar)' } },
      { code: 'P7', icon: 'runtime', focusId: 'main-kier', param: 'Salt + Dye · 30.0 min', i18n: { vi: 'Tuần hoàn Muối + Màu 30 phút: Thấm đều thuốc nhuộm vào lõi ống sợi', bn: '৩০ মিনিট লবণ + রঙ: সুতার ভেতরে সমান রঙ শোষণ', ko: '망초+염료 30분 순환: 원사 심부까지 균일 침투' } },
      SUB_SPEED_95
    ]
  },
  'step-sop-cone-check': {
    icon: 'sop-loop',
    subSteps: [
      { code: 'SOP-1', icon: 'drain', focusId: 'kier-lid', param: 'Depressurize -> 0.0 bar', i18n: { vi: 'Xả áp an toàn về 0.0 bar & mở nắp nồi khóa nhanh', bn: 'প্রেশার ০.০ bar করে ঢাকনা খুলুন', ko: '0.0 bar 완전 감압 후 고속 도어 개방' } },
      { code: 'SOP-2', icon: 'sample', focusId: 'yarn-carrier', param: 'Inspect Yarn Cone', i18n: { vi: 'Kiểm tra trực tiếp ống sợi (Cone): xem độ đều màu lớp trong & lớp ngoài', bn: 'কোন-এর ভিতর ও বাইরের স্তরে রঙ সমান কিনা চেক করুন', ko: '콘(Cone) 내·외층 균염 상태 직접 육안 검사' } },
      { code: 'SOP-3', icon: 'sop-loop', focusId: 'control-cabinet', param: 'NG -> Loop P7 (+30m)', i18n: { vi: 'Không đều màu → Lặp P7 +30 phút | Đạt đều màu → Qua bước Soda', bn: 'অসমান হলে P7 +৩০ মি. রিপিট | সমান হলে সোডা দিন', ko: '불균일 → P7 30분 반복 | 균염 합격 → 소다 진행' } }
    ]
  },
  'step-030': {
    icon: 'call-dt1',
    subSteps: [
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 8 (TADS)', i18n: { vi: 'Preparationcall DT1 (029): TADS tự cấp Soda tro 7,179.5 g vào DT1', bn: 'Call DT1: TADS অটো সোডা অ্যাশ DT1-এ পাঠাবে', ko: 'Call DT1: TADS 소다회 7,179.5 g DT1 자동 공급' } },
      { code: '741', icon: 'heat', focusId: 'main-kier', param: '60°C · Hold 10m', i18n: { vi: 'Temperature Control (030): Nồi giữ 60°C (10 phút) + 653 Wait DT1', bn: 'Temp Control: ৬০°C (১০ মি.) + Wait DT1', ko: 'Temp Control: 60°C(10분) 유지 + Wait DT1' } },
      SUB_SPEED_95
    ]
  },
  'step-032': {
    icon: 'mix',
    subSteps: [
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 9 (MAN)', i18n: { vi: 'Call DT1 (031): Cân & đổ tay 12,564.2 g Soda lỏng ST-LSD vào DT1', bn: 'Call DT1: হাতে ১২,৫৬৪.২ গ্রাম লিকুইড সোডা DT1-এ দিন', ko: 'Call DT1: 액상 소다 12,564.2 g 수동 계량 투입' } },
      { code: '751', icon: 'mix', focusId: 'service-tank', param: 'Return 60% · 60°C · 5m', i18n: { vi: 'DT1 Qty. F/R (032): Hồi lưu dịch 60°C vào DT1 (60%) & khuấy 5.0 phút', bn: 'DT1 Return: ৬০°C রিটার্ন পানি নিয়ে ৫ মিনিট মিক্স', ko: 'DT1 Return: 본체 60°C 염액 60% 회수 후 5분 교반' } },
      { code: '741', icon: 'runtime', focusId: 'main-kier', param: '60°C · 30m + 10m', i18n: { vi: 'Temp Hold: Nồi chính giữ ổn định 60°C (30m + 10m)', bn: 'Temp Hold: মেইন কিয়ার ৬০°C স্থির (৩০+১০ মি.)', ko: 'Temp Hold: 본체 60°C 안정 유지 (30분+10분)' } }
    ]
  },
  'step-033': {
    icon: 'sample',
    subSteps: [
      { code: '823', icon: 'sample', focusId: 'kier-lid', param: 'Alert Time 5.0 min', i18n: { vi: 'Sample (033): Đèn vàng báo kiểm tra trước khi chạy Curve 60', bn: 'Sample: Curve 60 শুরুর আগে ৫ মিনিট অ্যালার্ট', ko: 'Sample: Curve 60 시작 전 5분 확인 알림' } }
    ]
  },
  'step-034': {
    icon: 'multidos',
    subSteps: [
      { code: '516', icon: 'ready', focusId: 'control-cabinet', param: 'ReadyDT1 · P9', i18n: { vi: 'Prep. DT1 ready!: Xác nhận Soda lỏng Prep 9 sẵn sàng châm', bn: 'ReadyDT1: Prep 9 লিকুইড সোডা প্রস্তুত নিশ্চিত', ko: 'ReadyDT1: Prep 9 액상 소다 준비 완료 확인' } },
      { code: '752', icon: 'multidos', focusId: 'dosing-pump', param: 'Curve 60 · 40.0 min', i18n: { vi: 'DT1 Multidos: Châm lũy tiến theo đường cong Curve 60 suốt 40.0 phút', bn: 'DT1 Multidos: Curve 60 অনুযায়ী ৪০ মিনিট ধীরে ডোজিং', ko: 'DT1 Multidos: Curve 60 점증 커브 40.0분 정밀 주입' } },
      { code: 'RNS', icon: 'rinse', focusId: 'service-tank', param: 'Rinse DT1 · 3 Times', i18n: { vi: 'Rinse DT1: Tự động tráng sạch bồn DT1 3 lần sau khi châm hết Soda', bn: 'Rinse DT1: সোডা শেষে DT1 ৩ বার অটো রিন্স', ko: 'Rinse DT1: 주입 완료 후 DT1 3회 자동 린스' } },
      SUB_SPEED_95
    ]
  },
  'step-035': {
    icon: 'runtime',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'main-kier', param: '60°C · Hold 60.0 min', i18n: { vi: 'Fixation Hold: Giữ nhiệt 60°C (±0.3°C) suốt 60.0 phút gắn màu BLACK', bn: 'Fixation: ৬০°C-এ ৬০ মিনিট মেইন কালার ফিক্সেশন', ko: 'Fixation: 60°C 60.0분 본 염료 고착 유지' } },
      { code: 'ILC', icon: 'ready', focusId: 'ilc-sensors', param: 'Keep 2Bar · ΔP Check', i18n: { vi: 'ILC & Fuzzy Logic: Giữ áp 2 bar và chênh áp ΔP ổn định qua cuộn sợi', bn: 'ILC: ২ bar চাপ ও ΔP স্থির রাখা', ko: 'ILC: 2 bar 압력 및 차압 ΔP 안정 제어' } },
      SUB_SPEED_95
    ]
  },
  'step-036': {
    icon: 'sample',
    subSteps: [
      { code: '823', icon: 'sample', focusId: 'kier-lid', param: 'Shade Check · 5.0m', i18n: { vi: 'Sample (036): Xả áp 0 bar → Mở nắp nồi chính (02) lấy mẫu so ánh màu KCS!', bn: 'Sample: ০ bar চাপ → মেইন ঢাকনা (02) খুলে শেড চেক!', ko: 'Sample: 0 bar 감압 → 본체 도어(02) 개방 KCS 색상 검사!' } },
      SUB_SPEED_95
    ]
  },
  'step-038': {
    icon: 'drain',
    subSteps: [
      { code: '731', icon: 'drain', focusId: 'lint-drain', param: 'Drain 037 · 1.0m', i18n: { vi: 'Drain (037): Xả dịch nhuộm đen + 673 Wait PT', bn: 'Drain: কালো ডাই বাথ ড্রেন + Wait PT', ko: 'Drain: 폐염액 배수 + Wait PT' } },
      { code: '701', icon: 'fill', focusId: 'valve-manifold', param: 'Cold Fill 88% · 10m', i18n: { vi: 'Fill (038) + 744 Runtime (039): Cấp nước lạnh 88% chạy rửa 10 phút', bn: 'Fill + Run: ৮৮% ঠান্ডা পানিতে ১০ মিনিট রিন্স', ko: 'Fill + Run: 냉수 88% 급수 10분 수세' } },
      { code: '676', icon: 'call-pt', focusId: 'reserve-tank', param: 'CallPT · Prep 10 (Acid)', i18n: { vi: 'CallPT + 761 PT Fill 60%: Gọi sẵn Axit (Prep 10) vào PT rồi xả đáy (040)', bn: 'CallPT: PT-তে অ্যাসিড (Prep 10) কল ও ড্রেন (০৪০)', ko: 'CallPT: PT 초산(Prep 10) 호출 후 배수(040)' } }
    ]
  },
  'step-041': {
    icon: 'pt-fill',
    subSteps: [
      { code: '554', icon: 'ready-pt', focusId: 'reserve-tank', param: 'ReadyPT · P10', i18n: { vi: 'Prep. PT ready!: Xác nhận 6,506.4 g Axit (Prep 10) sẵn sàng ở PT', bn: 'ReadyPT: PT-তে অ্যাসিড (Prep 10) প্রস্তুত', ko: 'ReadyPT: PT 초산(Prep 10) 준비 확인' } },
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'PT -> Kier 48% · 1x', i18n: { vi: 'Level In (PT) (041): Cấp dung dịch Axit vào nồi mực 48%, tráng 1 lần', bn: 'Level In (PT): PT থেকে ৪৮% অ্যাসিড ভর্তি', ko: 'Level In (PT): PT에서 48% 초산 급수' } },
      { code: '744', icon: 'runtime', focusId: 'main-kier', param: 'Run 5m + 5m -> Drain', i18n: { vi: 'Runtime (042–043) + 583 Call DT1 (Prep 11) → Drain (044)', bn: 'Run ৫+৫ মি. + DT1-এ Prep 11 কল → ড্রেন', ko: '5+5분 중화 + DT1 Prep 11 호출 → 배수(044)' } }
    ]
  },
  'step-046': {
    icon: 'multidos',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'Level In 48% (045)', i18n: { vi: 'Level In (045): Cấp nước lạnh 48% chuẩn bị giặt xà phòng', bn: 'Level In: ৪৮% ঠান্ডা পানি ভর্তি', ko: 'Level In: 소핑용 냉수 48% 급수' } },
      { code: '516', icon: 'ready', focusId: 'service-tank', param: 'ReadyDT1 · P11', i18n: { vi: 'Prep. DT1 ready!: Xác nhận SAPIDAN NRK 300 (Prep 11) ở DT1', bn: 'ReadyDT1: DT1-এ SAPIDAN (Prep 11) রেডি', ko: 'ReadyDT1: DT1 소핑제(Prep 11) 준비 확인' } },
      { code: '752', icon: 'multidos', focusId: 'dosing-pump', param: 'DT1 Multidos · Rinse 3x', i18n: { vi: 'DT1 Multidos (046): Châm SAPIDAN NRK 300 & tráng DT1 3 lần', bn: 'DT1 Multidos: সোপিং এজেন্ট ডোজিং ও ৩ বার রিন্স', ko: 'DT1 Multidos: 소핑제 투입 및 DT1 3회 린스' } }
    ]
  },
  'step-047': {
    icon: 'heat',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: '60°C · Hold 10.0 min', i18n: { vi: 'Temp Control (047): Giặt ấm 60°C giữ 10 phút → Chuyển tiếp 0876 Giặt 90°C', bn: 'Temp Control: ৬০°C (১০ মি.) → ৯০°C ওয়াশিংয়ে প্রবেশ', ko: 'Temp Control: 60°C 10분 유지 → ③ 90°C 수세 전환' } },
      SUB_SPEED_95
    ]
  },

  // ================= ③ WASHING (048–074) =================
  'w-048': {
    icon: 'heat',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: '90°C · Hold 10.0 min', i18n: { vi: 'Temp Control (048): Nâng lên 90°C giặt xà phòng lần 1 trong 10 phút', bn: 'Temp Control: ৯০°C-এ ১০ মিনিট ১ম হট সোপিং', ko: 'Temp Control: 90°C 10분 1차 열수 소핑' } },
      { code: '583', icon: 'call-dt1', focusId: 'service-tank', param: 'Call DT1 · Prep 12', i18n: { vi: 'Call DT1 + 761 PT Fill 60%: Gọi sẵn Prep 12 (SAPIDAN) vào DT1', bn: 'Call DT1: DT1-এ Prep 12 কল ও PT ৬০% পানি', ko: 'Call DT1: DT1에 Prep 12 사전 호출 및 PT 60% 급수' } },
      { code: '732', icon: 'ht-drain', focusId: 'lint-drain', param: 'HT Drain (049) · 1m', i18n: { vi: 'High Temp. Drain (049): Xả nóng 90°C + 751 DT1 Fill 50% (trộn 5m)', bn: 'HT Drain: ৯০°C হট ড্রেন + DT1 ৫০% মিক্স', ko: 'HT Drain: 90°C 고온 배수 + DT1 50% 교반' } }
    ]
  },
  'w-051': {
    icon: 'multidos',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'Level In 48% (050)', i18n: { vi: 'Level In (PT) (050): Cấp nước lạnh 48% từ PT vào nồi', bn: 'Level In (PT): PT থেকে ৪৮% পানি ভর্তি', ko: 'Level In (PT): PT에서 냉수 48% 급수' } },
      { code: '516', icon: 'ready', focusId: 'service-tank', param: 'ReadyDT1 · P12', i18n: { vi: 'Prep. DT1 ready!: Xác nhận SAPIDAN NRK 300 (Prep 12) sẵn sàng', bn: 'ReadyDT1: Prep 12 রেডি নিশ্চিত', ko: 'ReadyDT1: Prep 12 준비 확인' } },
      { code: '752', icon: 'multidos', focusId: 'dosing-pump', param: 'DT1 Multidos · Rinse 1x', i18n: { vi: 'DT1 Multidos (051): Châm xà phòng lần 2 vào nồi & tráng 1 lần', bn: 'DT1 Multidos: ২য় সোপিং এজেন্ট ডোজিং (১ বার রিন্স)', ko: 'DT1 Multidos: 2차 소핑제 투입 (1회 린스)' } }
    ]
  },
  'w-053': {
    icon: 'heat',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: '90°C · Hold 10.0 min', i18n: { vi: 'Temp Control (052–053): Nâng 90°C giữ 10 phút + 583 Call DT1 (Prep 13)', bn: 'Temp Control: ৯০°C (১০ মি.) + DT1-এ Prep 13 কল', ko: 'Temp Control: 90°C 10분 유지 + Prep 13 호출' } },
      { code: '732', icon: 'ht-drain', focusId: 'lint-drain', param: 'HT Drain (054) · 1m', i18n: { vi: 'High Temp. Drain (054): Xả nóng cao áp nước xà phòng lần 2', bn: 'HT Drain: ২য় হট সোপিং ড্রেন', ko: 'HT Drain: 2차 90°C 고온 배수' } }
    ]
  },
  'w-056': {
    icon: 'multidos',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'Level In 48% (055)', i18n: { vi: 'Level In (PT) (055): Cấp nước lạnh 48% cho đợt xà phòng cuối', bn: 'Level In: শেষ সোপিংয়ের জন্য ৪৮% পানি', ko: 'Level In: 최종 소핑용 48% 급수' } },
      { code: '752', icon: 'multidos', focusId: 'dosing-pump', param: 'DT1 Multidos · P13', i18n: { vi: 'DT1 Multidos (056): Châm SAPIDAN NRK 300 (Prep 13 — hóa chất cuối)', bn: 'DT1 Multidos: শেষ কেমিক্যাল Prep 13 ডোজিং', ko: 'DT1 Multidos: 최종 약품 Prep 13 투입' } }
    ]
  },
  'w-057': {
    icon: 'ht-drain',
    subSteps: [
      { code: '741', icon: 'heat', focusId: 'heat-exchanger', param: '90°C · Hold 10.0 min', i18n: { vi: 'Temp Control (057): Giặt xà phòng 90°C lần 3 (10 phút) + 761 PT Fill 60%', bn: 'Temp Control: ৩য় ৯০°C সোপিং (১০ মি.)', ko: 'Temp Control: 3차 90°C 소핑 (10분)' } },
      { code: '732', icon: 'ht-drain', focusId: 'lint-drain', param: 'HT Drain (058) · 1m', i18n: { vi: 'High Temp. Drain (058): Xả nóng kết thúc 3 lần giặt xà phòng 90°C', bn: 'HT Drain: ৩য় হট সোপ ড্রেন সম্পন্ন', ko: 'HT Drain: 3차 열수 소핑 고온 배수 완료' } }
    ]
  },
  'w-060': {
    icon: 'heat',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'Level In 48% (059)', i18n: { vi: 'Level In (059): Cấp nước 48% chuẩn bị rửa nóng 80°C lần 1', bn: 'Level In: ১ম ৮০°C রিন্সের জন্য ৪৮% পানি', ko: 'Level In: 1차 80°C 수세용 48% 급수' } },
      { code: '741', icon: 'heat', focusId: 'main-kier', param: '80°C · Hold 10m -> HTD', i18n: { vi: 'Temp 80°C (060) → HT Drain (061): Rửa nóng 80°C (10 phút) & xả nóng', bn: '৮০°C (১০ মি.) → HT ড্রেন (০৬১)', ko: '80°C(10분) → 고온 배수(061)' } }
    ]
  },
  'w-063': {
    icon: 'heat',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'Level In 48% (062)', i18n: { vi: 'Level In (062): Cấp nước 48% cho rửa nóng 80°C lần 2', bn: 'Level In: ২য় ৮০°C রিন্সের পানি', ko: 'Level In: 2차 80°C 수세 급수' } },
      { code: '741', icon: 'heat', focusId: 'flow-reverser', param: '80°C · Hold 10m -> HTD', i18n: { vi: 'Temp 80°C (063) → HT Drain (064): Rửa nóng 80°C (10 phút) & xả nóng', bn: '৮০°C (১০ মি.) → HT ড্রেন (০৬৪)', ko: '80°C(10분) → 고온 배수(064)' } }
    ]
  },
  'w-066': {
    icon: 'ht-drain',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'reserve-tank', param: 'Level In 48% (065)', i18n: { vi: 'Level In (065): Cấp nước 48% cho rửa nóng 80°C lần 3', bn: 'Level In: ৩য় ৮০°C রিন্সের পানি', ko: 'Level In: 3차 80°C 수세 급수' } },
      { code: '741', icon: 'ht-drain', focusId: 'lint-drain', param: '80°C · Hold 10m -> HTD', i18n: { vi: 'Temp 80°C (066) → HT Drain (067): Hoàn tất 3 lần rửa nóng 80°C', bn: '৮০°C (১০ মি.) → শেষ HT ড্রেন (০৬৭)', ko: '80°C(10분) → 3차 고온 배수(067) 완료' } }
    ]
  },
  'w-069': {
    icon: 'rinse',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'valve-manifold', param: 'Cool Water 48% (068)', i18n: { vi: 'Level In (068): Cấp nước lạnh 48% hạ nhiệt độ mẻ sợi', bn: 'Level In: ঠান্ডা পানি ৪৮% ভর্তি', ko: 'Level In: 냉각용 냉수 48% 급수' } },
      { code: '744', icon: 'runtime', focusId: 'main-kier', param: 'Hold 10m -> Drain 070', i18n: { vi: 'Runtime (069) → Drain (070): Chạy giặt lạnh lần 1 (10 phút) & xả đáy', bn: '১০ মি. ঠান্ডা ওয়াশ → ড্রেন (০৭০)', ko: '1차 냉수 수세 10분 → 배수(070)' } }
    ]
  },
  'w-072': {
    icon: 'rinse',
    subSteps: [
      { code: '703', icon: 'pt-fill', focusId: 'valve-manifold', param: 'Cool Water 48% (071)', i18n: { vi: 'Level In (071): Cấp nước lạnh 48% cho lần giặt cuối', bn: 'Level In: শেষ ঠান্ডা ওয়াশের পানি', ko: 'Level In: 최종 냉수 48% 급수' } },
      { code: '756', icon: 'rinse', focusId: 'service-tank', param: 'DT1 Rinse · 3 Times', i18n: { vi: 'DT1 Rinse (072): Tự động tráng rửa sạch bồn DT1 3 lần song song', bn: 'DT1 Rinse: একই সাথে DT1 ৩ বার পরিষ্কার', ko: 'DT1 Rinse: 최종 수세와 동시에 DT1 3회 자동 세척' } },
      { code: '731', icon: 'drain', focusId: 'lint-drain', param: 'Final Drain (073)', i18n: { vi: 'Drain (073): Xả cạn hoàn toàn nước trong nồi về 0%', bn: 'Drain: সম্পূর্ণ পানি খালি (০%)', ko: 'Drain: 최종 완전 배수 (0%)' } }
    ]
  },
  'w-074': {
    icon: 'end',
    subSteps: [
      { code: '002', icon: 'end', focusId: 'control-cabinet', param: 'Program End · 0.0 bar', i18n: { vi: 'Program End (074): Tủ FC30EX báo hoàn thành & đèn SAFE TO OPEN', bn: 'Program End: FC30EX সমাপ্ত ও SAFE TO OPEN', ko: 'Program End: FC30EX 완료 및 SAFE TO OPEN 표시' } },
      { code: 'UNL', icon: 'ready', focusId: 'yarn-carrier', param: 'Open Lid -> Hoist 316 Cones', i18n: { vi: 'Mở nắp nồi khóa nhanh & cẩu giá 316 ống sợi BLACK 81-1-519 ra ngoài!', bn: 'ঢাকনা খুলে ক্রেন দিয়ে ৩১৬ কোন BLACK সুতা বের করুন!', ko: '도어 개방 후 크레인으로 316 콘 BLACK 원사 인출!' } }
    ]
  }
};
