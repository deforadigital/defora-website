"use client";

import { useState } from "react";

type ThemeKey = "space" | "galaxy" | "outdoor" | "industrial";
type LangKey = "tr" | "en" | "de" | "ar";

interface ThemeConfig {
  id: ThemeKey;
  label: string;
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  navBg: string;
  heroBg: string;
  heroText: string;
  primaryBtn: string;
  secondaryBtn: string;
  accentText: string;
  border: string;
}

const THEMES: Record<ThemeKey, ThemeConfig> = {
  space: {
    id: "space",
    label: "1. Navy & Orange",
    bg: "bg-white",
    surface: "bg-slate-50",
    text: "text-slate-900",
    textMuted: "text-slate-500",
    navBg: "bg-slate-950 text-white border-b border-slate-800",
    heroBg: "bg-slate-950",
    heroText: "text-white",
    primaryBtn: "bg-orange-600 hover:bg-orange-500 text-white",
    secondaryBtn: "border border-slate-700 text-slate-200 hover:bg-slate-900",
    accentText: "text-orange-600",
    border: "border-slate-200",
  },
  galaxy: {
    id: "galaxy",
    label: "2. Deep Purple & Gold",
    bg: "bg-white",
    surface: "bg-stone-50",
    text: "text-stone-900",
    textMuted: "text-stone-500",
    navBg: "bg-[#230939] text-white border-b border-[#371257]",
    heroBg: "bg-[#230939]",
    heroText: "text-white",
    primaryBtn: "bg-amber-400 hover:bg-amber-300 text-stone-950",
    secondaryBtn: "border border-purple-700 text-purple-100 hover:bg-purple-900/50",
    accentText: "text-purple-800",
    border: "border-stone-200",
  },
  outdoor: {
    id: "outdoor",
    label: "3. Clean Blue & Lime",
    bg: "bg-white",
    surface: "bg-slate-50",
    text: "text-slate-900",
    textMuted: "text-slate-500",
    navBg: "bg-sky-900 text-white border-b border-sky-800",
    heroBg: "bg-sky-900",
    heroText: "text-white",
    primaryBtn: "bg-lime-400 hover:bg-lime-300 text-slate-950",
    secondaryBtn: "border border-sky-700 text-sky-100 hover:bg-sky-800",
    accentText: "text-sky-700",
    border: "border-slate-200",
  },
  industrial: {
    id: "industrial",
    label: "4. Matte Dark & Amber",
    bg: "bg-zinc-950",
    surface: "bg-zinc-900",
    text: "text-zinc-100",
    textMuted: "text-zinc-400",
    navBg: "bg-zinc-950 text-white border-b border-zinc-800",
    heroBg: "bg-zinc-950",
    heroText: "text-white",
    primaryBtn: "bg-amber-500 hover:bg-amber-400 text-zinc-950",
    secondaryBtn: "border border-zinc-800 text-zinc-300 hover:bg-zinc-900",
    accentText: "text-amber-400",
    border: "border-zinc-800",
  },
};

const LANG_LABELS: Record<LangKey, string> = {
  tr: "TR",
  en: "EN",
  de: "DE",
  ar: "AR",
};

const COPY: Record<
  LangKey,
  {
    subtitle: string;
    nav: [string, string, string, string, string];
    cta: string;
    eyebrow: string;
    heroTitle: string;
    heroDesc: string;
    heroBtn1: string;
    heroBtn2: string;
    catTitle: string;
    prodTitle: string;
    cardBtn: string;
  }
