import {
  CATEGORIES,
  MACHINE_COMPONENTS,
  PROCESS_MODES
} from './fongsComponents.js';
import {
  getLocalizedComponent,
  getUI
} from './translations.js';
import {
  F401_PROCESSES,
  PROCESS_UI
} from './f401DyeingDemo.js';
import {
  F401_STEP_DETAILS,
  SUBSTEP_UI
} from './f401SubSteps.js';
import {
  getPlcIconSvg,
  PLC_ICON_META
} from './plcIcons.js';
import { FongsSceneManager } from './FongsSceneManager.js';

const DYE_HEXES = ['#0ea5e9', '#1d4ed8', '#e11d48', '#10b981', '#9333ea', '#eab308'];

// Maps each component to its matching live 3D simulation when clicked
const COMPONENT_AUTO_ACTION = {
  'kier-lid': { mode: 'loading', xray: false },
  'yarn-carrier': { mode: 'io', xray: true },
  'rev-pump': { mode: 'io', xray: true },
  'flow-reverser': { mode: 'oi', xray: true },
  'heat-exchanger': { mode: 'io', xray: false },
  'service-tank': { mode: 'dosing', xray: false },
  'dosing-pump': { mode: 'dosing', xray: false },
  'valve-manifold': { mode: 'airplus', xray: false },
  'main-kier': { mode: 'io', xray: false }
};

function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang && ['vi', 'bn', 'ko'].includes(urlLang)) return urlLang;
  const saved = localStorage.getItem('fongs3d_lang');
  if (saved && ['vi', 'bn', 'ko'].includes(saved)) return saved;
  return 'vi';
}

function getInitialView() {
  const params = new URLSearchParams(window.location.search);
  return params.get('view') === 'process' ? 'process' : 'structure';
}

// DOM Elements
const canvasContainer = document.getElementById('canvas-container');
const hotspotLayer = document.getElementById('hotspot-layer');
const leftSidebar = document.getElementById('left-sidebar');
const searchInput = document.getElementById('search-input');
const categoryTabs = document.getElementById('category-tabs');
const componentList = document.getElementById('component-list');

const inspectorPanel = document.getElementById('inspector-panel');
const inspCode = document.getElementById('insp-code');
const inspCat = document.getElementById('insp-cat');
const inspName = document.getElementById('insp-name');
const inspEnName = document.getElementById('insp-en-name');
const inspBody = document.getElementById('inspector-body');
const inspProgress = document.getElementById('insp-progress');

const simDock = document.getElementById('sim-dock');
const modeButtonsWrap = document.getElementById('mode-buttons');
const colorSwatchesWrap = document.getElementById('color-swatches');

const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
const btnCloseSidebar = document.getElementById('btn-close-sidebar');
const brandBadgeMain = document.getElementById('brand-badge-main');
const btnExitProgram = document.getElementById('btn-exit-program');
const btnXray = document.getElementById('btn-xray');
const btnHotspots = document.getElementById('btn-hotspots');
const btnReset = document.getElementById('btn-reset');
const btnShare = document.getElementById('btn-share');
const btnCloseInspector = document.getElementById('btn-close-inspector');
const btnPrevPart = document.getElementById('btn-prev-part');
const btnNextPart = document.getElementById('btn-next-part');

const langButtons = document.querySelectorAll('.lang-btn');

// Process F401 Elements (Opened directly by clicking the 3D Control Cabinet / Pin 13!)
const processDock = document.getElementById('process-dock');
const processCard = document.getElementById('process-card');
const procStepBadge = document.getElementById('proc-step-badge');
const procMainIcon = document.getElementById('proc-main-icon');
const procTempBadge = document.getElementById('proc-temp-badge');
const procTankBadge = document.getElementById('proc-tank-badge');
const procCmdCode = document.getElementById('proc-cmd-code');
const procTitle = document.getElementById('proc-title');
const procCardBody = document.getElementById('proc-card-body');
const procProgress = document.getElementById('proc-progress');
const btnCloseProcCard = document.getElementById('btn-close-proc-card');
const btnProcPrev = document.getElementById('btn-proc-prev');
const btnProcNext = document.getElementById('btn-proc-next');
const btnCabinetInfo = document.getElementById('btn-cabinet-info');
const btnCabinetView = document.getElementById('btn-cabinet-view');
const btnToggleGraph = document.getElementById('btn-toggle-graph');
const tempGraphWrap = document.getElementById('temp-graph-wrap');
const stepIconStrip = document.getElementById('step-icon-strip');
const tempGraphSvgHost = document.getElementById('temp-graph-svg-host');
const procToast = document.getElementById('proc-toast');
const subtabBleach = document.getElementById('subtab-bleach');
const subtabDye = document.getElementById('subtab-dye');
const subtabWash = document.getElementById('subtab-wash');

// Share Modal Elements
const shareModal = document.getElementById('share-modal');
const btnCloseShare = document.getElementById('btn-close-share');
const shareUrlInput = document.getElementById('share-url-input');
const btnCopyUrl = document.getElementById('btn-copy-url');
const copyFeedback = document.getElementById('copy-feedback');

