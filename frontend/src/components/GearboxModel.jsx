import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function material({ color, roughness = 0.62, metalness = 0.35, map, bumpMap, bumpScale = 0.02 }) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, map, bumpMap, bumpScale });
}

function makePaintTexture(base = '#278bd2') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < canvas.height; y += 1) {
    const shade = 0.88 + (y / canvas.height) * 0.2;
    ctx.fillStyle = `rgba(255,255,255,${0.018 * shade})`;
    ctx.fillRect(0, y, canvas.width, 1);
  }

  let seed = 18;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 2300; i += 1) {
    const x = rand() * canvas.width;
    const y = rand() * canvas.height;
    const alpha = 0.025 + rand() * 0.05;
    ctx.fillStyle = rand() > 0.48 ? `rgba(255,255,255,${alpha})` : `rgba(22,59,84,${alpha})`;
    ctx.fillRect(x, y, 1 + rand() * 2.2, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.4, 1.7);
  return texture;
}

function makeSteelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
  gradient.addColorStop(0, '#6f7b86');
  gradient.addColorStop(0.25, '#e5eaee');
  gradient.addColorStop(0.48, '#aeb7c0');
  gradient.addColorStop(0.72, '#f3f6f8');
  gradient.addColorStop(1, '#596571');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < canvas.height; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(30,38,45,0.08)';
    ctx.fillRect(0, y, canvas.width, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.8, 1);
  return texture;
}

function box(width, height, depth, radius = 0.035, segments = 3) {
  return new RoundedBoxGeometry(width, height, depth, segments, radius);
}

function addMesh(group, geometry, meshMaterial, position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1]) {
  const mesh = new THREE.Mesh(geometry, meshMaterial);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function makeHousingGeometry() {
  const side = new THREE.Shape();
  side.moveTo(-2.25, -0.78);
  side.lineTo(2.2, -0.78);
  side.lineTo(2.2, 0.3);
  side.lineTo(1.58, 0.74);
  side.lineTo(0.72, 1.02);
  side.lineTo(-1.72, 1.02);
  side.lineTo(-2.25, 0.38);
  side.lineTo(-2.25, -0.78);

  const geometry = new THREE.ExtrudeGeometry(side, {
    depth: 1.66,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.055,
    bevelThickness: 0.055
  });
  geometry.center();
  return geometry;
}

function addCylinderCap(group, x, y, z, radius, depth, bodyMaterial, rimMaterial, boltMaterial) {
  const rim = addMesh(group, new THREE.CylinderGeometry(radius, radius, depth, 72), rimMaterial, [x, y, z], [Math.PI / 2, 0, 0]);
  const face = addMesh(group, new THREE.CylinderGeometry(radius * 0.8, radius * 0.8, depth + 0.018, 72), bodyMaterial, [x, y, z + 0.012], [Math.PI / 2, 0, 0]);
  const boss = addMesh(group, new THREE.CylinderGeometry(radius * 0.38, radius * 0.38, depth + 0.04, 48), rimMaterial, [x, y, z + 0.034], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.TorusGeometry(radius * 0.82, 0.018, 12, 72), boltMaterial, [x, y, z + 0.112]);
  addMesh(group, new THREE.TorusGeometry(radius * 0.39, 0.012, 10, 54), boltMaterial, [x, y, z + 0.125]);

  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const boltX = x + Math.cos(angle) * radius * 0.68;
    const boltY = y + Math.sin(angle) * radius * 0.68;
    const washer = addMesh(
      group,
      new THREE.TorusGeometry(0.052, 0.01, 8, 24),
      boltMaterial,
      [boltX, boltY, z + 0.122]
    );
    const boltBase = addMesh(
      group,
      new THREE.CylinderGeometry(0.058, 0.058, 0.022, 24),
      boltMaterial,
      [boltX, boltY, z + 0.122],
      [Math.PI / 2, 0, 0]
    );
    const bolt = addMesh(
      group,
      new THREE.CylinderGeometry(0.052, 0.058, 0.052, 6),
      boltMaterial,
      [boltX, boltY, z + 0.158],
      [Math.PI / 2, 0, angle + Math.PI / 6]
    );
    const boltTop = addMesh(
      group,
      new THREE.CylinderGeometry(0.041, 0.043, 0.012, 6),
      boltMaterial,
      [boltX, boltY, z + 0.191],
      [Math.PI / 2, 0, angle + Math.PI / 6]
    );
    const recess = addMesh(
      group,
      box(0.074, 0.012, 0.006, 0.002),
      new THREE.MeshStandardMaterial({ color: '#1b2730', roughness: 0.7, metalness: 0.45 }),
      [boltX, boltY, z + 0.199],
      [0, 0, angle + Math.PI / 2]
    );
    washer.castShadow = false;
    boltBase.castShadow = false;
    bolt.castShadow = false;
    boltTop.castShadow = false;
    recess.castShadow = false;
  }

  return { rim, face, boss };
}

