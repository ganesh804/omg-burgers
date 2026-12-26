import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function initBurger3D(canvas, onLayerChange) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth || 520, canvas.clientHeight || 460, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    (canvas.clientWidth || 520) / (canvas.clientHeight || 460),
    0.1,
    100
  );
  camera.position.set(0, 1.4, 6.2);
  camera.lookAt(0, 0.2, 0);

  const ambient = new THREE.AmbientLight(0xfff5e4, 0.9);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffe6c7, 1.8);
  keyLight.position.set(4, 7, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff6b5b, 0.7);
  rimLight.position.set(-5, 3, -3);
  scene.add(rimLight);

  const burgerGroup = new THREE.Group();
  scene.add(burgerGroup);

  const mat = (color, roughness = 0.6) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });

  const layerMeshes = [];

  // 1. Bottom bun
  const bottomBun = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.32, 0.36, 36),
    mat(0xd98a3c, 0.7)
  );
  bottomBun.userData.targetY = -1.25;
  layerMeshes.push(bottomBun);

  // 2. House sauce
  const sauce = new THREE.Mesh(
    new THREE.CylinderGeometry(1.32, 1.32, 0.08, 32),
    mat(0xf4b942, 0.3)
  );
  sauce.userData.targetY = -1.0;
  layerMeshes.push(sauce);

  // 3. Lettuce
  const lettuce = new THREE.Mesh(
    new THREE.CylinderGeometry(1.48, 1.45, 0.14, 18),
    mat(0x4caf50, 0.65)
  );
  lettuce.userData.targetY = -0.84;
  layerMeshes.push(lettuce);

  // 4. First patty
  const patty1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.42, 0.3, 32),
    mat(0x4b2416, 0.85)
  );
  patty1.userData.targetY = -0.58;
  layerMeshes.push(patty1);

  // 5. Cheddar 1
  const cheese1 = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.08, 2.3),
    mat(0xffb703, 0.35)
  );
  cheese1.rotation.y = 0.35;
  cheese1.userData.targetY = -0.37;
  layerMeshes.push(cheese1);

  // 6. Pickles
  const pickleGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20),
      mat(0x2d6a4f, 0.5)
    );
    const a = (i / 4) * Math.PI * 2;
    p.position.set(Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65);
    pickleGroup.add(p);
  }
  pickleGroup.userData.targetY = -0.25;
  layerMeshes.push(pickleGroup);

  // 7. Tomato
  const tomato = new THREE.Mesh(
    new THREE.CylinderGeometry(1.26, 1.26, 0.14, 28),
    mat(0xd62828, 0.3)
  );
  tomato.userData.targetY = -0.1;
  layerMeshes.push(tomato);

  // 8. Second patty
  const patty2 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.4, 0.3, 32),
    mat(0x432013, 0.85)
  );
  patty2.userData.targetY = 0.16;
  layerMeshes.push(patty2);

  // 9. Cheddar 2
  const cheese2 = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 0.08, 2.26),
    mat(0xfca311, 0.35)
  );
  cheese2.rotation.y = -0.25;
  cheese2.userData.targetY = 0.37;
  layerMeshes.push(cheese2);

  // 10. Crispy bacon
  const baconGroup = new THREE.Group();
  for (let i = -1; i <= 1; i += 2) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.09, 0.52),
      mat(0x9b2226, 0.55)
    );
    strip.position.set(0, 0, i * 0.42);
    strip.rotation.y = i * 0.18;
    baconGroup.add(strip);
  }
  baconGroup.userData.targetY = 0.5;
  layerMeshes.push(baconGroup);

  // 11. Top sesame bun
  const topBun = new THREE.Group();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1.38, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.52),
    mat(0xd98a3c, 0.65)
  );
  dome.scale.y = 0.68;
  topBun.add(dome);
  for (let i = 0; i < 18; i++) {
    const seed = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8),
      mat(0xfff3d6, 0.4)
    );
    const phi = Math.random() * 0.9;
    const theta = Math.random() * Math.PI * 2;
    seed.position.set(
      Math.sin(phi) * Math.cos(theta) * 1.32,
      Math.cos(phi) * 0.92,
      Math.sin(phi) * Math.sin(theta) * 1.32
    );
    topBun.add(seed);
  }
  topBun.userData.targetY = 0.64;
  layerMeshes.push(topBun);

  layerMeshes.forEach((mesh) => {
    mesh.position.y = mesh.userData.targetY;
    burgerGroup.add(mesh);
  });

  let activeCount = 11;
  let dragging = false;
  let prevX = 0;
  let targetRotY = 0.4;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    prevX = e.clientX;
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    targetRotY += (e.clientX - prevX) * 0.012;
    prevX = e.clientX;
  });

  function setLayers(count) {
    activeCount = Math.max(1, Math.min(11, count));
    layerMeshes.forEach((mesh, idx) => {
      const visible = idx < activeCount;
      if (visible && !mesh.visible) {
        mesh.position.y = mesh.userData.targetY + 2.4;
      }
      mesh.visible = visible;
    });
    if (onLayerChange) onLayerChange(activeCount);
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!dragging) targetRotY += 0.005;
    burgerGroup.rotation.y += (targetRotY - burgerGroup.rotation.y) * 0.1;

    layerMeshes.forEach((mesh) => {
      if (mesh.visible) {
        mesh.position.y += (mesh.userData.targetY - mesh.position.y) * 0.16;
      }
    });

    renderer.render(scene, camera);
  }
  animate();

  return { setLayers };
}