> = {
  tr: {
    subtitle: "Şişme Oyun Parkları",
    nav: ["Ana Sayfa", "Ürünler", "Kategoriler", "Hakkımızda", "İletişim"],
    cta: "Teklif Al",
    eyebrow: "CE & EN-14960 Standartlarında Yerli İmalat",
    heroTitle: "Ticari Şişme Oyun Parkları ve Eğlence Alanları",
    heroDesc:
      "Oteller, belediyeler, AVM'ler ve kiralama firmaları için 680 gr/m² UV korumalı PVC brandadan üretilen, 24 ay garantili profesyonel şişme oyun grupları.",
    heroBtn1: "Ürünleri İncele",
    heroBtn2: "WhatsApp ile Teklif Al",
    catTitle: "Ürün Kategorileri",
    prodTitle: "Öne Çıkan Ürünler",
    cardBtn: "Teklif İste",
  },
  en: {
    subtitle: "Inflatable Play Parks",
    nav: ["Home", "Products", "Categories", "About", "Contact"],
    cta: "Get Quote",
    eyebrow: "CE & EN-14960 Certified Manufacturing",
    heroTitle: "Commercial Inflatable Play Parks & Attractions",
    heroDesc:
      "Professional inflatable play structures crafted from 680 gsm UV-protected PVC for hotels, municipalities, malls, and rental companies with a 24-month warranty.",
    heroBtn1: "View Products",
    heroBtn2: "WhatsApp Quote",
    catTitle: "Product Categories",
    prodTitle: "Featured Products",
    cardBtn: "Request Quote",
  },
  de: {
    subtitle: "Aufblasbare Spielparks",
    nav: ["Start", "Produkte", "Kategorien", "Über uns", "Kontakt"],
    cta: "Angebot",
    eyebrow: "CE & EN-14960 Zertifizierte Herstellung",
    heroTitle: "Gewerbliche Hüpfburgen & Spielparks",
    heroDesc:
      "Professionelle aufblasbare Spielanlagen aus 680 g/m² UV-geschütztem PVC für Hotels, Kommunen und Verleihfirmen mit 24 Monaten Garantie.",
    heroBtn1: "Produkte ansehen",
    heroBtn2: "WhatsApp Angebot",
    catTitle: "Kategorien",
    prodTitle: "Ausgewählte Produkte",
    cardBtn: "Angebot anfordern",
  },
  ar: {
    subtitle: "ملاعب هوائية تجارية",
    nav: ["الرئيسية", "المنتجات", "الفئات", "من نحن", "اتصل بنا"],
    cta: "عرض سعر",
    eyebrow: "تصنيع معتمد وفق معايير CE و EN-14960",
    heroTitle: "ملاعب هوائية تجارية ومناطق ترفيه",
    heroDesc:
      "ألعاب هوائية احترافية مصنوعة من مادة PVC المقاومة للأشعة فوق البنفسجية بوزن 680 جم/م² للفنادق والبلديات والمولات مع ضمان 24 شهراً.",
    heroBtn1: "عرض المنتجات",
    heroBtn2: "واتساب",
    catTitle: "فئات المنتجات",
    prodTitle: "منتجات مميزة",
    cardBtn: "طلب عرض سعر",
  },
};

const CATEGORIES = [
  { name: "Şişme Oyun Parkları", count: "24 Model", desc: "Orta ve dev boy ticari zıpzıp parklar", img: "/galaxyipsplay/products/p1.jpg" },
  { name: "Şişme Kaydıraklar", count: "18 Model", desc: "Temalı, yüksek ve güvenli kaydıraklar", img: "/galaxyipsplay/products/p2.jpg" },
  { name: "Survivor & Engel Parkuru", count: "12 Model", desc: "Yarışma ve etkinlikler için uzun parkurlar", img: "/galaxyipsplay/products/p3.jpg" },
  { name: "İnteraktif & Su Parkları", count: "15 Model", desc: "Havuz, dart, rodeo ve yazlık su oyunları", img: "/galaxyipsplay/products/p6.jpg" },
];

