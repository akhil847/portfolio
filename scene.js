// The 3D background: a noise-displaced glowing orb, an orbiting ring of code glyph particles,
// and a deep starfield. Reacts to the mouse and to scroll position.
import * as THREE from "three";

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export function startScene(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    canvas.remove();
    return;
  }
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = innerWidth < 760;

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x05060a, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060a, 0.045);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  camera.position.set(0, 0, 9);

  const world = new THREE.Group();
  scene.add(world);

  // ---- orb: displaced icosahedron rendered as glowing points + faint wireframe ----
  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.35 },
    uColorA: { value: new THREE.Color("#00f0ff") },
    uColorB: { value: new THREE.Color("#a855f7") },
    uPixel: { value: renderer.getPixelRatio() },
  };
  const orbVertex = `
    ${NOISE}
    uniform float uTime; uniform float uAmp; uniform float uPixel;
    varying float vN; varying vec3 vPos;
    void main(){
      float n = snoise(position * 0.9 + vec3(uTime * 0.25));
      float n2 = snoise(position * 2.2 - vec3(uTime * 0.4));
      vN = n;
      vec3 p = position + normal * (n * uAmp + n2 * uAmp * 0.25);
      vPos = p;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = (2.2 + n * 1.6) * uPixel * (6.0 / -mv.z);
      gl_Position = projectionMatrix * mv;
    }`;
  const orbFragment = (points) => `
    uniform vec3 uColorA; uniform vec3 uColorB;
    varying float vN; varying vec3 vPos;
    void main(){
      ${points ? "vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.0, d);" : "float a = 0.14;"}
      vec3 col = mix(uColorA, uColorB, smoothstep(-0.6, 0.8, vN + vPos.y * 0.25));
      gl_FragColor = vec4(col * (1.2 + vN * 0.6), a);
    }`;

  const orbGeo = new THREE.IcosahedronGeometry(2.1, isSmall ? 28 : 44);
  const orbPoints = new THREE.Points(
    orbGeo,
    new THREE.ShaderMaterial({
      uniforms, vertexShader: orbVertex, fragmentShader: orbFragment(true),
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    })
  );
  const wireGeo = new THREE.IcosahedronGeometry(2.1, 6);
  const orbWire = new THREE.Mesh(
    wireGeo,
    new THREE.ShaderMaterial({
      uniforms, vertexShader: orbVertex, fragmentShader: orbFragment(false),
      transparent: true, depthWrite: false, wireframe: true, blending: THREE.AdditiveBlending,
    })
  );
  const orb = new THREE.Group();
  orb.add(orbPoints, orbWire);
  world.add(orb);

  // inner glow sprite
  const glowTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(120,140,255,0.55)");
    grd.addColorStop(0.35, "rgba(0,240,255,0.15)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(9, 9, 1);
  orb.add(glow);

  // ---- orbit rings of code glyphs ----
  const glyphs = ["{ }", "</>", "=>", "01", "fn", "[]", "&&", "::", "#", "λ", "++", "()"];
  const glyphTex = glyphs.map((txt, i) => {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 64;
    const g = c.getContext("2d");
    g.font = "700 38px JetBrains Mono, monospace";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = i % 3 === 0 ? "#a855f7" : i % 3 === 1 ? "#00f0ff" : "#22ff88";
    g.shadowColor = g.fillStyle; g.shadowBlur = 12;
    g.fillText(txt, 64, 34);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
  const ring = new THREE.Group();
  ring.rotation.x = 1.15;
  ring.rotation.y = -0.3;
  const glyphCount = isSmall ? 18 : 30;
  for (let i = 0; i < glyphCount; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glyphTex[i % glyphTex.length], transparent: true, depthWrite: false, opacity: 0.85 }));
    const a = (i / glyphCount) * Math.PI * 2;
    const r = 3.4 + Math.sin(i * 1.7) * 0.35;
    s.position.set(Math.cos(a) * r, Math.sin(i * 2.3) * 0.25, Math.sin(a) * r);
    s.scale.set(0.62, 0.31, 1);
    s.userData = { a, r, speed: 0.12 + (i % 4) * 0.015 };
    ring.add(s);
  }
  // thin guide ring
  const guide = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.006, 8, 200),
    new THREE.MeshBasicMaterial({ color: 0x5b6cff, transparent: true, opacity: 0.35 })
  );
  guide.rotation.x = Math.PI / 2;
  ring.add(guide);
  world.add(ring);

  // ---- starfield ----
  const starCount = isSmall ? 1400 : 3000;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const palette = [new THREE.Color("#00f0ff"), new THREE.Color("#a855f7"), new THREE.Color("#ffffff"), new THREE.Color("#7c8cff")];
  for (let i = 0; i < starCount; i++) {
    const r = 12 + Math.random() * 60;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    starPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph) - 10], i * 3);
    const c = palette[(Math.random() * palette.length) | 0];
    starCol.set([c.r, c.g, c.b], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ size: 0.09, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
  );
  scene.add(stars);

  // ---- perspective grid floor ----
  const grid = new THREE.GridHelper(120, 80, 0x2a3470, 0x141a3a);
  grid.position.y = -4.2;
  grid.material.transparent = true;
  grid.material.opacity = 0.5;
  scene.add(grid);

  // ---- interaction ----
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener("pointermove", (e) => {
    mouse.tx = (e.clientX / innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  let scrollT = 0;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    scrollT = max > 0 ? scrollY / max : 0;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const resize = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // keep the orb to the right on wide screens, centered behind text on narrow ones
    const wide = w > 900, phone = w < 600;
    world.position.x = wide ? 2.6 : 0;
    world.position.y = wide ? 0 : phone ? 2.4 : 1.2;
    world.scale.setScalar(wide ? 1 : phone ? 0.62 : 0.8);
  };
  addEventListener("resize", resize);
  resize();

  // ---- loop ----
  const clock = new THREE.Clock();
  let running = true;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) { clock.getDelta(); requestAnimationFrame(tick); }
  });

  function tick() {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const speed = reduceMotion ? 0.15 : 1;

    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    uniforms.uTime.value += dt * speed;
    uniforms.uAmp.value = 0.3 + Math.sin(t * 0.6) * 0.06 + scrollT * 0.5;

    orb.rotation.y += dt * 0.12 * speed;
    orb.rotation.x = mouse.y * 0.35;
    orb.rotation.z = mouse.x * -0.2;

    ring.children.forEach((s) => {
      if (!s.isSprite) return;
      s.userData.a += dt * s.userData.speed * speed;
      s.position.x = Math.cos(s.userData.a) * s.userData.r;
      s.position.z = Math.sin(s.userData.a) * s.userData.r;
    });
    ring.rotation.z = Math.sin(t * 0.2) * 0.15;

    stars.rotation.y = t * 0.01 * speed + mouse.x * 0.08;
    stars.rotation.x = mouse.y * 0.05;

    grid.position.z = (t * 1.2 * speed) % 1.5;

    // scroll: drift the orb away and tilt the camera as you move down the page
    camera.position.x = mouse.x * 0.6;
    camera.position.y = -mouse.y * 0.4 - scrollT * 3;
    camera.position.z = 9 + scrollT * 5;
    camera.lookAt(world.position.x * 0.4, -scrollT * 2, 0);
    world.rotation.y = scrollT * Math.PI * 1.5;

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
