(function () {
  const P = window.PROJELER, $ = s => document.getElementById(s);
  const az = matchMedia("(prefers-reduced-motion: reduce)");
  const bul = id => P.findIndex(p => p.id === id);
  const el = (ad, ozellik = {}, ...ic) => { const e = Object.assign(document.createElement(ad), ozellik); e.append(...ic); return e; };
  const ALAN = {
    oyun: ["Oyunlar", "Tarayıcıda açılan korku, spor ve bulmaca oyunları", "doksan"],
    egitim: ["Eğitim", "Çalışmayı oyuna çeviren uygulamalar", "axostudy"],
    web: ["Web siteleri", "Gerçek bir işi ya da derdi çözen siteler", "cinar"],
    arac: ["Araçlar", "Günlük hayatta işe yarayan yazılımlar", "nobet"]
  };

  /* --- Ayrıntı penceresi --- */
  const detay = $("detay");
  function ac(i) {
    const p = P[i];
    $("detayImg").src = `img/${p.id}.webp`;
    $("detayImg").alt = p.id === "pc" ? "PC Sağlık Tarayıcı'nın kontrol ettiği başlıklar" : `${p.ad} ekran görüntüsü`;
    $("detayTarih").textContent = `${ALAN[p.alan][0]}, ${p.tarih}`;
    $("detayAd").textContent = p.ad;
    $("detayOzet").textContent = p.ozet;
    $("detayMetin").textContent = p.metin;
    $("detayTek").replaceChildren(...p.teknoloji.map(t => el("li", { textContent: t })));
    const b = [];
    if (p.canli) b.push(el("a", { className: "dugme dolu", href: p.canli, target: "_blank", rel: "noopener", textContent: p.alan === "oyun" ? "Oyna" : "Siteyi aç" }));
    if (p.kod) b.push(el("a", { className: "dugme cizgili", href: p.kod, target: "_blank", rel: "noopener", textContent: "Kodu gör" }));
    if (!b.length) b.push(el("p", { className: "yok", textContent: "Henüz yayında değil." }));
    $("detayBag").replaceChildren(...b);
    detay.showModal();
    document.documentElement.classList.add("kilit");
  }
  $("detayKapat").onclick = () => detay.close();
  detay.addEventListener("click", e => { if (e.target === detay) detay.close(); });
  detay.addEventListener("close", () => document.documentElement.classList.remove("kilit"));

  /* --- Hero: her harfin içinde bir proje --- */
  const HARF = [["N", "dart", "h-dart", "50% 46%", .92], ["U", "doksan", "h-doksan", "50% 40%", 1.75], ["M", "cinar", "h-cinar", "50% 12%", 1.5], ["A", "axostudy", "h-axo", "50% 45%", 1.05], ["N", "nobet", "h-nobet", "50% 35%", 1.1]];
  let aktif = -1, elde = false;
  const harfler = HARF.map(([h, id, img, yer, isik], n) => {
    const p = P[bul(id)];
    const b = el("button", { type: "button", className: "harf" }, el("span", { textContent: h }));
    b.setAttribute("aria-label", `${p.ad}: ayrıntıları aç`);
    b.style.setProperty("--g", `url(img/${img}.webp)`);
    b.style.setProperty("--yer", yer);
    b.style.setProperty("--isik", isik);
    b.style.setProperty("--i", n);
    b.onclick = () => ac(bul(id));
    b.onpointerenter = b.onfocus = () => { elde = true; harfSec(n); };
    b.onpointerleave = b.onblur = () => { elde = false; };
    return b;
  });
  $("harfler").append(...harfler);
  function harfSec(n) {
    if (n === aktif) return;
    aktif = n;
    const p = P[bul(HARF[n][1])];
    harfler.forEach((b, i) => b.classList.toggle("secili", i === n));
    $("harfAdi").textContent = p.ad;
    $("giris").style.setProperty("--vurgu", p.renk);
    window.Metal.renk(p.renk);
  }
  harfSec(0);
  setInterval(() => {
    if (!elde && !az.matches && !document.hidden && scrollY < innerHeight / 2) harfSec((aktif + 1) % HARF.length);
  }, 3800);

  /* --- Hakkımda: kelimeler kaydırdıkça yanar, etiketler akar --- */
  const beyan = $("beyan");
  const kelime = beyan.textContent.split(" ").map(k => el("span", { textContent: k + " " }));
  beyan.replaceChildren(...kelime);
  function beyanYak() {
    const r = beyan.getBoundingClientRect(), o = az.matches ? 1 : (innerHeight * .88 - r.top) / (innerHeight * .5);
    kelime.forEach((s, i) => s.classList.toggle("yandi", o * kelime.length > i));
  }
  const ETIKET = [
    ["Tarayıcı oyunları", "JavaScript", "Piksel çizim", "Three.js", "Bölüm tasarımı"],
    ["Web siteleri", "React", "TypeScript", "HTML/CSS", "Mağaza ve sepet"],
    ["Python", "FastAPI", "Öneri sistemi", "Docker", "pytest"],
    ["Eğitim uygulamaları", "WebGL", "Oyunlaştırma", "Supabase", "Maskot tasarımı"]
  ];
  $("seritler").append(...ETIKET.map((s, n) => {
    const dizi = () => s.map((t, i) => el("span", { textContent: t, className: (i + n) % 3 === 0 ? "yanik" : "" }));
    const d = el("div", { className: "serit" }, ...dizi(), ...dizi(), ...dizi(), ...dizi());
    d.style.setProperty("--sure", 46 + n * 9 + "s");
    if (n % 2) d.classList.add("ters");
    return d;
  }));

  /* --- Alan kartları --- */
  $("alanIzgara").append(...Object.entries(ALAN).map(([k, [ad, acik, img]]) => {
    const say = P.filter(p => p.alan === k).length;
    const b = el("button", { type: "button", className: "alan" },
      el("span", { className: "alan-yazi" }, el("b", { textContent: ad }), el("span", { textContent: acik }), el("span", { className: "alan-say", textContent: `${say} proje` })),
      el("img", { src: `img/${img}.webp`, alt: "", loading: "lazy", width: 900, height: 1125 }));
    b.onclick = () => { suz(k); $("liste").scrollIntoView({ behavior: az.matches ? "auto" : "smooth" }); };
    return b;
  }));

  /* --- Cam vitrin --- */
  const vitrin = window.camVitrin($("vitrin"), P, { degisti: adYaz, ac });
  function adYaz(i) {
    $("vitrinAd").replaceChildren(el("b", { textContent: P[i].ad }), el("span", { textContent: P[i].ozet }));
  }
  adYaz(0);
  $("vitrinAd").onclick = () => ac(vitrin.secili);
  $("geri").onclick = () => vitrin.git(vitrin.secili - 1);
  $("ileri").onclick = () => vitrin.git(vitrin.secili + 1);

  /* --- Liste ve süzgeç --- */
  const satir = P.map((p, i) => {
    const b = el("button", { type: "button", className: "satir" },
      el("img", { src: `img/${p.id}.webp`, alt: "", loading: "lazy", width: 900, height: 1125 }),
      el("b", { textContent: p.ad }), el("span", { className: "satir-ozet", textContent: p.ozet }),
      el("span", { className: "satir-durum" + (p.canli ? " canli" : ""), textContent: p.canli ? "Yayında" : p.kod ? "Kodu açık" : p.tarih }));
    b.onclick = () => ac(i);
    return el("li", {}, b);
  });
  $("satirlar").append(...satir);
  const suzgec = [["hepsi", "Hepsi"], ...Object.entries(ALAN).map(([k, v]) => [k, v[0]])].map(([k, ad]) => {
    const b = el("button", { type: "button", textContent: ad }); b.dataset.k = k; b.onclick = () => suz(k); return b;
  });
  $("suzgec").append(...suzgec);
  function suz(k) {
    satir.forEach((s, i) => { s.hidden = k !== "hepsi" && P[i].alan !== k; });
    suzgec.forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k));
  }
  suz("hepsi");

  /* --- Oyun kabini: yalnızca istenince yüklenir --- */
  $("kabinAc").onclick = () => {
    const f = el("iframe", { src: "https://numanmak.github.io/odevler/odev1.html", title: "Dart Vader oyunu" });
    $("kabin").replaceChildren(f); f.focus({ preventScroll: true });
    $("kabin").scrollIntoView({ block: "center", behavior: az.matches ? "auto" : "smooth" });
    $("kabinAc").hidden = true;
  };

  /* --- Üst menü --- */
  const ust = $("ust"), acan = ust.querySelector(".menu-ac");
  const menu = a => { ust.classList.toggle("acik", a); acan.setAttribute("aria-expanded", a); acan.textContent = a ? "Kapat" : "Menü"; };
  acan.onclick = () => menu(!ust.classList.contains("acik"));
  $("menu").addEventListener("click", () => menu(false));
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  function kaydi() {
    const b = ["alanlar", "projeler", "liste", "oyna", "iletisim"].filter(id => $(id).getBoundingClientRect().top < 40).pop();
    ust.classList.toggle("acikZemin", !!b && b !== "oyna");
    ust.classList.toggle("korZemin", b === "iletisim");
    beyanYak();
  }
  addEventListener("scroll", kaydi, { passive: true }); addEventListener("resize", kaydi); kaydi();

  /* --- Bölümlerin girişi --- */
  const g = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add("geldi"); g.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".kap h2, .aciklama, .alan, .satirlar li, .gucler li, .kabin").forEach(e => { e.classList.add("gelecek"); g.observe(e); });
})();
