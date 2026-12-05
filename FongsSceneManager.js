import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildFongsMachine } from './buildFongsMachine.js';
import { MACHINE_COMPONENTS, PROCESS_MODES } from './fongsComponents.js';

export class FongsSceneManager {
  constructor(canvasContainer, hotspotLayer, callbacks = {}) {
    this.container = canvasContainer;
    this.hotspotLayer = hotspotLayer;
    this.callbacks = callbacks;

    this.selectedId = null;
    this.hoveredId = null;
    this.xrayEnabled = false;
    this.hotspotsVisible = true;
    this.autoRotate = false;
    this.currentMode = PROCESS_MODES[0]; // default I->O
    this.customFlowMode = null; // 'pt-fill' | 'sample' | 'heat' | null
    this.activeHmiProcess = null; // live state drawn continuously inside 3D FC30EX cabinet
    this.hmiLastRedraw = 0;
    this.currentColor = new THREE.Color('#0ea5e9');

    // Camera transition state
    this.camAnim = null;
    this.defaultCamPos = new THREE.Vector3(5.6, 3.85, 6.2);
    this.defaultTarget = new THREE.Vector3(0.05, 1.85, 0.1);

    // Highlight tracking
    this.originalEmissives = new Map();
    this.highlightedMeshes = [];

    // Hotspot DOM elements map
    this.hotspotEls = new Map();

    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };

