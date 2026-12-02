import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { HEX_R, HEX_SPACING, ISLANDS } from './data.js';

export function axialToWorld(q, r) {
  const x = HEX_SPACING * Math.sqrt(3) * (q + r / 2);
  const z = HEX_SPACING * 1.5 * r;
  return new THREE.Vector3(x, 0, z);
}

export function createWorld(scene, env, renderer, { onLoaded } = {}) {
  const islandMeshes = [];
  const islandCenters = new Map();
  const adjacency = new Map();
  const viaductCars = [];

  ISLANDS.forEach((isl) => {
    islandCenters.set(isl.id, axialToWorld(isl.q, isl.r));
    adjacency.set(isl.id, []);
  });

  for (let i = 0; i < ISLANDS.length; i++) {
    for (let j = i + 1; j < ISLANDS.length; j++) {
      const a = ISLANDS[i];
      const b = ISLANDS[j];
      const dq = a.q - b.q;
      const dr = a.r - b.r;
      const dist = (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
      if (dist === 1) {
        adjacency.get(a.id).push(b.id);
        adjacency.get(b.id).push(a.id);
      }
    }
  }

  // Shared materials
  const matCliff = new THREE.MeshStandardMaterial({ color: 0x9b8672, roughness: 0.9 });
  const matBridge = new THREE.MeshStandardMaterial({ color: 0xb68d65, roughness: 0.85 });
  const matTreeTrunk = new THREE.MeshStandardMaterial({ color: 0x6f4e37, roughness: 0.9 });
  const matTreeLeaf = new THREE.MeshStandardMaterial({ color: 0x4f8a58, roughness: 0.8 });
  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x7cb8d9,
    roughness: 0.2,
    metalness: 0.35
  });
  const matWinWarm = new THREE.MeshStandardMaterial({
    color: 0xffd28a,
    emissive: 0xffb347,
    emissiveIntensity: 0,
    roughness: 0.4
  });
  const matWinCool = new THREE.MeshStandardMaterial({
    color: 0xb8e2ff,
    emissive: 0x7cc4ff,
    emissiveIntensity: 0,
    roughness: 0.4
  });

  if (env && typeof env.registerEmissive === 'function') {
    env.registerEmissive(matWinWarm, 1.35);
    env.registerEmissive(matWinCool, 1.1);
  }

  const hexGeo = new THREE.CylinderGeometry(HEX_R, HEX_R * 0.92, 0.55, 6);
  const deckGeo = new THREE.CylinderGeometry(HEX_R * 0.94, HEX_R * 0.96, 0.12, 6);

  function addTree(group, x, z, scale = 1) {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.07 * scale, 0.28 * scale, 6), matTreeTrunk);
    trunk.position.set(x, 0.22 + 0.14 * scale, z);
    trunk.castShadow = true;
    group.add(trunk);

    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 * scale, 0), matTreeLeaf);
    crown.position.set(x, 0.22 + 0.34 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  function addBuilding(group, { w, h, d, x = 0, z = 0, color, emissiveMat = matWinWarm, floors = 3, glass = false }) {
    const mat = glass
      ? matGlass
      : new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0.05 });
    const body = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.04), mat);
    body.position.set(x, 0.22 + h / 2, z);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Window strips
    for (let f = 0; f < floors; f++) {
      const wy = 0.22 + (h / (floors + 1)) * (f + 1);
      const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.08, d + 0.02), emissiveMat);
      win.position.set(x, wy, z);
      group.add(win);
    }
    return body;
  }

  // Build each NUTC island
  ISLANDS.forEach((isl, idx) => {
    const center = islandCenters.get(isl.id);
    const group = new THREE.Group();
    group.position.copy(center);
    group.userData.islandId = isl.id;

    // Hex base + top deck
    const cliff = new THREE.Mesh(hexGeo, matCliff);
    cliff.position.y = -0.08;
    cliff.receiveShadow = true;
    cliff.castShadow = true;
    group.add(cliff);

    const deckMat = new THREE.MeshStandardMaterial({ color: isl.deckColor || '#efe6d5', roughness: 0.85 });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.y = 0.21;
    deck.receiveShadow = true;
    group.add(deck);

    // Distinct procedural landmarks per island
    const accent = new THREE.Color(isl.accentColor || '#c85a32');
    if (isl.id === 'zhongzheng') {
      // Main tall brick + glass tower
      addBuilding(group, { w: 1.5, h: 1.85, d: 0.95, color: accent, floors: 5 });
      addBuilding(group, { w: 0.65, h: 2.15, d: 0.55, x: 0, z: 0.1, glass: true, emissiveMat: matWinCool, floors: 4 });
      addTree(group, -1.1, 0.7, 1.0);
      addTree(group, 1.1, 0.7, 1.0);
    } else if (isl.id === 'gym' || isl.id === 'ntus') {
      // Stadium / track ring + dome
      const track = new THREE.Mesh(
        new THREE.TorusGeometry(0.82, 0.14, 8, 24),
        new THREE.MeshStandardMaterial({ color: 0xc85a32, roughness: 0.8 })
      );
      track.rotation.x = Math.PI / 2;
      track.position.y = 0.28;
      group.add(track);

      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0xe6e9ed, roughness: 0.4 })
      );
      dome.position.set(0, 0.26, -0.1);
      dome.castShadow = true;
      group.add(dome);
    } else if (isl.id === 'taichung_park') {
      // Lake + twin-roof Pavilion (湖心亭)
      const lake = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.15, 0.04, 18),
        new THREE.MeshStandardMaterial({ color: 0x4da6b8, roughness: 0.2 })
      );
      lake.position.y = 0.25;
      group.add(lake);

      const roofMat = new THREE.MeshStandardMaterial({ color: 0xb83b3b, roughness: 0.5 });
      [-0.28, 0.28].forEach((ox) => {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.32, 6), new THREE.MeshStandardMaterial({ color: 0xf4efe6 }));
        base.position.set(ox, 0.42, 0);
        group.add(base);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.28, 6), roofMat);
        roof.position.set(ox, 0.7, 0);
        roof.castShadow = true;
        group.add(roof);
      });
      addTree(group, -1.0, -0.6, 1.1);
      addTree(group, 1.0, 0.6, 1.1);
    } else if (isl.id === 'yizhong') {
      // Dense night-market / street stalls
      const colors = [0xe0633c, 0xf2b138, 0xd94e67, 0x4d9de0];
      for (let k = 0; k < 4; k++) {
        const sx = (k % 2 === 0 ? -0.55 : 0.55);
        const sz = (k < 2 ? -0.45 : 0.45);
        addBuilding(group, { w: 0.75, h: 0.65 + (k % 2) * 0.25, d: 0.65, x: sx, z: sz, color: colors[k], floors: 2 });
      }
    } else {
      // Standard campus / department / mall building with distinct height & wing
      const h1 = 1.05 + (idx % 4) * 0.22;
      addBuilding(group, { w: 1.25, h: h1, d: 0.85, x: -0.12, z: 0, color: accent, floors: 3 + (idx % 2) });
      addBuilding(group, { w: 0.65, h: h1 * 0.68, d: 0.65, x: 0.55, z: 0.2, color: 0xe6dfd3, emissiveMat: matWinCool, floors: 2 });
      addTree(group, -1.05, 0.65, 0.9);
      addTree(group, 0.95, -0.7, 0.85);
    }

    // Tag all descendants for raycasting
    group.traverse((child) => {
      child.userData.islandId = isl.id;
    });

    scene.add(group);
    islandMeshes.push(group);
  });

  // Wooden bridges between adjacent islands (hexDist === 1)
  const drawnBridges = new Set();
  ISLANDS.forEach((a) => {
    const neighbors = adjacency.get(a.id) || [];
    neighbors.forEach((bId) => {
      const key = [a.id, bId].sort().join('--');
      if (drawnBridges.has(key)) return;
      drawnBridges.add(key);

      const pa = islandCenters.get(a.id);
      const pb = islandCenters.get(bId);
      const mid = new THREE.Vector3().addVectors(pa, pb).multiplyScalar(0.5);
      const dist = pa.distanceTo(pb);
      const bridgeLen = Math.max(0.4, dist - HEX_R * 1.72);

      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, bridgeLen), matBridge);
      bridge.position.set(mid.x, 0.22, mid.z);
      bridge.lookAt(pb.x, 0.22, pb.z);
      bridge.castShadow = true;
      bridge.receiveShadow = true;
      scene.add(bridge);
    });
  });

  // Elevated Sanmin Rd / Shuangshi Rd Viaduct with moving vehicles
  const viaductCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.5, 1.1, -4.5),
    new THREE.Vector3(-3.0, 1.35, -3.8),
    new THREE.Vector3(3.5, 1.35, -3.5),
    new THREE.Vector3(9.5, 1.1, -3.2)
  ]);

  const viaductGeo = new THREE.TubeGeometry(viaductCurve, 48, 0.22, 6, false);
  const viaductMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.75 });
  const viaductMesh = new THREE.Mesh(viaductGeo, viaductMat);
  viaductMesh.scale.set(1, 0.35, 1);
  viaductMesh.position.y = 0.85;
  viaductMesh.receiveShadow = true;
  scene.add(viaductMesh);

  const carColors = [0xd95f43, 0x3b7ea1, 0xf2b138, 0xffffff, 0x3f915e];
  for (let i = 0; i < 6; i++) {
    const car = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.14, 0.16),
      new THREE.MeshStandardMaterial({ color: carColors[i % carColors.length], roughness: 0.4 })
    );
    scene.add(car);
    viaductCars.push({
      mesh: car,
      t: i / 6,
      speed: 0.055 + (i % 3) * 0.012,
      dir: i % 2 === 0 ? 1 : -1,
      laneOffset: i % 2 === 0 ? 0.1 : -0.1
    });
  }

  const _pos = new THREE.Vector3();
  const _tan = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _look = new THREE.Vector3();

  const islandHeights = new Map();
  const _box = new THREE.Box3();
  islandMeshes.forEach((group) => {
    _box.setFromObject(group);
    islandHeights.set(group.userData.islandId, _box.max.y);
  });

  if (typeof onLoaded === 'function') {
    setTimeout(() => onLoaded(islandHeights), 80);
  }

  function update(dt, _elapsed) {
    for (const c of viaductCars) {
      c.t = (c.t + dt * c.speed * c.dir + 1) % 1;
      viaductCurve.getPointAt(c.t, _pos);
      viaductCurve.getTangentAt(c.t, _tan);
      _right.set(-_tan.z, 0, _tan.x).normalize();

      c.mesh.position.copy(_pos).addScaledVector(_right, c.laneOffset);
      c.mesh.position.y += 1.28;

      _look.copy(_tan);
      if (c.dir < 0) _look.negate();
      c.mesh.lookAt(
        c.mesh.position.x + _look.x,
        c.mesh.position.y + _look.y,
        c.mesh.position.z + _look.z
      );

      const edgeScale = c.t < 0.05 ? c.t / 0.05 : c.t > 0.95 ? (1 - c.t) / 0.05 : 1;
      c.mesh.scale.setScalar(Math.max(0.01, edgeScale));
    }
  }

  return {
    islandMeshes,
    islandCenters,
    adjacency,
    update
  };
}
