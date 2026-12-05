import * as THREE from 'three';

/**
 * Generates procedural dark-slate industrial epoxy concrete floor texture with subtle tile seams & sheen variation.
 */
function createEpoxyFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep industrial slate-navy epoxy base
  ctx.fillStyle = '#131f33';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle epoxy micro-speckle texture
  for (let i = 0; i < 2400; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197 + Math.floor(i / 7) * 31) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(148, 163, 184, 0.035)' : 'rgba(7, 13, 24, 0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Expansion joint lines (2x2 concrete slabs per tile)
  ctx.strokeStyle = 'rgba(7, 13, 24, 0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 509, 509);
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  // Soft glossy highlight along slab seams
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(258, 0);
  ctx.lineTo(258, 512);
  ctx.moveTo(0, 258);
  ctx.lineTo(512, 258);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates yellow-black industrial hazard stripe texture for safety perimeter & crane hook.
 */
function createHazardStripeTexture(repeatX = 16) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, 128, 32);

  ctx.fillStyle = '#0f172a';
  for (let x = -32; x < 160; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 32);
    ctx.lineTo(x + 16, 32);
    ctx.lineTo(x + 32, 0);
    ctx.lineTo(x + 16, 0);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates slotted stainless-steel floor drainage grating texture.
 */
function createDrainGrateTexture(repeatX = 14) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#090e18';
  ctx.fillRect(0, 0, 64, 64);

  // Steel grate bars
  ctx.fillStyle = '#64748b';
  for (let y = 0; y < 64; y += 8) {
    ctx.fillRect(0, y, 64, 3);
  }
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 0, 4, 64);
  ctx.fillRect(60, 0, 4, 64);
  ctx.fillRect(30, 0, 4, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates Digital Twin Showroom floor bay stencil graphic (Option 3 tech flair).
 */
function createFloorBayStencilTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 1024, 160);

  // Tech border brackets
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(20, 48); ctx.lineTo(20, 16); ctx.lineTo(70, 16);
  ctx.moveTo(954, 16); ctx.lineTo(1004, 16); ctx.lineTo(1004, 48);
  ctx.moveTo(20, 112); ctx.lineTo(20, 144); ctx.lineTo(70, 144);
  ctx.moveTo(954, 144); ctx.lineTo(1004, 144); ctx.lineTo(1004, 112);
  ctx.stroke();

  // Horizontal accent hairline
  ctx.fillStyle = 'rgba(14, 165, 233, 0.28)';
  ctx.fillRect(72, 16, 880, 2);
  ctx.fillRect(72, 142, 880, 2);

  // Main stencil text
  ctx.fillStyle = 'rgba(224, 242, 254, 0.86)';
  ctx.font = 'bold 46px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("BAY F401  ·  FONG'S ALLWIN-130", 512, 76);

  ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
  ctx.font = 'bold 26px Consolas, monospace';
  ctx.fillText('400 KG  |  HT PACKAGE DYEING  |  SUS 316Ti  |  LLR 1:4  |  FC30EX', 512, 120);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates crisp overhead crane SWL placard texture.
 */
function createCraneSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 504, 88);
  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 42px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SWL 2.0 TON · F401 HOIST', 256, 63);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates digital bench scale LED display texture for the MAN chemical station.
 */
function createScaleReadoutTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#05140c';
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 90);
  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 44px Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('12.56 kg', 236, 62);
  ctx.fillStyle = '#fb923c';
  ctx.font = 'bold 16px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('MAN WEIGHING', 14, 24);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates factory zone safety sign board texture.
 */
function createZoneBoardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0a1628';
  ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = '#0ea5e9';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 500, 308);

  // Top header strip
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(10, 10, 492, 68);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DYE HOUSE · ZONE F401', 256, 56);

  // Safety items
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 24px Consolas, monospace';
  ctx.fillText("FONG'S ALLWIN-130 · 400 KG", 256, 122);

  // Yellow safety banner
  ctx.fillStyle = '#eab308';
  ctx.fillRect(28, 152, 456, 58);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px "Segoe UI", Arial, sans-serif';
  ctx.fillText('⚠  CHECK 0.0 BAR BEFORE OPEN', 256, 190);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
  ctx.fillText('PPE REQUIRED · STEAM 6 BAR · HT 140°C', 256, 254);
  ctx.fillStyle = '#22c55e';
  ctx.font = 'bold 20px Consolas, monospace';
  ctx.fillText('DIGITAL TWIN SOP · VN | বাংলা | 한국어', 256, 290);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates chemical bucket MAN label texture.
 */
