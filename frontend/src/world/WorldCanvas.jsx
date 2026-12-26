import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildAcademyKeep, buildAllBuildings } from "./buildings";
import { GROUNDS_CAMERA } from "./buildingsData";
import { buildClouds, buildScenery, buildSkyDome } from "./scenery";
import { buildGroundsWaterAndPaths, buildTerrainMesh, getTerrainHeight } from "./terrain";

const WORLD_BOUNDS = { minX: -32, maxX: 32, minZ: -8, maxZ: 68 };

function getResponsiveGroundsPose(width, height) {
  const aspect = width / Math.max(1, height);
  if (aspect >= 1.2) {
    return {
      pos: new THREE.Vector3(...GROUNDS_CAMERA.pos),
      target: new THREE.Vector3(...GROUNDS_CAMERA.target),
    };
  }
  const extraZ = Math.min(26, (1.2 - aspect) * 30);
  const extraY = Math.min(11, (1.2 - aspect) * 12);
  return {
    pos: new THREE.Vector3(GROUNDS_CAMERA.pos[0], GROUNDS_CAMERA.pos[1] + extraY, GROUNDS_CAMERA.pos[2] + extraZ),
    target: new THREE.Vector3(GROUNDS_CAMERA.target[0], GROUNDS_CAMERA.target[1], GROUNDS_CAMERA.target[2]),
  };
}

