// Complete FONG'S F401 Procedure 9999 + Recipe (Batch 26104808) dataset
// Sources: D:\AI\education 3d\fong's 401.pdf & recipe.jpg
// 3 Sub-Processes:
//   1. bleaching -> 1602 [OLD][TADS] Yarn Bleaching (Steps 001–024, Prep 1–5, Peak 104°C)
//   2. dyeing    -> 1336 Old<Liquid>-Yarn Dyeing 60min [Salt 1st] (Steps 025–047 + Mandatory SOP-30m P7 Loop, Prep 6–11, 60°C)
//   3. washing   -> 0876 (Y600)[FIX] Yarn Soap D/D [Salt 1st] (Steps 048–074, Prep 12–13, 90°C -> 80°C -> Cold -> End)

export const F401_BATCH_META = {
  machine: "F401 · FONG'S ALLWIN-130 (400 KG)",
  procedure: '9999',
  batchNo: '26104808',
  colorCode: '81-1-519',
  colorName: 'BLACK',
  weightKg: '395.0 kg (316 CONE)',
  liquorL: '2,243.6 L (LLR 5.68)'
};

export const PROCESS_UI = {
  vi: {
    modeStruct: 'Cấu tạo',
    modeProcess: 'Quy trình F401',
    tabs: {
      bleaching: '① Nấu tẩy (001–024)',
      dyeing: '② Nhuộm (025–047)',
      washing: '③ Giặt (048–074)'
    },
    graphTitles: {
      bleaching: 'Biểu đồ Nhiệt độ · ① Nấu tẩy (1602 Yarn Bleaching · Bước 001 → 024 · Đỉnh 104°C)',
      dyeing: 'Biểu đồ Nhiệt độ · ② Nhuộm (1336 Salt 1st · Bước 025 → 047 · BLACK 81-1-519)',
      washing: 'Biểu đồ Nhiệt độ · ③ Giặt (0876 Yarn Soap D/D · Bước 048 → 074 · 90°C → 80°C → Lạnh)'
    },
    playBtn: 'Tự chạy',
    pauseBtn: 'Tạm dừng',
    screenLabel: 'Màn hình máy FC30EX',
    taskLabel: 'Công nhân cần làm gì?',
    recipeLabel: 'Hóa chất Recipe bước này',
    noChem: 'Bước này không gọi hóa chất mới.',
    tankPT: 'Bồn PT (Tank 1 — Chuẩn bị/Dự trữ)',
    tankDT1: 'Bồn DT1 (Tank 2 — Hóa chất/Châm)',
    tankKier: 'Nồi chính (Main Kier)',
    tankSample: 'Nắp nồi chính (Lấy mẫu)',
    tankDrain: 'Van xả đáy / Xả nóng',
    stationBadge: {
      MAN: 'MAN · ĐỔ TAY THỦ CÔNG',
      'MPS-L': 'MPS-L · Bơm lỏng tự động',
      TADS: 'TADS · Cấp muối/soda tự động',
      TADC: 'MAN (TADC ngưng → ĐỔ TAY)',
      ALERT: 'DỪNG BÁO CÔNG NHÂN',
      AUTO: 'Tự động PLC'
    },
    legendMan: 'MAN (Đổ tay)',
    legendAuto: 'Tự động (PT/DT1)',
    legendAlert: 'Sample / pH',
    legendSop: 'SOP Lặp bắt buộc',
    sopTag: 'SOP BẮT BUỘC NHÀ MÁY (NGOÀI PLC GỐC)',
    btnLoopRepeat: '🔁 Không đều màu → Lặp P7 (+30 phút)',
    btnLoopPass: '✅ Đã đều màu → Cho Soda vào',
    loopNotice: '🔁 Đang chạy LẶP LẠI bước P7 (Muối + Màu) thêm 30 phút! Sau 30 phút xả áp kiểm tra lại cone trước khi cho Soda.'
  },
  bn: {
    modeStruct: 'মেশিন অংশ',
    modeProcess: 'প্রসেস F401',
    tabs: {
      bleaching: '① ব্লিচিং (০০১–০২৪)',
      dyeing: '② ডাইং (০২৫–০৪৭)',
      washing: '③ ওয়াশিং (০৪৮–০৭৪)'
    },
    graphTitles: {
      bleaching: 'তাপমাত্রা চার্ট · ① ব্লিচিং (1602 Yarn Bleaching · ০০১ → ০২৪ · সর্বোচ্চ ১০৪°C)',
      dyeing: 'তাপমাত্রা চার্ট · ② ডাইং (1336 Salt 1st · ০২৫ → ০৪৭ · BLACK 81-1-519)',
      washing: 'তাপমাত্রা চার্ট · ③ ওয়াশিং (0876 Yarn Soap · ০৪৮ → ০৭৪ · ৯০°C → ৮০°C → ঠান্ডা)'
    },
    playBtn: 'অটো প্লে',
    pauseBtn: 'বিরতি',
    screenLabel: 'FC30EX মেশিন স্ক্রিন',
    taskLabel: 'অপারেটরের করণীয় কী?',
    recipeLabel: 'এই ধাপের রেসিপি কেমিক্যাল',
    noChem: 'এই ধাপে কোনো নতুন কেমিক্যাল নেই।',
    tankPT: 'PT ট্যাংক (Tank 1 — রিজার্ভ/সাপ্লাই)',
    tankDT1: 'DT1 ট্যাংক (Tank 2 — ডোজিং ট্যাংক)',
    tankKier: 'মেইন কিয়ার',
    tankSample: 'মেইন কিয়ার (স্যাম্পল)',
    tankDrain: 'ড্রেন / HT ড্রেন ভালভ',
    stationBadge: {
      MAN: 'MAN · হাতে ওজন করে দিন',
      'MPS-L': 'MPS-L · অটো লিকুইড পাম্প',
      TADS: 'TADS · অটো লবণ/সোডা',
      TADC: 'MAN (TADC বন্ধ — হাতে দিন)',
      ALERT: 'অপারেটর অ্যালার্ট',
      AUTO: 'অটো PLC'
    },
    legendMan: 'MAN (হাতে দিন)',
    legendAuto: 'অটো (PT/DT1)',
    legendAlert: 'স্যাম্পল / pH',
    legendSop: 'বাধ্যতামূলক SOP লুপ',
    sopTag: 'ফ্যাক্টরির বাধ্যতামূলক SOP (PLC-এর বাইরে)',
    btnLoopRepeat: '🔁 রঙ সমান নয় → P7 আবার চালান (+৩০ মি.)',
    btnLoopPass: '✅ রঙ সমান হয়েছে → সোডা দিন',
    loopNotice: '🔁 P7 ধাপ (লবণ + রঙ) আরও ৩০ মিনিট পুনরায় চলছে! ৩০ মিনিট পর প্রেশার নামিয়ে আবার কোন চেক করুন।'
  },
  ko: {
    modeStruct: '설비 구조',
    modeProcess: 'F401 공정',
    tabs: {
      bleaching: '① 정련/표백 (001–024)',
      dyeing: '② 염색 (025–047)',
      washing: '③ 수세 (048–074)'
    },
    graphTitles: {
      bleaching: '온도 프로파일 · ① 정련/표백 (1602 Bleaching · 001 → 024 · 최고 104°C)',
      dyeing: '온도 프로파일 · ② 염색 (1336 Salt 1st · 025 → 047 · BLACK 81-1-519)',
      washing: '온도 프로파일 · ③ 수세 (0876 Yarn Soap · 048 → 074 · 90°C → 80°C → 냉수)'
    },
    playBtn: '자동 재생',
    pauseBtn: '일시 정지',
    screenLabel: 'FC30EX 제어 화면 코드',
    taskLabel: '작업자 수행 사항',
    recipeLabel: '해당 스텝 레시피 약품',
    noChem: '이 스텝에는 신규 약품 투입이 없습니다.',
    tankPT: 'PT 탱크 (Tank 1 — 예열/급수조)',
    tankDT1: 'DT1 탱크 (Tank 2 — 조제/도징조)',
    tankKier: '메인 염색조 (Kier)',
    tankSample: '본체 도어 (샘플 채취)',
    tankDrain: '배수 / 고온배수 밸브',
    stationBadge: {
      MAN: 'MAN · 수동 계량/투입',
      'MPS-L': 'MPS-L · 액상 자동 공급',
      TADS: 'TADS · 망초/소다 자동',
      TADC: 'MAN (TADC 미사용 — 수동 투입)',
      ALERT: '작업자 확인 정지',
      AUTO: 'PLC 자동 운전'
    },
    legendMan: 'MAN (수동)',
    legendAuto: '자동 (PT/DT1)',
    legendAlert: '샘플 / pH',
    legendSop: '필수 SOP 반복',
    sopTag: '공장 필수 SOP (기본 PLC 프로그램 외)',
    btnLoopRepeat: '🔁 이염/불균일 → P7 30분 재운전',
    btnLoopPass: '✅ 균염 합격 → 소다 투입 진행',
    loopNotice: '🔁 균염 확보를 위해 P7(망초+염료) 단계를 30분 추가 재운전 중입니다! 완료 후 감압하여 콘을 재확인하세요.'
  }
};