function getInitialProcessKey() {
  const params = new URLSearchParams(window.location.search);
  const p = params.get('proc');
  if (p && ['bleaching', 'dyeing', 'washing'].includes(p)) return p;
  return 'bleaching';
}

// State
let currentLang = getInitialLanguage();
let currentView = getInitialView(); // 'structure' | 'process'
let activeProcessKey = getInitialProcessKey(); // 'bleaching' | 'dyeing' | 'washing'
let activeCategory = 'all';
let searchQuery = '';
let selectedComponentRaw = null;
let activeModeId = 'io';
let activeColorHex = DYE_HEXES[0];
let xrayOn = false;
let hotspotsOn = true;

// Process State (Manual interactive HMI simulator — NO auto-run, detail panel CLOSED until tapped!)
let currentStepIdx = 0;
let activeSubStepIdx = 0;
let cabinetViewPinned = true;
let processDetailOpen = false;
let loopRepeatCount = 0;

function getActiveProcess() {
  return F401_PROCESSES[activeProcessKey] || F401_PROCESSES.bleaching;
}

function getStepDetail(stepObj) {
  return F401_STEP_DETAILS[stepObj.id] || { icon: 'runtime', subSteps: [] };
}

function getHmiLabels() {
  const sui = SUBSTEP_UI[currentLang] || SUBSTEP_UI.vi;
  return {
    prevLabel: sui.hmiPrev,
    nextLabel: sui.hmiNext,
    detailOpenLabel: sui.hmiDetailOpen,
    detailCloseLabel: sui.hmiDetailClose
  };
}