function createManBucketLabel() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MAN', 128, 60);
  ctx.font = 'bold 22px Consolas, monospace';
  ctx.fillText('DYE / SODA', 128, 100);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds the Hybrid Industrial Dye House (#1) + High-Tech Digital Twin Showroom (#3) 3D Environment
 * around the FONG'S ALLWIN-130 machine without blocking any camera views or machine hotspots.
 */
export function buildWorkshopEnvironment() {
  const envRoot = new THREE.Group();
  envRoot.name = 'WorkshopShowroomEnvironment';

  // Shared PBR Materials
  const epoxyMat = new THREE.MeshStandardMaterial({
    map: createEpoxyFloorTexture(),
    roughness: 0.42,
    metalness: 0.18
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.55,
    metalness: 0.72
  });

  const structuralSteelMat = new THREE.MeshStandardMaterial({
    color: 0x162032,
    roughness: 0.62,
    metalness: 0.58
  });

  const brushedInoxMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.32,
    metalness: 0.85
  });

  const craneYellowMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.38,
    metalness: 0.25
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.35,
    roughness: 0.2
  });

  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe0f2fe,
    emissiveIntensity: 2.2,
    roughness: 0.1
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x0f1a2d,
    roughness: 0.78,
    metalness: 0.22
  });

  // =========================================================================
  // 1. SHOWROOM-GRADE EPOXY FLOOR + BAY PLINTH LED TRIM + DRAINAGE TRENCHES
  // =========================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), epoxyMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  envRoot.add(floor);

  // Subtle architectural grid blended cleanly over epoxy
  const grid = new THREE.GridHelper(32, 32, 0x1d4ed8, 0x16243a);
  grid.position.y = 0.004;
  grid.material.transparent = true;
  grid.material.opacity = 0.26;
  envRoot.add(grid);

  // Showroom raised bay border & cyan LED accent strip around F401 footprint
  // Machine footprint: x in [-3.15, 4.95], z in [-2.55, 2.85]
  const bayW = 8.4;
  const bayD = 5.6;
  const bayCX = 0.9;
  const bayCZ = 0.15;

  const bayPad = new THREE.Mesh(
    new THREE.BoxGeometry(bayW, 0.032, bayD),
    new THREE.MeshStandardMaterial({ color: 0x172438, roughness: 0.36, metalness: 0.32 })
  );
  bayPad.position.set(bayCX, 0.016, bayCZ);
  bayPad.receiveShadow = true;
  envRoot.add(bayPad);

  // Glowing Cyan Showroom LED Strip along the 4 edges of F401 bay (Option 3)
  const ledThick = 0.038;
  const ledH = 0.018;
  const ledNorth = new THREE.Mesh(new THREE.BoxGeometry(bayW + 0.04, ledH, ledThick), cyanGlowMat);
  ledNorth.position.set(bayCX, 0.035, bayCZ - bayD / 2);
  const ledSouth = ledNorth.clone();
  ledSouth.position.z = bayCZ + bayD / 2;
  const ledWest = new THREE.Mesh(new THREE.BoxGeometry(ledThick, ledH, bayD + 0.04), cyanGlowMat);
  ledWest.position.set(bayCX - bayW / 2, 0.035, bayCZ);
  const ledEast = ledWest.clone();
  ledEast.position.x = bayCX + bayW / 2;
  envRoot.add(ledNorth, ledSouth, ledWest, ledEast);

  // Yellow-Black Industrial Safety Hazard Borders outside the bay (Option 1)
  const hazardMatLong = new THREE.MeshStandardMaterial({
    map: createHazardStripeTexture(22),
    roughness: 0.55,
    metalness: 0.08
  });
  const hazardMatShort = new THREE.MeshStandardMaterial({
    map: createHazardStripeTexture(15),
    roughness: 0.55,
    metalness: 0.08
  });
  const hazW = 0.16;
  const hazFront = new THREE.Mesh(new THREE.PlaneGeometry(bayW + 0.44, hazW), hazardMatLong);
  hazFront.rotation.x = -Math.PI / 2;
  hazFront.position.set(bayCX, 0.008, bayCZ + bayD / 2 + 0.16);
  const hazBack = hazFront.clone();
  hazBack.position.z = bayCZ - bayD / 2 - 0.16;
  const hazLeft = new THREE.Mesh(new THREE.PlaneGeometry(bayD + 0.44, hazW), hazardMatShort);
  hazLeft.rotation.x = -Math.PI / 2;
  hazLeft.rotation.z = Math.PI / 2;
  hazLeft.position.set(bayCX - bayW / 2 - 0.16, 0.008, bayCZ);
  const hazRight = hazLeft.clone();
  hazRight.position.x = bayCX + bayW / 2 + 0.16;
  envRoot.add(hazFront, hazBack, hazLeft, hazRight);

  // Digital Twin Floor Bay Stencil right in front-left of the machine (100% clear of bottom dock!)
  const stencilPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 0.72),
    new THREE.MeshBasicMaterial({
      map: createFloorBayStencilTexture(),
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    })
  );
  stencilPlane.rotation.x = -Math.PI / 2;
  stencilPlane.position.set(-1.35, 0.012, 3.55);
  envRoot.add(stencilPlane);

  // Stainless Steel Slotted Drainage Trenches (left and back of bay — Option 1)
  const grateMat = new THREE.MeshStandardMaterial({
    map: createDrainGrateTexture(18),
    roughness: 0.35,
    metalness: 0.78
  });
  const drainLeft = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.014, 7.6), grateMat);
  drainLeft.position.set(-3.82, 0.007, 0.1);
  drainLeft.receiveShadow = true;
  envRoot.add(drainLeft);

  const drainBack = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.014, 0.42), grateMat);
  drainBack.position.set(1.2, 0.007, -3.28);
  drainBack.receiveShadow = true;
  envRoot.add(drainBack);

  // =========================================================================
  // 2. ANIMATED OVERHEAD SINGLE-GIRDER HOIST CRANE (Cầu trục nâng giá sợi)
  // =========================================================================
  const craneGroup = new THREE.Group();
  const craneY = 5.65;
  const spanHalf = 7.4;

  // Runway rails running along Z on both sides (supported by workshop columns)
  [-spanHalf, spanHalf].forEach((rx) => {
    const runway = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.38, 12.0), darkSteelMat);
    runway.position.set(rx, craneY - 0.38, -0.6);
    craneGroup.add(runway);
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 12.0), brushedInoxMat);
    railTop.position.set(rx, craneY - 0.16, -0.6);
    craneGroup.add(railTop);
  });

  // Main Yellow Bridge Girder spanning directly over F401 Main Kier (z = 0)
  const bridgeGirder = new THREE.Mesh(new THREE.BoxGeometry(spanHalf * 2 + 0.2, 0.44, 0.34), craneYellowMat);
  bridgeGirder.position.set(0, craneY, 0);
  bridgeGirder.castShadow = true;
  craneGroup.add(bridgeGirder);

  // Top & bottom flanges on bridge girder for authentic I-beam profile
  [-0.22, 0.22].forEach((dy) => {
    const flange = new THREE.Mesh(new THREE.BoxGeometry(spanHalf * 2 + 0.2, 0.05, 0.46), darkSteelMat);
    flange.position.set(0, craneY + dy, 0);
    craneGroup.add(flange);
  });

  // End trucks on left & right of girder
  [-spanHalf, spanHalf].forEach((ex) => {
    const truck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 1.35), craneYellowMat);
    truck.position.set(ex, craneY - 0.08, 0);
    craneGroup.add(truck);
  });

  // SWL 2.0 TON Placard facing camera on bridge girder
  const craneSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.36),
    new THREE.MeshBasicMaterial({ map: createCraneSignTexture() })
  );
  craneSign.position.set(2.15, craneY, 0.18);
  craneGroup.add(craneSign);

  // Electric Hoist Trolley centered right above Main Kier (x = 0, z = 0)
  const trolley = new THREE.Group();
  trolley.position.set(0, craneY - 0.42, 0);
  const trolleyBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.62), darkSteelMat);
  const hoistDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.46, 20), brushedInoxMat);
  hoistDrum.rotation.z = Math.PI / 2;
  hoistDrum.position.set(0, -0.06, 0);
  const hoistMotor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.34, 18),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.5 })
  );
  hoistMotor.rotation.z = Math.PI / 2;
  hoistMotor.position.set(0.42, -0.04, 0);
  trolley.add(trolleyBody, hoistDrum, hoistMotor);
  craneGroup.add(trolley);

  // Dynamic Hoist Cables + Hook Block (animated in sync with Yarn Carrier lift!)
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.85 });
  const cableLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 8), cableMat);
  const cableRight = cableLeft.clone();
  cableLeft.position.set(-0.08, 5.3, 0);
  cableRight.position.set(0.08, 5.3, 0);
  craneGroup.add(cableLeft, cableRight);

  const hookBlock = new THREE.Group();
  const blockBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.32, 0.18),
    new THREE.MeshStandardMaterial({ map: createHazardStripeTexture(2), roughness: 0.4, metalness: 0.2 })
  );
  const hookNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 12), darkSteelMat);
  hookNeck.position.y = -0.22;
  const hookCurve = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.026, 10, 20, Math.PI * 1.45),
    darkSteelMat
  );
  hookCurve.position.set(0, -0.34, 0);
  hookCurve.rotation.z = Math.PI * 0.82;
  hookBlock.add(blockBox, hookNeck, hookCurve);
  hookBlock.position.set(0, 5.15, 0);
  craneGroup.add(hookBlock);

  envRoot.add(craneGroup);

  // =========================================================================
  // 3. MAN CHEMICAL WEIGHING STATION (Trạm cân đổ tay cạnh bồn DT1)
  // Positioned cleanly to the right-rear (x = 5.85, z = 0.55) so it never blocks FC30EX!
  // =========================================================================
  const chemStation = new THREE.Group();
  chemStation.position.set(5.45, 0, -0.05);
  chemStation.rotation.y = -0.18;

  // Stainless steel workbench
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 1.85), brushedInoxMat);
  tableTop.position.set(0, 0.92, 0);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  chemStation.add(tableTop);

  const lowerShelf = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.04, 1.72), darkSteelMat);
  lowerShelf.position.set(0, 0.28, 0);
  chemStation.add(lowerShelf);

  [[-0.5, -0.84], [0.5, -0.84], [-0.5, 0.84], [0.5, 0.84]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.92, 10), brushedInoxMat);
    leg.position.set(lx, 0.46, lz);
    chemStation.add(leg);
  });

  // Digital industrial weighing scale on workbench
  const scaleBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.46), darkSteelMat);
  scaleBase.position.set(-0.08, 0.985, 0.42);
  const scalePan = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.42), brushedInoxMat);
  scalePan.position.set(-0.08, 1.03, 0.42);
  const scalePole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 10), brushedInoxMat);
  scalePole.position.set(0.14, 1.24, 0.42);
  const scaleHead = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.34), darkSteelMat);
  scaleHead.position.set(0.14, 1.52, 0.42);
  const scaleDisplay = new THREE.Mesh(
    new THREE.PlaneGeometry(0.30, 0.12),
    new THREE.MeshBasicMaterial({ map: createScaleReadoutTexture() })
  );
  scaleDisplay.position.set(0.095, 1.52, 0.42);
  scaleDisplay.rotation.y = -Math.PI / 2;
  chemStation.add(scaleBase, scalePan, scalePole, scaleHead, scaleDisplay);

  // Orange-labeled MAN chemical bucket sitting right on the scale!
  const manBucketMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 });
  const manBucket = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.32, 20), manBucketMat);
  manBucket.position.set(-0.08, 1.20, 0.42);
  manBucket.castShadow = true;
  const manBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.153, 0.145, 0.14, 20, 1, true),
    new THREE.MeshBasicMaterial({ map: createManBucketLabel() })
  );
  manBand.position.set(-0.08, 1.21, 0.42);
  manBand.rotation.y = -Math.PI / 2;
  chemStation.add(manBucket, manBand);

  // Auxiliary blue chemical drums on lower shelf & beside workbench
  const blueDrumMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.42, metalness: 0.15 });
  const orangeDrumMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.45, metalness: 0.1 });
  const drum1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.58, 22), blueDrumMat);
  drum1.position.set(0.05, 0.59, -0.45);
  const drum2 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.36, 20), orangeDrumMat);
  drum2.position.set(-0.05, 1.13, -0.42);
  chemStation.add(drum1, drum2);

  envRoot.add(chemStation);

  // =========================================================================
  // 4. SPARE YARN CARRIER TROLLEY (Xe đẩy giá 316 ống sợi chờ mẻ kế tiếp)
  // Positioned cleanly to the left (x = -5.1, z = 1.1)
  // =========================================================================
  const spareCart = new THREE.Group();
  spareCart.position.set(-5.15, 0, 1.05);

  // Wheeled steel base frame
  const cartDeck = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.08, 1.58), darkSteelMat);
  cartDeck.position.y = 0.22;
  cartDeck.castShadow = true;
  spareCart.add(cartDeck);

  // 4 Industrial caster wheels
  [[-0.64, -0.64], [0.64, -0.64], [-0.64, 0.64], [0.64, 0.64]].forEach(([wx, wz]) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 14), darkSteelMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, 0.09, wz);
    spareCart.add(wheel);
  });

  // Yellow push handle bar
  const handleL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.85, 10), craneYellowMat);
  handleL.position.set(-0.74, 0.64, -0.58);
  const handleR = handleL.clone();
  handleR.position.z = 0.58;
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.18, 10), craneYellowMat);
  handleBar.rotation.x = Math.PI / 2;
  handleBar.position.set(-0.74, 1.05, 0);
  spareCart.add(handleL, handleR, handleBar);

  // Spare stainless carrier disc + 6 spindles with raw ecru-white cotton yarn cones
  const spareDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.06, 28), brushedInoxMat);
  spareDisc.position.y = 0.30;
  spareCart.add(spareDisc);

  const spareCenterPole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.68, 14), brushedInoxMat);
  spareCenterPole.position.y = 1.14;
  spareCart.add(spareCenterPole);

  const spareRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 10, 18), craneYellowMat);
  spareRing.position.y = 2.02;
  spareCart.add(spareRing);

  const rawYarnMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.88, metalness: 0.0 });
  const coneGeom = new THREE.CylinderGeometry(0.115, 0.135, 0.28, 16);
  const capGeom = new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12);

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const sx = Math.cos(ang) * 0.42;
    const sz = Math.sin(ang) * 0.42;
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.38, 10), brushedInoxMat);
    spindle.position.set(sx, 1.0, sz);
    spareCart.add(spindle);

    for (let layer = 0; layer < 4; layer++) {
      const cone = new THREE.Mesh(coneGeom, rawYarnMat);
      cone.position.set(sx, 0.50 + layer * 0.31, sz);
      cone.castShadow = true;
      spareCart.add(cone);
    }
    const cap = new THREE.Mesh(capGeom, craneYellowMat);
    cap.position.set(sx, 1.69, sz);
    spareCart.add(cap);
  }

  envRoot.add(spareCart);

  // =========================================================================
  // 5. INDUSTRIAL FACTORY BACKDROP (Columns, Back Wall, Utility Headers, High-Bay LEDs & F402 Silhouette)
  // =========================================================================
  // 4 Structural Steel H-Columns (placed at back & mid-sides only — front 180° stays completely open!)
  [[-spanHalf, -5.6], [spanHalf, -5.6], [-spanHalf, 0.0], [spanHalf, 0.0]].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.8, 0.42), structuralSteelMat);
    col.position.set(cx, 3.9, cz);
    envRoot.add(col);
    // Yellow-black protective base bollard sleeve
    const sleeve = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 1.0, 0.46),
      new THREE.MeshStandardMaterial({ map: createHazardStripeTexture(3), roughness: 0.5 })
    );
    sleeve.position.set(cx, 0.5, cz);
    envRoot.add(sleeve);
  });

  // Overhead roof truss beam at back & center
  [-5.6, 0.0].forEach((tz) => {
    const truss = new THREE.Mesh(new THREE.BoxGeometry(spanHalf * 2 + 1.0, 0.32, 0.24), structuralSteelMat);
    truss.position.set(0, 7.6, tz);
    envRoot.add(truss);
  });

  // High-Bay Industrial LED Fixtures casting clean showroom glow
  [[-3.6, -2.6], [0.8, -2.6], [4.8, -2.6], [-2.8, 2.2], [2.8, 2.2]].forEach(([lx, lz]) => {
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.22, 16), darkSteelMat);
    housing.position.set(lx, 7.35, lz);
    const diffuser = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.04, 16), lampGlowMat);
    diffuser.position.set(lx, 7.23, lz);
    envRoot.add(housing, diffuser);
  });

  // Subtle Rear Architectural Cladding Wall (z = -6.0)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(28, 8.2, 0.25), wallMat);
  backWall.position.set(0, 4.1, -6.1);
  backWall.receiveShadow = true;
  envRoot.add(backWall);

  // Horizontal showroom accent trim line along back wall
  const wallAccent = new THREE.Mesh(
    new THREE.BoxGeometry(26, 0.06, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.7 })
  );
  wallAccent.position.set(0, 2.85, -5.95);
  envRoot.add(wallAccent);

  // Elevated Main Factory Utility Pipe Rack along back wall (Red Steam, Blue Cooling, Green Water, Yellow Air)
  const headerDefs = [
    { y: 4.95, color: 0xdc2626 }, // Steam header
    { y: 4.65, color: 0x2563eb }, // Cooling water header
    { y: 4.35, color: 0x16a34a }, // Soft process water header
    { y: 4.05, color: 0xeab308 }  // Compressed air header
  ];
  headerDefs.forEach((h) => {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 24, 14),
      new THREE.MeshStandardMaterial({ color: h.color, roughness: 0.38, metalness: 0.45 })
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, h.y, -5.55);
    envRoot.add(pipe);
  });

  // Pipe rack steel brackets
  for (let bx = -9; bx <= 9; bx += 4.5) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.35, 0.55), darkSteelMat);
    post.position.set(bx, 4.5, -5.65);
    envRoot.add(post);
  }

  // Factory Zone F401 Info Board mounted cleanly in front of wall accent trim (100% readable!)
  const zoneBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.62),
    new THREE.MeshBasicMaterial({ map: createZoneBoardTexture() })
  );
  zoneBoard.position.set(2.85, 2.55, -5.88);
  envRoot.add(zoneBoard);

  // Neighboring Machine F402 Silhouette (far back-left for authentic multi-machine dye house depth)
  const neighborGroup = new THREE.Group();
  neighborGroup.position.set(-9.4, 0, -2.2);
  const dimSteelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.65 });
  const dimBlueMat = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.5, metalness: 0.4 });

  const nKier = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 2.15, 24), dimSteelMat);
  nKier.position.y = 2.3;
  const nDome = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), dimSteelMat);
  nDome.scale.y = 0.45;
  nDome.position.y = 3.4;
  const nFlange = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 0.12, 24), dimBlueMat);
  nFlange.position.y = 3.38;
  const nBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.2, 20), structuralSteelMat);
  nBase.position.y = 0.6;
  const nTank = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.6, 20), dimSteelMat);
  nTank.position.set(1.9, 1.35, 0.4);
  const nCab = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.75, 0.55), dimSteelMat);
  nCab.position.set(1.8, 0.9, 1.7);
  const nBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.22, 10),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.9 })
  );
  nBeacon.position.set(1.8, 1.95, 1.7);
  neighborGroup.add(nKier, nDome, nFlange, nBase, nTank, nCab, nBeacon);
  envRoot.add(neighborGroup);

  /**
   * Smoothly animates the Overhead Hoist Crane hook & cables to follow the Yarn Carrier during Loading / SOP-30m!
   */
  function updateCrane(carrierY, isLoading) {
    // Idle parked neatly above the kier lid at y = 4.92; engages carrier lifting ring when lifting!
    const targetHookY = isLoading ? Math.min(5.05, carrierY + 2.28) : 4.92;
    hookBlock.position.y += (targetHookY - hookBlock.position.y) * 0.14;

    const topAnchorY = craneY - 0.56;
    const bottomAnchorY = hookBlock.position.y + 0.14;
    const cableLen = Math.max(0.2, topAnchorY - bottomAnchorY);
    const cableMidY = bottomAnchorY + cableLen * 0.5;

    cableLeft.scale.y = cableLen;
    cableLeft.position.y = cableMidY;
    cableRight.scale.y = cableLen;
    cableRight.position.y = cableMidY;
  }

  return {
    root: envRoot,
    updateCrane
  };
}