export default function WorldCanvas({
  activeBuildingId,
  hoveredMarkerId,
  onSelectBuilding,
  onSelectBook,
  onSelectCelestial,
  onSelectPoem,
  onHoverChange,
  onMarkersChange,
}) {
  const mountRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  const activeIdRef = useRef(activeBuildingId);
  const hoveredMarkerRef = useRef(hoveredMarkerId);
  const desiredExploreRef = useRef({
    pos: new THREE.Vector3(...GROUNDS_CAMERA.pos),
    target: new THREE.Vector3(...GROUNDS_CAMERA.target),
  });
  const callbacksRef = useRef({
    onSelectBuilding,
    onSelectBook,
    onSelectCelestial,
    onSelectPoem,
    onHoverChange,
    onMarkersChange,
  });

  useEffect(() => {
    activeIdRef.current = activeBuildingId;
  }, [activeBuildingId]);

  useEffect(() => {
    hoveredMarkerRef.current = hoveredMarkerId;
  }, [hoveredMarkerId]);

  useEffect(() => {
    callbacksRef.current = {
      onSelectBuilding,
      onSelectBook,
      onSelectCelestial,
      onSelectPoem,
      onHoverChange,
      onMarkersChange,
    };
  }, [onSelectBuilding, onSelectBook, onSelectCelestial, onSelectPoem, onHoverChange, onMarkersChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      window.queueMicrotask(() => setWebglError(true));
      return;
    }

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#b4c5d8");
    scene.fog = new THREE.FogExp2("#bcc8d4", 0.0046);

    const camera = new THREE.PerspectiveCamera(46, w / h, 0.25, 280);

    // Warm golden-hour sunlight rig matching approved Stage 1 grounds
    const hemiLight = new THREE.HemisphereLight("#d8e8ff", "#4d663c", 1.25);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#ffe4b5", 2.25);
    sunLight.position.set(-34, 34, 24);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 6;
    sunLight.shadow.camera.far = 150;
    sunLight.shadow.camera.left = -56;
    sunLight.shadow.camera.right = 56;
    sunLight.shadow.camera.top = 56;
    sunLight.shadow.camera.bottom = -56;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.04;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight("#9fc0eb", 0.58);
    fillLight.position.set(32, 18, -28);
    scene.add(fillLight);

    scene.add(buildSkyDome());
    const clouds = buildClouds();
    scene.add(clouds.group);
    scene.add(buildTerrainMesh());
    const waterAndPaths = buildGroundsWaterAndPaths();
    scene.add(waterAndPaths.group);
    const keep = buildAcademyKeep();
    scene.add(keep.group);
    const scenery = buildScenery();
    scene.add(scenery.group);
    const buildings = buildAllBuildings();
    scene.add(buildings.group);

    // If entering directly from Enchanted Atlas, start positioned at target building cleanly
    const initPose = getResponsiveGroundsPose(w, h);
    desiredExploreRef.current = { pos: initPose.pos.clone(), target: initPose.target.clone() };
    const camPos = initPose.pos.clone();
    const camTarget = initPose.target.clone();
    camera.position.copy(camPos);
    camera.lookAt(camTarget);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const mouseParallax = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let hoveredId = null;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragMoved = false;

    const hitTest = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(buildings.group.children, true);
      for (const hit of hits) {
        const u = hit.object.userData;
        if (u?.bookId || u?.celestialId || u?.poemId || u?.buildingId) {
          return {
            buildingId: u.buildingId || null,
            bookId: u.bookId || null,
            celestialId: u.celestialId || null,
            poemId: u.poemId || null,
          };
        }
      }
      return null;
    };

    const panOutdoor = (dx, dz) => {
      const forward = new THREE.Vector3().subVectors(desiredExploreRef.current.target, desiredExploreRef.current.pos);
      forward.y = 0;
      if (forward.lengthSq() < 0.001) forward.set(0, 0, -1);
      forward.normalize();
      const right = new THREE.Vector3(-forward.z, 0, forward.x);

      const move = new THREE.Vector3().addScaledVector(right, dx).addScaledVector(forward, dz);
      desiredExploreRef.current.pos.add(move);
      desiredExploreRef.current.target.add(move);

      const p = desiredExploreRef.current.pos;
      p.x = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, p.x));
      p.z = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.maxZ, p.z));
      p.y = Math.max(getTerrainHeight(p.x, p.z) + 5.0, Math.min(34, p.y));
    };

    const onWheel = (e) => {
      if (activeIdRef.current) return;
      e.preventDefault();
      panOutdoor(e.deltaX * 0.02, -e.deltaY * 0.026);
    };

    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseParallax.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseParallax.targetY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.hypot(dx, dy) > 6) dragMoved = true;
        if (!activeIdRef.current && dragMoved) {
          panOutdoor(-dx * 0.05, dy * 0.06);
          dragStartX = e.clientX;
          dragStartY = e.clientY;
        }
        return;
      }

      const hit = hitTest(e.clientX, e.clientY);
      if (activeIdRef.current) {
        const interactive = hit && (hit.bookId || hit.celestialId || hit.poemId);
        renderer.domElement.style.cursor = interactive ? "pointer" : "default";
        if (hoveredId !== null) {
          hoveredId = null;
          callbacksRef.current.onHoverChange?.(null);
        }
        return;
      }

      const nextId = hit?.buildingId || null;
      if (nextId !== hoveredId) {
        hoveredId = nextId;
        renderer.domElement.style.cursor = nextId ? "pointer" : "grab";
      }
      callbacksRef.current.onHoverChange?.(nextId);
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragMoved) return;

      const hit = hitTest(e.clientX, e.clientY);
      if (activeIdRef.current) {
        if (hit?.bookId) callbacksRef.current.onSelectBook?.(hit.bookId);
        else if (hit?.celestialId) callbacksRef.current.onSelectCelestial?.(hit.celestialId);
        else if (hit?.poemId) callbacksRef.current.onSelectPoem?.(hit.poemId);
        return;
      }

      if (hit?.buildingId) {
        const found = buildings.instances.find((b) => b.id === hit.buildingId);
        if (found) {
          callbacksRef.current.onSelectBuilding?.(found.data);
          callbacksRef.current.onHoverChange?.(null);
        }
      }
    };

    const onKeyDown = (e) => {
      if (activeIdRef.current) return;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") panOutdoor(0, 2.5);
      else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") panOutdoor(0, -2.5);
      else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") panOutdoor(-2.5, 0);
      else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") panOutdoor(2.5, 0);
    };

    const onResize = () => {
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    const markerVec = new THREE.Vector3();
    let lastMarkerSig = "";

    const computeMarkers = () => {
      const cw = container.clientWidth || window.innerWidth;
      const ch = container.clientHeight || window.innerHeight;
      return buildings.instances.map((inst) => {
        const d = inst.data;
        const baseH = getTerrainHeight(d.x, d.z);
        markerVec.set(d.x, baseH + d.markerHeight, d.z);
        markerVec.project(camera);
        const rawX = (markerVec.x * 0.5 + 0.5) * cw;
        const rawY = (-markerVec.y * 0.5 + 0.5) * ch;
        const visible =
          markerVec.z >= -1 &&
          markerVec.z <= 1 &&
          markerVec.x >= -1.08 &&
          markerVec.x <= 1.08 &&
          markerVec.y >= -1.08 &&
          markerVec.y <= 1.08;
        return {
          id: d.id,
          x: Math.round(Math.min(cw - 64, Math.max(64, rawX)) * 10) / 10,
          y: Math.round(Math.min(ch - 88, Math.max(92, rawY)) * 10) / 10,
          visible,
        };
      });
    };

    window.__academyWorld = {
      getBuildings: () => buildings.instances.map((b) => b.data.id),
      openBuilding: (id, instant = false) => {
        const found = buildings.instances.find((b) => b.id === id);
        if (!found) return;
        callbacksRef.current.onSelectBuilding?.(found.data);
        if (instant) {
          camPos.copy(found.cameraPose.pos);
          camTarget.copy(found.cameraPose.target);
        }
      },
      closeBuilding: () => callbacksRef.current.onSelectBuilding?.(null),
    };

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      clouds.update(elapsed);
      waterAndPaths.update(elapsed);
      keep.update(elapsed);
      scenery.update(elapsed);

      mouseParallax.x += (mouseParallax.targetX - mouseParallax.x) * Math.min(1, dt * 3.5);
      mouseParallax.y += (mouseParallax.targetY - mouseParallax.y) * Math.min(1, dt * 3.5);

      const activeInst = activeIdRef.current
        ? buildings.instances.find((b) => b.id === activeIdRef.current)
        : null;

      let goalPos;
      let goalTarget;
      if (activeInst) {
        goalPos = activeInst.cameraPose.pos.clone().add(
          new THREE.Vector3(mouseParallax.x * 0.12, mouseParallax.y * 0.06, 0)
        );
        goalTarget = activeInst.cameraPose.target.clone();
      } else {
        goalPos = desiredExploreRef.current.pos.clone().add(
          new THREE.Vector3(mouseParallax.x * 0.35, mouseParallax.y * 0.18, 0)
        );
        goalTarget = desiredExploreRef.current.target.clone();
      }

      const lerpAlpha = Math.min(1, dt * 4.4);
      camPos.lerp(goalPos, lerpAlpha);
      camTarget.lerp(goalTarget, lerpAlpha);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);

      for (const b of buildings.instances) {
        b.update(elapsed, dt, hoveredId === b.id || hoveredMarkerRef.current === b.id, activeIdRef.current === b.id);
      }

      renderer.render(scene, camera);

      if (!activeIdRef.current && callbacksRef.current.onMarkersChange) {
        const nextMarkers = computeMarkers();
        const sig = nextMarkers.map((m) => `${m.id}:${Math.round(m.x)}:${Math.round(m.y)}:${m.visible ? 1 : 0}`).join("|");
        if (sig !== lastMarkerSig) {
          lastMarkerSig = sig;
          callbacksRef.current.onMarkersChange(nextMarkers);
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("wheel", onWheel);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      delete window.__academyWorld;
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="dw-fallback">
        <h2>3D Academy Grounds Need WebGL</h2>
        <p>Your browser could not initialize WebGL. You can still explore using the Enchanted Atlas.</p>
      </div>
    );
  }

  return <div ref={mountRef} className="dw-canvas-host" />;
}