function addAxialCap(group, x, y, z, radius, depth, bodyMaterial, rimMaterial, boltMaterial) {
  addMesh(group, new THREE.CylinderGeometry(radius, radius, depth, 72), rimMaterial, [x, y, z], [0, 0, Math.PI / 2]);
  addMesh(group, new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, depth + 0.03, 72), bodyMaterial, [x + 0.02, y, z], [0, 0, Math.PI / 2]);
  addMesh(group, new THREE.TorusGeometry(radius * 0.78, 0.018, 12, 72), boltMaterial, [x + depth * 0.55, y, z], [0, Math.PI / 2, 0]);

  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    addMesh(
      group,
      new THREE.CylinderGeometry(0.032, 0.032, 0.035, 18),
      boltMaterial,
      [x + depth * 0.58, y + Math.cos(angle) * radius * 0.62, z + Math.sin(angle) * radius * 0.62],
      [0, 0, Math.PI / 2]
    );
  }
}

function addMountingFoot(group, x, z, blueMaterial, darkMaterial) {
  addMesh(group, box(1.02, 0.24, 0.6, 0.04), blueMaterial, [x, -1.02, z]);
  addMesh(group, new THREE.CylinderGeometry(0.12, 0.12, 0.025, 32), darkMaterial, [x - 0.27, -0.88, z], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.CylinderGeometry(0.12, 0.12, 0.025, 32), darkMaterial, [x + 0.27, -0.88, z], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.TorusGeometry(0.12, 0.012, 8, 32), darkMaterial, [x - 0.27, -0.866, z], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.TorusGeometry(0.12, 0.012, 8, 32), darkMaterial, [x + 0.27, -0.866, z], [Math.PI / 2, 0, 0]);
}

function addCoolingRibs(group, blueMaterial) {
  const ribGeometry = box(0.07, 1.02, 0.08, 0.018);
  [-1.45, -0.88, -0.31, 0.26, 0.83, 1.4].forEach((x) => {
    const rib = addMesh(group, ribGeometry, blueMaterial, [x, 0.12, 0.89], [0.05, 0, 0]);
    rib.scale.y = x < -1.2 || x > 1.1 ? 0.78 : 1;
  });

  [-1.2, -0.42, 0.36, 1.14].forEach((x) => {
    addMesh(group, box(0.12, 0.86, 0.1, 0.018), blueMaterial, [x, 0.42, -0.9], [0, 0, -0.22]);
  });
}