    this._initRenderer();
    this._initScene();
    this._initLights();
    this._initFloor();
    this._initMachine();
    this._initHotspots();
    this._bindEvents();
    this.setProcessMode(this.currentMode.id);
    this._animate();
  }

  _initRenderer() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    this.camera.position.copy(this.defaultCamPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 1.8;
    this.controls.maxDistance = 15;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.target.copy(this.defaultTarget);
    this.controls.update();
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0b1220');
    this.scene.fog = new THREE.FogExp2('#0b1220', 0.032);

    // Studio metallic environment map so SUS 316Ti steel reflects authentically
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmrem.dispose();
  }

  _initLights() {
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.85);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(7, 11, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -6.5;
    keyLight.shadow.camera.right = 6.5;
    keyLight.shadow.camera.top = 6.5;
    keyLight.shadow.camera.bottom = -6.5;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-8, 6, -6);
    this.scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xfde68a, 0.55, 16);
    fillLight.position.set(3.5, 3.2, 4.5);
    this.scene.add(fillLight);
  }

  _initFloor() {
    // Factory epoxy concrete floor
    const floorGeom = new THREE.PlaneGeometry(42, 42);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x111a2c,
      roughness: 0.72,
      metalness: 0.15
    });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Subtle engineering grid
    const grid = new THREE.GridHelper(28, 28, 0x1e3a5f, 0x15243b);
    grid.position.y = 0.004;
    this.scene.add(grid);

    // Subtle safety perimeter line around machine footprint
    const perimeterPts = [
      new THREE.Vector3(-3.3, 0.012, -2.5),
      new THREE.Vector3(4.9, 0.012, -2.5),
      new THREE.Vector3(4.9, 0.012, 2.9),
      new THREE.Vector3(-3.3, 0.012, 2.9),
      new THREE.Vector3(-3.3, 0.012, -2.5)
    ];
    const perimGeom = new THREE.BufferGeometry().setFromPoints(perimeterPts);
    const perimLine = new THREE.Line(
      perimGeom,
      new THREE.LineBasicMaterial({ color: 0xeab308, transparent: true, opacity: 0.45 })
    );
    this.scene.add(perimLine);
  }

  _initMachine() {
    this.machine = buildFongsMachine();
    this.scene.add(this.machine.root);
  }

  _initHotspots() {
    this.hotspotLayer.innerHTML = '';
    MACHINE_COMPONENTS.forEach((comp) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = comp.id === 'control-cabinet' ? 'hotspot-pin pin-cabinet' : 'hotspot-pin';
      btn.dataset.id = comp.id;
      btn.style.setProperty('--pin-color', comp.tagColor);
      btn.innerHTML = `
        <span class="pin-pulse"></span>
        <span class="pin-code">${comp.id === 'control-cabinet' ? '🖥️ 13' : comp.code}</span>
        <span class="pin-tooltip">${comp.name}</span>
      `;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectComponent(comp.id, true);
      });
      this.hotspotLayer.appendChild(btn);
      this.hotspotEls.set(comp.id, {
        el: btn,
        worldPos: new THREE.Vector3(...comp.hotspot),
        comp
      });
    });
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      this.camAnim = null; // user grabbed camera
    });

    dom.addEventListener('pointermove', (e) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);

      // Interactive hover zones directly on the 3D FC30EX Control Cabinet screen in Process Mode
      if (this.activeHmiProcess && this.machine.hmiScreenMesh) {
        const screenHits = this.raycaster.intersectObject(this.machine.hmiScreenMesh, false);
        const zone = screenHits.length > 0 ? this._classifyHmiUv(screenHits[0].uv).zone : null;
        if (zone !== this.activeHmiProcess.hoverZone) {
          this.activeHmiProcess.hoverZone = zone;
          this.machine.hmi.updateProcess(this.activeHmiProcess);
        }
        dom.style.cursor = zone ? 'pointer' : 'grab';
        return;
      }

      const hits = this.raycaster.intersectObjects(this.machine.root.children, true);
      const hitComp = this._extractComponentId(hits);

      if (hitComp !== this.hoveredId) {
        this.hoveredId = hitComp;
        dom.style.cursor = hitComp ? 'pointer' : 'grab';
      }
    });

    dom.addEventListener('pointerup', (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // drag orbit, not click

      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      // In Process Mode: clicking directly on the 3D FC30EX screen drives Prev / Next / Sub-step / Details!
      if (this.activeHmiProcess && this.machine.hmiScreenMesh) {
        const screenHits = this.raycaster.intersectObject(this.machine.hmiScreenMesh, false);
        if (screenHits.length > 0 && screenHits[0].uv) {
          const hit = this._classifyHmiUv(screenHits[0].uv);
          if (this.callbacks.onHmiTouch) {
            this.callbacks.onHmiTouch(hit);
          }
          return;
        }
        // Tapping outside the 3D screen closes detail card if open
        if (this.callbacks.onHmiTouch) {
          this.callbacks.onHmiTouch({ zone: 'outside' });
        }
        return;
      }

      const hits = this.raycaster.intersectObjects(this.machine.root.children, true);
      const hitId = this._extractComponentId(hits);
      if (hitId) {
        this.selectComponent(hitId, true);
      } else if (this.selectedId) {
        this.clearSelection();
      }
    });

    window.addEventListener('resize', () => this.resize());
  }

  _extractComponentId(hits) {
    for (const hit of hits) {
      // Skip transparent outer vessel shell when X-ray is active so user can click yarn carrier inside!
      if (this.xrayEnabled && this.machine.vesselShellMeshes.includes(hit.object)) {
        continue;
      }
      if (hit.object.userData && hit.object.userData.componentId) {
        return hit.object.userData.componentId;
      }
    }
    return null;
  }

  resize() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  selectComponent(componentId, animateCamera = true) {
    const comp = MACHINE_COMPONENTS.find((c) => c.id === componentId);
    if (!comp) return;

    this.selectedId = componentId;
    this._applyHighlight(componentId);

    // If user clicks Yarn Carrier while vessel is opaque and closed, auto-enable X-Ray so they can see inside!
    if (componentId === 'yarn-carrier' && !this.xrayEnabled && this.currentMode.id !== 'loading') {
      this.setXRay(true);
      if (this.callbacks.onXRayAutoChange) this.callbacks.onXRayAutoChange(true);
    }

    // Update hotspot active states
    this.hotspotEls.forEach(({ el }, id) => {
      el.classList.toggle('active', id === componentId);
    });

    if (animateCamera) {
      this.flyTo(
        new THREE.Vector3(...comp.cameraPos),
        new THREE.Vector3(...comp.cameraTarget)
      );
    }

    if (this.callbacks.onSelect) {
      this.callbacks.onSelect(comp);
    }
  }

  clearSelection() {
    this.selectedId = null;
    this._clearHighlight();
    this.hotspotEls.forEach(({ el }) => el.classList.remove('active'));
    if (this.callbacks.onSelect) {
      this.callbacks.onSelect(null);
    }
  }

  _clearHighlight() {
    this.highlightedMeshes.forEach((mesh) => {
      const orig = this.originalEmissives.get(mesh);
      if (orig && mesh.material && mesh.material.emissive) {
        mesh.material.emissive.copy(orig.color);
        mesh.material.emissiveIntensity = orig.intensity;
      }
    });
    this.highlightedMeshes = [];
  }

  _applyHighlight(componentId) {
    this._clearHighlight();
    const group = this.machine.componentGroups[componentId];
    if (!group) return;

    const comp = MACHINE_COMPONENTS.find((c) => c.id === componentId);
    const hlColor = new THREE.Color(comp ? comp.tagColor : '#38bdf8');

    group.traverse((child) => {
      if (child.isMesh && child.material && child.material.emissive) {
        // Clone material lazily per mesh if shared so only selected part glows
        if (!child.userData._uniqueMat) {
          child.material = child.material.clone();
          child.userData._uniqueMat = true;
          // Re-track shell mesh material if cloned
          if (this.machine.vesselShellMeshes.includes(child)) {
            this.machine.vesselShellMat = child.material;
          }
        }
        if (!this.originalEmissives.has(child)) {
          this.originalEmissives.set(child, {
            color: child.material.emissive.clone(),
            intensity: child.material.emissiveIntensity
          });
        }
        child.material.emissive.copy(hlColor);
        child.material.emissiveIntensity = 0.35;
        this.highlightedMeshes.push(child);
      }
    });
  }

  flyTo(targetCamPos, targetLookAt, duration = 0.85) {
    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos: targetCamPos.clone(),
      startTarget: this.controls.target.clone(),
      endTarget: targetLookAt.clone(),
      elapsed: 0,
      duration
    };
  }

  resetCamera() {
    this.flyTo(this.defaultCamPos, this.defaultTarget, 0.8);
  }

  setXRay(enabled) {
    this.xrayEnabled = enabled;
    this.machine.vesselShellMeshes.forEach((mesh) => {
      mesh.material.transparent = enabled;
      mesh.material.opacity = enabled ? 0.2 : 1.0;
      mesh.material.depthWrite = !enabled;
      mesh.material.needsUpdate = true;
    });
  }

  setHotspotsVisible(visible) {
    this.hotspotsVisible = visible;
    this.hotspotLayer.style.display = visible ? 'block' : 'none';
  }

  updateHotspotLabels(labelMap) {
    this.hotspotEls.forEach(({ el }, id) => {
      const tip = el.querySelector('.pin-tooltip');
      if (tip && labelMap[id]) {
        tip.textContent = labelMap[id];
      }
    });
  }

  setAutoRotate(enabled) {
    this.autoRotate = enabled;
    this.controls.autoRotate = enabled;
    this.controls.autoRotateSpeed = 1.15;
  }

  setDyeColor(hexColor) {
    this.currentColor.set(hexColor);
    this.machine.yarnMat.color.copy(this.currentColor);
    this.machine.dyeLiquorMat.color.copy(this.currentColor);
    this.machine.dyeLiquorMat.emissive.copy(this.currentColor);
    this.machine.serviceLiquorMat.color.copy(this.currentColor);
    this.machine.serviceLiquorMat.emissive.copy(this.currentColor);
    this.machine.flowParticleMat.color.copy(this.currentColor).lerp(new THREE.Color('#ffffff'), 0.35);
  }

  setProcessMode(modeId, idleCta = null) {
    const mode = PROCESS_MODES.find((m) => m.id === modeId);
    if (!mode) return;
    this.currentMode = mode;
    this.customFlowMode = null;
    this.activeHmiProcess = null;
    if (idleCta) this._lastIdleCta = idleCta;

    // Update live FC30EX HMI canvas display
    this.machine.hmi.update({ ...mode, idleCta: this._lastIdleCta });

    // Update Stack Light Beacon on top of FC30EX cabinet
    const { beaconGreenMat, beaconAmberMat, beaconRedMat, valveIndicatorMats } = this.machine.animRefs;
    const isLoading = mode.id === 'loading';
    beaconGreenMat.emissiveIntensity = isLoading ? 0.1 : 1.35;
    beaconAmberMat.emissiveIntensity = isLoading ? 1.45 : (mode.id === 'dosing' ? 0.9 : 0.12);
    beaconRedMat.emissiveIntensity = 0.08;

    // Update utility valve indicator glows
    const setValve = (key, active) => {
      const m = valveIndicatorMats[key];
      if (!m) return;
      m.color.setHex(active ? 0x22c55e : 0x475569);
      m.emissive.setHex(active ? 0x22c55e : 0x000000);
      m.emissiveIntensity = active ? 0.9 : 0.0;
    };

    setValve('steam', mode.id === 'io' || mode.id === 'oi');
    setValve('cooling', mode.id === 'airplus');
    setValve('water', mode.id === 'airplus' || mode.id === 'dosing');
    setValve('airplus', mode.id === 'airplus' || mode.id === 'io' || mode.id === 'oi');
  }

  /**
   * Drives the entire 3D machine + live FC30EX Control Cabinet HMI to demonstrate a real F401 Process Step.
   */
  applyProcessStep(stepObj, options = {}) {
    const act = stepObj.sceneAction;
    if (!act) return;

    const baseModeId =
      act.mode === 'cone-check'
        ? 'loading'
        : (act.mode === 'pt-fill' || act.mode === 'heat' || act.mode === 'sample'
          ? 'io'
          : act.mode);
    this.setProcessMode(baseModeId);
    this.customFlowMode = act.mode;

    if (act.yarnColor) {
      this.machine.yarnMat.color.set(act.yarnColor);
    }
    if (act.liquorColor) {
      const liqCol = new THREE.Color(act.liquorColor);
      this.machine.dyeLiquorMat.color.copy(liqCol);
      this.machine.dyeLiquorMat.emissive.copy(liqCol);
      this.machine.serviceLiquorMat.color.copy(liqCol);
      this.machine.serviceLiquorMat.emissive.copy(liqCol);
      this.machine.flowParticleMat.color.copy(liqCol).lerp(new THREE.Color('#38bdf8'), 0.55);
    }

    const badgeColor =
      stepObj.markerType === 'sop-loop'
        ? '#e11d48'
        : stepObj.markerType === 'man'
          ? '#f97316'
          : stepObj.markerType === 'alert'
            ? '#eab308'
            : '#0ea5e9';

    // Store rich HMI state for the interactive 3D Control Cabinet touchscreen (manual control, no auto-run)
    this.activeHmiProcess = {
      step: stepObj.step,
      cmdCode: stepObj.cmdCode,
      tank: stepObj.tank,
      temp: Number(stepObj.temp || 25),
      pressure: act.mode === 'cone-check' ? 0.0 : (stepObj.temp >= 60 ? 2.0 : 0.5),
      flowHz: act.mode === 'cone-check' ? 0 : 47,
      markerType: stepObj.markerType,
      badgeColor,
      mainIcon: options.mainIcon || 'runtime',
      subSteps: options.subSteps || [],
      activeSubIdx: options.activeSubIdx || 0,
      curveTemps: options.curveTemps || [25, 60, 60],
      tempMin: options.tempMin || 15,
      tempMax: options.tempMax || 110,
      stepIdx: options.stepIdx || 0,
      detailOpen: Boolean(options.detailOpen),
      prevLabel: options.prevLabel || '◄ LÙI',
      nextLabel: options.nextLabel || 'TIẾP ►',
      detailOpenLabel: options.detailOpenLabel || 'ℹ CHẠM XEM CHI TIẾT',
      detailCloseLabel: options.detailCloseLabel || '✕ ĐÓNG CHI TIẾT',
      hoverZone: null
    };
    this.machine.hmi.updateProcess(this.activeHmiProcess);

    const { beaconGreenMat, beaconAmberMat, beaconRedMat, valveIndicatorMats } = this.machine.animRefs;
    const isAlert = act.mode === 'sample' || act.mode === 'cone-check' || stepObj.markerType === 'man';
    beaconGreenMat.emissiveIntensity = (act.mode === 'sample' || act.mode === 'cone-check') ? 0.15 : 1.3;
    beaconAmberMat.emissiveIntensity = isAlert ? 1.8 : 0.12;
    beaconRedMat.emissiveIntensity = act.mode === 'cone-check' ? 1.2 : 0.08;

    if (valveIndicatorMats.steam) {
      const heating = act.mode === 'heat' || stepObj.temp >= 60;
      valveIndicatorMats.steam.color.setHex(heating ? 0xef4444 : 0x475569);
      valveIndicatorMats.steam.emissive.setHex(heating ? 0xef4444 : 0x000000);
      valveIndicatorMats.steam.emissiveIntensity = heating ? 1.1 : 0;
    }

    // Primary view in Process Mode: keep camera cleanly framed on the 3D Control Cabinet touchscreen!
    if (options.keepCabinetView) {
      this.setXRay(Boolean(act.xray));
      if (this.callbacks.onXRayAutoChange) this.callbacks.onXRayAutoChange(Boolean(act.xray));
      this._clearHighlight();
      if (!options.skipCameraMove) {
        this.focusControlCabinet(Boolean(options.detailOpen));
      }
      return;
    }

    if (act.mode === 'cone-check') {
      this.setXRay(false);
      if (this.callbacks.onXRayAutoChange) this.callbacks.onXRayAutoChange(false);
      this._applyHighlight('yarn-carrier');
      this.flyTo(new THREE.Vector3(4.2, 4.3, 4.9), new THREE.Vector3(0, 2.85, 0), 0.95);
      return;
    }

    this.setXRay(Boolean(act.xray));
    if (this.callbacks.onXRayAutoChange) {
      this.callbacks.onXRayAutoChange(Boolean(act.xray));
    }

    const focusTargetId = options.focusOverride || act.focusId;
    if (focusTargetId) {
      this._applyHighlight(focusTargetId);
      const comp = MACHINE_COMPONENTS.find((c) => c.id === focusTargetId);
      if (comp) {
        this.flyTo(
          new THREE.Vector3(...comp.cameraPos),
          new THREE.Vector3(...comp.cameraTarget),
          0.9
        );
      }
    }
  }

  _classifyHmiUv(uv) {
    const px = uv.x * 768;
    const py = (1 - uv.y) * 576;

    // Bottom interactive touch bar: [◄ LÙI] | [ℹ CHI TIẾT] | [TIẾP ►]
    if (py >= 492 && py <= 572) {
      if (px <= 210) return { zone: 'prev' };
      if (px >= 558) return { zone: 'next' };
      return { zone: 'detail' };
    }

    // Sub-step rows area (y: 204..388, 46px each)
    if (py >= 204 && py <= 388 && this.activeHmiProcess) {
      const subs = this.activeHmiProcess.subSteps || [];
      const activeSub = Math.min(this.activeHmiProcess.activeSubIdx || 0, Math.max(0, subs.length - 1));
      const startIdx = Math.max(0, Math.min(activeSub - 1, subs.length - 4));
      const row = Math.floor((py - 204) / 46);
      const subIdx = startIdx + row;
      if (subIdx >= 0 && subIdx < subs.length) {
        return { zone: 'substep', subIdx };
      }
    }

    return { zone: 'screen' };
  }

  setHmiDetailOpen(isOpen, labels = {}) {
    if (!this.activeHmiProcess) return;
    this.activeHmiProcess.detailOpen = Boolean(isOpen);
    if (labels.prevLabel) this.activeHmiProcess.prevLabel = labels.prevLabel;
    if (labels.nextLabel) this.activeHmiProcess.nextLabel = labels.nextLabel;
    if (labels.detailOpenLabel) this.activeHmiProcess.detailOpenLabel = labels.detailOpenLabel;
    if (labels.detailCloseLabel) this.activeHmiProcess.detailCloseLabel = labels.detailCloseLabel;
    this.machine.hmi.updateProcess(this.activeHmiProcess);
  }

  setActiveSubStep(subIdx, focusId = null) {
    if (this.activeHmiProcess) {
      this.activeHmiProcess.activeSubIdx = subIdx;
      this.machine.hmi.updateProcess(this.activeHmiProcess);
    }
    if (focusId) {
      if (focusId === 'control-cabinet') {
        this._clearHighlight();
        this.focusControlCabinet(Boolean(this.activeHmiProcess && this.activeHmiProcess.detailOpen));
        return;
      }
      this._applyHighlight(focusId);
      const comp = MACHINE_COMPONENTS.find((c) => c.id === focusId);
      if (comp) {
        this.flyTo(
          new THREE.Vector3(...comp.cameraPos),
          new THREE.Vector3(...comp.cameraTarget),
          0.75
        );
      }
    }
  }

  /**
   * Smoothly frames the 3D FC30EX Control Cabinet TFT screen:
   * - Centered when detail panel is closed (primary simulator view!)
   * - Shifted cleanly left when detail panel opens beside it!
   */
  focusControlCabinet(detailPanelOpen = false) {
    const isNarrow = (this.container.clientWidth || 1200) < 820;
    const rightShift = (!isNarrow && detailPanelOpen) ? 0.28 : 0.0;
    const distZ = (!isNarrow && detailPanelOpen) ? 3.92 : 3.58;
    const distX = (!isNarrow && detailPanelOpen) ? 1.78 : 1.92;
    const screenWorld = new THREE.Vector3(2.46 + rightShift * 0.93, 1.48, 2.31 + rightShift * 0.37);
    const camFront = new THREE.Vector3(distX + rightShift * 0.93, 1.52, distZ + rightShift * 0.37);
    this.flyTo(camFront, screenWorld, 0.72);
  }

  _updateHotspotPositions() {
    if (!this.hotspotsVisible) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    const tempV = new THREE.Vector3();

    this.hotspotEls.forEach(({ el, worldPos, comp }) => {
      tempV.copy(worldPos);

      // Follow animated yarn carrier & lid during loading mode
      if (comp.id === 'yarn-carrier') {
        tempV.y = this.machine.animRefs.carrierGroup.position.y + 1.05;
      } else if (comp.id === 'kier-lid' && this.currentMode.id === 'loading') {
        tempV.set(-1.5, 3.85, -0.5);
      }

      tempV.project(this.camera);

      if (tempV.z > 1) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        return;
      }

      const x = (tempV.x * 0.5 + 0.5) * w;
      const y = (-tempV.y * 0.5 + 0.5) * h;

      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    });
  }

  _updateAnimations(dt, elapsed) {
    const refs = this.machine.animRefs;
    const modeId = this.currentMode.id;

    // 1. REV-Pump rotor rotation proportional to frequency Hz
    const spinSpeed = (this.currentMode.flowHz / 50) * 14.0;
    refs.pumpRotor.rotation.z -= spinSpeed * dt;

    // 2. 180° Flow Reversal Device actuator smooth rotation (0 rad for I->O, PI for O->I)
    const targetRevAngle = modeId === 'oi' ? Math.PI : 0;
    refs.reverserActuator.rotation.y += (targetRevAngle - refs.reverserActuator.rotation.y) * Math.min(1, dt * 4.5);

    // 3. Service Tank Agitator Mixer rotation
    const mixerSpeed = modeId === 'dosing' ? 12.0 : 3.5;
    refs.mixerShaft.rotation.y += mixerSpeed * dt;

    // 4. Kier Lid & Yarn Carrier smooth animation for Loading mode
    const isLoading = modeId === 'loading';
    const targetLidRotY = isLoading ? 1.82 : 0;
    const targetLidY = isLoading ? 3.74 : 3.55;
    refs.lidPivotGroup.rotation.y += (targetLidRotY - refs.lidPivotGroup.rotation.y) * Math.min(1, dt * 3.0);
    refs.lidPivotGroup.position.y += (targetLidY - refs.lidPivotGroup.position.y) * Math.min(1, dt * 3.5);

    // Lift carrier only after lid starts clearing
    const lidCleared = refs.lidPivotGroup.rotation.y > 0.95;
    const targetCarrierY = isLoading && lidCleared ? 3.05 : 1.34;
    refs.carrierGroup.position.y += (targetCarrierY - refs.carrierGroup.position.y) * Math.min(1, dt * 2.8);

    // 5. Liquor level in Kier & Magnetic Level Gauge bar
    const targetLiquorScale = isLoading ? 0.08 : (modeId === 'airplus' ? 0.72 : 0.96);
    refs.kierLiquor.scale.y += (targetLiquorScale - refs.kierLiquor.scale.y) * Math.min(1, dt * 3.0);
    refs.kierLiquor.visible = this.xrayEnabled && !isLoading;
    refs.lvlFillBar.scale.y = Math.max(0.08, refs.kierLiquor.scale.y);

    // 6. Selected component gentle emissive breathing pulse
    if (this.highlightedMeshes.length > 0) {
      const pulse = 0.25 + Math.sin(elapsed * 4.5) * 0.12;
      this.highlightedMeshes.forEach((m) => {
        if (m.material && m.material.emissive) {
          m.material.emissiveIntensity = pulse;
        }
      });
    }

    // 7. Animated 3D Flow Particles (I->O, O->I, Dosing DT1->Kier, PT->Kier, AIR+)
    const posAttr = refs.flowParticles.geometry.attributes.position;
    const showParticles =
      !isLoading &&
      (this.xrayEnabled || modeId === 'dosing' || modeId === 'airplus' || this.customFlowMode === 'pt-fill');
    refs.flowParticles.visible = showParticles;

    if (showParticles) {
      for (let i = 0; i < refs.flowMeta.length; i++) {
        const p = refs.flowMeta[i];
        p.progress = (p.progress + dt * p.speed) % 1.0;

        if (p.isDosing && this.customFlowMode === 'pt-fill') {
          // Stream from PT Reserve Tank (-2.18, 1.5, -1.25) -> Main Kier (-0.4, 1.35, -0.4)
          const t = p.progress;
          const x = THREE.MathUtils.lerp(-2.15, -0.35, t);
          const y = THREE.MathUtils.lerp(1.05, 1.4, Math.sin(t * Math.PI * 0.7));
          const z = THREE.MathUtils.lerp(-1.2, -0.35, t);
          posAttr.setXYZ(i, x, y, z);
        } else if (p.isDosing && modeId === 'dosing') {
          // Stream from Service Tank DT1 -> Dosing Pump -> REV-Pump
          const t = p.progress;
          const x = THREE.MathUtils.lerp(2.25, 0.25, t);
          const y = t < 0.35 ? THREE.MathUtils.lerp(1.4, 0.44, t / 0.35) : 0.48 + Math.sin(t * 10) * 0.04;
          const z = THREE.MathUtils.lerp(0.55, 0.82, Math.sin(t * Math.PI));
          posAttr.setXYZ(i, x, y, z);
        } else if (modeId === 'airplus') {
          // Rising AIR+ bubbly rinse particles through Kier
          const r = 0.22 + (i % 7) * 0.1;
          const ang = p.angle + elapsed * 0.7;
          const y = 1.35 + p.progress * 1.95;
          posAttr.setXYZ(i, Math.cos(ang) * r, y, Math.sin(ang) * r);
        } else {
          // I->O (radiate outward) vs O->I (stream inward)
          const r = modeId === 'oi'
            ? THREE.MathUtils.lerp(0.88, 0.18, p.progress)
            : THREE.MathUtils.lerp(0.18, 0.88, p.progress);
          const ang = p.angle + elapsed * (modeId === 'oi' ? -0.35 : 0.35);
          posAttr.setXYZ(i, Math.cos(ang) * r, p.height, Math.sin(ang) * r);
        }
      }
      posAttr.needsUpdate = true;
    }
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smooth camera flight
    if (this.camAnim) {
      this.camAnim.elapsed += dt;
      const t = Math.min(this.camAnim.elapsed / this.camAnim.duration, 1);
      // Cubic ease-out
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, ease);
      this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, ease);
      if (t >= 1) this.camAnim = null;
    }

    this._updateAnimations(dt, elapsed);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._updateHotspotPositions();
  }
}
