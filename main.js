import {
  CATEGORIES,
  MACHINE_COMPONENTS,
  PROCESS_MODES
} from './fongsComponents.js';
import {
  getLocalizedComponent,
  getUI
} from './translations.js';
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

// Detect initial language from URL (?lang=bn|ko|vi) or localStorage
function getInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang && ['vi', 'bn', 'ko'].includes(urlLang)) return urlLang;
  const saved = localStorage.getItem('fongs3d_lang');
  if (saved && ['vi', 'bn', 'ko'].includes(saved)) return saved;
  return 'vi';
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

const modeButtonsWrap = document.getElementById('mode-buttons');
const colorSwatchesWrap = document.getElementById('color-swatches');

const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
const btnCloseSidebar = document.getElementById('btn-close-sidebar');
const btnXray = document.getElementById('btn-xray');
const btnHotspots = document.getElementById('btn-hotspots');
const btnReset = document.getElementById('btn-reset');
const btnShare = document.getElementById('btn-share');
const btnCloseInspector = document.getElementById('btn-close-inspector');
const btnPrevPart = document.getElementById('btn-prev-part');
const btnNextPart = document.getElementById('btn-next-part');

const langButtons = document.querySelectorAll('.lang-btn');

// Share Modal Elements
const shareModal = document.getElementById('share-modal');
const btnCloseShare = document.getElementById('btn-close-share');
const shareUrlInput = document.getElementById('share-url-input');
const btnCopyUrl = document.getElementById('btn-copy-url');
const copyFeedback = document.getElementById('copy-feedback');

// State
let currentLang = getInitialLanguage();
let activeCategory = 'all';
let searchQuery = '';
let selectedComponentRaw = null;
let activeModeId = 'io';
let activeColorHex = DYE_HEXES[0];
let xrayOn = false;
let hotspotsOn = true;

// Initialize 3D Scene
const sceneMgr = new FongsSceneManager(canvasContainer, hotspotLayer, {
  onSelect: (comp) => handleComponentSelected(comp),
  onXRayAutoChange: (enabled) => {
    xrayOn = enabled;
    btnXray.classList.toggle('active', xrayOn);
  }
});

// === Language Switching ===
function setLanguage(lang) {
  if (!['vi', 'bn', 'ko'].includes(lang)) return;
  currentLang = lang;
  localStorage.setItem('fongs3d_lang', lang);
  document.documentElement.lang = lang;

  // Update URL query string silently so copying/sharing preserves language
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState({}, '', url.toString());

  const ui = getUI(lang);
  document.title = ui.pageTitle;

  // Update static UI labels
  document.getElementById('lbl-menu').textContent = ui.menuBtn;
  document.getElementById('lbl-xray').textContent = ui.xrayBtn;
  document.getElementById('lbl-hotspots').textContent = ui.hotspotsBtn;
  document.getElementById('lbl-reset').textContent = ui.resetBtn;
  document.getElementById('lbl-share').textContent = ui.shareBtn;
  document.getElementById('lbl-sidebar-title').textContent = ui.sidebarTitle;
  searchInput.placeholder = ui.searchPlaceholder;
  btnPrevPart.textContent = ui.prevBtn;
  btnNextPart.textContent = ui.nextBtn;

  // Share modal labels
  document.getElementById('lbl-share-title').textContent = ui.shareTitle;
  document.getElementById('lbl-share-hint').textContent = ui.shareHint;
  document.getElementById('lbl-share-lan').textContent = ui.shareLanNote;
  btnCopyUrl.textContent = ui.shareCopyBtn;

  // Highlight active language button
  langButtons.forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  // Update 3D hotspot hover tooltips
  const labelMap = {};
  MACHINE_COMPONENTS.forEach((c) => {
    labelMap[c.id] = getLocalizedComponent(c, lang).name;
  });
  sceneMgr.updateHotspotLabels(labelMap);

  // Re-render dynamic lists & currently open inspector card
  renderCategories();
  renderComponentList();
  renderModeButtons();
  renderColorSwatches();
  if (selectedComponentRaw) {
    renderInspector(selectedComponentRaw);
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

function handleComponentSelected(comp) {
  selectedComponentRaw = comp;
  renderComponentList();

  if (!comp) {
    inspectorPanel.classList.add('closed');
    return;
  }

  // Automatically trigger matching 3D simulation for this component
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

// === Render Category Pills ===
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

// === Render Sidebar Component List ===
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

// === Render Clean On-Demand Inspector Card ===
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

// === Render Bottom Operational Mode Buttons ===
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

  sceneMgr.setProcessMode(modeId);
  renderModeButtons();

  if (moveCamera && modeId === 'loading') {
    sceneMgr.flyTo(
      sceneMgr.defaultCamPos.clone().set(4.8, 4.4, 5.4),
      sceneMgr.defaultTarget.clone().set(0, 2.7, 0),
      0.85
    );
  }
}

// === Render Dye Color Swatches ===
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

// === Share Modal & Native Mobile Share ===
function openShare() {
  const shareUrl = window.location.href;
  const ui = getUI(currentLang);

  // Use native share sheet directly on supported mobile browsers when over HTTPS
  if (navigator.share && window.isSecureContext) {
    navigator.share({
      title: ui.pageTitle,
      url: shareUrl
    }).catch(() => {});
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

// === Controls ===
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
  sceneMgr.clearSelection();
  sceneMgr.resetCamera();
});

btnCloseInspector.addEventListener('click', () => {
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
    sceneMgr.clearSelection();
    leftSidebar.classList.add('collapsed');
    btnToggleSidebar.classList.remove('active');
  } else if (e.key === 'ArrowRight' && selectedComponentRaw) {
    stepComponent(1);
  } else if (e.key === 'ArrowLeft' && selectedComponentRaw) {
    stepComponent(-1);
  }
});

// === Initial Clean Boot ===
applyProcessMode('io', false);
setLanguage(currentLang);