const PRODUCTS = [
  { img: "/galaxyipsplay/products/p1.jpg", title: "Dev Macera Şişme Oyun Parkı", size: "10 x 6 x 5 m", cap: "20-25 Çocuk", tag: "Ticari Seri" },
  { img: "/galaxyipsplay/products/p2.jpg", title: "Tema Park Şişme Kaydırak", size: "8 x 5 x 6 m", cap: "15-20 Çocuk", tag: "Çok Satan" },
  { img: "/galaxyipsplay/products/p3.jpg", title: "Survivor Engel Parkuru 18m", size: "18 x 4 x 4.5 m", cap: "12-16 Kişi", tag: "Etkinlik" },
  { img: "/galaxyipsplay/products/p4.jpg", title: "Renkli Kale Zıpzıp Parkı", size: "6 x 5 x 4 m", cap: "10-12 Çocuk", tag: "Kompakt" },
  { img: "/galaxyipsplay/products/p5.jpg", title: "Şişme Spor & Dart Arenası", size: "5 x 4 x 3.5 m", cap: "6-8 Kişi", tag: "İnteraktif" },
  { img: "/galaxyipsplay/products/p6.jpg", title: "Otel & Plaj Su Kaydırağı", size: "9 x 5 x 5.5 m", cap: "15-18 Çocuk", tag: "Yaz Serisi" },
];

