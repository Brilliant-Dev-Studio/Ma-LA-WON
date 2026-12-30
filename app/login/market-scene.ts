import * as T from "three";

import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const turn = Math.PI * 2;
export function startScene(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene();
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const camera = new T.PerspectiveCamera(40, 1, 0.1, 40);
  camera.position.z = 4.8;
  // Softboxes are reflected in the metal, but never drawn behind the models.
  const studio = new T.Scene();
  studio.background = new T.Color(0x33231d);
  function panel(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    power: number,
  ) {
    const mat = new T.MeshBasicMaterial({
      color: new T.Color(power, power * 0.93, power * 0.84),
    });
    const box = mesh(studio, new T.PlaneGeometry(w, h), mat, x, y, z);
    box.lookAt(0, 0, 0);
    return box;
  }
  const boxes = [
    panel(-3, 3, 3, 2, 7, 9),
    panel(4, 0, 2, 1, 6, 14),
    panel(0, 4, -2, 6, 3, 6),
    panel(-2, -4, -3, 5, 1, 4),
    panel(1, -2, 4, 6, 1, 2.5),
    panel(-4, 0, -3, 1, 5, 10),
  ];
  const pmrem = new T.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.015);
  for (const box of boxes) {
    box.geometry.dispose();
    box.material.dispose();
  }
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.72;
  function light(
    x: number,
    y: number,
    z: number,
    color: number,
    power: number,
  ) {
    const l = new T.DirectionalLight(color, power);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  const key = light(-4, 5, 4, 0xfff1ce, 2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -1.6,
    right: 1.6,
    top: 1.6,
    bottom: -1.6,
    near: 0.1,
    far: 24,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.004;
  key.shadow.bias = -0.0002;
  key.shadow.radius = 3;
  light(4, 2, -4, 0xffb461, 5);
  light(2, -1, 4, 0xffddba, 0.65);
  const metal = (color: number, roughness = 0.25, metalness = 0.9) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const gold = metal(0xffbd53),
    bright = metal(0xffdc8a, 0.18),
    bronze = metal(0xe08a2a, 0.34, 0.78);
  function mesh(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    mat: T.Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const ring = (r: number, w: number) => new T.TorusGeometry(r, w, 10, 144);
  const disk = (r: number, h: number) => new T.CylinderGeometry(r, r, h, 128);
  const coin = new T.Group(),
    eth = new T.Group(),
    chart = new T.Group();
  const models = [coin, eth, chart];
  scene.add(...models);
  mesh(coin, disk(1.05, 0.16), bronze).rotation.x = Math.PI / 2;
  function ticks(
    parent: T.Group,
    n: number,
    r: number,
    geo: T.BufferGeometry,
    mat: T.Material,
  ) {
    const inst = new T.InstancedMesh(geo, mat, n);
    const obj = new T.Object3D();
    for (let i = 0; i < n; i++) {
      const a = (i * turn) / n;
      obj.position.set(r * Math.cos(a), r * Math.sin(a), 0);
      obj.rotation.z = a;
      obj.updateMatrix();
      inst.setMatrixAt(i, obj.matrix);
    }
    parent.add(inst);
  }
  ticks(coin, 152, 1.05, new T.BoxGeometry(0.024, 0.022, 0.14), gold);
  const b = new T.Shape();
  b.moveTo(-0.39, 0.5);
  b.lineTo(0.01, 0.5);
  b.bezierCurveTo(0.43, 0.5, 0.43, 0.12, 0.23, 0.055);
  b.bezierCurveTo(0.54, -0.02, 0.46, -0.5, 0.03, -0.5);
  b.lineTo(-0.39, -0.5);
  b.lineTo(-0.39, -0.36);
  b.lineTo(-0.27, -0.36);
  b.lineTo(-0.27, 0.36);
  b.lineTo(-0.39, 0.36);
  b.closePath();
  for (const [y, w] of [
    [0.28, 0.21],
    [-0.21, 0.27],
  ]) {
    const h = new T.Path();
    h.moveTo(-0.075, y - 0.13);
    h.lineTo(-0.075, y + 0.095);
    h.bezierCurveTo(w, y + 0.12, w, y - 0.15, -0.075, y - 0.13);
    b.holes.push(h);
  }
  const glyph = new T.ExtrudeGeometry(b, {
    depth: 0.047,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 3,
  });
  for (const side of [-1, 1]) {
    const face = new T.Group();
    coin.add(face);
    face.rotation.y = side < 0 ? Math.PI : 0;
    face.position.z = side * 0.08;
    mesh(face, disk(1.035, 0.018), gold).rotation.x = Math.PI / 2;
    const field = mesh(face, disk(0.85, 0.024), bronze);
    field.rotation.x = Math.PI / 2;
    field.receiveShadow = true;
    for (const r of [1.03, 0.86, 0.81, 0.765])
      mesh(face, ring(r, r === 1.03 ? 0.028 : 0.01), bright, 0, 0, 0.019);
    const rim = new T.Group();
    face.add(rim);
    rim.position.z = 0.015;
    ticks(rim, 96, 0.944, new T.BoxGeometry(0.106, 0.022, 0.018), bright);
    const symbol = new T.Group();
    face.add(symbol);
    symbol.rotation.z = -0.23;
    mesh(symbol, glyph, bright, 0, 0, 0.038).castShadow = true;
    for (const x of [-0.16, 0.036])
      for (const y of [-0.56, 0.56])
        mesh(
          symbol,
          new T.BoxGeometry(0.085, 0.18, 0.045),
          bright,
          x,
          y,
          0.059,
        ).castShadow = true;
  }
  // Two faceted halves of the Ethereum symbol.
  const silver = metal(0xe4e8ff, 0.24, 0.78);
  const facets = [
    [-0.8, 0, 0],
    [0, -0.36, 0.64],
    [0.8, 0, 0],
    [0, -0.36, -0.64],
  ];
  for (let i = 0; i < 4; i++) {
    const a = facets[i],
      b = facets[(i + 1) % 4];
    for (const [top, bottom, offset] of [
      [1.24, 0.3, 0.08],
      [-0.12, -1.22, -0.065],
    ]) {
      const geo = new T.BufferGeometry();
      geo.setAttribute(
        "position",
        new T.Float32BufferAttribute(
          [0, top, 0, ...a, ...b, 0, bottom, 0, ...b, ...a],
          3,
        ),
      );
      geo.computeVertexNormals();
      const mat = (i % 2 ? silver : gold).clone();
      mat.side = T.DoubleSide;
      mesh(eth, geo, mat, 0, offset);
    }
  }
  const green = metal(0x0cb783, 0.24, 0.55),
    red = metal(0xea4632, 0.26, 0.52);
  const bars = [
    [-0.83, -0.44],
    [-0.46, -0.13],
    [-0.12, -0.48],
    [-0.48, 0.15],
    [0.14, 0.55],
    [0.55, 0.31],
    [0.32, 0.95],
  ];
  bars.forEach(([open, close], i) => {
    const x = (i - 3) * 0.323,
      h = Math.abs(close - open),
      y = (open + close) / 2;
    const bar = new T.Group();
    chart.add(bar);
    bar.position.set(x, y, 0);
    mesh(bar, new T.CylinderGeometry(0.018, 0.018, h + 0.38, 12), bright);
    mesh(
      bar,
      new RoundedBoxGeometry(0.21, h, 0.22, 3, 0.025),
      close > open ? green : red,
    );
  });
  const curve = new T.CatmullRomCurve3(
    bars.map(
      (v, i) =>
        new T.Vector3(
          (i - 3) * 0.35,
          [-1, -0.76, -0.68, -0.48, -0.1, 0.02, 0.41][i],
          0.2,
        ),
    ),
  );
  mesh(chart, new T.TubeGeometry(curve, 80, 0.021, 10, false), bright);
  let time = 0,
    last = 0,
    frame = 0,
    visible = false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function draw() {
    const phase = time / 5.5,
      t = phase % 1;
    const index = Math.floor(phase) % models.length;
    const approach = 1 - Math.min(t / 0.25, 1);
    const retreat = Math.max(0, (t - 0.78) / 0.22);
    const depth = approach ** 3 + retreat ** 3;
    const spin = T.MathUtils.smoothstep(t, 0.025, 0.975);
    const angle = turn * (spin - (0.42 * Math.sin(turn * spin)) / turn);
    const opacity = String(
      T.MathUtils.smoothstep(Math.min(t, 1 - t), 0, 0.085),
    );
    if (canvas.style.opacity !== opacity) canvas.style.opacity = opacity;
    models.forEach((model, i) => {
      model.visible = i === index;
      if (!model.visible) return;
      model.rotation.set(
        0.19 * Math.cos(time * 1.4) - 0.08,
        angle + [-0.42, -0.32, -0.38][i],
        (i === 0 ? -0.16 : 0) + 0.07 * Math.sin(time * 1.25),
      );
      model.position.set(
        0,
        0.075 * Math.sin(time * 1.7),
        -9 * depth + 0.14 * Math.sin(time * 1.3),
      );
    });
    renderer.render(scene, camera);
  }
  function loop(now: number) {
    if (last) time += Math.min(0.08, (now - last) / 1000);
    last = now;
    draw();
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !document.hidden && !reduce.matches)
      frame = requestAnimationFrame(loop);
    else if (reduce.matches) {
      time = 1.1;
      draw();
    }
  }
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfHeight = Math.max(1.68, 1.41 / camera.aspect);
    camera.fov = T.MathUtils.radToDeg(
      2 * Math.atan(halfHeight / camera.position.z),
    );
    camera.updateProjectionMatrix();
    draw();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    update();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", update);
  reduce.addEventListener("change", update);
  return () => {
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", update);
    reduce.removeEventListener("change", update);
    scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.dispose();
        if (o instanceof T.InstancedMesh) o.dispose();
      }
    });
    key.shadow.dispose();
    environment.dispose();
    renderer.dispose();
  };
}
