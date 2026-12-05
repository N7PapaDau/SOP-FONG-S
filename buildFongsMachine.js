import * as THREE from 'three';
import { drawPlcIconCanvas } from './plcIcons.js';

/**
 * Generates procedural brushed stainless steel texture for realistic SUS 316Ti reflections.
 */
function createBrushedSteelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c8d1d9';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const shade = 188 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 9})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Generates yarn-winding texture for realistic yarn packages (cones/cheeses).
 */
function createYarnTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.14)';
  ctx.lineWidth = 2;
  for (let i = -256; i < 512; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 180, 256);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i + 180, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Generates FONG'S ALLWIN industrial nameplate texture.
 */
function createBrandPlateTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  // Deep Fong's navy/teal industrial badge
  const grad = ctx.createLinearGradient(0, 0, 512, 192);
  grad.addColorStop(0, '#072a4a');
  grad.addColorStop(1, '#0b4b78');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 192);

  // Silver border
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 176);

  // Accent stripe
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(24, 134, 464, 6);

  // Brand text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 54px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("FONG'S", 256, 74);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 30px "Segoe UI", Arial, sans-serif';
  ctx.fillText('ALLWIN  HT  PACKAGE  DYEING', 256, 118);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 18px "Segoe UI", Arial, sans-serif';
  ctx.fillText('SUS 316Ti · MAX 140°C · 5.2 BAR · LLR 1:4', 256, 166);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates analog pressure gauge dial texture.
 */
function createGaugeDialTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Red danger zone
  ctx.beginPath();
  ctx.arc(128, 128, 96, -0.35, 0.75);
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 14;
  ctx.stroke();

  // Ticks
  for (let i = 0; i <= 10; i++) {
    const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
    const x1 = 128 + Math.cos(ang) * 86;
    const y1 = 128 + Math.sin(ang) * 86;
    const x2 = 128 + Math.cos(ang) * 106;
    const y2 = 128 + Math.sin(ang) * 106;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = i % 2 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('BAR', 128, 178);

  // Needle
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.lineTo(188, 86);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(128, 128, 11, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates live updatable FC30EX HMI CanvasTexture (768x576).
 * Supports both Tab 1 Structure telemetry (`update`) and Tab 2 Live PLC Process + Sub-Steps (`updateProcess`).
 */
function createHMIScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  function draw(state) {
    ctx.fillStyle = '#091526';
    ctx.fillRect(0, 0, 768, 576);

    // Header bar
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 0, 768, 72);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px "Segoe UI", sans-serif';
    ctx.fillText("FONG'S FC30EX", 24, 48);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('ALLWIN HT-140 · F401', 744, 46);
    ctx.textAlign = 'left';

    // Mode pill
    ctx.fillStyle = state.badgeColor || '#0ea5e9';
    ctx.fillRect(24, 92, 720, 56);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Segoe UI", sans-serif';
    ctx.fillText(`MODE: ${(state.shortLabel || 'I→O').toUpperCase()}`, 40, 129);

    // Telemetry boxes
    const cards = [
      { label: 'TEMP (PT100)', value: `${state.temp.toFixed(1)} °C`, color: '#fb923c', x: 24, y: 170 },
      { label: 'PRESSURE', value: `${state.pressure.toFixed(2)} bar`, color: '#38bdf8', x: 396, y: 170 },
      { label: 'DIFF. ΔP (ILC)', value: `${state.dp.toFixed(2)} bar`, color: '#34d399', x: 24, y: 296 },
      { label: 'REV-PUMP HZ', value: `${state.flowHz} Hz`, color: '#c084fc', x: 396, y: 296 }
    ];

    cards.forEach((c) => {
      ctx.fillStyle = '#11223a';
      ctx.fillRect(c.x, c.y, 348, 108);
      ctx.strokeStyle = '#1e3a5f';
      ctx.lineWidth = 3;
      ctx.strokeRect(c.x, c.y, 348, 108);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 20px "Segoe UI", sans-serif';
      ctx.fillText(c.label, c.x + 18, c.y + 34);

      ctx.fillStyle = c.color;
      ctx.font = 'bold 42px Consolas, monospace';
      ctx.fillText(c.value, c.x + 18, c.y + 88);
    });

    // Bottom interactive CTA button visible on the 3D cabinet from the machine overview!
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(24, 434, 720, 114, 14);
    ctx.fill();
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 31px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.idleCta || '▶ CHẠM MỞ QUY TRÌNH F401', 384, 496);
    ctx.fillStyle = '#bae6fd';
    ctx.font = 'bold 19px Consolas, monospace';
    ctx.fillText('PROC 9999 · BLEACHING | DYEING | WASHING', 384, 530);
    ctx.textAlign = 'left';

    tex.needsUpdate = true;
  }

  /**
   * Interactive FC30EX PLC Simulator screen rendered directly INSIDE the 3D Control Cabinet!
   * Includes interactive bottom-corner touch buttons (Prev / Details / Next) & clickable sub-steps.
   */
  function drawProcess(p) {
    ctx.fillStyle = '#071120';
    ctx.fillRect(0, 0, 768, 576);

    // 1. Top PLC Status Bar
    ctx.fillStyle = '#0a2944';
    ctx.fillRect(0, 0, 768, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px "Segoe UI", sans-serif';
    ctx.fillText(`FONG'S FC30EX  ·  F401  ·  PROC 9999`, 18, 34);

    // Status pill (Manual Simulator Mode — no auto-advancing!)
    const isAlert = p.markerType === 'alert' || p.markerType === 'sop-loop' || p.markerType === 'man';
    const pillColor = p.markerType === 'sop-loop' ? '#e11d48' : (isAlert ? '#d97706' : '#0284c7');
    ctx.fillStyle = pillColor;
    ctx.beginPath();
    ctx.roundRect(610, 10, 142, 32, 16);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Consolas, monospace';
    ctx.textAlign = 'center';
    const curStepNum = (p.stepIdx || 0) + 1;
    const totalSteps = (p.curveTemps || []).length || 1;
    ctx.fillText(`STEP ${curStepNum}/${totalSteps}`, 681, 31);
    ctx.textAlign = 'left';

    // 2. Main Step Hero Panel with Vector PLC Icon (tapping here opens Detail Panel!)
    ctx.fillStyle = p.hoverZone === 'screen' ? '#132a47' : '#0e2038';
    ctx.beginPath();
    ctx.roundRect(16, 62, 736, 100, 12);
    ctx.fill();
    ctx.strokeStyle = p.badgeColor || '#38bdf8';
    ctx.lineWidth = 3;
    ctx.stroke();

    drawPlcIconCanvas(ctx, p.mainIcon || 'runtime', 28, 74, 74);

    ctx.fillStyle = p.badgeColor || '#38bdf8';
    ctx.font = 'bold 19px Consolas, monospace';
    ctx.fillText(`STEP ${p.step}   |   TANK: ${p.tank}`, 116, 96);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 23px "Segoe UI", sans-serif';
    const mainCmd = (p.cmdCode || '').slice(0, 34);
    ctx.fillText(mainCmd, 116, 132);

    // Right-side numeric gauges inside Hero Panel
    ctx.fillStyle = '#091526';
    ctx.beginPath();
    ctx.roundRect(574, 72, 166, 80, 8);
    ctx.fill();
    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 28px Consolas, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${Number(p.temp).toFixed(1)}°C`, 728, 106);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.fillText(`${Number(p.pressure).toFixed(1)} bar · ${p.flowHz}Hz`, 728, 138);
    ctx.textAlign = 'left';

    // 3. Nested Sub-Steps Interactive List (Static manual selection — no auto-tick!)
    ctx.fillStyle = '#0b182b';
    ctx.beginPath();
    ctx.roundRect(16, 172, 736, 224, 12);
    ctx.fill();
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 14px Consolas, monospace';
    ctx.fillText('SUB-STEPS (FC30EX PLC) — TOUCH SCREEN FOR DETAILS', 28, 194);

    const subs = p.subSteps || [];
    const activeSub = Math.min(p.activeSubIdx || 0, Math.max(0, subs.length - 1));
    const maxVisible = 4;
    const startIdx = Math.max(0, Math.min(activeSub - 1, subs.length - maxVisible));
    const visibleSubs = subs.slice(startIdx, startIdx + maxVisible);

    visibleSubs.forEach((sub, row) => {
      const realIdx = startIdx + row;
      const ry = 204 + row * 46;
      const isCur = realIdx === activeSub;

      ctx.fillStyle = isCur ? 'rgba(14, 165, 233, 0.25)' : '#0f2036';
      ctx.beginPath();
      ctx.roundRect(26, ry, 716, 40, 8);
      ctx.fill();
      if (isCur) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      drawPlcIconCanvas(ctx, sub.icon || 'runtime', 34, ry + 5, 30);

      ctx.fillStyle = isCur ? '#38bdf8' : '#94a3b8';
      ctx.font = 'bold 17px Consolas, monospace';
      ctx.fillText(`[${sub.code}]`, 74, ry + 26);

      ctx.fillStyle = isCur ? '#ffffff' : '#cbd5e1';
      ctx.font = isCur ? 'bold 18px "Segoe UI", sans-serif' : '17px "Segoe UI", sans-serif';
      const subText = (sub.param || '').slice(0, 36);
      ctx.fillText(subText, 154, ry + 26);

      if (isCur) {
        ctx.fillStyle = p.badgeColor || '#0ea5e9';
        ctx.beginPath();
        ctx.roundRect(634, ry + 8, 98, 24, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ACTIVE ▸', 683, ry + 24);
        ctx.textAlign = 'left';
      }
    });

    // 4. Compact Live Temperature Curve Strip
    ctx.fillStyle = '#0b182b';
    ctx.beginPath();
    ctx.roundRect(16, 406, 736, 82, 10);
    ctx.fill();
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 2;
    ctx.stroke();

    const temps = p.curveTemps || [25, 60, 60, 30];
    const tMin = p.tempMin || 15;
    const tMax = p.tempMax || 110;
    const gx0 = 36;
    const gx1 = 732;
    const gy0 = 422;
    const gy1 = 474;

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    temps.forEach((tv, idx) => {
      const px = gx0 + (idx / Math.max(1, temps.length - 1)) * (gx1 - gx0);
      const py = gy1 - ((tv - tMin) / (tMax - tMin)) * (gy1 - gy0);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    const curIdx = Math.min(p.stepIdx || 0, Math.max(0, temps.length - 1));
    const curPx = gx0 + (curIdx / Math.max(1, temps.length - 1)) * (gx1 - gx0);
    const curPy = gy1 - ((temps[curIdx] - tMin) / (tMax - tMin)) * (gy1 - gy0);
    ctx.fillStyle = p.badgeColor || '#38bdf8';
    ctx.beginPath();
    ctx.arc(curPx, curPy, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 5. BOTTOM INTERACTIVE TOUCH BUTTONS ON THE 3D SCREEN: [◄ LÙI]  [ℹ XEM CHI TIẾT]  [TIẾP ►]
    const btnY = 498;
    const btnH = 64;

    // Bottom-Left: PREV Button (x: 16..204)
    const prevHover = p.hoverZone === 'prev';
    ctx.fillStyle = prevHover ? '#1e3a5f' : '#12263f';
    ctx.beginPath();
    ctx.roundRect(16, btnY, 188, btnH, 10);
    ctx.fill();
    ctx.strokeStyle = prevHover ? '#7dd3fc' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.prevLabel || '◄ LÙI', 110, btnY + 40);

    // Bottom-Center: TOGGLE DETAILS Button (x: 216..552)
    const detHover = p.hoverZone === 'detail';
    const detOpen = Boolean(p.detailOpen);
    ctx.fillStyle = detOpen ? '#0369a1' : (detHover ? '#164e63' : '#0f2942');
    ctx.beginPath();
    ctx.roundRect(216, btnY, 336, btnH, 10);
    ctx.fill();
    ctx.strokeStyle = detOpen || detHover ? '#7dd3fc' : '#0ea5e9';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 19px "Segoe UI", sans-serif';
    ctx.fillText(detOpen ? (p.detailCloseLabel || '✕ ĐÓNG CHI TIẾT') : (p.detailOpenLabel || 'ℹ CHẠM XEM CHI TIẾT'), 384, btnY + 39);

    // Bottom-Right: NEXT Button (x: 564..752)
    const nextHover = p.hoverZone === 'next';
    ctx.fillStyle = nextHover ? '#0ea5e9' : '#0284c7';
    ctx.beginPath();
    ctx.roundRect(564, btnY, 188, btnH, 10);
    ctx.fill();
    ctx.strokeStyle = nextHover ? '#ffffff' : '#7dd3fc';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Segoe UI", sans-serif';
    ctx.fillText(p.nextLabel || 'TIẾP ►', 658, btnY + 40);
    ctx.textAlign = 'left';

    tex.needsUpdate = true;
  }

  return { texture: tex, update: draw, updateProcess: drawProcess };
}

/**
 * Helper: Creates a smooth bent pipe from an array of Vector3 points.
 */
function createPipe(points, radius, material, componentId) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.18);
  const geom = new THREE.TubeGeometry(curve, 32, radius, 14, false);
  const mesh = new THREE.Mesh(geom, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (componentId) mesh.userData.componentId = componentId;
  return mesh;
}

/**
 * Helper: Tags an entire group hierarchy with componentId for raycasting & highlighting.
 */
function tagComponent(obj, componentId) {
  obj.userData.componentId = componentId;
  obj.traverse((child) => {
    if (child.isMesh) {
      child.userData.componentId = componentId;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

/**
 * Builds the complete interactive 3D FONG'S ALLWIN High Temperature Yarn Package Dyeing Machine.
 */
export function buildFongsMachine() {
  const root = new THREE.Group();
  const brushedTex = createBrushedSteelTexture();
  const yarnTex = createYarnTexture();
  const brandTex = createBrandPlateTexture();
  const gaugeTex = createGaugeDialTexture();
  const hmi = createHMIScreen();

  // === Industrial PBR Materials ===
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xdbe4ec,
    map: brushedTex,
    metalness: 0.86,
    roughness: 0.28
  });

  const vesselShellMat = new THREE.MeshStandardMaterial({
    color: 0xdce6ef,
    map: brushedTex,
    metalness: 0.88,
    roughness: 0.25,
    transparent: false,
    opacity: 1.0
  });

  const polishedSteelMat = new THREE.MeshStandardMaterial({
    color: 0xeaf1f7,
    metalness: 0.94,
    roughness: 0.14
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.72,
    roughness: 0.42
  });

  const fongsBlueMat = new THREE.MeshStandardMaterial({
    color: 0x0c6b9b,
    metalness: 0.45,
    roughness: 0.36
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a74a,
    metalness: 0.85,
    roughness: 0.26
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.1,
    roughness: 0.82
  });

  const safetyYellowMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    metalness: 0.25,
    roughness: 0.4
  });

  const steamRedMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    metalness: 0.38,
    roughness: 0.35
  });

  const coolingBlueMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    metalness: 0.38,
    roughness: 0.35
  });

  const processGreenMat = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    metalness: 0.38,
    roughness: 0.35
  });

  const airYellowMat = new THREE.MeshStandardMaterial({
    color: 0xca8a04,
    metalness: 0.35,
    roughness: 0.38
  });

  const drainGreyMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.65,
    roughness: 0.42
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    metalness: 0.05,
    roughness: 0.08,
    transmission: 0.78,
    transparent: true,
    opacity: 0.55
  });

  const yarnMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    map: yarnTex,
    metalness: 0.02,
    roughness: 0.88
  });

  const dyeLiquorMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0369a1,
    emissiveIntensity: 0.18,
    transparent: true,
    opacity: 0.42,
    roughness: 0.15,
    metalness: 0.1
  });

  const serviceLiquorMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0369a1,
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.72,
    roughness: 0.2
  });

  // Track interactive groups & animated references
  const componentGroups = {};
  const vesselShellMeshes = [];

  // =========================================================
  // BASE SKID & OPERATOR PLATFORM (Environment Structural)
  // =========================================================
  const envGroup = new THREE.Group();

  // Heavy steel machine skid frame
  const skidMat = darkSteelMat;
  const skidPlate = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.14, 3.6), skidMat);
  skidPlate.position.set(0.1, 0.07, 0.1);
  skidPlate.receiveShadow = true;
  envGroup.add(skidPlate);

  // Drainage trench grating at rear
  const trench = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 0.48), new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.5,
    roughness: 0.7
  }));
  trench.position.set(0.1, 0.015, -1.95);
  envGroup.add(trench);

  // Operator Stainless Platform / Mezzanine (rear-right access to lid & service tank)
  const platGroup = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.85), darkSteelMat);
  deck.position.set(2.35, 1.32, -1.05);
  platGroup.add(deck);

  // Platform 4 legs
  [
    [1.15, -1.88],
    [3.55, -1.88],
    [1.15, -0.22],
    [3.55, -0.22]
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.32, 10), darkSteelMat);
    leg.position.set(lx, 0.66, lz);
    platGroup.add(leg);
  });

  // Safety yellow handrails around platform
  const railH = 0.92;
  const railPosts = [
    [1.15, -1.88], [2.35, -1.88], [3.55, -1.88],
    [3.55, -1.05], [3.55, -0.22]
  ];
  railPosts.forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, railH, 8), safetyYellowMat);
    post.position.set(px, 1.32 + railH / 2, pz);
    platGroup.add(post);
  });
  const topRailBack = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.4, 8), safetyYellowMat);
  topRailBack.rotation.z = Math.PI / 2;
  topRailBack.position.set(2.35, 1.32 + railH, -1.88);
  platGroup.add(topRailBack);

  const midRailBack = topRailBack.clone();
  midRailBack.position.y = 1.32 + railH * 0.52;
  platGroup.add(midRailBack);

  const topRailRight = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.66, 8), safetyYellowMat);
  topRailRight.rotation.x = Math.PI / 2;
  topRailRight.position.set(3.55, 1.32 + railH, -1.05);
  platGroup.add(topRailRight);

  const midRailRight = topRailRight.clone();
  midRailRight.position.y = 1.32 + railH * 0.52;
  platGroup.add(midRailRight);

  // Industrial Staircase going up to platform
  for (let s = 0; s < 5; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.24), darkSteelMat);
    step.position.set(3.98 + s * 0.24, 1.12 - s * 0.22, -1.05);
    platGroup.add(step);
  }
  envGroup.add(platGroup);
  root.add(envGroup);

  // =========================================================
  // 01 · MAIN DYE KIER (Nồi nhuộm chính)
  // =========================================================
  const mainKierGroup = new THREE.Group();

  // Outer cylindrical shell
  const kierBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.98, 0.98, 2.15, 48, 1, false),
    vesselShellMat
  );
  kierBody.position.set(0, 2.32, 0);
  mainKierGroup.add(kierBody);
  vesselShellMeshes.push(kierBody);

  // Dished bottom head (torispherical approximation)
  const bottomHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.98, 40, 20, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    steelMat
  );
  bottomHead.scale.set(1, 0.42, 1);
  bottomHead.position.set(0, 1.25, 0);
  mainKierGroup.add(bottomHead);

  // Reinforcement / insulation jacket rings
  [1.45, 2.32, 3.15].forEach((ry) => {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.995, 0.022, 12, 48), polishedSteelMat);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, ry, 0);
    mainKierGroup.add(band);
  });

  // Heavy top neck flange + 20 bolts
  const topFlange = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.11, 48), polishedSteelMat);
  topFlange.position.set(0, 3.42, 0);
  mainKierGroup.add(topFlange);

  for (let b = 0; b < 20; b++) {
    const ang = (b / 20) * Math.PI * 2;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.15, 6), darkSteelMat);
    bolt.position.set(Math.cos(ang) * 1.045, 3.44, Math.sin(ang) * 1.045);
    mainKierGroup.add(bolt);
  }

  // 4 Heavy tubular support legs anchoring kier to skid
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 1.3, 14), darkSteelMat);
    leg.position.set(Math.cos(ang) * 0.88, 0.72, Math.sin(ang) * 0.88);
    mainKierGroup.add(leg);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.24), darkSteelMat);
    foot.position.set(Math.cos(ang) * 0.88, 0.16, Math.sin(ang) * 0.88);
    mainKierGroup.add(foot);
  }

  // Fong's ALLWIN front curved nameplate
  const plateGeom = new THREE.CylinderGeometry(1.01, 1.01, 0.42, 24, 1, true, -0.58, 1.16);
  const plateMat = new THREE.MeshStandardMaterial({
    map: brandTex,
    metalness: 0.35,
    roughness: 0.35
  });
  const nameplate = new THREE.Mesh(plateGeom, plateMat);
  nameplate.position.set(0, 2.72, 0);
  mainKierGroup.add(nameplate);

  // Sight glass porthole on front-right of kier
  const sightRim = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.14, 24), polishedSteelMat);
  sightRim.rotation.x = Math.PI / 2;
  sightRim.position.set(0.38, 2.05, 0.94);
  sightRim.rotation.z = -0.36;
  mainKierGroup.add(sightRim);

  const sightGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.15, 24), glassMat);
  sightGlass.rotation.x = Math.PI / 2;
  sightGlass.position.set(0.38, 2.05, 0.945);
  sightGlass.rotation.z = -0.36;
  mainKierGroup.add(sightGlass);

  // Internal liquor cylinder (visible when X-Ray cutaway is toggled!)
  const kierLiquor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.92, 1.85, 36),
    dyeLiquorMat
  );
  kierLiquor.position.set(0, 2.22, 0);
  mainKierGroup.add(kierLiquor);

  tagComponent(mainKierGroup, 'main-kier');
  componentGroups['main-kier'] = mainKierGroup;
  root.add(mainKierGroup);

  // =========================================================
  // 02 · FAST-LOCKING KIER LID & COUNTERWEIGHT (Nắp nồi khóa nhanh)
  // =========================================================
  const lidPivotGroup = new THREE.Group();
  lidPivotGroup.position.set(-1.14, 3.55, 0); // Pivot hinge column on left

  // Hinge vertical post (stays attached to kier neck)
  const hingePost = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.78, 16), polishedSteelMat);
  hingePost.position.set(-1.14, 3.45, 0);
  hingePost.userData.componentId = 'kier-lid';
  root.add(hingePost);

  const lidAssembly = new THREE.Group();
  lidAssembly.position.set(1.14, 0, 0); // Offset back to center (0, 3.55, 0)

  // Bayonet quick-lock toothed collar ring
  const bayonetRing = new THREE.Mesh(new THREE.CylinderGeometry(1.09, 1.09, 0.12, 48), fongsBlueMat);
  bayonetRing.position.set(0, -0.02, 0);
  lidAssembly.add(bayonetRing);

  // Domed pressure cover
  const lidDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.99, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
    polishedSteelMat
  );
  lidDome.scale.set(1, 0.36, 1);
  lidDome.position.set(0, 0.04, 0);
  lidAssembly.add(lidDome);

  // Pivoting lift arm from hinge post across top of dome to counterweight
  const swingArm = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.1, 0.14), darkSteelMat);
  swingArm.position.set(-0.22, 0.42, 0);
  lidAssembly.add(swingArm);

  // Center spindle connection on dome
  const domeBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.2, 20), polishedSteelMat);
  domeBoss.position.set(0, 0.36, 0);
  lidAssembly.add(domeBoss);

  // Heavy counterweight block on far side of hinge
  const counterWeight = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 20), fongsBlueMat);
  counterWeight.position.set(-1.46, 0.32, 0);
  lidAssembly.add(counterWeight);

  // Pneumatic locking actuator cylinder on front-left of collar
  const lockCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.46, 14), brassMat);
  lockCyl.rotation.z = Math.PI / 2;
  lockCyl.position.set(-0.55, 0.03, 1.04);
  lidAssembly.add(lockCyl);

  // Triple Safety Interlock sensor box (green indicator)
  const interlockBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.14), safetyYellowMat);
  interlockBox.position.set(0.68, 0.06, 0.88);
  lidAssembly.add(interlockBox);

  // Top Analog Pressure Gauge
  const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 10), brassMat);
  gaugeStem.position.set(0.35, 0.42, 0.45);
  lidAssembly.add(gaugeStem);

  const gaugeCase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 24), polishedSteelMat);
  gaugeCase.rotation.x = Math.PI / 2;
  gaugeCase.position.set(0.35, 0.62, 0.45);
  lidAssembly.add(gaugeCase);

  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.105, 24),
    new THREE.MeshBasicMaterial({ map: gaugeTex })
  );
  gaugeFace.position.set(0.35, 0.62, 0.485);
  lidAssembly.add(gaugeFace);

  // Top Safety Relief Valve & Air-Pad Vent
  const reliefValve = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.34, 14), brassMat);
  reliefValve.position.set(-0.36, 0.46, -0.32);
  lidAssembly.add(reliefValve);

  lidPivotGroup.add(lidAssembly);
  tagComponent(lidPivotGroup, 'kier-lid');
  componentGroups['kier-lid'] = lidPivotGroup;
  root.add(lidPivotGroup);

  // =========================================================
  // 03 · QUICK-LOADING CARRIER, SPINDLES & YARN PACKAGES
  // =========================================================
  const carrierGroup = new THREE.Group();
  carrierGroup.position.set(0, 1.34, 0);

  // Distributor base plenum
  const carrierBase = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.80, 0.16, 36), polishedSteelMat);
  carrierBase.position.set(0, 0.08, 0);
  carrierGroup.add(carrierBase);

  // Central lifting column + crane lifting eye
  const liftRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.98, 16), polishedSteelMat);
  liftRod.position.set(0, 1.05, 0);
  carrierGroup.add(liftRod);

  const liftEye = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.022, 12, 24), safetyYellowMat);
  liftEye.position.set(0, 2.08, 0);
  carrierGroup.add(liftEye);

  // 6 Outer Perforated Spindles stacked with 4 Yarn Cones/Cheeses each
  const spindleCoords = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    spindleCoords.push([Math.cos(ang) * 0.52, Math.sin(ang) * 0.52]);
  }

  spindleCoords.forEach(([sx, sz]) => {
    // Perforated spindle tube
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.72, 12), polishedSteelMat);
    spindle.position.set(sx, 0.98, sz);
    carrierGroup.add(spindle);

    // Patented Fong's "Up-Right" Bottom Leak-Proof Disc
    const upRightDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.045, 20), brassMat);
    upRightDisc.position.set(sx, 0.19, sz);
    carrierGroup.add(upRightDisc);

    // 4 stacked yarn packages (cheese / cone)
    for (let k = 0; k < 4; k++) {
      const py = 0.40 + k * 0.365;
      const pkg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.195, 0.33, 24), yarnMat);
      pkg.position.set(sx, py, sz);
      carrierGroup.add(pkg);

      // Spacer ring between packages
      const spacer = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.025, 20), polishedSteelMat);
      spacer.position.set(sx, py + 0.175, sz);
      carrierGroup.add(spacer);
    }

    // Patented Leak-Proof Top Locking Cap
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.07, 18), brassMat);
    topCap.position.set(sx, 1.78, sz);
    carrierGroup.add(topCap);
  });

  tagComponent(carrierGroup, 'yarn-carrier');
  componentGroups['yarn-carrier'] = carrierGroup;
  root.add(carrierGroup);

  // =========================================================
  // 04 · ALL-IN-ONE REVERSIBLE REV-PUMP (Bơm tuần hoàn REV)
  // =========================================================
  const revPumpGroup = new THREE.Group();

  // Vertical suction column directly coupled to kier bottom head
  const suctionCol = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.56, 24), steelMat);
  suctionCol.position.set(0, 0.78, 0);
  revPumpGroup.add(suctionCol);

  // Heavy stainless volute pump casing
  const volute = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 28), polishedSteelMat);
  volute.rotation.x = Math.PI / 2;
  volute.position.set(0, 0.56, 0.42);
  revPumpGroup.add(volute);

  // Mechanical seal cooling housing
  const sealHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.22, 20), brassMat);
  sealHousing.rotation.x = Math.PI / 2;
  sealHousing.position.set(0, 0.56, 0.65);
  revPumpGroup.add(sealHousing);

  // Industrial Inverter-Driven Electric Motor (Fong's Teal-Blue)
  const motorBody = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.68, 24), fongsBlueMat);
  motorBody.rotation.x = Math.PI / 2;
  motorBody.position.set(0, 0.56, 1.12);
  revPumpGroup.add(motorBody);

  // Motor cooling fins
  for (let f = 0; f < 10; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.025, 0.54), fongsBlueMat);
    fin.position.set(0, 0.56, 1.12);
    fin.rotation.z = (f / 10) * Math.PI;
    revPumpGroup.add(fin);
  }

  // Motor terminal junction box
  const termBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.20), darkSteelMat);
  termBox.position.set(0.22, 0.78, 1.08);
  revPumpGroup.add(termBox);

  // Rotating fan impeller at rear of motor (animated!)
  const pumpRotor = new THREE.Group();
  pumpRotor.position.set(0, 0.56, 1.48);
  const rotorHub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), safetyYellowMat);
  rotorHub.rotation.x = Math.PI / 2;
  pumpRotor.add(rotorHub);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.02), safetyYellowMat);
    blade.rotation.z = (b * Math.PI) / 4;
    pumpRotor.add(blade);
  }
  revPumpGroup.add(pumpRotor);

  // Motor support pedestal
  const motorBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.64), darkSteelMat);
  motorBase.position.set(0, 0.24, 1.10);
  revPumpGroup.add(motorBase);

  tagComponent(revPumpGroup, 'rev-pump');
  componentGroups['rev-pump'] = revPumpGroup;
  root.add(revPumpGroup);

  // =========================================================
  // 05 · 180° FLOW REVERSAL DEVICE (Bộ đảo chiều dòng chảy 180°)
  // =========================================================
  const reverserGroup = new THREE.Group();

  // Horizontal discharge duct from REV pump into 180° reversal chamber
  const revPipe = createPipe([
    new THREE.Vector3(-0.22, 0.56, 0.42),
    new THREE.Vector3(-0.92, 0.56, 0.42)
  ], 0.13, steelMat, 'flow-reverser');
  reverserGroup.add(revPipe);

  // Main cylindrical 180° Reversal Valve Body
  const revChamber = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.58, 24), polishedSteelMat);
  revChamber.position.set(-0.95, 0.68, 0.42);
  reverserGroup.add(revChamber);

  // Animated 180° Pneumatic Rotary Actuator on top of chamber
  const reverserActuator = new THREE.Group();
  reverserActuator.position.set(-0.95, 1.06, 0.42);

  const actBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.18), fongsBlueMat);
  reverserActuator.add(actBody);

  // High-visibility directional arrow indicator on top of actuator
  const arrowShaft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.06), safetyYellowMat);
  arrowShaft.position.set(0, 0.12, 0);
  reverserActuator.add(arrowShaft);
  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.14, 12), steamRedMat);
  arrowHead.rotation.z = -Math.PI / 2;
  arrowHead.position.set(0.18, 0.12, 0);
  reverserActuator.add(arrowHead);

  reverserGroup.add(reverserActuator);

  // Return elbow into kier bottom annular jacket
  const revToKier = createPipe([
    new THREE.Vector3(-0.95, 0.78, 0.42),
    new THREE.Vector3(-0.95, 1.08, 0.12),
    new THREE.Vector3(-0.55, 1.15, 0.0)
  ], 0.11, steelMat, 'flow-reverser');
  reverserGroup.add(revToKier);

  tagComponent(reverserGroup, 'flow-reverser');
  componentGroups['flow-reverser'] = reverserGroup;
  root.add(reverserGroup);

  // =========================================================
  // 06 · INTEGRATED MULTI-TUBE HEAT EXCHANGER (Bộ trao đổi nhiệt)
  // =========================================================
  const hxGroup = new THREE.Group();

  // Horizontal stainless shell-and-tube cylinder
  const hxShell = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.55, 28), steelMat);
  hxShell.rotation.z = Math.PI / 2;
  hxShell.position.set(-1.42, 0.68, -0.38);
  hxGroup.add(hxShell);

  // Bolted end flanges on both ends of Heat Exchanger
  [-2.20, -0.64].forEach((fx) => {
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24), polishedSteelMat);
    fl.rotation.z = Math.PI / 2;
    fl.position.set(fx, 0.68, -0.38);
    hxGroup.add(fl);
  });

  // Saddle cradles supporting Heat Exchanger
  [-1.85, -1.0].forEach((sx) => {
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 0.42), darkSteelMat);
    cradle.position.set(sx, 0.34, -0.38);
    hxGroup.add(cradle);
  });

  // Pipe linking Reverser <-> Heat Exchanger <-> Kier
  hxGroup.add(createPipe([
    new THREE.Vector3(-0.95, 0.68, 0.22),
    new THREE.Vector3(-0.95, 0.68, -0.38)
  ], 0.11, steelMat, 'heat-exchanger'));

  hxGroup.add(createPipe([
    new THREE.Vector3(-0.68, 0.78, -0.38),
    new THREE.Vector3(-0.28, 0.92, -0.24)
  ], 0.10, steelMat, 'heat-exchanger'));

  // Red steam inlet pipe + proportional valve into HX
  hxGroup.add(createPipe([
    new THREE.Vector3(-1.85, 1.38, 0.72),
    new THREE.Vector3(-1.85, 1.05, -0.38),
    new THREE.Vector3(-1.85, 0.92, -0.38)
  ], 0.048, steamRedMat, 'heat-exchanger'));

  // Blue cooling water inlet pipe into HX
  hxGroup.add(createPipe([
    new THREE.Vector3(-1.55, 1.25, 0.72),
    new THREE.Vector3(-1.55, 0.98, -0.38),
    new THREE.Vector3(-1.42, 0.92, -0.38)
  ], 0.045, coolingBlueMat, 'heat-exchanger'));

  tagComponent(hxGroup, 'heat-exchanger');
  componentGroups['heat-exchanger'] = hxGroup;
  root.add(hxGroup);

  // =========================================================
  // 07 · SERVICE TANK / CHEMICAL ADDITION TANK (Bồn hóa chất)
  // =========================================================
  const serviceTankGroup = new THREE.Group();
  const stX = 2.25;
  const stZ = 0.52;

  // Tank body
  const stBody = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 1.28, 32), steelMat);
  stBody.position.set(stX, 1.56, stZ);
  serviceTankGroup.add(stBody);

  // Conical bottom
  const stCone = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.34, 32), steelMat);
  stCone.rotation.x = Math.PI;
  stCone.position.set(stX, 0.75, stZ);
  serviceTankGroup.add(stCone);

  // Top rim + half hinged lid
  const stRim = new THREE.Mesh(new THREE.TorusGeometry(0.545, 0.025, 12, 32), polishedSteelMat);
  stRim.rotation.x = Math.PI / 2;
  stRim.position.set(stX, 2.20, stZ);
  serviceTankGroup.add(stRim);

  const stLid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.53, 0.53, 0.04, 24, 1, false, 0, Math.PI * 1.15),
    polishedSteelMat
  );
  stLid.position.set(stX, 2.22, stZ);
  serviceTankGroup.add(stLid);

  // Visible chemical dye bath surface inside open half of service tank
  const serviceLiquor = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 0.08, 24), serviceLiquorMat);
  serviceLiquor.position.set(stX, 2.02, stZ);
  serviceTankGroup.add(serviceLiquor);

  // Overhead Mixer / Agitator Motor & spinning shaft
  const mixerBracket = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.65), darkSteelMat);
  mixerBracket.position.set(stX, 2.26, stZ - 0.12);
  serviceTankGroup.add(mixerBracket);

  const mixerMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.34, 18), fongsBlueMat);
  mixerMotor.position.set(stX, 2.48, stZ);
  serviceTankGroup.add(mixerMotor);

  const mixerShaft = new THREE.Group();
  mixerShaft.position.set(stX, 2.15, stZ);
  const shaftRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.45, 10), polishedSteelMat);
  shaftRod.position.set(0, -0.22, 0);
  mixerShaft.add(shaftRod);
  const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.02), polishedSteelMat);
  paddle.position.set(0, -0.35, 0);
  mixerShaft.add(paddle);
  serviceTankGroup.add(mixerShaft);

  // 3 stainless support legs
  for (let l = 0; l < 3; l++) {
    const ang = (l / 3) * Math.PI * 2 + 0.5;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.92, 10), darkSteelMat);
    leg.position.set(stX + Math.cos(ang) * 0.46, 0.56, stZ + Math.sin(ang) * 0.46);
    serviceTankGroup.add(leg);
  }

  // External sight level glass on service tank
  const stLevelGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 12), glassMat);
  stLevelGlass.position.set(stX + 0.35, 1.56, stZ + 0.48);
  serviceTankGroup.add(stLevelGlass);

  tagComponent(serviceTankGroup, 'service-tank');
  componentGroups['service-tank'] = serviceTankGroup;
  root.add(serviceTankGroup);

  // =========================================================
  // 08 · PROGRESSIVE DOSING PUMP & INJECTION LINE (Bơm định lượng)
  // =========================================================
  const dosingGroup = new THREE.Group();

  // Base pedestal
  const dpBase = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.14, 0.34), darkSteelMat);
  dpBase.position.set(1.56, 0.21, 0.85);
  dosingGroup.add(dpBase);

  // Multistage stainless pump head
  const dpHead = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 20), polishedSteelMat);
  dpHead.rotation.z = Math.PI / 2;
  dpHead.position.set(1.42, 0.44, 0.85);
  dosingGroup.add(dpHead);

  // Dosing electric motor
  const dpMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.36, 20), fongsBlueMat);
  dpMotor.rotation.z = Math.PI / 2;
  dpMotor.position.set(1.72, 0.44, 0.85);
  dosingGroup.add(dpMotor);

  // Proportional dosing control valve (purple-accented actuator)
  const dosingValveHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0x9333ea, metalness: 0.4, roughness: 0.35 })
  );
  dosingValveHead.position.set(1.06, 0.62, 0.85);
  dosingGroup.add(dosingValveHead);

  // Suction pipe from Service Tank cone -> Dosing Pump
  dosingGroup.add(createPipe([
    new THREE.Vector3(stX, 0.60, stZ),
    new THREE.Vector3(2.05, 0.44, 0.85),
    new THREE.Vector3(1.52, 0.44, 0.85)
  ], 0.038, steelMat, 'dosing-pump'));

  // Injection discharge pipe from Dosing Pump -> REV-Pump suction
  dosingGroup.add(createPipe([
    new THREE.Vector3(1.32, 0.44, 0.85),
    new THREE.Vector3(0.82, 0.56, 0.85),
    new THREE.Vector3(0.28, 0.56, 0.42)
  ], 0.036, steelMat, 'dosing-pump'));

  tagComponent(dosingGroup, 'dosing-pump');
  componentGroups['dosing-pump'] = dosingGroup;
  root.add(dosingGroup);

  // =========================================================
  // 09 · HIGH-TEMPERATURE SAMPLE POT (Nồi lấy mẫu cao áp)
  // =========================================================
  const samplePotGroup = new THREE.Group();
  const spX = 1.16;
  const spZ = 0.88;

  // Vertical mini pressure vessel
  const spCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.62, 24), polishedSteelMat);
  spCyl.position.set(spX, 1.98, spZ);
  samplePotGroup.add(spCyl);

  // Top clamp flange & quick-lock handwheel
  const spFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 20), fongsBlueMat);
  spFlange.position.set(spX, 2.31, spZ);
  samplePotGroup.add(spFlange);

  const spWheel = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 10, 20), steamRedMat);
  spWheel.rotation.x = Math.PI / 2;
  spWheel.position.set(spX, 2.42, spZ);
  samplePotGroup.add(spWheel);

  // Mini gauge on Sample Pot
  const spGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 18), polishedSteelMat);
  spGauge.rotation.x = Math.PI / 2;
  spGauge.position.set(spX + 0.16, 2.24, spZ + 0.08);
  samplePotGroup.add(spGauge);

  // Upper & lower isolation connection pipes to Main Kier + red valve handles
  [2.16, 1.78].forEach((py) => {
    samplePotGroup.add(createPipe([
      new THREE.Vector3(0.76, py, 0.62),
      new THREE.Vector3(spX - 0.12, py, spZ)
    ], 0.028, steelMat, 'sample-pot'));

    const vHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.025), steamRedMat);
    vHandle.position.set(0.95, py + 0.06, 0.76);
    samplePotGroup.add(vHandle);
  });

  // Drain/vent pipe at bottom of sample pot
  samplePotGroup.add(createPipe([
    new THREE.Vector3(spX, 1.66, spZ),
    new THREE.Vector3(spX, 1.35, spZ),
    new THREE.Vector3(spX, 1.35, spZ - 0.25)
  ], 0.022, drainGreyMat, 'sample-pot'));

  tagComponent(samplePotGroup, 'sample-pot');
  componentGroups['sample-pot'] = samplePotGroup;
  root.add(samplePotGroup);

  // =========================================================
  // 10 · HOT WATER RESERVE / STOCK TANK (Bồn dự trữ nước nóng)
  // =========================================================
  const reserveGroup = new THREE.Group();
  const rtX = -2.18;
  const rtZ = -1.25;

  const rtBody = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 2.42, 36), steelMat);
  rtBody.position.set(rtX, 1.88, rtZ);
  reserveGroup.add(rtBody);

  const rtTop = new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.34, 36), polishedSteelMat);
  rtTop.position.set(rtX, 3.26, rtZ);
  reserveGroup.add(rtTop);

  // Support legs
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 12), darkSteelMat);
    leg.position.set(rtX + Math.cos(ang) * 0.62, 0.42, rtZ + Math.sin(ang) * 0.62);
    reserveGroup.add(leg);
  }

  // Rapid hot-fill transfer pipe into Main Kier
  reserveGroup.add(createPipe([
    new THREE.Vector3(rtX + 0.65, 0.86, rtZ + 0.25),
    new THREE.Vector3(-1.1, 0.95, -0.95),
    new THREE.Vector3(-0.62, 1.35, -0.65)
  ], 0.075, steelMat, 'reserve-tank'));

  // Teal accent band identifying Hot Water Reserve Tank
  const rtBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.77, 0.77, 0.22, 36),
    new THREE.MeshStandardMaterial({ color: 0x0d9488, metalness: 0.45, roughness: 0.35 })
  );
  rtBand.position.set(rtX, 2.55, rtZ);
  reserveGroup.add(rtBand);

  tagComponent(reserveGroup, 'reserve-tank');
  componentGroups['reserve-tank'] = reserveGroup;
  root.add(reserveGroup);

  // =========================================================
  // 11 · ΔP DIFFERENTIAL PRESSURE, PT100 & MAGNETIC LEVEL GAUGE
  // =========================================================
  const sensorGroup = new THREE.Group();

  // Magnetic Level Gauge vertical column on front-left of kier
  const lvlTube = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1.55, 16), polishedSteelMat);
  lvlTube.position.set(-0.92, 2.22, 0.68);
  sensorGroup.add(lvlTube);

  // Red/white visual level strip
  const lvlBacking = new THREE.Mesh(new THREE.BoxGeometry(0.032, 1.35, 0.015), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
  lvlBacking.position.set(-0.92, 2.22, 0.725);
  sensorGroup.add(lvlBacking);

  const lvlFillBar = new THREE.Mesh(new THREE.BoxGeometry(0.034, 1.05, 0.02), steamRedMat);
  lvlFillBar.position.set(-0.92, 2.08, 0.728);
  sensorGroup.add(lvlFillBar);

  // Top & bottom tapping flanges connecting level column to kier
  [1.55, 2.90].forEach((ly) => {
    sensorGroup.add(createPipe([
      new THREE.Vector3(-0.72, ly, 0.56),
      new THREE.Vector3(-0.92, ly, 0.68)
    ], 0.025, steelMat, 'ilc-sensors'));
  });

  // Differential Pressure (ΔP) Transmitter for ILC
  const dpTransBody = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.14, 20), fongsBlueMat);
  dpTransBody.rotation.x = Math.PI / 2;
  dpTransBody.position.set(-1.12, 1.85, 0.82);
  sensorGroup.add(dpTransBody);

  const dpFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.072, 20),
    new THREE.MeshBasicMaterial({ color: 0x064e3b })
  );
  dpFace.position.set(-1.12, 1.85, 0.895);
  sensorGroup.add(dpFace);

  // Impulse sensing tubes to ΔP transmitter
  sensorGroup.add(createPipe([
    new THREE.Vector3(-0.82, 1.65, 0.55),
    new THREE.Vector3(-1.12, 1.65, 0.82),
    new THREE.Vector3(-1.12, 1.78, 0.82)
  ], 0.014, brassMat, 'ilc-sensors'));

  // PT100 Temperature Probe head
  const pt100Head = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 16), safetyYellowMat);
  pt100Head.rotation.z = Math.PI / 2;
  pt100Head.position.set(-1.04, 2.38, 0.42);
  sensorGroup.add(pt100Head);

  tagComponent(sensorGroup, 'ilc-sensors');
  componentGroups['ilc-sensors'] = sensorGroup;
  root.add(sensorGroup);

  // =========================================================
  // 12 · PNEUMATIC VALVE BANK & AIR+ UTILITY MANIFOLD
  // =========================================================
  const valveBankGroup = new THREE.Group();

  // Vertical utility frame rack on left side
  const rackPost1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.05, 0.06), darkSteelMat);
  rackPost1.position.set(-2.35, 1.12, 0.92);
  valveBankGroup.add(rackPost1);

  const rackPost2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.05, 0.06), darkSteelMat);
  rackPost2.position.set(-1.45, 1.12, 0.92);
  valveBankGroup.add(rackPost2);

  const rackBeam = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.06, 0.06), darkSteelMat);
  rackBeam.position.set(-1.90, 1.52, 0.92);
  valveBankGroup.add(rackBeam);

  // 4 Color-coded industrial pipelines + pneumatic actuators
  const utilities = [
    { x: -2.20, mat: steamRedMat, name: 'steam' },
    { x: -2.00, mat: coolingBlueMat, name: 'cooling' },
    { x: -1.80, mat: processGreenMat, name: 'water' },
    { x: -1.60, mat: airYellowMat, name: 'airplus' }
  ];

  const valveIndicatorMats = {};
  utilities.forEach((u) => {
    // Vertical header pipe
    const vPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1.85, 14), u.mat);
    vPipe.position.set(u.x, 1.05, 0.85);
    valveBankGroup.add(vPipe);

    // Pneumatic diaphragm actuator head
    const actHead = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.14, 18), polishedSteelMat);
    actHead.rotation.x = Math.PI / 2;
    actHead.position.set(u.x, 1.56, 0.98);
    valveBankGroup.add(actHead);

    // Glowing valve open/closed status cap
    const indMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 0.4
    });
    valveIndicatorMats[u.name] = indMat;
    const indCap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 12), indMat);
    indCap.rotation.x = Math.PI / 2;
    indCap.position.set(u.x, 1.56, 1.06);
    valveBankGroup.add(indCap);
  });

  // Yellow compressed Air-Pad / AIR+ pipe rising up into the Kier top neck
  valveBankGroup.add(createPipe([
    new THREE.Vector3(-1.60, 1.95, 0.85),
    new THREE.Vector3(-1.60, 3.12, 0.85),
    new THREE.Vector3(-0.78, 3.12, 0.52)
  ], 0.032, airYellowMat, 'valve-manifold'));

  // Green soft water fill pipe running into Kier lower inlet
  valveBankGroup.add(createPipe([
    new THREE.Vector3(-1.80, 1.05, 0.85),
    new THREE.Vector3(-1.25, 1.05, 0.85),
    new THREE.Vector3(-0.82, 1.32, 0.55)
  ], 0.038, processGreenMat, 'valve-manifold'));

  tagComponent(valveBankGroup, 'valve-manifold');
  componentGroups['valve-manifold'] = valveBankGroup;
  root.add(valveBankGroup);

  // =========================================================
  // 13 · CENTRAL CONTROL CABINET — FONG'S FC30EX (Tủ điều khiển)
  // =========================================================
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(2.58, 0, 2.02);
  cabinetGroup.rotation.y = -0.38;

  // Plinth base
  const cabPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, 0.62), darkSteelMat);
  cabPlinth.position.set(0, 0.07, 0);
  cabinetGroup.add(cabPlinth);

  // Main IP55 Stainless Enclosure
  const cabBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.92, 0.56), steelMat);
  cabBody.position.set(0, 1.10, 0);
  cabinetGroup.add(cabBody);

  // Fong's blue header fascia
  const cabHeader = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.18, 0.03), fongsBlueMat);
  cabHeader.position.set(0, 1.92, 0.285);
  cabinetGroup.add(cabHeader);

  // FC30EX TFT Touch Screen bezel & live Canvas display (enlarged crisp industrial panel)
  const hmiBezel = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.56, 0.045), darkSteelMat);
  hmiBezel.position.set(0, 1.54, 0.285);
  cabinetGroup.add(hmiBezel);

  const hmiScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.51),
    new THREE.MeshBasicMaterial({ map: hmi.texture })
  );
  hmiScreen.position.set(0, 1.54, 0.31);
  hmiScreen.userData.isHmiScreen = true;
  cabinetGroup.add(hmiScreen);

  // Emergency Stop (Red mushroom on yellow base)
  const eStopBase = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.04), safetyYellowMat);
  eStopBase.position.set(0.28, 1.16, 0.29);
  cabinetGroup.add(eStopBase);

  const eStopBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.032, 0.05, 18), steamRedMat);
  eStopBtn.rotation.x = Math.PI / 2;
  eStopBtn.position.set(0.28, 1.16, 0.325);
  cabinetGroup.add(eStopBtn);

  // Start / Stop / Mode Pushbuttons
  [-0.26, -0.14, -0.02].forEach((bx, idx) => {
    const col = idx === 0 ? 0x22c55e : idx === 1 ? 0xef4444 : 0x0ea5e9;
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.035, 14),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.3 })
    );
    btn.rotation.x = Math.PI / 2;
    btn.position.set(bx, 1.16, 0.295);
    cabinetGroup.add(btn);
  });

  // Top 3-color Industrial Stack Light Beacon (Green / Amber / Red)
  const beaconPole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.36, 10), polishedSteelMat);
  beaconPole.position.set(0.30, 2.22, 0);
  cabinetGroup.add(beaconPole);

  const beaconGreenMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.2 });
  const beaconAmberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.15 });
  const beaconRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.1 });

  const bGreen = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 16), beaconGreenMat);
  bGreen.position.set(0.30, 2.42, 0);
  cabinetGroup.add(bGreen);

  const bAmber = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 16), beaconAmberMat);
  bAmber.position.set(0.30, 2.51, 0);
  cabinetGroup.add(bAmber);

  const bRed = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 16), beaconRedMat);
  bRed.position.set(0.30, 2.60, 0);
  cabinetGroup.add(bRed);

  tagComponent(cabinetGroup, 'control-cabinet');
  componentGroups['control-cabinet'] = cabinetGroup;
  root.add(cabinetGroup);

  // =========================================================
  // 14 · LINT FILTER STRAINER & HT DRAIN VALVE (Bầu lọc xơ & Xả nóng)
  // =========================================================
  const lintDrainGroup = new THREE.Group();

  // Stainless basket strainer canister
  const strainerBody = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.52, 22), polishedSteelMat);
  strainerBody.position.set(0.76, 0.48, -0.88);
  lintDrainGroup.add(strainerBody);

  // Quick-open clamp cap on strainer
  const strainerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 20), fongsBlueMat);
  strainerCap.position.set(0.76, 0.76, -0.88);
  lintDrainGroup.add(strainerCap);

  // Pipe from Kier bottom drain -> Lint Filter -> HT Drain Valve -> Trench
  lintDrainGroup.add(createPipe([
    new THREE.Vector3(0.22, 0.65, -0.25),
    new THREE.Vector3(0.76, 0.55, -0.88)
  ], 0.068, drainGreyMat, 'lint-drain'));

  lintDrainGroup.add(createPipe([
    new THREE.Vector3(0.76, 0.34, -0.88),
    new THREE.Vector3(0.76, 0.34, -1.88),
    new THREE.Vector3(0.76, 0.10, -1.92)
  ], 0.065, drainGreyMat, 'lint-drain'));

  // Pneumatic HT Drain Valve actuator
  const htValve = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.20, 16), darkSteelMat);
  htValve.position.set(0.76, 0.56, -1.36);
  lintDrainGroup.add(htValve);

  const htBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 12), steamRedMat);
  htBadge.position.set(0.76, 0.68, -1.36);
  lintDrainGroup.add(htBadge);

  tagComponent(lintDrainGroup, 'lint-drain');
  componentGroups['lint-drain'] = lintDrainGroup;
  root.add(lintDrainGroup);

  // =========================================================
  // ANIMATED 3D FLOW PARTICLES (Liquor Circulation Inside Kier & Dosing)
  // =========================================================
  const flowParticleCount = 180;
  const flowPositions = new Float32Array(flowParticleCount * 3);
  const flowMeta = [];

  for (let i = 0; i < flowParticleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const height = 1.45 + Math.random() * 1.65;
    const progress = Math.random();
    const isDosing = i >= 145;
    flowMeta.push({ angle, height, progress, isDosing, speed: 0.45 + Math.random() * 0.45 });
    flowPositions[i * 3] = 0;
    flowPositions[i * 3 + 1] = height;
    flowPositions[i * 3 + 2] = 0;
  }

  const flowGeo = new THREE.BufferGeometry();
  flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));

  const flowParticleMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.085,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });
  const flowParticles = new THREE.Points(flowGeo, flowParticleMat);
  root.add(flowParticles);

  return {
    root,
    componentGroups,
    vesselShellMat,
    vesselShellMeshes,
    yarnMat,
    dyeLiquorMat,
    serviceLiquorMat,
    flowParticleMat,
    hmi,
    hmiScreenMesh: hmiScreen,
    animRefs: {
      lidPivotGroup,
      carrierGroup,
      pumpRotor,
      reverserActuator,
      mixerShaft,
      kierLiquor,
      serviceLiquor,
      lvlFillBar,
      beaconGreenMat,
      beaconAmberMat,
      beaconRedMat,
      valveIndicatorMats,
      flowParticles,
      flowMeta
    }
  };
}