export default function Home() {
  const [active, setActive] = useState<ThemeKey>("space");
  const [lang, setLang] = useState<LangKey>("tr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState<string>("Tümü");
  const [search, setSearch] = useState("");
  const [quickView, setQuickView] = useState<(typeof PRODUCTS)[0] | null>(null);
  const t = THEMES[active];
  const c = COPY[lang];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat =
      selectedCat === "Tümü" ||
      (selectedCat === "Şişme Oyun Parkları" && p.title.includes("Oyun Parkı")) ||
      (selectedCat === "Şişme Kaydıraklar" && p.title.includes("Kaydırak")) ||
      (selectedCat === "Survivor & Engel Parkuru" && p.title.includes("Parkuru")) ||
      (selectedCat === "İnteraktif & Su Parkları" && (p.title.includes("Dart") || p.title.includes("Su")));
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className={`min-h-screen ${t.bg} ${t.text}`}>
      {/* Top Utility Bar */}
      <div className={`${t.heroBg} text-white/85 text-[11px] border-b border-white/10`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>+90 (5XX) XXX XX XX</span>
            <span className="hidden sm:inline opacity-60">|</span>
            <span className="hidden sm:inline">info@galaxyipsplay.com</span>
          </div>
          <div className="flex items-center gap-1">
            {(Object.keys(LANG_LABELS) as LangKey[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition cursor-pointer ${
                  lang === l ? "bg-white text-black" : "text-white/70 hover:text-white"
                }`}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean White Navbar */}
      <header className="bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
              <img
                src="/galaxyipsplay/logo.jpg"
                alt="Galaxy IPS Play"
                className="w-full h-full object-cover object-[50%_24%] scale-[2.3]"
              />
            </div>
            <div>
              <div className="font-black tracking-tight text-base leading-none text-slate-950">GALAXY IPS PLAY</div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 mt-0.5">{c.subtitle}</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700">
            <a href="#" className="px-3.5 py-2 rounded-md hover:bg-slate-100 hover:text-slate-950 transition">
              {c.nav[0]}
            </a>
            <a href="#urunler" className="px-3.5 py-2 rounded-md hover:bg-slate-100 hover:text-slate-950 transition">
              {c.nav[1]}
            </a>
            <div className="relative">
              <button
                onClick={() => setCatOpen(!catOpen)}
                className="px-3.5 py-2 rounded-md hover:bg-slate-100 hover:text-slate-950 transition flex items-center gap-1 cursor-pointer"
              >
                {c.nav[2]}
                <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {catOpen && (
                <div
                  onMouseLeave={() => setCatOpen(false)}
                  className="absolute left-0 mt-1 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50"
                >
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat.slug}
                      href="#urunler"
                      onClick={() => {
                        setSelectedCat(cat.name);
                        setCatOpen(false);
                      }}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition"
                    >
                      <img src={cat.img} alt={cat.name} className="w-10 h-10 rounded-md object-cover shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">{cat.name}</div>
                        <div className="text-[11px] text-slate-500">{cat.count}</div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href="#ozellikler" className="px-3.5 py-2 rounded-md hover:bg-slate-100 hover:text-slate-950 transition">
              {c.nav[3]}
            </a>
            <a href="#iletisim" className="px-3.5 py-2 rounded-md hover:bg-slate-100 hover:text-slate-950 transition">
              {c.nav[4]}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#iletisim"
              className={`hidden sm:inline-block px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition ${t.primaryBtn}`}
            >
              {c.cta}
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className="lg:hidden p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2.5 text-sm text-slate-800">
            {c.nav.map((label, i) => (
              <a
                key={label}
                href={["#", "#urunler", "#kategoriler", "#ozellikler", "#iletisim"][i]}
                onClick={() => setMenuOpen(false)}
                className="block py-1 font-medium"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Creative Show-World Hero */}
      <section className={`${t.heroBg} ${t.heroText} overflow-hidden`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-block border border-white/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]">
              {c.eyebrow}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.02]">
              {c.heroTitle}
            </h1>
            <p className="text-base sm:text-lg opacity-80 max-w-lg leading-relaxed">{c.heroDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#urunler" className={`px-7 py-3.5 rounded-md text-sm font-bold uppercase tracking-wider transition ${t.primaryBtn}`}>
                {c.heroBtn1}
              </a>
              <a href="#iletisim" className={`px-7 py-3.5 rounded-md text-sm font-bold uppercase tracking-wider transition ${t.secondaryBtn}`}>
                {c.heroBtn2}
              </a>
            </div>
          </div>

          {/* Clean Outdoor Event Hero Image */}
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/10] shadow-2xl">
              <img src="/galaxyipsplay/hero.jpg" alt="Galaxy IPS Play Açık Hava Şişme Oyun Parkı" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Show-World Ticker Strip */}
        <div className="border-t border-white/15 bg-black/25 py-3 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-bold uppercase tracking-[0.22em] opacity-80">
            <span>Şişme Oyun Parkları</span>
            <span>•</span>
            <span>Dev Kaydıraklar</span>
            <span>•</span>
            <span>Survivor Parkurları</span>
            <span>•</span>
            <span>Özel Tasarım &amp; Logo</span>
            <span>•</span>
            <span>24 Ay Garanti</span>
          </div>
        </div>
      </section>

      {/* Specs Strip */}
      <section id="ozellikler" className={`border-b ${t.border} ${t.surface} py-6 px-4 sm:px-6`}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          {[
            ["680 gr/m² PVC", "Alev yürümez & UV korumalı"],
            ["24 Ay Garanti", "Çift dikişli endüstriyel üretim"],
            ["Özel Tasarım", "Markanıza özel logo & renk"],
            ["81 İle Sevkiyat", "Hızlı teslimat & kurulum"],
          ].map(([title, sub]) => (
            <div key={title}>
              <div className="font-semibold">{title}</div>
              <div className={`text-xs mt-0.5 ${t.textMuted}`}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="kategoriler" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight">{c.catTitle}</h2>
          <a href="#urunler" className={`text-sm font-medium ${t.accentText} hover:underline`}>
            Tümü →
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.name}
              href="#urunler"
              className={`group rounded-lg overflow-hidden border ${t.border} ${t.surface} transition`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <div className={`text-xs font-medium ${t.accentText}`}>{cat.count}</div>
                <h3 className="font-semibold text-base mt-1">{cat.name}</h3>
                <p className={`text-xs mt-1 ${t.textMuted}`}>{cat.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Products with Search & Category Filter */}
      <section id="urunler" className={`py-14 px-4 sm:px-6 border-t ${t.border} ${t.surface}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold tracking-tight">{c.prodTitle}</h2>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ürün ara (örn: kaydırak, parkur)..."
              className={`px-3.5 py-2 rounded-md border ${t.border} ${t.bg} text-sm w-full sm:w-64 focus:outline-none`}
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["Tümü", ...CATEGORIES.map((cat) => cat.name)].map((catName) => (
              <button
                key={catName}
                onClick={() => setSelectedCat(catName)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold border transition cursor-pointer ${
                  selectedCat === catName
                    ? t.primaryBtn + " border-transparent"
                    : `${t.border} ${t.bg} hover:opacity-80`
                }`}
              >
                {catName}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <div
                key={p.title}
                onClick={() => setQuickView(p)}
                className={`rounded-lg overflow-hidden border ${t.border} ${t.bg} flex flex-col justify-between cursor-pointer hover:shadow-md transition`}
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className={`text-xs font-medium ${t.accentText}`}>{p.tag}</div>
                    <h3 className="font-semibold text-base mt-1">{p.title}</h3>
                    <div className={`mt-2 text-xs ${t.textMuted}`}>
                      {p.size} · {p.cap}
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <button className={`w-full py-2.5 rounded-md text-xs font-semibold transition cursor-pointer ${t.primaryBtn}`}>
                    {c.cardBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Quick View Modal */}
      {quickView && (
        <div
          onClick={() => setQuickView(null)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-xl overflow-hidden border ${t.border} ${t.bg} ${t.text} shadow-2xl`}
          >
            <div className="aspect-[4/3] relative">
              <img src={quickView.img} alt={quickView.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setQuickView(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 text-white text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className={`text-xs font-semibold ${t.accentText}`}>{quickView.tag}</div>
              <h3 className="text-xl font-bold">{quickView.title}</h3>
              <p className={`text-sm ${t.textMuted}`}>
                Ölçü: <strong>{quickView.size}</strong> · Kapasite: <strong>{quickView.cap}</strong> · 680 gr/m² UV Korumalı PVC
              </p>
              <a
                href="#iletisim"
                onClick={() => setQuickView(null)}
                className={`block text-center w-full py-3 rounded-md text-sm font-semibold transition ${t.primaryBtn}`}
              >
                {c.cardBtn}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* References / Trust Badges */}
      <section className={`py-12 px-4 sm:px-6 border-t ${t.border} ${t.bg}`}>
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <div className={`text-xs font-bold uppercase tracking-[0.2em] ${t.textMuted}`}>
            Referanslarımız &amp; Çözüm Ortaklarımız
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {[
              "Büyükşehir & İlçe Belediyeleri",
              "5 Yıldızlı Oteller & Tatil Köyleri",
              "AVM Etkinlik Alanları",
              "Kiralama & Organizasyon Firmaları",
              "Okullar & Spor Kulüpleri",
            ].map((ref) => (
              <span
                key={ref}
                className={`px-4 py-2 rounded-md border ${t.border} ${t.surface} text-xs sm:text-sm font-semibold`}
              >
                {ref}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="iletisim" className={`${t.navBg} py-12 px-4 sm:px-6 text-sm`}>
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10">
          <div>
            <div className="font-bold">GALAXY IPS PLAY</div>
            <p className="text-xs opacity-65 mt-2">Ticari şişme oyun parkları ve eğlence ekipmanları üreticisi.</p>
          </div>
          <div>
            <div className="font-semibold text-xs uppercase tracking-wider opacity-60 mb-3">Sayfalar</div>
            <ul className="space-y-2 text-xs opacity-80">
              {c.nav.map((item) => (
                <li key={item}><a href="#" className="hover:opacity-100">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-xs uppercase tracking-wider opacity-60 mb-3">Kategoriler</div>
            <ul className="space-y-2 text-xs opacity-80">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}><a href="#kategoriler" className="hover:opacity-100">{cat.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-xs uppercase tracking-wider opacity-60 mb-3">İletişim</div>
            <ul className="space-y-2 text-xs opacity-80">
              <li>+90 (5XX) XXX XX XX</li>
              <li>info@galaxyipsplay.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 flex flex-wrap justify-between text-xs opacity-60">
          <span>© 2026 Galaxy IPS Play</span>
          <span>{t.label}</span>
        </div>
      </footer>

      {/* Floating Theme Switcher Pill */}
      <div className="fixed bottom-4 right-4 z-50 bg-black/90 backdrop-blur border border-white/15 rounded-xl p-1.5 shadow-2xl flex flex-wrap gap-1 max-w-[calc(100vw-2rem)]">
        {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
              active === key ? "bg-white text-black" : "text-zinc-300 hover:bg-white/10"
            }`}
          >
            {THEMES[key].label}
          </button>
        ))}
      </div>
    </div>
  );
}