export default function GearboxModel() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    const model = new THREE.Group();
    let frameId = 0;
    let resizeObserver;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const paintMap = makePaintTexture('#1f79b6');
    const steelMap = makeSteelTexture();
    const blue = material({ color: '#247fbb', roughness: 0.72, metalness: 0.42, map: paintMap, bumpMap: paintMap, bumpScale: 0.014 });
    const blueDark = material({ color: '#145f94', roughness: 0.7, metalness: 0.48, map: paintMap, bumpMap: paintMap, bumpScale: 0.012 });
    const blueLight = material({ color: '#3294d0', roughness: 0.64, metalness: 0.38, map: paintMap, bumpMap: paintMap, bumpScale: 0.014 });
    const steel = material({ color: '#c8d0d8', roughness: 0.28, metalness: 0.92, map: steelMap, bumpMap: steelMap, bumpScale: 0.004 });
    const steelDark = material({ color: '#747f89', roughness: 0.34, metalness: 0.88 });
    const rubberDark = material({ color: '#1f2a33', roughness: 0.72, metalness: 0.25 });

    scene.add(new THREE.HemisphereLight(0xffffff, 0x6b7280, 2.1));

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.25);
    keyLight.position.set(4.5, 6, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xa7dcff, 1.95);
    fillLight.position.set(-4, 2.3, 4.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.2);
    rimLight.position.set(-3.5, 3.5, -5);
    scene.add(rimLight);

    addMesh(model, box(4.86, 0.26, 2.06, 0.04), blueDark, [0, -1.12, 0]);
    addMountingFoot(model, -1.62, 0.64, blueDark, rubberDark);
    addMountingFoot(model, 1.62, 0.64, blueDark, rubberDark);
    addMountingFoot(model, -1.62, -0.64, blueDark, rubberDark);
    addMountingFoot(model, 1.62, -0.64, blueDark, rubberDark);

    const housing = addMesh(model, makeHousingGeometry(), blue, [0, -0.02, 0]);
    housing.scale.set(1, 1, 1);

    addMesh(model, box(4.25, 0.18, 1.82, 0.04), blueLight, [-0.04, 0.95, 0], [0, 0, 0]);
    addMesh(model, box(4.45, 0.14, 0.22, 0.025), blueDark, [-0.03, 0.62, 0.91], [0.1, 0, 0]);
    addMesh(model, box(4.28, 0.12, 0.18, 0.025), blueDark, [-0.05, 0.66, -0.91], [-0.1, 0, 0]);
    addMesh(model, box(4.1, 0.035, 0.04, 0.01), rubberDark, [-0.02, 0.61, 0.955], [0.1, 0, 0]);
    addMesh(model, box(4.0, 0.035, 0.04, 0.01), rubberDark, [-0.05, -0.73, 0.94], [0.03, 0, 0]);

    addCoolingRibs(model, blueLight);

    addMesh(model, new THREE.CylinderGeometry(0.17, 0.17, 5.25, 96), steel, [0.42, -0.02, 0], [0, 0, Math.PI / 2]);
    addMesh(model, new THREE.CylinderGeometry(0.255, 0.255, 0.38, 96), steelDark, [2.02, -0.02, 0], [0, 0, Math.PI / 2]);
    addMesh(model, new THREE.CylinderGeometry(0.28, 0.28, 0.18, 96), steelDark, [-2.03, -0.02, 0], [0, 0, Math.PI / 2]);
    addMesh(model, new THREE.TorusGeometry(0.27, 0.026, 14, 72), rubberDark, [1.84, -0.02, 0], [0, Math.PI / 2, 0]);
    addMesh(model, new THREE.TorusGeometry(0.31, 0.022, 14, 72), steelDark, [2.24, -0.02, 0], [0, Math.PI / 2, 0]);
    addMesh(model, box(0.58, 0.035, 0.03, 0.006), steelDark, [2.48, 0.165, 0], [0, 0, 0]);

    addCylinderCap(model, -0.92, -0.08, 0.91, 0.5, 0.18, blue, blueDark, steelDark);
    addCylinderCap(model, 0.08, -0.08, 0.93, 0.56, 0.18, blue, blueDark, steelDark);
    addCylinderCap(model, 1.15, -0.08, 0.9, 0.44, 0.16, blue, blueDark, steelDark);

    addAxialCap(model, 1.88, -0.02, 0, 0.44, 0.24, blue, blueDark, steelDark);

    [-1.92, 1.86].forEach((x) => {
      addMesh(model, box(0.18, 1.54, 0.14, 0.025), blueDark, [x, -0.06, 0.87]);
    });

    [-1.78, -0.9, -0.02, 0.86, 1.74].forEach((x) => {
      addMesh(model, new THREE.CylinderGeometry(0.045, 0.045, 0.06, 18), steelDark, [x, 0.94, 0.52], [Math.PI / 2, 0, 0]);
      addMesh(model, new THREE.CylinderGeometry(0.045, 0.045, 0.06, 18), steelDark, [x, 0.94, -0.52], [Math.PI / 2, 0, 0]);
    });
    addMesh(model, new THREE.CylinderGeometry(0.075, 0.075, 0.14, 32), steelDark, [-1.45, 1.12, 0], [0, 0, 0]);
    addMesh(model, new THREE.CylinderGeometry(0.09, 0.09, 0.09, 32), rubberDark, [-1.45, 1.23, 0], [0, 0, 0]);
    addMesh(model, new THREE.TorusGeometry(0.18, 0.035, 16, 56), blueDark, [0.8, 1.16, 0], [Math.PI / 2, 0, 0]);
    addMesh(model, new THREE.CylinderGeometry(0.06, 0.06, 0.28, 28), blueDark, [0.8, 1.0, 0], [0, 0, 0]);
    addMesh(model, box(0.72, 0.22, 0.045, 0.018), steelDark, [-1.25, -0.42, 0.994]);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 4.6),
      new THREE.ShadowMaterial({ color: '#252b8b', opacity: 0.18 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.28;
    floor.receiveShadow = true;
    scene.add(floor);

    model.rotation.set(-0.08, -0.52, 0.03);
    model.scale.set(0.78, 0.78, 0.78);
    scene.add(model);

    camera.position.set(0.08, 0.45, 6.45);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.72;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.34;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, -0.08, 0);
    controls.update();

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const mobileScale = width < 430 ? 0.56 : 0.78;
      model.scale.set(mobileScale, mobileScale, mobileScale);
      model.position.x = width < 430 ? -0.5 : 0;
      model.position.y = width < 430 ? 0.04 : 0;
      camera.updateProjectionMatrix();
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      controls.dispose();
      resizeObserver?.disconnect();
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((item) => item.dispose());
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className="gearbox-model-shell">
      <div ref={mountRef} className="h-full w-full" aria-label="Animated realistic blue industrial gearbox" />
    </div>
  );
}
