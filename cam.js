/* Cam vitrin: bütün kartlar tek bir yüzeyde çizilir; ekranın iki kenarı kalın cam gibi
   görüntüyü büker ve renklerine ayırır. WebGL yoksa ya da sayfa file:// ile açıldıysa
   normal yatay kaydırmalı listeye düşer. */
window.camVitrin = function (kok, projeler, { degisti, ac }) {
  const c = kok.querySelector("canvas"), yedek = kok.querySelector(".yedek"), N = projeler.length;
  const az = matchMedia("(prefers-reduced-motion: reduce)");
  let secili = 0;

  function yedekKur() {
    kok.classList.add("yedekli");
    kok.removeAttribute("tabindex");
    projeler.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", p.ad + " ayrıntıları");
      const g = new Image(); g.src = `img/${p.id}.webp`; g.alt = ""; g.loading = "lazy";
      b.append(g); b.onclick = () => ac(i); yedek.append(b);
    });
    let bekle;
    yedek.addEventListener("scroll", () => {
      clearTimeout(bekle);
      bekle = setTimeout(() => {
        const o = yedek.scrollLeft + yedek.clientWidth / 2;
        const u = [...yedek.children].map(b => Math.abs(b.offsetLeft + b.offsetWidth / 2 - o));
        secili = u.indexOf(Math.min(...u)); degisti(secili);
      }, 80);
    }, { passive: true });
    api.git = i => {
      secili = (i + N) % N;
      const b = yedek.children[secili];
      yedek.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - yedek.clientWidth / 2, behavior: az.matches ? "auto" : "smooth" });
      degisti(secili);
    };
  }

  const api = { git() {}, get secili() { return secili; } };
  const gl = location.protocol === "file:" ? null : c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) { yedekKur(); return api; }

  const V = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  // Atlas 4x3 göz; her kart 4:5
  const F = `precision highp float;
  uniform vec2 R,K;uniform float X,A,H,N;uniform sampler2D D;
  vec4 al(vec2 w){
    float i=floor(w.x/A+.5);
    vec2 q=vec2(w.x-i*A,w.y);
    float uz=abs(i*A-X)/A;                       // ortadan uzaklık
    float o=1.-.07*min(uz,1.);q/=o;
    vec2 b=abs(q)-K*.5+16.;
    float d=length(max(b,0.))+min(max(b.x,b.y),0.)-16.;
    float n=mod(i,N);
    vec2 u=clamp(q/K+.5,.003,.997);
    vec2 g=vec2(mod(n,4.),floor(n/4.));
    vec3 r=texture2D(D,(g+vec2(u.x,1.-u.y))/vec2(4.,3.)).rgb;
    return vec4(r,1.)*(1.-smoothstep(-.8,.8,d));}
  void main(){
    vec2 p=gl_FragCoord.xy-R*.5;
    float en=min(R.x*.17,230.),k=R.x*.5-abs(p.x),s=sign(p.x);
    float z=clamp(1.-k/en,0.,1.);
    float bk=z*z*z;
    float y=p.y/(R.y*.5);
    // Kalın camın kenarı: içe büker, dikeyde şişirir
    vec2 w=vec2(p.x-s*bk*en*.29,p.y*(1.-bk*.34*(1.-y*y*.5)));
    w.x+=H*(1.-y*y)*.55;
    float a=bk*11.+abs(H)*.10;
    w.x+=X;
    vec4 r=al(w+vec2(-a*s,0.)),g=al(w),b=al(w+vec2(a*s,0.));
    vec4 o=vec4(r.r,g.g,b.b,max(r.a,max(g.a,b.a)));
    float isik=smoothstep(.55,.98,z)*(1.-smoothstep(.98,1.,z));
    o.rgb+=vec3(.55,.62,.7)*isik*.28*o.a;
    gl_FragColor=o;}`;
  let U = {}, P;
  try {
    const g = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    P = gl.createProgram();
    gl.attachShader(P, g(gl.VERTEX_SHADER, V)); gl.attachShader(P, g(gl.FRAGMENT_SHADER, F));
    gl.linkProgram(P); gl.useProgram(P);
  } catch (e) { console.warn("Cam vitrin açılamadı:", e.message); yedekKur(); return api; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const yer = gl.getAttribLocation(P, "p"); gl.enableVertexAttribArray(yer);
  gl.vertexAttribPointer(yer, 2, gl.FLOAT, false, 0, 0);
  for (const k of "RKXAHND") U[k] = gl.getUniformLocation(P, k);

  // Atlas: görseller yüklendikçe yerine oturur
  const gw = 540, gh = 675, at = document.createElement("canvas");
  at.width = gw * 4; at.height = gh * 3;
  const cx = at.getContext("2d"); cx.imageSmoothingQuality = "high";
  projeler.forEach((p, i) => { cx.fillStyle = "#1a1715"; cx.fillRect(i % 4 * gw, Math.floor(i / 4) * gh, gw, gh); });
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  let kirli = true;

  let k = 1, kart = [300, 375], adim = 330, x = 0, hx = 0, hiz = 0, ist = 0, son = 0, gorunur = false, tut = null;
  const mod = i => ((i % N) + N) % N;

  function boyut() {
    k = Math.min(devicePixelRatio || 1, 1.5);
    const w = kok.clientWidth, h = kok.clientHeight, eski = adim;
    const kw = Math.min(h * .94 * .8, w * .7), kh = kw / .8;
    kart = [kw, kh]; adim = kw + Math.max(14, w * .016);
    x = x / eski * adim; hx = hx / eski * adim;
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    gl.viewport(0, 0, c.width, c.height); iste();
  }
  function ciz(z) {
    ist = 0;
    const dt = Math.min((z - son) / 1000, .05); son = z;
    if (kirli) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, at); kirli = false; }
    const o = x;
    x += (hx - x) * (az.matches ? 1 : 1 - Math.exp(-dt * (tut ? 22 : 8)));
    hiz += ((x - o) - hiz) * .3;
    gl.uniform2f(U.R, c.width, c.height);
    gl.uniform2f(U.K, kart[0] * k, kart[1] * k);
    // x'i tur içinde tut, büyük sayılarda hassasiyet kaybolmasın
    gl.uniform1f(U.X, (((x % (adim * N)) + adim * N) % (adim * N)) * k);
    gl.uniform1f(U.A, adim * k);
    gl.uniform1f(U.H, az.matches ? 0 : Math.max(-90, Math.min(90, hiz * 1.4)) * k);
    gl.uniform1f(U.N, N);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const s = mod(Math.round(x / adim));
    if (s !== secili) { secili = s; degisti(s); }
    if (Math.abs(hx - x) > .05 || Math.abs(hiz) > .02) iste();
  }
  function iste() { if (!ist && gorunur) { ist = requestAnimationFrame(ciz); } }

  let yuklendi = false;
  new IntersectionObserver(e => {
    gorunur = e[0].isIntersecting;
    if (gorunur && !yuklendi) {
      yuklendi = true;
      projeler.forEach((p, i) => {
        const g = new Image();
        g.onload = () => { cx.drawImage(g, i % 4 * gw, Math.floor(i / 4) * gh, gw, gh); kirli = true; iste(); };
        g.src = `img/${p.id}.webp`;
      });
    }
    iste();
  }, { rootMargin: "400px" }).observe(kok);
  new ResizeObserver(boyut).observe(kok);

  api.git = i => {
    let f = mod(i) - mod(Math.round(hx / adim));
    if (f > N / 2) f -= N; if (f < -N / 2) f += N;
    hx = (Math.round(hx / adim) + f) * adim; iste();
  };

  c.addEventListener("pointerdown", e => {
    if (e.button) return;
    tut = { x: e.clientX, b: hx, yol: 0, t: e.timeStamp, v: 0, l: e.clientX };
    c.setPointerCapture(e.pointerId); kok.classList.add("tutuldu");
  });
  c.addEventListener("pointermove", e => {
    if (!tut) return;
    const f = e.clientX - tut.x; tut.yol = Math.max(tut.yol, Math.abs(f));
    const s = Math.max(e.timeStamp - tut.t, 1);
    tut.v = tut.v * .6 + (e.clientX - tut.l) / s * .4; tut.l = e.clientX; tut.t = e.timeStamp;
    hx = tut.b - f; iste();
  });
  const birak = e => {
    if (!tut) return;
    const { yol, v } = tut; tut = null; kok.classList.remove("tutuldu");
    if (yol < 6 && e.type === "pointerup") {
      const r = c.getBoundingClientRect(), f = Math.round((e.clientX - r.left - r.width / 2) / adim);
      if (f === 0) ac(mod(Math.round(hx / adim))); else hx = (Math.round(hx / adim) + f) * adim;
    } else hx = Math.round((hx - v * 180) / adim) * adim;
    iste();
  };
  c.addEventListener("pointerup", birak);
  c.addEventListener("pointercancel", birak);
  kok.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") api.git(secili + 1);
    else if (e.key === "ArrowLeft") api.git(secili - 1);
    else if (e.key === "Enter") ac(secili);
    else return;
    e.preventDefault();
  });
  return api;
};