// Initialize 3D Scene
const sceneMgr = new FongsSceneManager(canvasContainer, hotspotLayer, {
  onSelect: (comp) => {
    if (currentView === 'process') return;
    // Unified UX: Clicking Hotspot 13 or the 3D Control Cabinet opens the F401 Program directly!
    if (comp && comp.id === 'control-cabinet') {
      setAppView('process');
      return;
    }
    handleComponentSelected(comp);
  },
  onXRayAutoChange: (enabled) => {
    xrayOn = enabled;
    btnXray.classList.toggle('active', xrayOn);
  },
  onHmiTouch: (hit) => {
    if (currentView !== 'process') return;
    // Always dismiss hardware cabinet info card if user interacts with the 3D touchscreen
    inspectorPanel.classList.add('closed');
    if (hit.zone === 'prev') {
      selectProcessStep(currentStepIdx - 1, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
    } else if (hit.zone === 'next') {
      selectProcessStep(currentStepIdx + 1, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
    } else if (hit.zone === 'detail' || hit.zone === 'screen') {
      setProcessDetailOpen(!processDetailOpen);
    } else if (hit.zone === 'substep') {
      activeSubStepIdx = hit.subIdx;
      sceneMgr.setActiveSubStep(hit.subIdx, null);
      setProcessDetailOpen(true);
      syncActiveSubStepHighlight();
    } else if (hit.zone === 'outside' && processDetailOpen) {
      setProcessDetailOpen(false);
    }
  }
});

function setProcessDetailOpen(open) {
  processDetailOpen = Boolean(open);
  if (processDetailOpen) {
    renderProcessCard(getActiveProcess().steps[currentStepIdx]);
    processCard.classList.remove('closed');
  } else {
    processCard.classList.add('closed');
  }
  sceneMgr.setHmiDetailOpen(processDetailOpen, getHmiLabels());
  if (cabinetViewPinned) {
    sceneMgr.focusControlCabinet(processDetailOpen);
  }
}

function updateCabinetButtonUI() {
  const sui = SUBSTEP_UI[currentLang] || SUBSTEP_UI.vi;
  btnCabinetView.classList.toggle('active', cabinetViewPinned);
  btnCabinetView.innerHTML = cabinetViewPinned
    ? `🏭 <span id="lbl-cabinet">${sui.machineBtn}</span>`
    : `🖥️ <span id="lbl-cabinet">${sui.cabinetBtn}</span>`;
  btnCabinetView.title = sui.cabinetTitle;
}

// === Unified Single-Space View Switcher (Machine Overview <-> Control Cabinet Program) ===
function setAppView(view) {
  currentView = view;
  const isProcess = view === 'process';

  const url = new URL(window.location.href);
  if (isProcess) url.searchParams.set('view', 'process');
  else url.searchParams.delete('view');
  window.history.replaceState({}, '', url.toString());

  if (isProcess) {
    leftSidebar.classList.add('collapsed');
    btnToggleSidebar.classList.remove('active');
    btnToggleSidebar.style.display = 'none';
    brandBadgeMain.classList.add('hidden');
    btnExitProgram.classList.remove('hidden');

    inspectorPanel.classList.add('closed');
    simDock.classList.add('hidden');
    processDock.classList.remove('hidden');
    sceneMgr.setHotspotsVisible(false);
    btnHotspots.classList.remove('active');

    cabinetViewPinned = true;
    processDetailOpen = false;
    processCard.classList.add('closed');
    updateCabinetButtonUI();
    selectProcessStep(currentStepIdx, { openDetail: false, skipCameraMove: false });
  } else {
    btnToggleSidebar.style.display = '';
    brandBadgeMain.classList.remove('hidden');
    btnExitProgram.classList.add('hidden');

    processDock.classList.add('hidden');
    processCard.classList.add('closed');
    inspectorPanel.classList.add('closed');
    processDetailOpen = false;
    simDock.classList.remove('hidden');
    hotspotsOn = true;
    sceneMgr.setHotspotsVisible(true);
    btnHotspots.classList.add('active');
    sceneMgr.clearSelection();
    sceneMgr.setDyeColor(activeColorHex);
    applyProcessMode(activeModeId, false);
    sceneMgr.setXRay(false);
    xrayOn = false;
    btnXray.classList.remove('active');
    sceneMgr.resetCamera();
  }
}

btnExitProgram.addEventListener('click', () => setAppView('structure'));

// === Language Switching ===
function setLanguage(lang) {
  if (!['vi', 'bn', 'ko'].includes(lang)) return;
  currentLang = lang;
  localStorage.setItem('fongs3d_lang', lang);
  document.documentElement.lang = lang;

  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState({}, '', url.toString());

  const ui = getUI(lang);
  const pui = PROCESS_UI[lang] || PROCESS_UI.vi;
  const sui = SUBSTEP_UI[lang] || SUBSTEP_UI.vi;
  document.title = ui.pageTitle;

  document.getElementById('lbl-menu').textContent = ui.menuBtn;
  document.getElementById('lbl-back-machine').textContent = sui.backMachineBtn;
  document.getElementById('lbl-cab-info').textContent = sui.cabInfoBtn;
  document.getElementById('lbl-xray').textContent = ui.xrayBtn;
  document.getElementById('lbl-hotspots').textContent = ui.hotspotsBtn;
  document.getElementById('lbl-reset').textContent = ui.resetBtn;
  document.getElementById('lbl-share').textContent = ui.shareBtn;
  document.getElementById('lbl-sidebar-title').textContent = ui.sidebarTitle;
  searchInput.placeholder = ui.searchPlaceholder;
  btnPrevPart.textContent = ui.prevBtn;
  btnNextPart.textContent = ui.nextBtn;
  btnProcPrev.textContent = ui.prevBtn;
  btnProcNext.textContent = ui.nextBtn;

  // Process sub-tab labels & dynamic graph title
  subtabBleach.textContent = pui.tabs.bleaching;
  subtabDye.textContent = pui.tabs.dyeing;
  subtabWash.textContent = pui.tabs.washing;
  document.getElementById('lbl-graph-title').textContent = pui.graphTitles[activeProcessKey] || '';
  document.getElementById('lbl-leg-man').textContent = pui.legendMan;
  document.getElementById('lbl-leg-auto').textContent = pui.legendAuto;
  document.getElementById('lbl-leg-alert').textContent = pui.legendAlert;
  document.getElementById('lbl-leg-sop').textContent = pui.legendSop;
  updateCabinetButtonUI();

  // Share modal labels
  document.getElementById('lbl-share-title').textContent = ui.shareTitle;
  document.getElementById('lbl-share-hint').textContent = ui.shareHint;
  document.getElementById('lbl-share-lan').textContent = ui.shareLanNote;
  btnCopyUrl.textContent = ui.shareCopyBtn;

  langButtons.forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  const labelMap = {};
  MACHINE_COMPONENTS.forEach((c) => {
    labelMap[c.id] = getLocalizedComponent(c, lang).name;
  });
  sceneMgr.updateHotspotLabels(labelMap);

  renderCategories();
  renderComponentList();
  renderModeButtons();
  renderColorSwatches();
  if (selectedComponentRaw && currentView === 'structure') {
    renderInspector(selectedComponentRaw);
  }
  if (currentView === 'process') {
    updateProcessSubtabUI();
    renderStepIconStrip();
    renderTempGraph();
    sceneMgr.setHmiDetailOpen(processDetailOpen, getHmiLabels());
    if (processDetailOpen) {
      renderProcessCard(getActiveProcess().steps[currentStepIdx]);
    }
  } else {
    // Keep the idle 3D Control Cabinet CTA text translated in sync!
    sceneMgr.setProcessMode(activeModeId, sui.hmiIdleCta);
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// === Process F401: 3 Sub-Processes, Dynamic SVG Temperature Graph & Step Card ===
function updateProcessSubtabUI() {
  const pui = PROCESS_UI[currentLang] || PROCESS_UI.vi;
  subtabBleach.classList.toggle('active', activeProcessKey === 'bleaching');
  subtabDye.classList.toggle('active', activeProcessKey === 'dyeing');
  subtabWash.classList.toggle('active', activeProcessKey === 'washing');
  document.getElementById('lbl-graph-title').textContent = pui.graphTitles[activeProcessKey] || '';
}

function setActiveSubProcess(procKey) {
  if (!F401_PROCESSES[procKey]) return;
  activeProcessKey = procKey;
  currentStepIdx = 0;
  loopRepeatCount = 0;
  procToast.classList.add('hidden');

  const url = new URL(window.location.href);
  url.searchParams.set('proc', procKey);
  window.history.replaceState({}, '', url.toString());

  updateProcessSubtabUI();
  selectProcessStep(0, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
}

function renderTempGraph() {
  const proc = getActiveProcess();
  const steps = proc.steps;
  const W = 900;
  const H = 126;
  const padL = 44;
  const padR = 26;
  const padT = 22;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const tMin = proc.tempMin || 15;
  const tMax = proc.tempMax || 110;
  const tempToY = (t) => padT + plotH - ((t - tMin) / (tMax - tMin)) * plotH;
  const idxToX = (i) => padL + (i / Math.max(1, steps.length - 1)) * plotW;

  const points = steps.map((s, i) => ({ x: idxToX(i), y: tempToY(s.temp), s, i }));
  const lineD = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${points[points.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const gridLines = (proc.gridTemps || [25, 60, 90]).map((t) => {
    const y = tempToY(t).toFixed(1);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="4 4" />
      <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#94a3b8" font-size="10" font-family="Consolas, monospace">${t}°C</text>
    `;
  }).join('');

  const nodeColor = (type) => {
    if (type === 'sop-loop') return '#e11d48';
    if (type === 'man') return '#f97316';
    if (type === 'auto') return '#38bdf8';
    if (type === 'alert') return '#facc15';
    return '#64748b';
  };

  // Draw dashed loop-back arc from SOP Cone Check back to Step 028 (P7 +30m)
  const sopIdx = steps.findIndex((st) => st.isFactorySop);
  let loopArcSvg = '';
  if (sopIdx > 0 && typeof steps[sopIdx].loopTargetStepIndex === 'number') {
    const pFrom = points[sopIdx];
    const pTo = points[steps[sopIdx].loopTargetStepIndex];
    const midX = ((pFrom.x + pTo.x) / 2).toFixed(1);
    const arcY = Math.max(8, Math.min(pFrom.y, pTo.y) - 24).toFixed(1);
    loopArcSvg = `
      <path d="M ${pFrom.x.toFixed(1)} ${(pFrom.y - 7).toFixed(1)} Q ${midX} ${arcY} ${pTo.x.toFixed(1)} ${(pTo.y - 7).toFixed(1)}"
            fill="none" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="4 3" />
      <text x="${midX}" y="${Math.max(10, Number(arcY) + 4)}" text-anchor="middle" fill="#fb7185" font-size="9.5" font-weight="800">🔁 +30m</text>
    `;
  }

  const nodesSvg = points.map(({ x, y, s, i }) => {
    const isActive = i === currentStepIdx;
    const col = nodeColor(s.markerType);
    const prepTag = s.isFactorySop ? 'SOP' : (s.prepNo ? `P${s.prepNo}` : (s.markerType === 'alert' ? '!' : ''));
    const xLabel = s.isFactorySop ? 'SOP' : s.step.split('–')[0];
    return `
      <g class="step-node" data-step-idx="${i}">
        ${isActive ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="none" stroke="${col}" stroke-width="2" opacity="0.85" />` : ''}
        <circle class="node-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isActive ? 7.8 : 5.8}" fill="${col}" stroke="#ffffff" stroke-width="${isActive ? 2.2 : 1.4}" />
        ${prepTag ? `<text x="${x.toFixed(1)}" y="${(y - 11).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="9.5" font-weight="800">${prepTag}</text>` : ''}
        <text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="${isActive ? '#ffffff' : (s.isFactorySop ? '#fda4af' : '#94a3b8')}" font-size="9.5" font-weight="${isActive || s.isFactorySop ? 800 : 600}" font-family="Consolas, monospace">${xLabel}</text>
      </g>
    `;
  }).join('');

  tempGraphSvgHost.innerHTML = `
    <svg class="temp-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaD}" fill="url(#tempGrad)" />
      <path d="${lineD}" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linejoin="round" />
      ${loopArcSvg}
      ${nodesSvg}
    </svg>
  `;

  tempGraphSvgHost.querySelectorAll('.step-node').forEach((g) => {
    g.addEventListener('click', () => {
      selectProcessStep(Number(g.dataset.stepIdx), { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
    });
  });
}

function getTankLabel(tankKey, pui) {
  switch (tankKey) {
    case 'PT': return pui.tankPT;
    case 'DT1': return pui.tankDT1;
    case 'SAMPLE': return pui.tankSample;
    case 'DRAIN': return pui.tankDrain;
    default: return pui.tankKier;
  }
}

function renderStepIconStrip() {
  const proc = getActiveProcess();
  stepIconStrip.innerHTML = '';

  proc.steps.forEach((s, idx) => {
    const det = getStepDetail(s);
    const meta = PLC_ICON_META[det.icon] || PLC_ICON_META.runtime;
    const shortStep = s.isFactorySop ? 'SOP' : s.step.split('–')[0];
    const tag = s.prepNo ? `P${s.prepNo}` : (s.markerType === 'alert' ? '!' : '');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `step-icon-btn${idx === currentStepIdx ? ' active' : ''}`;
    btn.style.setProperty('--si-color', meta.color);
    btn.title = `${s.step} · ${s.cmdCode}`;
    btn.innerHTML = `
      <span class="si-glyph">${getPlcIconSvg(det.icon, 22)}</span>
      <span>${shortStep}</span>
      ${tag ? `<span class="si-tag">${tag}</span>` : ''}
    `;
    btn.addEventListener('click', () => {
      selectProcessStep(idx, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
    });
    stepIconStrip.appendChild(btn);
  });

  // Keep active icon scrolled into view smoothly
  const activeEl = stepIconStrip.querySelector('.step-icon-btn.active');
  if (activeEl && activeEl.scrollIntoView) {
    activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function syncActiveSubStepHighlight() {
  const sui = SUBSTEP_UI[currentLang] || SUBSTEP_UI.vi;
  procCardBody.querySelectorAll('.substep-row').forEach((row) => {
    const idx = Number(row.dataset.subIdx);
    const isAct = idx === activeSubStepIdx;
    row.classList.toggle('active', isAct);
    const pill = row.querySelector('.sub-run-pill');
    if (pill) {
      pill.style.display = isAct ? 'inline-block' : 'none';
      pill.textContent = sui.runningTag;
    }
  });
}

function renderProcessCard(stepObj) {
  const pui = PROCESS_UI[currentLang] || PROCESS_UI.vi;
  const sui = SUBSTEP_UI[currentLang] || SUBSTEP_UI.vi;
  const text = stepObj.i18n[currentLang] || stepObj.i18n.vi;
  const det = getStepDetail(stepObj);
  const iconMeta = PLC_ICON_META[det.icon] || PLC_ICON_META.runtime;

  procMainIcon.innerHTML = getPlcIconSvg(det.icon, 26);
  procMainIcon.style.background = iconMeta.color;
  procStepBadge.textContent = `STEP ${stepObj.step}`;
  procTempBadge.textContent = `${stepObj.temp} °C`;
  procTankBadge.textContent = getTankLabel(stepObj.tank, pui);
  procCmdCode.textContent = `${pui.screenLabel}: ${stepObj.cmdCode}`;
  procTitle.textContent = text.title;
  procProgress.textContent = `${currentStepIdx + 1} / ${getActiveProcess().steps.length}`;

  const taskClass =
    stepObj.markerType === 'sop-loop'
      ? 'task-box sop-alert'
      : stepObj.markerType === 'man'
        ? 'task-box man-alert'
        : stepObj.markerType === 'alert'
          ? 'task-box sample-alert'
          : 'task-box';

  const sopHeaderTag = stepObj.isFactorySop
    ? `<div class="sop-pill-tag">${pui.sopTag}</div>`
    : '';

  const loopBannerHtml =
    loopRepeatCount > 0 && stepObj.id === 'step-028'
      ? `<div class="loop-active-banner">${pui.loopNotice} (#${loopRepeatCount})</div>`
      : '';

  const sopDecisionHtml = stepObj.isFactorySop
    ? `
      <div class="sop-decision-box">
        <button id="btn-sop-repeat" type="button" class="sop-btn repeat">${pui.btnLoopRepeat}</button>
        <button id="btn-sop-pass" type="button" class="sop-btn pass">${pui.btnLoopPass}</button>
      </div>
    `
    : '';

  // Nested Sub-Steps HTML
  let subStepsHtml = '';
  if (det.subSteps && det.subSteps.length > 0) {
    const subRows = det.subSteps
      .map((sub, sIdx) => {
        const sMeta = PLC_ICON_META[sub.icon] || PLC_ICON_META.runtime;
        const isAct = sIdx === activeSubStepIdx;
        const subText = (sub.i18n && (sub.i18n[currentLang] || sub.i18n.vi)) || sub.param;
        return `
          <button type="button" class="substep-row${isAct ? ' active' : ''}" data-sub-idx="${sIdx}">
            <span class="sub-icon-badge" style="--sub-color:${sMeta.color}">${getPlcIconSvg(sub.icon, 24)}</span>
            <div class="sub-content">
              <div class="sub-top-line">
                <span class="sub-code-pill">[${sub.code}] · ${sub.param}</span>
                <span class="sub-run-pill" style="display:${isAct ? 'inline-block' : 'none'}">${sui.runningTag}</span>
              </div>
              <div class="sub-desc">${subText}</div>
            </div>
          </button>
        `;
      })
      .join('');
    subStepsHtml = `
      <div class="substeps-section">
        <div class="section-label">⚙️ ${sui.subStepsLabel}</div>
        <div class="substep-list">${subRows}</div>
      </div>
    `;
  }

  let chemHtml = '';
  if (stepObj.chemicals && stepObj.chemicals.length > 0) {
    const rows = stepObj.chemicals
      .map((c) => {
        const isMan = c.station === 'MAN' || c.station === 'TADC';
        const stLabel = pui.stationBadge[c.station] || c.station;
        return `
          <div class="chem-row${isMan ? ' is-man' : ''}">
            <div class="chem-top">
              <span class="station-pill st-${c.station}">Prep ${c.prep} · ${stLabel}</span>
              <span class="chem-amount">${c.actAmount}</span>
            </div>
            <div class="chem-name">${c.name}</div>
            <div class="chem-rel">Recipe: ${c.relAmount}</div>
          </div>
        `;
      })
      .join('');
    chemHtml = `
      <div class="recipe-section">
        <div class="section-label">🧪 ${pui.recipeLabel}</div>
        <div class="chem-list">${rows}</div>
      </div>
    `;
  } else if (!stepObj.isFactorySop) {
    chemHtml = `
      <div class="recipe-section">
        <div class="section-label">🧪 ${pui.recipeLabel}</div>
        <div style="font-size:12px;color:#94a3b8;">${pui.noChem}</div>
      </div>
    `;
  }

  procCardBody.innerHTML = `
    ${loopBannerHtml}
    <div class="${taskClass}">
      ${sopHeaderTag}
      <div class="section-label">👷 ${pui.taskLabel}</div>
      <p>${text.operatorTask}</p>
      <div class="machine-note">${text.machineNote}</div>
    </div>
    ${sopDecisionHtml}
    ${subStepsHtml}
    ${chemHtml}
  `;

  // Clicking any nested sub-step syncs the live 3D FC30EX cabinet screen + orbits to its hardware!
  procCardBody.querySelectorAll('.substep-row').forEach((row) => {
    row.addEventListener('click', () => {
      const sIdx = Number(row.dataset.subIdx);
      const sub = det.subSteps[sIdx];
      activeSubStepIdx = sIdx;
      syncActiveSubStepHighlight();
      sceneMgr.setActiveSubStep(sIdx, cabinetViewPinned ? 'control-cabinet' : (sub && sub.focusId));
    });
  });

  if (stepObj.isFactorySop) {
    document.getElementById('btn-sop-repeat').addEventListener('click', () => {
      loopRepeatCount += 1;
      selectProcessStep(stepObj.loopTargetStepIndex, { openDetail: true, skipCameraMove: false });
    });
    document.getElementById('btn-sop-pass').addEventListener('click', () => {
      loopRepeatCount = 0;
      selectProcessStep(currentStepIdx + 1, { openDetail: true, skipCameraMove: false });
    });
  }

  procCardBody.scrollTop = 0;
}

function selectProcessStep(idx, opts = {}) {
  const proc = getActiveProcess();
  const steps = proc.steps;
  const len = steps.length;
  currentStepIdx = (idx + len) % len;
  activeSubStepIdx = 0;
  const stepObj = steps[currentStepIdx];
  const det = getStepDetail(stepObj);
  const openDetail = typeof opts.openDetail === 'boolean' ? opts.openDetail : processDetailOpen;
  processDetailOpen = openDetail;

  const hmiLabels = getHmiLabels();
  sceneMgr.applyProcessStep(stepObj, {
    mainIcon: det.icon,
    subSteps: det.subSteps,
    activeSubIdx: 0,
    curveTemps: steps.map((s) => s.temp),
    tempMin: proc.tempMin,
    tempMax: proc.tempMax,
    stepIdx: currentStepIdx,
    keepCabinetView: cabinetViewPinned,
    skipCameraMove: Boolean(opts.skipCameraMove),
    detailOpen: processDetailOpen,
    ...hmiLabels
  });

  updateProcessSubtabUI();
  renderStepIconStrip();
  renderTempGraph();
  if (processDetailOpen) {
    renderProcessCard(stepObj);
    processCard.classList.remove('closed');
  } else {
    processCard.classList.add('closed');
  }
}

btnProcPrev.addEventListener('click', () => {
  selectProcessStep(currentStepIdx - 1, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
});
btnProcNext.addEventListener('click', () => {
  selectProcessStep(currentStepIdx + 1, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned });
});
btnCabinetInfo.addEventListener('click', () => {
  const cabComp = MACHINE_COMPONENTS.find((c) => c.id === 'control-cabinet');
  if (!cabComp) return;
  const isAlreadyOpen = !inspectorPanel.classList.contains('closed');
  if (isAlreadyOpen) {
    inspectorPanel.classList.add('closed');
    if (cabinetViewPinned) sceneMgr.focusControlCabinet(false);
    return;
  }
  processDetailOpen = false;
  processCard.classList.add('closed');
  sceneMgr.setHmiDetailOpen(false, getHmiLabels());
  selectedComponentRaw = cabComp;
  renderInspector(cabComp);
  if (cabinetViewPinned) sceneMgr.focusControlCabinet(true);
});
btnCabinetView.addEventListener('click', () => {
  cabinetViewPinned = !cabinetViewPinned;
  updateCabinetButtonUI();
  if (cabinetViewPinned) {
    sceneMgr.focusControlCabinet(processDetailOpen);
  } else {
    selectProcessStep(currentStepIdx, { openDetail: processDetailOpen, skipCameraMove: false });
  }
});
btnCloseProcCard.addEventListener('click', () => setProcessDetailOpen(false));
btnToggleGraph.addEventListener('click', () => {
  const collapsed = tempGraphWrap.classList.toggle('collapsed');
  btnToggleGraph.textContent = collapsed ? '▴' : '▾';
});
subtabBleach.addEventListener('click', () => setActiveSubProcess('bleaching'));
subtabDye.addEventListener('click', () => setActiveSubProcess('dyeing'));
subtabWash.addEventListener('click', () => setActiveSubProcess('washing'));

// === Structure Mode Handlers ===
function handleComponentSelected(comp) {
  selectedComponentRaw = comp;
  renderComponentList();

  if (!comp) {
    inspectorPanel.classList.add('closed');
    return;
  }

  const action = COMPONENT_AUTO_ACTION[comp.id];
  if (action) {
    applyProcessMode(action.mode, false);
    if (typeof action.xray === 'boolean') {
      xrayOn = action.xray;
      sceneMgr.setXRay(xrayOn);
      btnXray.classList.toggle('active', xrayOn);
    }
  }

  renderInspector(comp);
}

function renderCategories() {
  const ui = getUI(currentLang);
  categoryTabs.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill${cat.id === activeCategory ? ' active' : ''}`;
    btn.textContent = ui.categories[cat.id] || cat.label;
    btn.addEventListener('click', () => {
      activeCategory = cat.id;
      renderCategories();
      renderComponentList();
    });
    categoryTabs.appendChild(btn);
  });
}

function renderComponentList() {
  const ui = getUI(currentLang);
  const q = searchQuery.trim().toLowerCase();
  const filtered = MACHINE_COMPONENTS.filter((raw) => {
    const comp = getLocalizedComponent(raw, currentLang);
    const matchCat = activeCategory === 'all' || raw.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      comp.name.toLowerCase().includes(q) ||
      raw.name.toLowerCase().includes(q) ||
      raw.enName.toLowerCase().includes(q) ||
      raw.code.includes(q)
    );
  });

  componentList.innerHTML = '';
  if (filtered.length === 0) {
    componentList.innerHTML = `<div style="padding:12px;font-size:12px;color:#94a3b8;text-align:center;">${ui.noResult}</div>`;
    return;
  }

  filtered.forEach((raw) => {
    const comp = getLocalizedComponent(raw, currentLang);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `comp-item${selectedComponentRaw && selectedComponentRaw.id === raw.id ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="comp-num" style="background:${raw.tagColor}">${raw.code}</span>
      <div class="comp-item-text">
        <div class="comp-item-name">${comp.name}</div>
        <div class="comp-item-en">${raw.enName}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      sceneMgr.selectComponent(raw.id, true);
      leftSidebar.classList.add('collapsed');
      btnToggleSidebar.classList.remove('active');
    });
    componentList.appendChild(btn);
  });
}

function renderInspector(rawComp) {
  const ui = getUI(currentLang);
  const comp = getLocalizedComponent(rawComp, currentLang);
  const idx = MACHINE_COMPONENTS.findIndex((c) => c.id === rawComp.id);

  inspCode.textContent = comp.code;
  inspCode.style.background = comp.tagColor;
  inspCat.textContent = ui.categories[comp.category] || '';
  inspName.textContent = comp.name;
  inspEnName.textContent = comp.enName;
  inspProgress.textContent = `${idx + 1} / ${MACHINE_COMPONENTS.length}`;

  const benefitsHtml = comp.benefits.map((b) => `<li>${b}</li>`).join('');
  const specsHtml = comp.specs
    .map(
      (s) => `
      <div class="spec-box">
        <div class="spec-label">${s.label}</div>
        <div class="spec-value">${s.value}</div>
      </div>
    `
    )
    .join('');
  const sopHtml = comp.sop.map((s) => `<li>${s}</li>`).join('');
  const troubleHtml = comp.troubleshooting.map((t) => `<li>${t}</li>`).join('');

  inspBody.innerHTML = `
    <div class="purpose-box">
      <div class="section-label">${ui.purposeTitle}</div>
      <p>${comp.purpose}</p>
    </div>

    <div class="benefits-box">
      <div class="section-label">${ui.benefitsTitle}</div>
      <ul class="info-list">${benefitsHtml}</ul>
    </div>

    <details class="accordion-item">
      <summary>${ui.specsTitle}</summary>
      <div class="accordion-content">
        <div class="specs-grid">${specsHtml}</div>
      </div>
    </details>

    <details class="accordion-item">
      <summary>${ui.sopTitle}</summary>
      <div class="accordion-content">
        <ul class="info-list">${sopHtml}</ul>
      </div>
    </details>

    <details class="accordion-item">
      <summary>${ui.troubleTitle}</summary>
      <div class="accordion-content">
        <ul class="info-list">${troubleHtml}</ul>
      </div>
    </details>
  `;

  inspBody.scrollTop = 0;
  inspectorPanel.classList.remove('closed');
}

function renderModeButtons() {
  const ui = getUI(currentLang);
  modeButtonsWrap.innerHTML = '';
  PROCESS_MODES.forEach((mode) => {
    const tr = ui.modes[mode.id] || mode;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mode-btn${mode.id === activeModeId ? ' active' : ''}`;
    btn.style.setProperty('--mode-color', mode.badgeColor);
    btn.textContent = tr.shortLabel;
    btn.title = tr.label;
    btn.addEventListener('click', () => applyProcessMode(mode.id, true));
    modeButtonsWrap.appendChild(btn);
  });
}

function applyProcessMode(modeId, moveCamera = true) {
  const mode = PROCESS_MODES.find((m) => m.id === modeId);
  if (!mode) return;
  activeModeId = modeId;

  const sui = SUBSTEP_UI[currentLang] || SUBSTEP_UI.vi;
  sceneMgr.setProcessMode(modeId, sui.hmiIdleCta);
  renderModeButtons();

  if (moveCamera && modeId === 'loading') {
    sceneMgr.flyTo(
      sceneMgr.defaultCamPos.clone().set(4.8, 4.4, 5.4),
      sceneMgr.defaultTarget.clone().set(0, 2.7, 0),
      0.85
    );
  }
}

function renderColorSwatches() {
  const ui = getUI(currentLang);
  colorSwatchesWrap.innerHTML = '';
  DYE_HEXES.forEach((hex, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `swatch-btn${hex === activeColorHex ? ' active' : ''}`;
    btn.style.background = hex;
    btn.title = ui.colors[idx] || hex;
    btn.addEventListener('click', () => {
      activeColorHex = hex;
      sceneMgr.setDyeColor(hex);
      renderColorSwatches();
    });
    colorSwatchesWrap.appendChild(btn);
  });
}

// === Share Modal ===
function openShare() {
  const shareUrl = window.location.href;
  const ui = getUI(currentLang);

  if (navigator.share && window.isSecureContext) {
    navigator.share({ title: ui.pageTitle, url: shareUrl }).catch(() => {});
    return;
  }

  shareUrlInput.value = shareUrl;
  copyFeedback.textContent = '';
  shareModal.classList.remove('hidden');
  shareUrlInput.select();
}

btnShare.addEventListener('click', openShare);
btnCloseShare.addEventListener('click', () => shareModal.classList.add('hidden'));
shareModal.addEventListener('click', (e) => {
  if (e.target === shareModal) shareModal.classList.add('hidden');
});

btnCopyUrl.addEventListener('click', async () => {
  const ui = getUI(currentLang);
  try {
    await navigator.clipboard.writeText(shareUrlInput.value);
  } catch {
    shareUrlInput.select();
    document.execCommand('copy');
  }
  copyFeedback.textContent = `✓ ${ui.shareCopied}`;
});

// === General Controls ===
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderComponentList();
});

btnToggleSidebar.addEventListener('click', () => {
  const isCollapsed = leftSidebar.classList.toggle('collapsed');
  btnToggleSidebar.classList.toggle('active', !isCollapsed);
});

btnCloseSidebar.addEventListener('click', () => {
  leftSidebar.classList.add('collapsed');
  btnToggleSidebar.classList.remove('active');
});

btnXray.addEventListener('click', () => {
  xrayOn = !xrayOn;
  sceneMgr.setXRay(xrayOn);
  btnXray.classList.toggle('active', xrayOn);
});

btnHotspots.addEventListener('click', () => {
  hotspotsOn = !hotspotsOn;
  sceneMgr.setHotspotsVisible(hotspotsOn);
  btnHotspots.classList.toggle('active', hotspotsOn);
});

btnReset.addEventListener('click', () => {
  if (currentView === 'process') {
    setAppView('structure');
    return;
  }
  sceneMgr.clearSelection();
  sceneMgr.resetCamera();
});

btnCloseInspector.addEventListener('click', () => {
  inspectorPanel.classList.add('closed');
  if (currentView === 'process') {
    if (cabinetViewPinned) sceneMgr.focusControlCabinet(false);
    return;
  }
  sceneMgr.clearSelection();
});

function stepComponent(delta) {
  const currentIdx = selectedComponentRaw
    ? MACHINE_COMPONENTS.findIndex((c) => c.id === selectedComponentRaw.id)
    : -1;
  const nextIdx = (currentIdx + delta + MACHINE_COMPONENTS.length) % MACHINE_COMPONENTS.length;
  sceneMgr.selectComponent(MACHINE_COMPONENTS[nextIdx].id, true);
}

btnPrevPart.addEventListener('click', () => stepComponent(-1));
btnNextPart.addEventListener('click', () => stepComponent(1));

window.addEventListener('keydown', (e) => {
  if (document.activeElement === searchInput) return;
  if (e.key === 'Escape') {
    shareModal.classList.add('hidden');
    if (currentView === 'structure') {
      sceneMgr.clearSelection();
      leftSidebar.classList.add('collapsed');
      btnToggleSidebar.classList.remove('active');
    } else if (processDetailOpen || !inspectorPanel.classList.contains('closed')) {
      setProcessDetailOpen(false);
      inspectorPanel.classList.add('closed');
    } else {
      setAppView('structure');
    }
  } else if (e.key === 'ArrowRight') {
    if (currentView === 'process') { selectProcessStep(currentStepIdx + 1, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned }); }
    else if (selectedComponentRaw) stepComponent(1);
  } else if (e.key === 'ArrowLeft') {
    if (currentView === 'process') { selectProcessStep(currentStepIdx - 1, { openDetail: processDetailOpen, skipCameraMove: cabinetViewPinned }); }
    else if (selectedComponentRaw) stepComponent(-1);
  }
});

// === Boot ===
applyProcessMode('io', false);
setLanguage(currentLang);
setAppView(currentView);
