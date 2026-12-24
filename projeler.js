/* Sitedeki bütün projeler burada. Yeni proje eklemek için listeye bir öğe ekle,
   görselini img/ klasörüne 4:5 oranında koy (ör. 900x1125 webp, adı id ile aynı).
   alan: "oyun" | "egitim" | "web" | "arac"   renk: hero'daki metalin alacağı renk
   Cam vitrin en çok 12 proje taşır; fazlası için cam.js içindeki 4x3 atlası büyüt. */
window.PROJELER = [
  {
    id: "cinar", ad: "Çınar Gold", alan: "web", tarih: "Ekim 2026", renk: "#f0b13c",
    ozet: "Fethiye'deki bir kuyumcu için mağaza sitesi.",
    metin: "60 ürünlük katalog, sepet, hesap ve yönetim sayfaları var. Fiyatlar gram, ayar ve işçilikten, güncel altın fiyatına göre tarayıcıda hesaplanıyor.",
    teknoloji: ["JavaScript", "Supabase", "HTML/CSS"],
    canli: "https://numanmak.github.io/Cinar-Gold/", kod: "https://github.com/NumanMak/Cinar-Gold"
  },
  {
    id: "doksan", ad: "Doksan", alan: "oyun", tarih: "Aralık 2026", renk: "#3fd0ff",
    ozet: "Türkçe, retro piksel futbol bilgi oyunu.",
    metin: "Maç başına 7 soru, soru başına 25 saniye. Cevabın ne kadar nadirse gol o kadar güzel. Her gün herkese aynı maç çıkıyor. Fikir TopBinz'den esinlendi.",
    teknoloji: ["JavaScript", "Piksel çizim", "Soru bankası"],
    canli: "https://numanmak.github.io/doksan/", kod: "https://github.com/NumanMak/doksan"
  },
  {
    id: "pota", ad: "Pota", alan: "oyun", tarih: "Aralık 2026", renk: "#ff8b2c",
    ozet: "Bildikçe potadan uzaklaştığın piksel NBA oyunu.",
    metin: "Maç başına 7 soru, soru başına 24 saniye. Her isabette bir adım geri gidiyorsun: turnikeden başlayıp tam sahaya kadar. Cevabın ne kadar nadirse puanı o kadar yüksek. 341 soru var, Türkçe ve İngilizce oynanıyor.",
    teknoloji: ["JavaScript", "Piksel çizim", "Wikipedia verisi"],
    canli: "https://numanmak.github.io/pota/", kod: "https://github.com/NumanMak/pota"
  },
  {
    id: "axostudy", ad: "axostudy", alan: "egitim", tarih: "Aralık 2026", renk: "#ff7f9f",
    ozet: "5. sınıflar için, çalıştıkça büyüyen bir aksolotl.",
    metin: "Öğrenci soru çözdükçe jeton kazanıyor, aksolotlunu besleyip büyütüyor. Konular 2026–2027 müfredat sırasına göre ilerliyor. Ekip projesi, ben geliştirenlerden biriyim.",
    teknoloji: ["React", "TypeScript", "Vite"],
    canli: "https://fatihtezcan.github.io/axostudy/", kod: "https://github.com/FatihTezcan/axostudy"
  },
  {
    id: "dart", ad: "Dart Vader", alan: "oyun", tarih: "Eylül 2026", renk: "#ff5a36",
    ozet: "Eski bir barda geçen, özel güçlü dart oyunu.",
    metin: "Yönü ve gücü iki dokunuşla ayarlıyorsun. Dev, Buz, Ateş ve Altın dartlar var; puan arttıkça tahta uzaklaşıyor. Standart mod ve 10 seviyelik meydan okuma içeriyor.",
    teknoloji: ["JavaScript", "Tek HTML dosyası"],
    canli: "https://numanmak.github.io/odevler/odev1.html", kod: "https://github.com/NumanMak/Dart-Vader"
  },
  {
    id: "kafenibul", ad: "KafeniBul", alan: "web", tarih: "Ekim – Aralık 2026", renk: "#2fc4a5",
    ozet: "Pamukkale'de çalışmaya uygun kafeyi bulan uygulama.",
    metin: "“Loş ve sakin bir yer” yazıyorsun, sistem cümleni tercihlere çevirip kafeleri puanlıyor. Priz, ses, Wi-Fi ve fiyata göre de süzebiliyorsun. Ortam verileri şimdilik simülasyon.",
    teknoloji: ["Python", "FastAPI", "Docker", "JavaScript"],
    canli: "https://numanmak.github.io/kafenibul/", kod: "https://github.com/NumanMak/kafenibul"
  },
  {
    id: "nobet", ad: "Nöbet 66", alan: "arac", tarih: "Aralık 2026", renk: "#8f7bff",
    ozet: "Antrenmanı rütbe atlanan bir oyuna çeviren takipçi.",
    metin: "Set kaydettikçe Poyraz güçleniyor, 66 gecelik kulede ışıklar yanıyor. 114 hareket, hazır programlar ve haftalık canavarlar var. Karakter görselleri yapay zekâyla üretildi.",
    teknoloji: ["JavaScript", "SVG", "localStorage"],
    canli: "https://numanmak.github.io/projeler/nobet-66/", kod: "https://github.com/NumanMak/projeler/tree/main/nobet-66"
  },
  {
    id: "silik", ad: "Silik", alan: "oyun", tarih: "Ekim 2026", renk: "#8fc78a",
    ozet: "Gördüğün yolların aklından silindiği bir labirent.",
    metin: "Gezdiğin yerler kâğıda çiziliyor, yaklaşık 15 saniye sonra kayboluyor. Hatırlayarak çıkışı bulman gerekiyor. Bölümler ve her gün değişen günlük labirent var.",
    teknoloji: ["JavaScript", "HTML/CSS"],
    canli: "https://numanmak.github.io/odevler/odev2.html", kod: "https://github.com/NumanMak/Silik-Labirent"
  },
  {
    id: "insan", ad: "İnsan mısın lan sen?", alan: "oyun", tarih: "Ekim 2026", renk: "#e02a2a",
    ozet: "Kapıyı çalan insan mı, değil mi? 7 gece dayan.",
    metin: "PS1 tarzı 3D korku ve karar oyunu. Ziyaretçiyi sorguluyor, inceliyor, test ediyorsun; sonra içeri alıyor ya da gönderiyorsun. Gündüz televizyon bazen yanlış bilgi veriyor.",
    teknoloji: ["JavaScript", "Three.js", "Node.js"],
    canli: "https://numanmak.github.io/projeler/insan-misin-lan-sen/", kod: "https://github.com/NumanMak/projeler/tree/main/insan-misin-lan-sen"
  },
  {
    id: "webster", ad: "Sir Webster", alan: "egitim", tarih: "Kasım 2026", renk: "#e0a63a",
    ozet: "Silindir şapkalı bir örümcekle spor İngilizcesi.",
    metin: "Yüzme ve voleyboldan 40 kelimeyi kart, test ve kısa hikâyelerle öğretiyor. Öğrendiğin her kelime Sir Webster'ın ağında bir düğüm oluyor.",
    teknoloji: ["JavaScript", "HTML/CSS"],
    canli: "https://numanmak.github.io/projeler/sir-webster/", kod: "https://github.com/NumanMak/projeler/tree/main/sir-webster"
  },
  {
    id: "gece", ad: "Gece Misafirleri", alan: "oyun", tarih: "Ekim 2026", renk: "#c9a24b",
    ozet: "Beş gece, on ziyaretçi, dört farklı son.",
    metin: "Eski bir apartman dairesinde geçen gerçekçi 3D korku oyunu. Kapı çalınca dürbünden bakıyor, ziyaretçinin gözünü, elini ve dişini inceleyip içeri alıp almayacağına karar veriyorsun. Karakter görselleri yapay zekâyla üretildi.",
    teknoloji: ["JavaScript", "Three.js", "Web Audio"],
    canli: "https://numanmak.github.io/projeler/gece-misafirleri/", kod: "https://github.com/NumanMak/projeler/tree/main/gece-misafirleri"
  },
  {
    id: "pc", ad: "PC Sağlık Tarayıcı", alan: "arac", tarih: "Kasım 2026", renk: "#4fd18b",
    ozet: "Bilgisayarı tarayan, sormadan dokunmayan araç.",
    metin: "RAM, disk, sürücü, antivirüs ve açılış programları dahil 9 başlığı kontrol ediyor. Tarama yalnızca okuyor; her düzeltme için ayrı onay istiyor. 86 testi var.",
    teknoloji: ["Python", "Tkinter", "pytest"],
    kod: "https://github.com/NumanMak/projeler/tree/main/pc-saglik-tarayici"
  }
];
