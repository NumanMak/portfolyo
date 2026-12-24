/* Hero arka planı: iki yandan içeri kıvrılan sıvı metal. Bağımlılık yok, düz WebGL.
   window.Metal.renk("#rrggbb") ile metalin yansıma rengi yumuşakça değişir. */
(function () {
  const c = document.getElementById("metal");
  const gl = c.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  window.Metal = { renk() {} };
  if (!gl) return;

  const V = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const F = `precision highp float;
  uniform vec2 R,M;uniform float T,S;uniform vec3 C;
  // Kumaş gibi katlanan yüzeyin yüksekliği
  float yuk(vec2 p){
    float a=p.y*1.5+sin(p.x*1.3+T*.23)*.7;
    float h=sin(p.x*3.1+a*1.2+T*.31)*.5;
    h+=sin(p.x*5.7-a*1.9-T*.22+h*1.7)*.24;
    h+=sin((p.x+p.y)*2.2+T*.17)*.32;
    vec2 d=p-M;h+=exp(-dot(d,d)*3.5)*.4;
    return h;}
  // Metal kenarının x konumu
  float kenar(float y,float s){return .66+.2*sin(y*1.9+s*1.4+T*.2+S*1.5)+.09*sin(y*4.1-T*.16*s)+S*.35;}
  void main(){
    vec2 p=(gl_FragCoord.xy*2.-R)/R.y;
    float en=R.x/R.y, s=p.x<0.?-1.:1.;
    vec2 q=vec2(p.x/max(en,.75)*1.25,p.y);
    float d=abs(q.x)-kenar(p.y,s);
    vec3 zemin=vec3(.022,.019,.017)+C*.045*exp(-dot(p-vec2(0.,-.55),p-vec2(0.,-.55))*2.2);
    zemin+=C*.10*exp(-max(-d,0.)*7.);
    vec2 u=vec2(q.x*1.05+s*3.,p.y);
    float e=.006,h=yuk(u);
    vec3 n=normalize(vec3(h-yuk(u+vec2(e,0.)),h-yuk(u+vec2(0.,e)),e*1.9));
    // Kenara yakın yüzey dışa kıvrılsın
    n=normalize(n+vec3(-s*1.6,0.,0.)*exp(-max(d,0.)*15.));
    vec3 r=reflect(vec3(0.,0.,-1.),n);
    float g=r.y*.5+.5;
    float bant=smoothstep(.52,.62,g)*(1.-smoothstep(.66,.86,g));
    float ince=pow(max(dot(r,normalize(vec3(-.45*s,.62,.62))),0.),26.);
    float genis=pow(max(dot(r,normalize(vec3(s*.7,-.25,.55))),0.),3.5);
    float fr=pow(1.-max(n.z,0.),2.6);
    vec3 m=vec3(.026)+vec3(.13)*g*g;
    m+=C*(genis*.62+bant*.3)+vec3(1.,.97,.93)*ince*.95;
    m+=mix(C,vec3(1.),.45)*fr*.34;
    m*=.35+.65*smoothstep(-.02,.24,d);
    m+=mix(C,vec3(1.),.6)*exp(-abs(d-.006)*150.)*.65;
    vec3 k=mix(zemin,m,smoothstep(-.003,.003,d));
    k*=1.-.4*smoothstep(.6,1.1,abs(p.y));
    k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/200.;
    gl_FragColor=vec4(pow(max(k,0.),vec3(.88)),1.);}`;

  function golge(t, s) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    return o;
  }
  const P = gl.createProgram();
  try {
    gl.attachShader(P, golge(gl.VERTEX_SHADER, V));
    gl.attachShader(P, golge(gl.FRAGMENT_SHADER, F));
    gl.linkProgram(P);
  } catch (e) { console.warn("Metal arka plan açılamadı:", e.message); return; }
  gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(P, "p"), 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const k of "RMTSC") U[k] = gl.getUniformLocation(P, k);

  const az = matchMedia("(prefers-reduced-motion: reduce)");
  let hedef = [1, .35, .12], renk = hedef.slice(), fare = [0, 0], f = [0, 0], son = 0, t = 8, ist = 0;

  function boyut() {
    const k = Math.min(devicePixelRatio || 1, 1.25);
    c.width = Math.max(1, Math.round(c.clientWidth * k));
    c.height = Math.max(1, Math.round(c.clientHeight * k));
    gl.viewport(0, 0, c.width, c.height);
    iste();
  }
  function ciz(z) {
    ist = 0;
    const dt = Math.min((z - son) / 1000, .05); son = z;
    if (!az.matches) t += dt;
    const h = 1 - Math.exp(-dt * 3.2);
    for (let i = 0; i < 3; i++) renk[i] += (hedef[i] - renk[i]) * (az.matches ? 1 : h);
    for (let i = 0; i < 2; i++) f[i] += (fare[i] - f[i]) * h;
    gl.uniform2f(U.R, c.width, c.height);
    gl.uniform2f(U.M, f[0], f[1]);
    gl.uniform1f(U.T, t);
    gl.uniform1f(U.S, az.matches ? 0 : Math.min(scrollY / innerHeight, 1));
    gl.uniform3fv(U.C, renk);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!az.matches) iste();
  }
  function iste() {
    // Hero tamamen örtülünce ya da sekme gizliyken çizme
    if (!ist && !document.hidden && scrollY < innerHeight * 1.05) ist = requestAnimationFrame(ciz);
  }
  addEventListener("scroll", iste, { passive: true });
  document.addEventListener("visibilitychange", iste);
  addEventListener("pointermove", e => {
    const x = (e.clientX * 2 - innerWidth) / innerHeight, s = x < 0 ? -1 : 1;
    fare = [x / Math.max(innerWidth / innerHeight, .75) * 1.31 + s * 3, 1 - e.clientY / innerHeight * 2];
  }, { passive: true });
  new ResizeObserver(boyut).observe(c);

  window.Metal.renk = s => {
    hedef = [1, 3, 5].map(i => Math.pow(parseInt(s.slice(i, i + 2), 16) / 255, 1.6));
    iste();
  };
})();