export const F401_PROCESSES = {
  // =========================================================================
  // SUB-PROCESS 1: BLEACHING (1602 [OLD][TADS] Yarn Bleaching · Steps 001-024)
  // =========================================================================
  bleaching: {
    id: 'bleaching',
    tempMin: 15,
    tempMax: 118,
    gridTemps: [25, 60, 104],
    steps: [
      {
        id: 'b-002',
        step: '001–002',
        cmdCode: '001: Start → 701: Fill 75%',
        temp: 25,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'io',
          focusId: 'main-kier',
          xray: true,
          yarnColor: '#e5d8c0',
          liquorColor: '#bae6fd',
          hmiLine: '002 · Fill Cold 75%'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Khởi động & Cấp nước lạnh 75% (Thấm ướt sợi mộc)',
            operatorTask: 'Kiểm tra nắp nồi đã khóa kín, van nước/khí nén đã mở. Bấm START để máy cấp nước lạnh 75% và xả khí 1 phút (chờ tín hiệu DT1/PT sẵn sàng).',
            machineNote: 'Cool water 75% · Material venting 1.0 min · Sợi mộc chưa tẩy'
          },
          bn: {
            title: 'প্রোগ্রাম শুরু ও ৭৫% ঠান্ডা পানি ভর্তি',
            operatorTask: 'ঢাকনা ঠিকমতো লক আছে এবং পানি/এয়ার লাইন খোলা আছে কিনা নিশ্চিত করে START চাপুন। মেশিন ৭৫% ঠান্ডা পানি নেবে ও ১ মিনিট এয়ার ভেন্ট করবে।',
            machineNote: '৭৫% ঠান্ডা পানি · ভেন্টিং ১ মিনিট · কাঁচা সুতা'
          },
          ko: {
            title: '프로그램 시작 및 냉수 75% 급수 (생사 침적)',
            operatorTask: '도어 잠금 및 용수/공압 밸브 개방을 확인 후 START를 누르세요. 냉수 75% 급수 및 1분 배기가 진행됩니다.',
            machineNote: '냉수 75% · 1분 배기 · 표백 전 생사 상태'
          }
        }
      },
      {
        id: 'b-005',
        step: '003–005',
        cmdCode: '753: DT1 Injection [Prep 1 — MAN]',
        temp: 25,
        tank: 'DT1',
        prepNo: 1,
        markerType: 'man',
        sceneAction: {
          mode: 'dosing',
          focusId: 'service-tank',
          xray: true,
          yarnColor: '#e5d8c0',
          liquorColor: '#cbd5e1',
          hmiLine: '005 · DT1 Inj [Prep 1 MAN]'
        },
        chemicals: [
          { prep: 1, station: 'MAN', name: 'PERENIN AS (Chất thấm / Chống bọt)', relAmount: '0.35 g/l', actAmount: '785.3 g' }
        ],
        i18n: {
          vi: {
            title: 'Đổ tay chất thấm PERENIN AS vào DT1 [Prep 1 — MAN]',
            operatorTask: '⚠️ CÂN & ĐỔ TAY 785.3 g PERENIN AS (MAN) vào bồn DT1 (Tank 2). Xác nhận ReadyDT1 để bơm vào nồi và tráng DT1 3 lần. Đồng thời hệ thống gọi sẵn Prep 2 vào PT (Tank 1).',
            machineNote: 'Trạm MAN · Bồn DT1 (Tank 2) · Tráng 3 lần · Bơm I→O 95%'
          },
          bn: {
            title: 'DT1 ট্যাংকে হাতে PERENIN AS দিন [Prep 1 — MAN]',
            operatorTask: '⚠️ হাতে ৭৮৫.৩ গ্রাম PERENIN AS (MAN) ওজন করে DT1 ট্যাংকে (Tank 2) ঢালুন এবং ReadyDT1 কনফার্ম করুন (৩ বার রিন্স)। পাশাপাশি PT ট্যাংকে Prep 2 কল হবে।',
            machineNote: 'MAN (হাতে দিন) · DT1 ট্যাংক · ৩ বার রিন্স'
          },
          ko: {
            title: '침투제 PERENIN AS 수동 투입 [Prep 1 — MAN]',
            operatorTask: '⚠️ PERENIN AS 785.3 g(MAN)을 직접 계량해 DT1(Tank 2)에 투입하고 ReadyDT1을 확인하세요 (3회 린스). 동시에 PT 탱크에 Prep 2가 호출됩니다.',
            machineNote: 'MAN 수동 투입 · DT1 탱크 · 3회 린스'
          }
        }
      },
      {
        id: 'b-007',
        step: '006–007',
        cmdCode: '744: Runtime (15m) → 731: Drain',
        temp: 25,
        tank: 'DRAIN',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'airplus',
          focusId: 'lint-drain',
          xray: true,
          yarnColor: '#e2d9c8',
          liquorColor: '#cbd5e1',
          hmiLine: '007 · Run 15m -> Drain'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Chạy thấm ướt 15 phút & Xả đáy (Gọi sẵn Prep 3 ở DT1)',
            operatorTask: 'Chạy tuần hoàn 15 phút (áp 2 bar, bơm I→O 95%) để làm sạch tạp chất sơ bộ và thấm đều ống sợi, sau đó xả đáy. Hệ thống tự gọi sẵn H2O2 (Prep 3) vào DT1.',
            machineNote: 'Keep 2 Bar · Hold 15m → Drain 1 · Gọi Prep 3 (DT1)'
          },
          bn: {
            title: '১৫ মিনিট প্রি-ওয়াশ ও ড্রেন (DT1-এ Prep 3 প্রস্তুত)',
            operatorTask: '১৫ মিনিট সার্কুলেট (২ bar চাপ) করে ময়লা ও বাতাস বের করে ড্রেন করা হবে। পাশাপাশি DT1 ট্যাংকে H2O2 (Prep 3) প্রস্তুত হবে।',
            machineNote: '১৫ মিনিট রান → ড্রেন · Prep 3 কল'
          },
          ko: {
            title: '15분 전처리 침적 후 배수 (DT1에 Prep 3 준비)',
            operatorTask: '15분간 순환(2 bar, I→O 95%)하여 원사를 충분히 적신 뒤 배수합니다. 동시에 DT1에 과산화수소(Prep 3)가 자동 준비됩니다.',
            machineNote: '2 Bar · 15분 운전 → 배수 · Prep 3 호출'
          }
        }
      },
      {
        id: 'b-008',
        step: '008',
        cmdCode: '703: Level In (PT) [Prep 2 — MPS-L]',
        temp: 25,
        tank: 'PT',
        prepNo: 2,
        markerType: 'auto',
        sceneAction: {
          mode: 'pt-fill',
          focusId: 'reserve-tank',
          xray: true,
          yarnColor: '#e2d9c8',
          liquorColor: '#e0f2fe',
          hmiLine: '008 · Level In PT [Prep 2]'
        },
        chemicals: [
          { prep: 2, station: 'MPS-L', name: 'CERAFIL - BRF (Chất ổn định tẩy)', relAmount: '2.20 g/l', actAmount: '4,935.9 g' },
          { prep: 2, station: 'MPS-L', name: 'NAOH (45%) — Xút lỏng', relAmount: '4.40 g/l', actAmount: '9,871.8 g' }
        ],
        i18n: {
          vi: {
            title: 'Cấp Xút (NaOH 45%) & Chất ổn định từ bồn PT [Prep 2]',
            operatorTask: 'Hệ thống MPS-L tự bơm 4,935.9 g CERAFIL-BRF và 9,871.8 g NAOH 45% vào bồn PT (Tank 1) rồi đẩy nhanh vào nồi (mực 48%, tráng PT 3 lần). Công nhân kiểm tra đèn ReadyPT.',
            machineNote: 'MPS-L tự động · Bồn PT (Tank 1) · Level 48% · Tráng 3 lần'
          },
          bn: {
            title: 'PT ট্যাংক থেকে কস্টিক (NaOH 45%) ও স্টেবিলাইজার [Prep 2]',
            operatorTask: 'MPS-L অটোমেটিক PT ট্যাংকে CERAFIL-BRF (৪,৯৩৫.৯ গ্রাম) ও NaOH ৪৫% (৯,৮৭১.৮ গ্রাম) দিয়ে কিয়ারে পাঠাবে (৪৮%, ৩ বার রিন্স)। শুধু ReadyPT চেক করুন।',
            machineNote: 'MPS-L অটো · PT ট্যাংক · লেভেল ৪৮% · ৩ বার রিন্স'
          },
          ko: {
            title: 'PT 탱크에서 가성소다(NaOH 45%) 및 안정제 급수 [Prep 2]',
            operatorTask: 'MPS-L이 CERAFIL-BRF 4,935.9 g과 NaOH 45% 9,871.8 g을 PT 탱크(Tank 1)에서 자동 급수(수위 48%, 3회 린스)합니다. ReadyPT 상태를 확인하세요.',
            machineNote: 'MPS-L 자동 · PT 탱크 · 수위 48% · 3회 린스'
          }
        }
      },
      {
        id: 'b-009',
        step: '009',
        cmdCode: '741: Temp Control 60°C (1m)',
        temp: 60,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'heat-exchanger',
          xray: true,
          yarnColor: '#ebe4d6',
          liquorColor: '#e0f2fe',
          hmiLine: '009 · Heat to 60°C (1m)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Gia nhiệt lên 60°C chuẩn bị châm Oxy già (H2O2)',
            operatorTask: 'Bộ trao đổi nhiệt nâng nhiệt độ nồi lên 60°C (giữ 1 phút, áp 2 bar) để tạo nhiệt độ tối ưu trước khi châm Oxy già H2O2.',
            machineNote: 'Keep 2 Bar · 60°C · Hold 1.0 min'
          },
          bn: {
            title: 'হাইড্রোজেন পারঅক্সাইড (H2O2) দেওয়ার আগে ৬০°C গরম',
            operatorTask: 'H2O2 ইনজেকশনের আগে হিট এক্সচেঞ্জার কিয়ারকে ৬০°C-এ তুলবে (১ মিনিট হোল্ড, ২ bar চাপ)।',
            machineNote: '২ bar চাপ · ৬০°C · ১ মিনিট'
          },
          ko: {
            title: '과산화수소 투입 전 60°C 승온 (1분 유지)',
            operatorTask: '과산화수소(H2O2) 투입에 적합한 60°C까지 자동 승온(2 bar, 1분 유지)합니다.',
            machineNote: '2 Bar · 60°C · 1분 유지'
          }
        }
      },
      {
        id: 'b-010',
        step: '010',
        cmdCode: '753: DT1 Injection [Prep 3 — MPS-L]',
        temp: 60,
        tank: 'DT1',
        prepNo: 3,
        markerType: 'auto',
        sceneAction: {
          mode: 'dosing',
          focusId: 'dosing-pump',
          xray: true,
          yarnColor: '#f1f5f9',
          liquorColor: '#e0f2fe',
          hmiLine: '010 · H2O2 35% Inj [Prep 3]'
        },
        chemicals: [
          { prep: 3, station: 'MPS-L', name: 'H2O2 (35%) — Oxy già tẩy trắng', relAmount: '3.30 g/l', actAmount: '7,403.9 g' }
        ],
        i18n: {
          vi: {
            title: 'Châm Oxy già H2O2 (35%) từ bồn DT1 [Prep 3 — MPS-L]',
            operatorTask: 'MPS-L tự bơm 7,403.9 g H2O2 (35%) vào bồn DT1 (Tank 2) và bơm châm vào nồi ở 60°C (tráng 1 lần). Công nhân kiểm tra đèn ReadyDT1 và không đứng sát nắp bồn hóa chất.',
            machineNote: 'MPS-L tự động · Bồn DT1 · Tráng 1 lần · Nhiệt 60°C'
          },
          bn: {
            title: 'DT1 থেকে H2O2 (৩৫%) ব্লিচিং ইনজেকশন [Prep 3 — MPS-L]',
            operatorTask: 'MPS-L অটো ৭,৪০৩.৯ গ্রাম H2O2 (৩৫%) DT1 থেকে কিয়ারে ইনজেক্ট করবে (১ বার রিন্স)। কেমিক্যাল ট্যাংক থেকে নিরাপদ দূরত্ব রাখুন।',
            machineNote: 'MPS-L অটো · DT1 ট্যাংক · ১ বার রিন্স'
          },
          ko: {
            title: 'DT1 과산화수소 H2O2(35%) 투입 [Prep 3 — MPS-L]',
            operatorTask: 'MPS-L이 과산화수소(35%) 7,403.9 g을 DT1에서 60°C 본체로 자동 주입(1회 린스)합니다. ReadyDT1을 확인하고 탱크 주변 안전에 유의하세요.',
            machineNote: 'MPS-L 자동 · DT1 탱크 · 1회 린스'
          }
        }
      },
      {
        id: 'b-012',
        step: '011–012',
        cmdCode: '741: Temp 104°C (2.4°C/m · Hold 30m)',
        temp: 104,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'main-kier',
          xray: true,
          yarnColor: '#f8fafc',
          liquorColor: '#f0f9ff',
          hmiLine: '012 · Bleaching 104°C (30m)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Nấu tẩy cao áp ở 104°C trong 30 phút (Tốc độ 2.4°C/phút)',
            operatorTask: 'Giai đoạn nấu tẩy chính ở 104°C (áp 2 bar, bơm I→O 95%, giữ 30 phút). Sợi cotton được tẩy trắng sạch tạp chất & sáp. Trong lúc giữ nhiệt, máy tự gọi sẵn Prep 4 (PT) và Prep 5 (DT1).',
            machineNote: 'Gradient 2.4°C/min → 104°C · Hold 30.0 min · Áp 2 bar'
          },
          bn: {
            title: '১০৪°C-এ ৩০ মিনিট মেইন ব্লিচিং (২.৪°C/মিনিট)',
            operatorTask: 'মেইন স্কাওয়ারিং ও ব্লিচিং ধাপ (১০৪°C, ৩০ মিনিট, ২ bar চাপ)। সুতা সম্পূর্ণ সাদা হবে। এই সময়েই PT-তে Prep 4 এবং DT1-এ Prep 5 প্রস্তুত হতে থাকবে।',
            machineNote: '২.৪°C/মি. → ১০৪°C · ৩০ মিনিট হোল্ড · ২ bar'
          },
          ko: {
            title: '104°C 30분 본 정련/표백 (승온 2.4°C/분)',
            operatorTask: '104°C 고온 정련/표백 본 공정(2.4°C/분 승온, 30분 유지, 2 bar)으로 면사의 불순물을 제거하고 백도를 확보합니다. 동시에 PT(Prep 4)와 DT1(Prep 5)가 준비됩니다.',
            machineNote: '승온 2.4°C/분 → 104°C · 30분 유지 · 2 Bar'
          }
        }
      },
      {
        id: 'b-013',
        step: '013',
        cmdCode: '732: High Temp. Drain',
        temp: 95,
        tank: 'DRAIN',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'airplus',
          focusId: 'lint-drain',
          xray: true,
          yarnColor: '#f8fafc',
          liquorColor: '#cbd5e1',
          hmiLine: '013 · HIGH TEMP DRAIN!'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Xả nóng cao áp (High Temp. Drain)',
            operatorTask: 'Máy mở van xả nóng (HT_DrnVa_1) xả bỏ toàn bộ nước nấu tẩy kiềm nóng ở nhiệt độ cao để loại bỏ sạch sáp bông. ⚠️ Tuyệt đối tránh xa khu vực mương xả hơi nóng!',
            machineNote: '732: High Temp. Drain · Waiting 1.0 min'
          },
          bn: {
            title: 'হাই-টেম্পারেচার হট ড্রেন (HT Drain)',
            operatorTask: 'উচ্চ তাপমাত্রায় ময়লা ও কস্টিক পানি সরাসরি HT ড্রেন ভালভ দিয়ে বের করে দেওয়া হবে। ⚠️ গরম ড্রেন লাইনের কাছ থেকে দূরে থাকুন!',
            machineNote: '732: High Temp. Drain · ১ মিনিট'
          },
          ko: {
            title: '고온 배수 (High Temp. Drain)',
            operatorTask: '고온 상태의 정련 폐액을 고온 배수 밸브(HT_DrnVa_1)로 즉시 배출하여 불순물 재부착을 막습니다. ⚠️ 고온 배수구 주변 화상 주의!',
            machineNote: '732: High Temp. Drain · 대기 1분'
          }
        }
      },
      {
        id: 'b-016',
        step: '014–017',
        cmdCode: '701: Fill 88% (15m) → 823: Sample → Drain',
        temp: 35,
        tank: 'SAMPLE',
        prepNo: null,
        markerType: 'alert',
        sceneAction: {
          mode: 'sample',
          focusId: 'kier-lid',
          xray: false,
          yarnColor: '#f8fafc',
          liquorColor: '#e0f2fe',
          hmiLine: '016 · 823: BLEACH SAMPLE'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Rửa nước lạnh 88% (15 phút) & Kiểm tra mẫu trắng [823: Sample]',
            operatorTask: '🔔 Cấp nước lạnh 88% rửa 15 phút rồi còi báo Sample (1 phút). Công nhân kiểm tra độ trắng/độ sạch sợi tẩy trước khi máy xả đáy (017) sang bước trung hòa Axit.',
            machineNote: 'Fill 88% · Runtime 15m → 823: Sample → Drain'
          },
          bn: {
            title: '৮৮% ঠান্ডা পানিতে ধোয়া (১৫ মি.) ও স্যাম্পল চেক [823]',
            operatorTask: '🔔 ৮৮% ঠান্ডা পানিতে ১৫ মিনিট ধোয়ার পর স্যাম্পল অ্যালার্ট দেবে। সাদা হওয়ার মান চেক করে কনফার্ম করলে ড্রেন (০১৭) হয়ে অ্যাসিড ধাপে যাবে।',
            machineNote: '৮৮% পানি · ১৫ মি. → স্যাম্পল → ড্রেন'
          },
          ko: {
            title: '냉수 88% 수세(15분) 및 표백 샘플 확인 [823: Sample]',
            operatorTask: '🔔 냉수 88%로 15분 수세 후 샘플 알림이 울립니다. 표백 백도 상태를 확인한 뒤 배수(017) 및 산 중화 단계로 진행합니다.',
            machineNote: '88% 급수 · 15분 수세 → 823 Sample → 배수'
          }
        }
      },
      {
        id: 'b-018',
        step: '018–019',
        cmdCode: '703: Level In (PT) [Prep 4 — MPS-L]',
        temp: 30,
        tank: 'PT',
        prepNo: 4,
        markerType: 'auto',
        sceneAction: {
          mode: 'pt-fill',
          focusId: 'reserve-tank',
          xray: true,
          yarnColor: '#ffffff',
          liquorColor: '#e0f2fe',
          hmiLine: '018 · Acid PT [Prep 4]'
        },
        chemicals: [
          { prep: 4, station: 'MPS-L', name: 'CH3COOH (99%) [Acetic Acid — Axit axetic]', relAmount: '1.00 g/l', actAmount: '2,243.6 g' }
        ],
        i18n: {
          vi: {
            title: 'Trung hòa kiềm bằng Axit từ PT [Prep 4 — MPS-L]',
            operatorTask: 'MPS-L tự cấp 2,243.6 g Axit axetic (CH3COOH 99%) từ bồn PT (Tank 1) vào nồi (mực 88%, tráng 1 lần) và chạy trung hòa kiềm dư trong 10 phút.',
            machineNote: 'MPS-L tự động · Bồn PT (Tank 1) · Level 88% · Chạy 10 phút'
          },
          bn: {
            title: 'PT ট্যাংক থেকে অ্যাসিড দিয়ে ক্ষার নিষ্ক্রিয় [Prep 4]',
            operatorTask: 'MPS-L অটো ২,২৪৩.৬ গ্রাম অ্যাসিটিক অ্যাসিড PT ট্যাংক থেকে কিয়ারে (৮৮%) দিয়ে ১০ মিনিট ক্ষার নিউট্রালাইজ করবে।',
            machineNote: 'MPS-L অটো · PT ট্যাংক · ৮৮% · ১০ মিনিট'
          },
          ko: {
            title: 'PT 탱크 초산 투입 및 알칼리 중화 [Prep 4 — MPS-L]',
            operatorTask: 'MPS-L이 초산(CH3COOH 99%) 2,243.6 g을 PT 탱크에서 자동 급수(수위 88%)하여 10분간 잔류 알칼리를 중화합니다.',
            machineNote: 'MPS-L 자동 · PT 탱크 · 수위 88% · 10분 운전'
          }
        }
      },
      {
        id: 'b-020',
        step: '020–021',
        cmdCode: '753: DT1 Injection [Prep 5 — Catalase]',
        temp: 30,
        tank: 'DT1',
        prepNo: 5,
        markerType: 'auto',
        sceneAction: {
          mode: 'dosing',
          focusId: 'dosing-pump',
          xray: true,
          yarnColor: '#ffffff',
          liquorColor: '#e0f2fe',
          hmiLine: '020 · Catalase [Prep 5]'
        },
        chemicals: [
          { prep: 5, station: 'MPS-L', name: 'UTA-658 [Catalase — Men khử H2O2 dư]', relAmount: '0.80 g/l', actAmount: '1,794.9 g' }
        ],
        i18n: {
          vi: {
            title: 'Châm men khử Oxy già dư Catalase từ DT1 [Prep 5 — MPS-L]',
            operatorTask: 'MPS-L tự châm 1,794.9 g UTA-658 (Catalase) từ bồn DT1 (tráng 3 lần) và chạy 10 phút để phân hủy sạch 100% H2O2 dư (nếu còn H2O2 sẽ làm hỏng/phai màu nhuộm!).',
            machineNote: 'MPS-L tự động · Bồn DT1 · Tráng 3 lần · Chạy 10 phút'
          },
          bn: {
            title: 'DT1 থেকে Catalase দিয়ে অবশিষ্ট H2O2 ধ্বংস [Prep 5]',
            operatorTask: 'MPS-L অটো ১,৭৯৪.৯ গ্রাম UTA-658 (Catalase) DT1 থেকে দিয়ে ১০ মিনিট চালাবে যেন কোনো H2O2 অবশিষ্ট না থাকে (থাকলে ডাইংয়ের রঙ নষ্ট হবে!)।',
            machineNote: 'MPS-L অটো · DT1 ট্যাংক · ৩ বার রিন্স · ১০ মিনিট'
          },
          ko: {
            title: 'DT1 효소(Catalase) 투입 — 잔류 과산화수소 제거 [Prep 5]',
            operatorTask: 'MPS-L이 UTA-658(Catalase) 1,794.9 g을 DT1에서 투입(3회 린스) 후 10분간 운전하여 잔류 H2O2를 100% 분해합니다 (잔류 시 염색 색차 원인!).',
            machineNote: 'MPS-L 자동 · DT1 탱크 · 3회 린스 · 10분 운전'
          }
        }
      },
      {
        id: 'b-024',
        step: '022–024',
        cmdCode: '124: Colour → Drain → 127: Check pH',
        temp: 25,
        tank: 'SAMPLE',
        prepNo: null,
        markerType: 'alert',
        sceneAction: {
          mode: 'sample',
          focusId: 'kier-lid',
          xray: false,
          yarnColor: '#ffffff',
          liquorColor: '#e0f2fe',
          hmiLine: '024 · 127: CHECK pH & H2O2!'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'BẮT BUỘC: Xả đáy & Đo pH + Test sạch H2O2 [127: Check pH]',
            operatorTask: '🔔 MÁY DỪNG BÁO ĐO pH (Bước 024)! Công nhân lấy nước mẫu đo giấy quỳ pH (đạt trung tính ~6.5–7.0) và test que thử H2O2 = 0. Đạt chuẩn mới bấm xác nhận chuyển sang Quy trình ② Nhuộm!',
            machineNote: '127: Check pH · Gọi sẵn Muối (Prep 6) ở PT · Chuẩn bị vào ② Nhuộm'
          },
          bn: {
            title: 'বাধ্যতামূলক: ড্রেন ও pH + H2O2 টেস্ট [127: Check pH]',
            operatorTask: '🔔 মেশিন pH চেক অ্যালার্ট দেবে! অপারেটরকে pH (৬.৫–৭.০) এবং H2O2 = ০ টেস্ট করতে হবে। ওকে হলে তবেই ② ডাইং প্রসেসে ঢুকবে!',
            machineNote: '127: Check pH · PT-তে Prep 6 প্রস্তুত · ② ডাইং শুরু'
          },
          ko: {
            title: '필수 점검: 배수 후 pH 및 잔류 H2O2 테스트 [127: Check pH]',
            operatorTask: '🔔 pH 확인 정지(스텝 024)! 작업자는 샘플 용액의 pH(중성 6.5~7.0) 및 과산화수소 잔류(0 ppm)를 시험지로 확인 후 합격 시 ② 염색 공정으로 전환하세요!',
            machineNote: '127: Check pH · PT에 망초(Prep 6) 대기 · ② 염색 전환'
          }
        }
      }
    ]
  },

  // =========================================================================
  // SUB-PROCESS 2: DYEING (1336 Old<Liquid>-Yarn Dyeing 60min [Salt 1st])
  // =========================================================================
  dyeing: {
    id: 'dyeing',
    tempMin: 15,
    tempMax: 78,
    gridTemps: [25, 45, 60],
    steps: [
      {
        id: 'step-025',
        step: '025',
        cmdCode: '703: Level In (PT)',
        temp: 25,
        tank: 'PT',
        prepNo: 6,
        markerType: 'auto',
        sceneAction: {
          mode: 'pt-fill',
          focusId: 'reserve-tank',
          xray: true,
          yarnColor: '#f1f5f9',
          liquorColor: '#bae6fd',
          hmiLine: '025 · Level In (PT) [Prep 6]'
        },
        chemicals: [
          { prep: 6, station: 'TADS', name: 'ST-Na2SO4 (Muối sunfat / Salt)', relAmount: '60.00 g/l', actAmount: '134.6 kg' }
        ],
        i18n: {
          vi: {
            title: 'Cấp nước muối đầu tiên [Salt 1st — Prep 6]',
            operatorTask: 'Hệ thống TADS tự động hòa tan 134.6 kg muối ST-Na2SO4 vào bồn PT (Tank 1) và bơm vào nồi (mực 48%, tráng PT 3 lần). Công nhân kiểm tra đèn ReadyPT & độ tan của muối.',
            machineNote: 'Bơm tuần hoàn I→O 95% · Mực nước 48% · Xả khí 1 phút'
          },
          bn: {
            title: 'প্রথমে লবণ পানি সরবরাহ [Salt 1st — Prep 6]',
            operatorTask: 'TADS সিস্টেম স্বয়ংক্রিয়ভাবে PT ট্যাংকে (Tank 1) ১৩৪.৬ কেজি ST-Na2SO4 লবণ গুলে কিয়ারে পাঠাবে (লেভেল ৪৮%, ৩ বার রিন্স)। অপারেটর শুধু ReadyPT ও লবণ গলেছে কিনা দেখবেন।',
            machineNote: 'পাম্প I→O ৯৫% · লেভেল ৪৮% · ভেন্টিং ১ মিনিট'
          },
          ko: {
            title: '선염 망초 급수 [Salt 1st — Prep 6]',
            operatorTask: 'TADS 시스템이 PT 탱크(Tank 1)에 망초(ST-Na2SO4) 134.6 kg을 자동 용해하여 본체(수위 48%, 3회 린스)로 급수합니다. 작업자는 ReadyPT 및 용해 상태를 확인하세요.',
            machineNote: '순환펌프 I→O 95% · 수위 48% · 배기 1분'
          }
        }
      },
      {
        id: 'step-027',
        step: '026–027',
        cmdCode: '752: DT1 Multidos [dyestuff — ĐỔ TAY]',
        temp: 25,
        tank: 'DT1',
        prepNo: 7,
        markerType: 'man',
        sceneAction: {
          mode: 'dosing',
          focusId: 'service-tank',
          xray: true,
          yarnColor: '#475569',
          liquorColor: '#1e293b',
          hmiLine: '027 · DT1 Multidos [Prep 7 MAN]'
        },
        chemicals: [
          { prep: 7, station: 'MAN', name: 'GENEUCOL RFC (LEVELING)', relAmount: '1.20 g/l', actAmount: '2,692.3 g' },
          { prep: 7, station: 'TADC', name: '[69] JAKAZOL YELLOW SQ (Đổ tay — TADC không dùng)', relAmount: '0.95 %', actAmount: '3,752.5 g' },
          { prep: 7, station: 'TADC', name: '[70] JAKAZOL RED SQ (Đổ tay — TADC không dùng)', relAmount: '0.49 %', actAmount: '1,935.5 g' },
          { prep: 7, station: 'TADC', name: '[26] Novacron Black NN (Đổ tay — TADC không dùng)', relAmount: '1.76 %', actAmount: '6,952.0 g' }
        ],
        i18n: {
          vi: {
            title: 'Đổ tay chất đều màu & 3 mã Thuốc nhuộm vào DT1 [Prep 7]',
            operatorTask: '⚠️ LƯU Ý: Hệ thống TADC hiện KHÔNG SỬ DỤNG! Công nhân phải tự CÂN, HÒA TAN & ĐỔ TAY cả 4 loại (GENEUCOL RFC + Yellow SQ + Red SQ + Novacron Black NN) vào bồn DT1 (Tank 2), lọc kỹ rồi xác nhận ReadyDT1 để bơm vào nồi (tráng DT1 3 lần).',
            machineNote: 'TẤT CẢ ĐỔ TAY (MAN) · Bồn DT1 (Tank 2) · Tráng DT1 3 lần'
          },
          bn: {
            title: 'হাতে লেভেলিং ও ৩টি ডাইস্টাফ DT1-এ দিন [Prep 7]',
            operatorTask: '⚠️ নোট: TADC বর্তমানে চালু নেই! অপারেটরকে অবশ্যই ৪টি কেমিক্যালই (GENEUCOL RFC + Yellow SQ + Red SQ + Novacron Black NN) হাতে ওজন করে গুলে DT1 ট্যাংকে (Tank 2) ঢালতে হবে, তারপর ReadyDT1 কনফার্ম করুন।',
            machineNote: 'সবগুলো হাতে দিন (MAN) · DT1 ট্যাংক · ৩ বার রিন্স'
          },
          ko: {
            title: '균염제 및 염료 3종 전부 수동 투입 [Prep 7]',
            operatorTask: '⚠️ 주의: 현재 TADC 자동염료 시스템 미사용! 작업자가 균염제(GENEUCOL RFC)와 염료 3종(Yellow/Red/Black NN) 모두 직접 계량·용해하여 DT1(Tank 2)에 수동 투입한 뒤 ReadyDT1을 확인하세요.',
            machineNote: '전량 수동 투입 (MAN) · DT1 탱크 · 3회 린스'
          }
        }
      },
      {
        id: 'step-028',
        step: '028',
        cmdCode: '741: Temp 60°C (Chạy Muối + Màu 30m)',
        temp: 60,
        tank: 'KIER',
        prepNo: 7,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'heat-exchanger',
          xray: true,
          yarnColor: '#334155',
          liquorColor: '#1e293b',
          hmiLine: '028 · Run Salt+Dye 60°C (30m)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Chạy tuần hoàn Muối + Màu ở 60°C trong 30 phút (P7)',
            operatorTask: 'Cho máy chạy tuần hoàn hỗn hợp Muối (Prep 6) + Màu (Prep 7) ở 60°C trong 30 phút (áp 2 bar, bơm I→O 95%) để thuốc nhuộm thấm đều khắp các lớp cuộn sợi trước khi kiểm tra cone.',
            machineNote: 'Keep 2 Bar · 60°C · Tuần hoàn Muối + Màu 30 phút (P7)'
          },
          bn: {
            title: '৬০°C-এ ৩০ মিনিট লবণ + রঙ সার্কুলেশন (P7)',
            operatorTask: 'লবণ (Prep 6) এবং রঙ (Prep 7) ৬০°C তাপমাত্রায় ৩০ মিনিট সার্কুলেট করুন (২ bar চাপ, I→O ৯৫%) যাতে কোন চেক করার আগে রঙ সুতার সব স্তরে সমানভাবে ঢোকে।',
            machineNote: '২ bar চাপ · ৬০°C · ৩০ মিনিট লবণ + রঙ (P7)'
          },
          ko: {
            title: '60°C 망초 + 염료 30분 순환 (P7)',
            operatorTask: '콘 균염 검사 전, 망초(Prep 6)와 염료(Prep 7)가 원사 전 층에 고르게 침투하도록 60°C에서 30분간 순환 운전합니다 (2 bar, I→O 95%).',
            machineNote: '2 Bar 유지 · 60°C · 망초+염료 30분 순환 (P7)'
          }
        }
      },
      {
        id: 'step-sop-cone-check',
        step: 'SOP-30m',
        cmdCode: 'SOP BẮT BUỘC: Xả áp 0 bar & Kiểm tra đều màu Cone',
        temp: 55,
        tank: 'KIER',
        prepNo: null,
        markerType: 'sop-loop',
        isFactorySop: true,
        loopTargetStepIndex: 2,
        sceneAction: {
          mode: 'cone-check',
          focusId: 'yarn-carrier',
          xray: false,
          yarnColor: '#334155',
          liquorColor: '#1e293b',
          hmiLine: 'SOP: 0 BAR -> CHECK CONE!'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'BẮT BUỘC: Xả áp & Kiểm tra Cone đều màu trước khi cho Soda!',
            operatorTask: '🛑 QUY TRÌNH LẶP BẮT BUỘC (ngoài chương trình PLC): Sau 30 phút chạy muối + màu, XẢ ÁP về 0 bar, mở kiểm tra trực tiếp cuộn sợi (Cone) xem đã đều màu từ trong ra ngoài chưa. Nếu CHƯA ĐỀU MÀU → TUYỆT ĐỐI KHÔNG CHO SODA, bắt buộc bấm chạy lặp lại bước P7 thêm 30 phút nữa!',
            machineNote: '0.0 bar · Mở kiểm tra Cone · Đạt đều màu mới được qua bước Soda!'
          },
          bn: {
            title: 'বাধ্যতামূলক: সোডা দেওয়ার আগে প্রেশার নামিয়ে কোন (Cone) চেক করুন!',
            operatorTask: '🛑 ফ্যাক্টরির বাধ্যতামূলক নিয়ম (PLC-এর বাইরে): ৩০ মিনিট লবণ ও রঙ চালানোর পর প্রেশার ০ bar করে কোন-এর রঙ সমান হয়েছে কিনা চেক করুন। রঙ সমান না হলে কোনোভাবেই সোডা দেবেন না — P7 ধাপ আরও ৩০ মিনিট পুনরায় চালান!',
            machineNote: '০.০ bar · কোন লেভেলনেস চেক · রঙ সমান হলেই তবে সোডা দিন!'
          },
          ko: {
            title: '필수 점검: 소다 투입 전 감압(0 bar) 및 콘(Cone) 균염 확인!',
            operatorTask: '🛑 공장 필수 SOP (기본 PLC 프로그램 외): 망초+염료 30분 순환 후 반드시 0 bar 감압하여 콘 원사의 균염 상태를 직접 확인하세요. 불균일/이염 시 절대 소다를 넣지 말고 P7 단계를 30분 추가 재운전해야 합니다!',
            machineNote: '0.0 bar 감압 · 콘 균염 검사 · 합격 시에만 소다 단계 진행!'
          }
        }
      },
      {
        id: 'step-030',
        step: '029–030',
        cmdCode: '583: Call DT1 [soda] · 60°C',
        temp: 60,
        tank: 'DT1',
        prepNo: 8,
        markerType: 'auto',
        sceneAction: {
          mode: 'dosing',
          focusId: 'service-tank',
          xray: false,
          yarnColor: '#1e293b',
          liquorColor: '#0f172a',
          hmiLine: '030 · Call DT1 Soda [Prep 8]'
        },
        chemicals: [
          { prep: 8, station: 'TADS', name: 'AT-Na2CO3 (Soda tro / Soda Ash)', relAmount: '3.20 g/l', actAmount: '7,179.5 g' }
        ],
        i18n: {
          vi: {
            title: 'Gọi Soda tro vào bồn DT1 [Prep 8 — TADS] · Giữ 60°C',
            operatorTask: 'Trạm TADS tự động cấp 7,179.5 g Soda tro (AT-Na2CO3) vào bồn DT1 (Tank 2) trong khi nồi chính tiếp tục giữ 60°C (10 phút). Kiểm tra trạng thái Wait DT1 trên màn hình.',
            machineNote: 'Trạm TADS (Station 2) · Bồn DT1 · Giữ 60°C (10 phút)'
          },
          bn: {
            title: 'DT1 ট্যাংকে সোডা অ্যাশ কল [Prep 8 — TADS] · ৬০°C',
            operatorTask: 'TADS স্টেশন থেকে ৭,১৭৯.৫ গ্রাম সোডা অ্যাশ (AT-Na2CO3) অটোমেটিক DT1 ট্যাংকে আসবে এবং কিয়ার ৬০°C-এ ১০ মিনিট চলবে। স্ক্রিনে Wait DT1 স্ট্যাটাস দেখুন।',
            machineNote: 'TADS অটো · DT1 ট্যাংক · ৬০°C (১০ মিনিট)'
          },
          ko: {
            title: 'DT1 소다회 호출 [Prep 8 — TADS] · 60°C 유지',
            operatorTask: '본체가 60°C(10분)를 유지하는 동안 TADS가 소다회(AT-Na2CO3) 7,179.5 g을 DT1 탱크에 자동 공급합니다. 화면의 Wait DT1 상태를 확인하세요.',
            machineNote: 'TADS 자동 · DT1 탱크 · 60°C (10분)'
          }
        }
      },
      {
        id: 'step-032',
        step: '031–032',
        cmdCode: '741: 60°C + Call DT1 [liquid soda]',
        temp: 60,
        tank: 'DT1',
        prepNo: 9,
        markerType: 'man',
        sceneAction: {
          mode: 'dosing',
          focusId: 'service-tank',
          xray: false,
          yarnColor: '#1e293b',
          liquorColor: '#0f172a',
          hmiLine: '032 · Prep 9 Liquid Soda 60°C'
        },
        chemicals: [
          { prep: 9, station: 'MAN', name: 'ST-LSD (Liquefied Soda — Soda lỏng)', relAmount: '5.60 g/l', actAmount: '12,564.2 g' }
        ],
        i18n: {
          vi: {
            title: 'Chuẩn bị Soda lỏng thủ công vào DT1 [Prep 9 — MAN]',
            operatorTask: '⚠️ CÂN & ĐỔ TAY 12,564.2 g Soda lỏng ST-LSD (MAN) vào bồn DT1 (Tank 2). Đeo găng tay/kính bảo hộ kiềm! Máy sẽ tự hồi lưu dịch 60°C vào DT1 (Return 60%) và khuấy đều 5 phút.',
            machineNote: 'Bước 031 (30m) + 032 (10m) · DT1 Return 60°C trộn 5 phút'
          },
          bn: {
            title: 'DT1 ট্যাংকে লিকুইড সোডা হাতে দিন [Prep 9 — MAN]',
            operatorTask: '⚠️ গ্লাভস ও চশমা পরে ১২,৫৬৪.২ গ্রাম লিকুইড সোডা ST-LSD (MAN) হাতে ওজন করে DT1 ট্যাংকে দিন। মেশিন ৬০°C রিটার্ন পানি নিয়ে ৫ মিনিট মিক্স করবে।',
            machineNote: 'ধাপ ০৩১ (৩০ মি.) + ০৩২ (১০ মি.) · DT1 মিক্স ৫ মিনিট'
          },
          ko: {
            title: 'DT1 액상 소다 수동 투입 준비 [Prep 9 — MAN]',
            operatorTask: '⚠️ 보호장갑·보안경 착용 후 액상 소다(ST-LSD) 12,564.2 g(MAN)을 계량하여 DT1 탱크에 투입하세요. 본체 60°C 염액이 DT1으로 회수(Return)되어 5분간 자동 교반됩니다.',
            machineNote: '스텝 031(30분)+032(10분) · DT1 Return 60°C 5분 교반'
          }
        }
      },
      {
        id: 'step-033',
        step: '033',
        cmdCode: '823: Sample (Alert 5m)',
        temp: 60,
        tank: 'SAMPLE',
        prepNo: null,
        markerType: 'alert',
        sceneAction: {
          mode: 'sample',
          focusId: 'kier-lid',
          xray: false,
          yarnColor: '#1e293b',
          liquorColor: '#0f172a',
          hmiLine: '033 · 823: SAMPLE ALERT'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Báo kiểm tra mẫu trước khi châm Soda Curve 60',
            operatorTask: '🔔 Đèn tháp nhấp nháy VÀNG (5 phút). Công nhân kiểm tra trạng thái sẵn sàng của DT1 (Prep 9) và mẫu dịch trước khi cho máy châm Soda lỏng.',
            machineNote: '823: Sample · Alert time 5.0 phút'
          },
          bn: {
            title: 'সোডা ডোজিংয়ের আগে স্যাম্পল অ্যালার্ট',
            operatorTask: '🔔 হলুদ লাইট জ্বলবে (৫ মিনিট)। Curve 60 সোডা ডোজিং শুরুর আগে DT1 প্রস্তুতি ও স্যাম্পল চেক করে কনফার্ম করুন।',
            machineNote: '823: Sample · অ্যালার্ট ৫ মিনিট'
          },
          ko: {
            title: '액상 소다 투입 전 샘플/점검 알림',
            operatorTask: '🔔 경광등 황색 점멸(5분). Curve 60 도징 시작 전 DT1(Prep 9) 준비 상태와 샘플을 확인하세요.',
            machineNote: '823: Sample · 알림 5분'
          }
        }
      },
      {
        id: 'step-034',
        step: '034',
        cmdCode: '752: DT1 Multidos [Curve 60 · 40m]',
        temp: 60,
        tank: 'DT1',
        prepNo: 9,
        markerType: 'man',
        sceneAction: {
          mode: 'dosing',
          focusId: 'dosing-pump',
          xray: true,
          yarnColor: '#0f172a',
          liquorColor: '#090d16',
          hmiLine: '034 · Curve 60 (40.0 min)'
        },
        chemicals: [
          { prep: 9, station: 'MAN', name: 'ST-LSD (Liquefied Soda) — Curve 60 / 40 min', relAmount: '5.60 g/l', actAmount: '12,564.2 g' }
        ],
        i18n: {
          vi: {
            title: 'Châm Soda lỏng đường cong Curve 60 trong 40 phút!',
            operatorTask: 'Bấm xác nhận ReadyDT1 (Prep 9). Bơm định lượng tự châm từ từ 12,564.2 g Soda lỏng theo đường cong lũy tiến Curve 60 suốt 40 phút để chống loang màu, sau đó tự tráng DT1 3 lần.',
            machineNote: 'MULTIDOS Curve 60 · Thời gian châm 40.0 phút · Tráng 3 lần'
          },
          bn: {
            title: 'Curve 60 কার্ভে ৪০ মিনিট ধরে লিকুইড সোডা ডোজিং!',
            operatorTask: 'ReadyDT1 (Prep 9) কনফার্ম করুন। ডোজিং পাম্প ৪০ মিনিট ধরে ধীরে ধীরে Curve 60 অনুযায়ী ১২,৫৬৪.২ গ্রাম লিকুইড সোডা ইনজেক্ট করবে (যাতে রঙ আনইভেন না হয়) এবং ৩ বার রিন্স করবে।',
            machineNote: 'MULTIDOS Curve 60 · ৪০ মিনিট · ৩ বার রিন্স'
          },
          ko: {
            title: '액상 소다 Curve 60 · 40분 점증 도징!',
            operatorTask: 'ReadyDT1(Prep 9)을 확인하면 도징 펌프가 40분 동안 Curve 60 점증 커브로 액상 소다 12,564.2 g을 서서히 주입해 이염을 방지하고 DT1을 3회 자동 린스합니다.',
            machineNote: 'MULTIDOS Curve 60 · 40분 투입 · 3회 린스'
          }
        }
      },
      {
        id: 'step-035',
        step: '035',
        cmdCode: '741: Temp 60°C (Hold 60m)',
        temp: 60,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'io',
          focusId: 'main-kier',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#090d16',
          hmiLine: '035 · Fixation 60°C (60m)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Gắn màu chính ở 60°C trong 60 phút (BLACK 81-1-519)',
            operatorTask: 'Giai đoạn gắn màu quan trọng nhất (60 phút ở 60°C, áp 2 bar, bơm I→O 95%). Công nhân giám sát ổn định nhiệt độ ±0.3°C và chênh áp ΔP, không mở bất kỳ van nào.',
            machineNote: 'Keep 2 Bar · 60°C · Giữ 60.0 phút · Bơm I→O 95%'
          },
          bn: {
            title: '৬০°C-এ ৬০ মিনিট মেইন ফিক্সেশন (BLACK 81-1-519)',
            operatorTask: 'সবচেয়ে গুরুত্বপূর্ণ ফিক্সেশন ধাপ (৬০ মিনিট, ৬০°C, ২ bar চাপ)। অপারেটর তাপমাত্রা (±০.৩°C) ও প্রেশার স্থির আছে কিনা পর্যবেক্ষণ করবেন।',
            machineNote: '২ bar চাপ · ৬০°C · ৬০ মিনিট হোল্ড'
          },
          ko: {
            title: '60°C 60분 본 고착 공정 (BLACK 81-1-519)',
            operatorTask: '가장 중요한 염료 고착 단계입니다(60°C, 60분, 2 bar, I→O 95%). 온도 편차(±0.3°C)와 차압(ΔP)이 안정적인지 모니터링하세요.',
            machineNote: '2 Bar 유지 · 60°C · 60분 유지 · I→O 95%'
          }
        }
      },
      {
        id: 'step-036',
        step: '036',
        cmdCode: '823: Sample [Shade Check]',
        temp: 60,
        tank: 'SAMPLE',
        prepNo: null,
        markerType: 'alert',
        sceneAction: {
          mode: 'sample',
          focusId: 'kier-lid',
          xray: false,
          yarnColor: '#090d16',
          liquorColor: '#090d16',
          hmiLine: '036 · SHADE SAMPLE CHECK!'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Lấy mẫu sợi kiểm tra ánh màu BLACK 81-1-519!',
            operatorTask: '🔔 MÁY BÁO LẤY MẪU! Xả áp nồi chính về 0.0 bar (đồng hồ cơ 0 bar & đèn SAFE TO OPEN) → Mở nắp nồi chính (02) lấy mẫu sợi mang KCS sấy so màu BLACK 81-1-519. Đạt màu mới bấm chạy tiếp sang Xả đáy!',
            machineNote: '823: Sample · Bắt buộc xả áp nồi chính về 0 bar trước khi mở nắp!'
          },
          bn: {
            title: 'BLACK 81-1-519 শেড চেকের জন্য স্যাম্পল নিন!',
            operatorTask: '🔔 স্যাম্পল অ্যালার্ট! মেইন কিয়ারের চাপ ০.০ bar করুন (SAFE TO OPEN) → মেইন ঢাকনা (02) খুলে সুতার স্যাম্পল বের করে KCS/ল্যাবে শেড চেক করান। ওকে হলে তবেই ড্রেন করুন!',
            machineNote: '823: Sample · ঢাকনা খোলার আগে চাপ অবশ্যই ০ bar করুন!'
          },
          ko: {
            title: 'BLACK 81-1-519 색상 확인 샘플 채취!',
            operatorTask: '🔔 색상 확인 정지! 본체 압력을 0.0 bar로 완전 감압(SAFE TO OPEN 확인) → 본체 도어(02)를 열어 원사 샘플을 꺼내 KCS 색상 검사를 받으세요. 합격 시 배수 단계로 진행합니다!',
            machineNote: '823: Sample · 도어 개방 전 반드시 0 bar 감압 확인!'
          }
        }
      },
      {
        id: 'step-038',
        step: '037–040',
        cmdCode: '731: Drain → 701: Fill 88% → Drain',
        temp: 30,
        tank: 'DRAIN',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'airplus',
          focusId: 'lint-drain',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#334155',
          hmiLine: '038 · Cold Rinse 88% (10m)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Xả dịch nhuộm & Rửa nước lạnh 88% (10 phút)',
            operatorTask: 'Máy tự xả bỏ dịch nhuộm đen đậm, cấp nước lạnh 88% chạy xả sơ 10 phút rồi xả đáy. Song song hệ thống tự gọi sẵn Axit (Prep 10) vào bồn PT (Tank 1).',
            machineNote: 'Drain → Fill 88% (10m) → Drain · Gọi sẵn Prep 10 ở PT'
          },
          bn: {
            title: 'ডাই বাথ ড্রেন ও ঠান্ডা পানিতে ৮৮% রিন্স (১০ মিনিট)',
            operatorTask: 'মেশিন রঙের পানি ড্রেন করে ৮৮% ঠান্ডা পানিতে ১০ মিনিট ধুয়ে আবার ড্রেন করবে। পাশাপাশি PT ট্যাংকে অ্যাসিড (Prep 10) প্রস্তুত হবে।',
            machineNote: 'ড্রেন → ৮৮% ঠান্ডা পানি (১০ মি.) → ড্রেন'
          },
          ko: {
            title: '염액 배수 및 냉수 88% 1차 수세 (10분)',
            operatorTask: '폐염액을 배수한 뒤 냉수 88%를 급수해 10분간 수세 후 배수합니다. 동시에 PT 탱크에 중화산(Prep 10)이 자동 준비됩니다.',
            machineNote: '배수 → 냉수 88%(10분) → 배수 · PT에 Prep 10 준비'
          }
        }
      },
      {
        id: 'step-041',
        step: '041–044',
        cmdCode: '703: Level In (PT) [Prep 10] → Drain',
        temp: 30,
        tank: 'PT',
        prepNo: 10,
        markerType: 'auto',
        sceneAction: {
          mode: 'pt-fill',
          focusId: 'reserve-tank',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#475569',
          hmiLine: '041 · Acid Neutralize [Prep 10]'
        },
        chemicals: [
          { prep: 10, station: 'MPS-L', name: 'CH3COOH (99%) [Acetic Acid — Axit axetic]', relAmount: '2.90 g/l', actAmount: '6,506.4 g' }
        ],
        i18n: {
          vi: {
            title: 'Trung hòa Axit từ bồn PT [Prep 10 — MPS-L]',
            operatorTask: 'Hệ thống MPS-L tự cấp 6,506.4 g Axit axetic (CH3COOH 99%) vào bồn PT (Tank 1) và đẩy vào nồi (mực 48%) trung hòa kiềm dư trong 10 phút rồi xả đáy. Công nhân kiểm tra đèn ReadyPT.',
            machineNote: 'MPS-L tự động · PT (Tank 1) · Chạy 5+5 phút → Drain'
          },
          bn: {
            title: 'PT ট্যাংক থেকে অ্যাসিড নিউট্রালাইজেশন [Prep 10 — MPS-L]',
            operatorTask: 'MPS-L অটো ৬,৫০৬.৪ গ্রাম অ্যাসিটিক অ্যাসিড PT ট্যাংক থেকে কিয়ারে দিয়ে (৪৮%) ১০ মিনিট ক্ষার নিষ্ক্রিয় করে ড্রেন করবে।',
            machineNote: 'MPS-L অটো · PT ট্যাংক · ১০ মিনিট → ড্রেন'
          },
          ko: {
            title: 'PT 탱크 초산 중화 [Prep 10 — MPS-L]',
            operatorTask: 'MPS-L이 초산(CH3COOH 99%) 6,506.4 g을 PT 탱크에서 자동 급수(수위 48%)하여 10분간 잔류 알칼리를 중화한 뒤 배수합니다.',
            machineNote: 'MPS-L 자동 · PT 탱크 · 10분 운전 → 배수'
          }
        }
      },
      {
        id: 'step-046',
        step: '045–046',
        cmdCode: '752: DT1 Multidos [Prep 11]',
        temp: 30,
        tank: 'DT1',
        prepNo: 11,
        markerType: 'auto',
        sceneAction: {
          mode: 'dosing',
          focusId: 'dosing-pump',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#64748b',
          hmiLine: '046 · Soap Agent [Prep 11]'
        },
        chemicals: [
          { prep: 11, station: 'MPS-L', name: 'SAPIDAN NRK 300 (Chất giặt xà phòng)', relAmount: '1.00 g/l', actAmount: '2,243.6 g' }
        ],
        i18n: {
          vi: {
            title: 'Châm chất giặt xà phòng đợt 1 từ DT1 [Prep 11 — MPS-L]',
            operatorTask: 'Nồi cấp nước lạnh 48%, sau đó MPS-L tự cấp 2,243.6 g SAPIDAN NRK 300 qua bồn DT1 (Tank 2) vào nồi, tráng DT1 3 lần để bắt đầu giặt sạch thuốc nhuộm dư bề mặt.',
            machineNote: 'MPS-L tự động · DT1 (Tank 2) · Tráng DT1 3 lần'
          },
          bn: {
            title: 'DT1 থেকে ১ম সোপিং এজেন্ট ডোজিং [Prep 11 — MPS-L]',
            operatorTask: '৪৮% ঠান্ডা পানি নেওয়ার পর MPS-L অটো ২,২৪৩.৬ গ্রাম SAPIDAN NRK 300 DT1 ট্যাংক দিয়ে কিয়ারে পাঠাবে (৩ বার রিন্স)।',
            machineNote: 'MPS-L অটো · DT1 ট্যাংক · ৩ বার রিন্স'
          },
          ko: {
            title: 'DT1 1차 소핑제 투입 [Prep 11 — MPS-L]',
            operatorTask: '냉수 48% 급수 후 MPS-L이 소핑제(SAPIDAN NRK 300) 2,243.6 g을 DT1에서 본체로 자동 투입(3회 린스)하여 미고착 염료 제거를 시작합니다.',
            machineNote: 'MPS-L 자동 · DT1 탱크 · 3회 린스'
          }
        }
      },
      {
        id: 'step-047',
        step: '047',
        cmdCode: '741: Temp 60°C (10m) → Soap 90°C',
        temp: 60,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'heat-exchanger',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#64748b',
          hmiLine: '047 · 60°C (10m) End Dyeing'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Gia nhiệt 60°C (10 phút) — Hoàn tất Nhuộm, chuyển sang Giặt 90°C',
            operatorTask: 'Giặt ấm 60°C trong 10 phút giúp hòa tan màu dư bám ngoài sợi trước khi bước 048 nâng lên 90°C của Quy trình ③ Giặt (Yarn Soap D/D).',
            machineNote: 'Kết thúc chương trình 1336 · Chuyển sang 0876 Yarn Soap 90°C'
          },
          bn: {
            title: '৬০°C (১০ মি.) — ডাইং শেষ, ৯০°C ওয়াশিংয়ে প্রবেশ',
            operatorTask: '৬০°C-এ ১০ মিনিট সোপিং শেষে ধাপ ০৪৮ থেকে ③ ওয়াশিং প্রসেস (৯০°C হট সোপ) শুরু হবে।',
            machineNote: 'প্রোগ্রাম ১৩৩৬ সমাপ্ত · ০৮৭৬ ওয়াশিংয়ে রূপান্তর'
          },
          ko: {
            title: '60°C (10분) — 염색 완료 및 ③ 수세(90°C) 전환',
            operatorTask: '60°C에서 10분간 1차 온수 소핑을 마치며 염색(1336)이 종료되고, 스텝 048부터 ③ 수세(0876 · 90°C)로 자동 넘어갑니다.',
            machineNote: '1336 공정 완료 · 0876 90°C 소핑 전환'
          }
        }
      }
    ]
  },

  // =========================================================================
  // SUB-PROCESS 3: WASHING / SOAPING (0876 (Y600)[FIX] Yarn Soap D/D · 048-074)
  // =========================================================================
  washing: {
    id: 'washing',
    tempMin: 15,
    tempMax: 105,
    gridTemps: [25, 80, 90],
    steps: [
      {
        id: 'w-048',
        step: '048–049',
        cmdCode: '741: Temp 90°C (10m) → 732: HT Drain',
        temp: 90,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'heat-exchanger',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#475569',
          hmiLine: '048 · Soap #1 90°C -> HT Drain'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Giặt xà phòng nóng lần 1 ở 90°C (10 phút) → Xả nóng',
            operatorTask: 'Nâng nhiệt độ dung dịch xà phòng (Prep 11) lên 90°C giữ 10 phút (áp 2 bar), sau đó xả nóng cao áp (HT Drain). Hệ thống đồng thời gọi sẵn Prep 12 vào DT1.',
            machineNote: '90°C (10m) → 732: High Temp. Drain · Gọi Prep 12 (DT1)'
          },
          bn: {
            title: '১ম হট সোপিং ৯০°C (১০ মি.) → হট ড্রেন',
            operatorTask: 'Prep 11 সোপিং লিকার ৯০°C-এ ১০ মিনিট চালিয়ে HT ড্রেন করবে। পাশাপাশি DT1-এ Prep 12 প্রস্তুত হবে।',
            machineNote: '৯০°C (১০ মি.) → HT ড্রেন · Prep 12 কল'
          },
          ko: {
            title: '1차 90°C 열수 소핑(10분) → 고온 배수',
            operatorTask: 'Prep 11 소핑액을 90°C로 올려 10분간 운전 후 고온 배수(HT Drain)합니다. 동시에 DT1에 Prep 12가 자동 호출됩니다.',
            machineNote: '90°C(10분) → 고온 배수 · Prep 12 호출'
          }
        }
      },
      {
        id: 'w-051',
        step: '050–051',
        cmdCode: '703: Level In 48% + 752: DT1 Multidos [Prep 12]',
        temp: 30,
        tank: 'DT1',
        prepNo: 12,
        markerType: 'auto',
        sceneAction: {
          mode: 'dosing',
          focusId: 'dosing-pump',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#64748b',
          hmiLine: '051 · Soap #2 [Prep 12]'
        },
        chemicals: [
          { prep: 12, station: 'MPS-L', name: 'SAPIDAN NRK 300 (Chất giặt xà phòng lần 2)', relAmount: '1.00 g/l', actAmount: '2,243.6 g' }
        ],
        i18n: {
          vi: {
            title: 'Cấp nước 48% & Châm xà phòng đợt 2 từ DT1 [Prep 12]',
            operatorTask: 'Cấp nước lạnh 48% từ PT, sau đó MPS-L tự châm 2,243.6 g SAPIDAN NRK 300 qua DT1 (tráng 1 lần) để giặt sâu độ bền màu đen (BLACK 81-1-519).',
            machineNote: 'MPS-L tự động · Bồn DT1 · Tráng 1 lần'
          },
          bn: {
            title: '৪৮% পানি ও DT1 থেকে ২য় সোপিং এজেন্ট [Prep 12]',
            operatorTask: '৪৮% পানি নেওয়ার পর MPS-L অটো ২,২৪৩.৬ গ্রাম SAPIDAN NRK 300 DT1 থেকে ডোজিং করবে।',
            machineNote: 'MPS-L অটো · DT1 ট্যাংক · ১ বার রিন্স'
          },
          ko: {
            title: '48% 급수 및 DT1 2차 소핑제 투입 [Prep 12]',
            operatorTask: '48% 급수 후 MPS-L이 SAPIDAN NRK 300 2,243.6 g을 DT1에서 자동 투입(1회 린스)하여 흑색 견뢰도를 높입니다.',
            machineNote: 'MPS-L 자동 · DT1 탱크 · 1회 린스'
          }
        }
      },
      {
        id: 'w-053',
        step: '052–054',
        cmdCode: '741: Temp 90°C (10m) → 732: HT Drain',
        temp: 90,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'main-kier',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#64748b',
          hmiLine: '053 · Soap #2 90°C -> HT Drain'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Giặt xà phòng nóng lần 2 ở 90°C (10 phút) → Xả nóng',
            operatorTask: 'Gia nhiệt lên 90°C giữ 10 phút rồi xả nóng cao áp (054). Hệ thống tự gọi sẵn đợt xà phòng thứ 3 (Prep 13) vào DT1.',
            machineNote: '90°C (10m) → HT Drain · Gọi Prep 13 (DT1)'
          },
          bn: {
            title: '২য় হট সোপিং ৯০°C (১০ মি.) → হট ড্রেন',
            operatorTask: '৯০°C-এ ১০ মিনিট চালিয়ে হট ড্রেন করা হবে এবং DT1-এ Prep 13 প্রস্তুত হবে।',
            machineNote: '৯০°C (১০ মি.) → HT ড্রেন · Prep 13 কল'
          },
          ko: {
            title: '2차 90°C 열수 소핑(10분) → 고온 배수',
            operatorTask: '90°C에서 10분간 2차 소핑 후 고온 배수(054)합니다. 동시에 DT1에 Prep 13이 자동 준비됩니다.',
            machineNote: '90°C(10분) → 고온 배수 · Prep 13 호출'
          }
        }
      },
      {
        id: 'w-056',
        step: '055–056',
        cmdCode: '703: Level In 48% + 752: DT1 Multidos [Prep 13]',
        temp: 30,
        tank: 'DT1',
        prepNo: 13,
        markerType: 'auto',
        sceneAction: {
          mode: 'dosing',
          focusId: 'dosing-pump',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#94a3b8',
          hmiLine: '056 · Soap #3 [Prep 13]'
        },
        chemicals: [
          { prep: 13, station: 'MPS-L', name: 'SAPIDAN NRK 300 (Chất giặt xà phòng lần 3)', relAmount: '1.00 g/l', actAmount: '2,243.6 g' }
        ],
        i18n: {
          vi: {
            title: 'Cấp nước 48% & Châm xà phòng đợt 3 từ DT1 [Prep 13]',
            operatorTask: 'Đợt hóa chất cuối cùng của mẻ (Prep 13): MPS-L tự cấp 2,243.6 g SAPIDAN NRK 300 qua DT1 vào nồi, đảm bảo sợi màu đen không bị lem màu khi giặt/ma sát.',
            machineNote: 'Prep cuối (13/13) · MPS-L tự động · Bồn DT1'
          },
          bn: {
            title: '৪৮% পানি ও DT1 থেকে শেষ সোপিং এজেন্ট [Prep 13]',
            operatorTask: 'ব্যাচের শেষ কেমিক্যাল (Prep 13): MPS-L অটো ২,২৪৩.৬ গ্রাম SAPIDAN NRK 300 DT1 থেকে ডোজিং করবে যেন কালো রঙ ঘষায় না ওঠে।',
            machineNote: 'শেষ কেমিক্যাল (১৩/১৩) · MPS-L অটো · DT1'
          },
          ko: {
            title: '48% 급수 및 DT1 최종 3차 소핑제 투입 [Prep 13]',
            operatorTask: '배치의 마지막 약품(Prep 13): MPS-L이 SAPIDAN NRK 300 2,243.6 g을 DT1에서 투입하여 마찰·세탁 견뢰도를 완벽히 확보합니다.',
            machineNote: '최종 약품(13/13) · MPS-L 자동 · DT1 탱크'
          }
        }
      },
      {
        id: 'w-057',
        step: '057–058',
        cmdCode: '741: Temp 90°C (10m) → 732: HT Drain',
        temp: 90,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'heat',
          focusId: 'heat-exchanger',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#94a3b8',
          hmiLine: '057 · Soap #3 90°C -> HT Drain'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Giặt xà phòng nóng lần 3 ở 90°C (10 phút) → Xả nóng',
            operatorTask: 'Hoàn tất chu kỳ giặt xà phòng 90°C lần thứ 3 (10 phút) và xả nóng cao áp (058) chuẩn bị sang 3 lượt rửa nước nóng 80°C.',
            machineNote: '90°C (10m) → HT Drain · Nước xả bắt đầu trong hơn'
          },
          bn: {
            title: '৩য় হট সোপিং ৯০°C (১০ মি.) → হট ড্রেন',
            operatorTask: '৯০°C-এ ৩য় বারের মতো সোপিং শেষ করে হট ড্রেন করা হবে, এরপর ৮০°C-এ ৩ বার হট রিন্স শুরু হবে।',
            machineNote: '৯০°C (১০ মি.) → HT ড্রেন'
          },
          ko: {
            title: '3차 90°C 열수 소핑(10분) → 고온 배수',
            operatorTask: '3차 90°C 소핑(10분) 후 고온 배수(058)를 마치고 80°C 온수 수세 3회 구간으로 넘어갑니다.',
            machineNote: '90°C(10분) → 고온 배수'
          }
        }
      },
      {
        id: 'w-060',
        step: '059–061',
        cmdCode: 'Level In 48% → 80°C (10m) → HT Drain',
        temp: 80,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'io',
          focusId: 'main-kier',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#cbd5e1',
          hmiLine: '060 · Hot Rinse #1 (80°C)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Rửa nước nóng 80°C — Lần 1 (10 phút) → Xả nóng',
            operatorTask: 'Cấp nước sạch 48%, nâng nhiệt lên 80°C chạy 10 phút xả sạch bọt xà phòng dư, sau đó xả nóng (061).',
            machineNote: 'Hot Rinse 1/3 · 80°C · Hold 10m → HT Drain'
          },
          bn: {
            title: '৮০°C গরম পানিতে রিন্স — ১ম বার (১০ মি.)',
            operatorTask: '৪৮% পরিষ্কার পানি নিয়ে ৮০°C-এ ১০ মিনিট ধুয়ে ফেনা বের করে হট ড্রেন করা হবে।',
            machineNote: 'হট রিন্স ১/৩ · ৮০°C · ১০ মিনিট'
          },
          ko: {
            title: '80°C 온수 수세 — 1차 (10분) → 고온 배수',
            operatorTask: '청수 48% 급수 후 80°C에서 10분간 잔류 소핑 거품을 씻어내고 고온 배수(061)합니다.',
            machineNote: '온수 수세 1/3 · 80°C · 10분'
          }
        }
      },
      {
        id: 'w-063',
        step: '062–064',
        cmdCode: 'Level In 48% → 80°C (10m) → HT Drain',
        temp: 80,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'oi',
          focusId: 'flow-reverser',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#dbeafe',
          hmiLine: '063 · Hot Rinse #2 (80°C)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Rửa nước nóng 80°C — Lần 2 (10 phút) → Xả nóng',
            operatorTask: 'Tiếp tục chu trình rửa nóng 80°C lần thứ 2 (10 phút) rồi xả nóng (064) giúp nước trong sạch gần hoàn toàn.',
            machineNote: 'Hot Rinse 2/3 · 80°C · Hold 10m → HT Drain'
          },
          bn: {
            title: '৮০°C গরম পানিতে রিন্স — ২য় বার (১০ মি.)',
            operatorTask: 'দ্বিতীয়বার ৮০°C-এ ১০ মিনিট ধুয়ে হট ড্রেন করা হবে। পানি প্রায় স্বচ্ছ হয়ে আসবে।',
            machineNote: 'হট রিন্স ২/৩ · ৮০°C · ১০ মিনিট'
          },
          ko: {
            title: '80°C 온수 수세 — 2차 (10분) → 고온 배수',
            operatorTask: '2차 80°C 온수 수세(10분) 후 고온 배수(064)를 진행하여 수세수가 맑아집니다.',
            machineNote: '온수 수세 2/3 · 80°C · 10분'
          }
        }
      },
      {
        id: 'w-066',
        step: '065–067',
        cmdCode: 'Level In 48% → 80°C (10m) → HT Drain',
        temp: 80,
        tank: 'DRAIN',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'airplus',
          focusId: 'lint-drain',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#e0f2fe',
          hmiLine: '066 · Hot Rinse #3 (80°C)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Rửa nước nóng 80°C — Lần 3 (10 phút) → Xả nóng',
            operatorTask: 'Lượt rửa nóng 80°C cuối cùng (10 phút) → Xả nóng (067) trước khi chuyển sang hạ nhiệt bằng 2 lượt giặt nước lạnh.',
            machineNote: 'Hot Rinse 3/3 · 80°C · Hold 10m → HT Drain'
          },
          bn: {
            title: '৮০°C গরম পানিতে রিন্স — ৩য় বার (১০ মি.)',
            operatorTask: 'শেষবার ৮০°C-এ ১০ মিনিট ধুয়ে হট ড্রেন করা হবে, এরপর ২ বার ঠান্ডা পানিতে ধুয়ে ঠান্ডা করা হবে।',
            machineNote: 'হট রিন্স ৩/৩ · ৮০°C · ১০ মিনিট'
          },
          ko: {
            title: '80°C 온수 수세 — 3차 (10분) → 고온 배수',
            operatorTask: '마지막 3차 80°C 온수 수세(10분) 후 고온 배수(067)하고 냉수 수세로 전환합니다.',
            machineNote: '온수 수세 3/3 · 80°C · 10분'
          }
        }
      },
      {
        id: 'w-069',
        step: '068–070',
        cmdCode: 'Level In 48% → Runtime 10m → Drain',
        temp: 30,
        tank: 'KIER',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'airplus',
          focusId: 'valve-manifold',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#e0f2fe',
          hmiLine: '069 · Cold Rinse #1 (10m)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Giặt nước lạnh lần 1 (10 phút) & Hạ nhiệt → Xả đáy',
            operatorTask: 'Cấp nước lạnh 48%, chạy 10 phút hạ nhiệt độ mẻ sợi xuống ngưỡng an toàn rồi xả đáy (070).',
            machineNote: 'Cold Rinse 1/2 · 48% · Runtime 10m → Drain'
          },
          bn: {
            title: '১ম ঠান্ডা পানিতে ওয়াশ (১০ মি.) ও ঠান্ডা করা',
            operatorTask: '৪৮% ঠান্ডা পানি দিয়ে ১০ মিনিট চালিয়ে তাপমাত্রা কমিয়ে ড্রেন (০৭০) করা হবে।',
            machineNote: 'ঠান্ডা রিন্স ১/২ · ১০ মিনিট → ড্রেন'
          },
          ko: {
            title: '1차 냉수 수세(10분) 및 냉각 → 배수',
            operatorTask: '냉수 48%를 급수해 10분간 운전하며 온도를 낮춘 뒤 배수(070)합니다.',
            machineNote: '냉수 수세 1/2 · 10분 → 배수'
          }
        }
      },
      {
        id: 'w-072',
        step: '071–073',
        cmdCode: 'Level In 48% → 10m + DT1 Rinse 3x → Drain',
        temp: 25,
        tank: 'DT1',
        prepNo: null,
        markerType: 'normal',
        sceneAction: {
          mode: 'airplus',
          focusId: 'service-tank',
          xray: true,
          yarnColor: '#090d16',
          liquorColor: '#f0f9ff',
          hmiLine: '072 · Cold #2 + DT1 Rinse 3x'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'Giặt nước lạnh lần 2 + Tự tráng sạch DT1 (3 lần) → Xả cuối',
            operatorTask: 'Chạy giặt lạnh lần cuối 10 phút đồng thời máy tự chạy lệnh 756: DT1 Rinse tráng sạch bồn hóa chất DT1 3 lần để chuẩn bị cho mẻ sau, sau đó xả cạn đáy (073).',
            machineNote: 'Cold Rinse 2/2 · 756: DT1 Rinse (3 Times) → Final Drain'
          },
          bn: {
            title: '২য় ঠান্ডা ওয়াশ + DT1 ট্যাংক ৩ বার পরিষ্কার → ফাইনাল ড্রেন',
            operatorTask: 'শেষবার ১০ মিনিট ঠান্ডা পানিতে ধোয়া ও একই সাথে DT1 ট্যাংক ৩ বার অটো রিন্স (756) হয়ে সম্পূর্ণ পানি ড্রেন হবে।',
            machineNote: 'ঠান্ডা রিন্স ২/২ · DT1 ৩ বার রিন্স → ফাইনাল ড্রেন'
          },
          ko: {
            title: '2차 최종 냉수 수세 + DT1 3회 자동 세척 → 최종 배수',
            operatorTask: '최종 냉수 수세 10분과 동시에 DT1 탱크 3회 자동 린스(756)를 수행하여 다음 배치를 준비하고 최종 배수(073)합니다.',
            machineNote: '냉수 수세 2/2 · DT1 3회 세척 → 최종 배수'
          }
        }
      },
      {
        id: 'w-074',
        step: '074',
        cmdCode: '002: Program End',
        temp: 25,
        tank: 'KIER',
        prepNo: null,
        markerType: 'alert',
        sceneAction: {
          mode: 'cone-check',
          focusId: 'yarn-carrier',
          xray: false,
          yarnColor: '#090d16',
          liquorColor: '#f0f9ff',
          hmiLine: '074 · PROGRAM END (0 BAR)'
        },
        chemicals: [],
        i18n: {
          vi: {
            title: 'KẾT THÚC CHƯƠNG TRÌNH (002: Program End) — Mở nắp cẩu sợi!',
            operatorTask: '✅ Mẻ nhuộm BLACK 81-1-519 (395 kg / 316 CONE) đã hoàn tất! Kiểm tra áp kế 0.0 bar và đèn xanh SAFE TO OPEN → Mở nắp nồi khóa nhanh, dùng cẩu trục nâng giá mang sợi ra chuyển sang công đoạn vắt & sấy.',
            machineNote: '002: Program End · 0.0 bar · An toàn mở nắp dỡ mẻ'
          },
          bn: {
            title: 'প্রোগ্রাম সমাপ্ত (002: Program End) — সুতা আনলোড করুন!',
            operatorTask: '✅ BLACK 81-1-519 (৩৯৫ কেজি / ৩১৬ কোন) ব্যাচ সম্পন্ন! চাপ ০.০ bar নিশ্চিত করে ঢাকনা খুলুন এবং ক্রেন দিয়ে ক্যারিয়ার তুলে ড্রাইং সেকশনে পাঠান।',
            machineNote: '002: Program End · ০.০ bar · আনলোডের জন্য নিরাপদ'
          },
          ko: {
            title: '프로그램 종료 (002: Program End) — 도어 개방 및 원사 인출!',
            operatorTask: '✅ BLACK 81-1-519 (395 kg / 316 CONE) 배치 완료! 압력 0.0 bar 및 SAFE TO OPEN 확인 후 도어를 열고 크레인으로 캐리어를 인양하여 탈수·건조 공정으로 이동하세요.',
            machineNote: '002: Program End · 0.0 bar · 안전 인출 가능'
          }
        }
      }
    ]
  }
};
