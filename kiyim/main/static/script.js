/* ===== UyTop Home Finder — script.js ===== */

const USD_TO_UZS = 12800;

/* ---------- 1. UYLAR VA HUDUDLAR MA'LUMOTLARI ---------- */
const PROPERTIES = [
  {
    id: 1,
    title: "Quyoshli Hovli Villa",
    type: "Villa",
    deal: "sale",
    district: "Mirzo Ulugʻbek",
    address: "Mirzo Ulugʻbek tumani, Qorasuv bogʻ koʻchasi",
    priceUsd: 420000,
    rooms: 5,
    area: 340,
    floorLabel: "2 qavat • 8 sotix",
    repair: "Mualliflik dizayni",
    year: 2025,
    tag: "Top taklif",
    newestRank: 9,
    images: [
      "images/prop-villa-1.jpg",
      "images/interior-kitchen.jpg",
      "images/interior-bedroom.jpg",
      "images/hero-home.jpg"
    ],
    amenities: ["Shaxsiy basseyn", "Yozgi oshxona", "Avtomatik darvoza", "Aqlli uy tizimi", "2 ta avtoturargoh"],
    desc: "Sokin mahallada joylashgan ikki qavatli zamonaviy villa. Keng terassa, isitiladigan hovuz, yorugʻ mehmonxona va toʻliq mebel-texnika bilan jihozlangan."
  },
  {
    id: 2,
    title: "Skandinav Panorama Kvartira",
    type: "Kvartira",
    deal: "sale",
    district: "Yunusobod",
    address: "Yunusobod tumani, Amir Temur shoh koʻchasi",
    priceUsd: 148000,
    rooms: 3,
    area: 112,
    floorLabel: "9 / 16 qavat",
    repair: "Yangi Yevro taʼmir",
    year: 2025,
    tag: "Yangi",
    newestRank: 8,
    images: [
      "images/prop-apt-1.jpg",
      "images/interior-kitchen.jpg",
      "images/interior-bedroom.jpg",
      "images/prop-penthouse-1.jpg"
    ],
    amenities: ["Metro 4 daqiqa", "Panoramali deraza", "Qoʻriqlash 24/7", "Yerosti parking", "Issiq pol"],
    desc: "Shahar manzarasiga qaragan keng va yorugʻ 3 xonali kvartira. Tabiiy eman parket, ikkita sanuzel va bolalar maydonchasi mavjud."
  },
  {
    id: 3,
    title: "Bogʻli Keng Oila Hovlisi",
    type: "Hovli",
    deal: "sale",
    district: "Shayxontohur",
    address: "Shayxontohur tumani, Koʻkcha dahasi",
    priceUsd: 265000,
    rooms: 4,
    area: 230,
    floorLabel: "2 qavat • 5.5 sotix",
    repair: "Aʼlo holatda",
    year: 2024,
    tag: "Hujjati tayyor",
    newestRank: 6,
    images: [
      "images/prop-hovli-1.jpg",
      "images/interior-kitchen.jpg",
      "images/interior-bedroom.jpg",
      "images/prop-villa-1.jpg"
    ],
    amenities: ["Yashil hovli", "Yopiq ayvon", "Maktab yaqinida", "Ikki konturli qozon", "Keng podval"],
    desc: "Katta oila uchun qulay va shinam hovli. Quyoshli yashil maysazor, soya-salqin ayvon va shovqinsiz koʻchada joylashgan."
  },
  {
    id: 4,
    title: "Skyline Tungi Pentxaus",
    type: "Pentxaus",
    deal: "rent",
    district: "Mirobod",
    address: "Mirobod tumani, Taras Shevchenko koʻchasi",
    priceUsd: 2900,
    rooms: 4,
    area: 215,
    floorLabel: "18 / 18 qavat",
    repair: "Premium lyuks",
    year: 2025,
    tag: "Eksklyuziv",
    newestRank: 10,
    images: [
      "images/prop-penthouse-1.jpg",
      "images/interior-kitchen.jpg",
      "images/interior-bedroom.jpg",
      "images/prop-apt-1.jpg"
    ],
    amenities: ["Shaxsiy lift", "Kamin", "Shahar panoramasi", "Konsyerj xizmati", "Toʻliq jihozlangan"],
    desc: "Toshkent markazidagi 18-qavatda joylashgan ikki darajali pentxaus. Yuqori shiftlar, marmar kamin va kechki shahar chiroqlari manzarasi."
  },
  {
    id: 5,
    title: "Yorugʻ Loft Kvartira",
    type: "Kvartira",
    deal: "rent",
    district: "Yakkasaroy",
    address: "Yakkasaroy tumani, Shota Rustaveli koʻchasi",
    priceUsd: 1150,
    rooms: 2,
    area: 78,
    floorLabel: "5 / 12 qavat",
    repair: "Dizaynerlik taʼmiri",
    year: 2024,
    tag: "Tezkor ijara",
    newestRank: 7,
    images: [
      "images/interior-kitchen.jpg",
      "images/prop-apt-1.jpg",
      "images/interior-bedroom.jpg",
      "images/prop-penthouse-1.jpg"
    ],
    amenities: ["Oshxona oroli", "Tezkor Wi-Fi", "Idish yuvish mashinasi", "Balkon", "Park yaqinida"],
    desc: "Yakkasaroyning gavjum va qulay hududida joylashgan zamonaviy 2 xonali kvartira. Barcha maishiy texnika va mebellar bilan darhol koʻchib kirishga tayyor."
  },
  {
    id: 6,
    title: "Sokina Studio Apartments",
    type: "Studio",
    deal: "rent",
    district: "Chilonzor",
    address: "Chilonzor tumani, Bunyodkor shoh koʻchasi",
    priceUsd: 680,
    rooms: 1,
    area: 46,
    floorLabel: "4 / 9 qavat",
    repair: "Yangi taʼmir",
    year: 2024,
    tag: "Qulay narx",
    newestRank: 5,
    images: [
      "images/interior-bedroom.jpg",
      "images/interior-kitchen.jpg",
      "images/prop-apt-1.jpg",
      "images/hero-home.jpg"
    ],
    amenities: ["Metro 3 daqiqa", "Ochiq balkon", "Konditsioner", "Kir yuvish mashinasi", "Tinch hovli"],
    desc: "Yolgʻiz yashovchilar yoki yosh juftlik uchun juda qulay va yorugʻ studiya. Yashil balkon, ortopedik karavot va zamonaviy ish burchagi."
  },
  {
    id: 7,
    title: "Eco-Glass Togʻ Kottedji",
    type: "Kottedj",
    deal: "sale",
    district: "Boʻstonliq",
    address: "Boʻstonliq tumani, Chimyon yoʻnalishi",
    priceUsd: 310000,
    rooms: 4,
    area: 260,
    floorLabel: "2 qavat • 10 sotix",
    repair: "Yangi qurilgan",
    year: 2026,
    tag: "Togʻ manzarasi",
    newestRank: 11,
    images: [
      "images/hero-home.jpg",
      "images/interior-kitchen.jpg",
      "images/interior-bedroom.jpg",
      "images/prop-villa-1.jpg"
    ],
    amenities: ["Togʻ havosi", "Keng terassa", "Akslantiruvchi hovuz", "Panoramali oyna", "Sauna"],
    desc: "Tabiat qoʻynida dam olish va doimiy yashash uchun moʻljallangan meʼmoriy kottedj. Tabiiy travertin tosh va issiq yogʻoch uygʻunligi."
  },
  {
    id: 8,
    title: "Markaziy Park Kvartira",
    type: "Kvartira",
    deal: "sale",
    district: "Mirobod",
    address: "Mirobod tumani, Nukus koʻchasi",
    priceUsd: 185000,
    rooms: 3,
    area: 126,
    floorLabel: "7 / 14 qavat",
    repair: "Mualliflik taʼmiri",
    year: 2025,
    tag: "Tavsiya",
    newestRank: 4,
    images: [
      "images/prop-apt-1.jpg",
      "images/interior-bedroom.jpg",
      "images/interior-kitchen.jpg",
      "images/prop-penthouse-1.jpg"
    ],
    amenities: ["Bogʻga qaragan", "2 ta sanuzel", "Garderob xonasi", "Lift", "Qoʻriqlanadigan hovli"],
    desc: "Oilaviy yashash uchun puxta oʻylangan rejalashtirish: alohida oshxona, keng mehmonxona va ikkita sokin yotoqxona."
  },
  {
    id: 9,
    title: "Yashil Bogʻli Hovli",
    type: "Hovli",
    deal: "rent",
    district: "Mirzo Ulugʻbek",
    address: "Mirzo Ulugʻbek tumani, Buyuk Ipak Yoʻli",
    priceUsd: 1950,
    rooms: 4,
    area: 210,
    floorLabel: "2 qavat • 4.5 sotix",
    repair: "Toʻliq jihozlangan",
    year: 2023,
    tag: "Oila uchun",
    newestRank: 3,
    images: [
      "images/prop-hovli-1.jpg",
      "images/interior-bedroom.jpg",
      "images/interior-kitchen.jpg",
      "images/hero-home.jpg"
    ],
    amenities: ["Barbekyu zonasi", "Bolalar maydonchasi", "Mebel va texnika", "Yopiq garaj", "Tezkor internet"],
    desc: "Xalqaro maktablar va doʻkonlarga yaqin joylashgan fayzli hovli. Uzoq muddatli oilaviy ijara uchun barcha sharoitlar yaratilgan."
  }
];

const PROPERTY_TYPES = ["Hammasi", "Kvartira", "Hovli", "Villa", "Pentxaus", "Kottedj", "Studio"];

const CATEGORY_TILES = [
  {
    title: "Zamonaviy Kvartiralar",
    sub: "Shahar markazi va metro yaqinida",
    type: "Kvartira",
    img: "images/prop-apt-1.jpg"
  },
  {
    title: "Fayzli Hovlilar",
    sub: "Oila va bolalar uchun keng maydon",
    type: "Hovli",
    img: "images/prop-hovli-1.jpg"
  },
  {
    title: "Hashamatli Villalar",
    sub: "Shaxsiy hovuz va bogʻli uylar",
    type: "Villa",
    img: "images/prop-villa-1.jpg"
  },
  {
    title: "Pentxaus va Kottedj",
    sub: "Panoramali koʻrinish va togʻ havosi",
    type: "Pentxaus",
    img: "images/prop-penthouse-1.jpg"
  }
];

const DISTRICTS_INFO = [
  {
    name: "Mirzo Ulugʻbek",
    tagline: "Yashil xiyobonlar va xalqaro maktablar",
    desc: "Oilaviy yashash uchun eng tinch va obod hududlardan biri. Akademik shaharcha, bogʻlar va keng hovli-villalar bilan mashhur.",
    img: "images/prop-villa-1.jpg",
    highlights: ["Xalqaro maktablar", "Yashil bogʻlar", "Qulay transport"]
  },
  {
    name: "Mirobod",
    tagline: "Poytaxtning biznes va gastronomiya markazi",
    desc: "Taras Shevchenko va Nukus koʻchalari atrofidagi zamonaviy majmualar, restoranlar va premium pentxauslar makoni.",
    img: "images/prop-penthouse-1.jpg",
    highlights: ["Shahar markazi", "Premium majmualar", "Metro yaqin"]
  },
  {
    name: "Yunusobod",
    tagline: "Rivojlangan infratuzilma va metro liniyasi",
    desc: "Keng shoh koʻchalar, savdo markazlari, bogʻlar va yangi koʻp qavatli turar joylar joylashgan ommabop tuman.",
    img: "images/prop-apt-1.jpg",
    highlights: ["4 ta metro bekati", "Savdo markazlari", "Yangi qurilishlar"]
  },
  {
    name: "Shayxontohur",
    tagline: "Anʼanaviy fayz va zamonaviy qulaylik",
    desc: "Toshkentning qadimiy va fayzli mahallalari hamda zamonaviy oilaviy hovlilar uygʻunlashgan tarixiy hudud.",
    img: "images/prop-hovli-1.jpg",
    highlights: ["Tinch mahallalar", "Markazga yaqin", "Keng hovlilar"]
  },
  {
    name: "Yakkasaroy",
    tagline: "Parklar va shinam Yevropa uslubidagi uylar",
    desc: "Bobur bogʻi va Shota Rustaveli koʻchasi boʻylab joylashgan zamonaviy loft va biznes-klass kvartiralar.",
    img: "images/interior-kitchen.jpg",
    highlights: ["Park hududi", "Aeroportga 10 daqiqa", "Kafelar va butiklar"]
  },
  {
    name: "Chilonzor",
    tagline: "Qulay narxlar va tezkor metro aloqasi",
    desc: "Talabalar, yosh oilalar va investorlar uchun eng qulay narx-sifat nisbatiga ega rivojlangan tuman.",
    img: "images/interior-bedroom.jpg",
    highlights: ["Hamyonbop narx", "Metro 3 daqiqa", "Barcha xizmatlar"]
  },
  {
    name: "Boʻstonliq",
    tagline: "Chimyon togʻlari va toza havo maskani",
    desc: "Dam olish va tabiat qoʻynida yashash uchun zamonaviy eco-kottedjlar va togʻ manzarali dachalar.",
    img: "images/hero-home.jpg",
    highlights: ["Togʻ manzarasi", "Toza havo", "Dam olish zonasi"]
  }
];

/* Rasmlar yoʻllarini Django static papkasiga moslashtirish */
const ASSET_PREFIX = "static/";
const assetPath = p => {
  if (!p) return p;
  if (/^(?:[a-z]+:)?\/\//i.test(p) || p.startsWith("/") || p.startsWith("static/") || p.startsWith("data:")) return p;
  return ASSET_PREFIX + p;
};

PROPERTIES.forEach(property => {
  property.images = property.images.map(assetPath);
});
CATEGORY_TILES.forEach(tile => {
  tile.img = assetPath(tile.img);
});
DISTRICTS_INFO.forEach(district => {
  district.img = assetPath(district.img);
});

/* ---------- 2. STORAGE VA AUTH TIZIMI ---------- */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }
};

const DEMO_ACCOUNT = {
  id: "demo-1",
  name: "Azizbek Karimov",
  phone: "+998 90 123 45 67",
  email: "azizbek@uytop.uz",
  password: "123456",
  role: "Xaridor",
  joined: "2026-yil"
};

function normalizeIdentifier(str) {
  return String(str || "").trim().toLowerCase().replace(/[\s\-()]/g, "");
}

function getAllAccounts() {
  const custom = storage.get("uytop-accounts", []);
  return [DEMO_ACCOUNT, ...custom];
}

function getCurrentUser() {
  return storage.get("uytop-user", null);
}

function setCurrentUser(user) {
  if (!user) {
    storage.remove("uytop-user");
    return;
  }
  const safeUser = {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email || "",
    role: user.role || "Xaridor",
    joined: user.joined || "2026-yil"
  };
  storage.set("uytop-user", safeUser);
}

function getUserInitials(name) {
  const parts = String(name || "U").trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
}

const state = {
  currency: storage.get("uytop-currency", "USD"),
  deal: "all",
  type: "Hammasi",
  rooms: "all",
  district: "",
  query: "",
  sort: "featured",
  page: 1,
  perPage: 6,
  saved: new Set(storage.get("uytop-saved", [])),
  visits: new Set(storage.get("uytop-visits", [])),
  activeModalId: null,
  activePhotoIdx: 0
};

const byId = id => PROPERTIES.find(p => p.id === id);

/* ---------- 3. FORMATLASH VA TOAST ---------- */
function formatPrice(usdAmount, deal) {
  const suffix = deal === "rent" ? " / oy" : "";
  if (state.currency === "UZS") {
    const mln = Math.round((usdAmount * USD_TO_UZS) / 1000000);
    if (mln >= 1000) {
      const mlrd = (mln / 1000).toFixed(2).replace(/\.00$/, "");
      return `${mlrd} mlrd soʻm${suffix}`;
    }
    return `${mln.toLocaleString("ru-RU")} mln soʻm${suffix}`;
  }
  return `$${usdAmount.toLocaleString("ru-RU")}${suffix}`;
}

function formatSecondaryPrice(usdAmount, deal) {
  const suffix = deal === "rent" ? " / oy" : "";
  if (state.currency === "USD") {
    const mln = Math.round((usdAmount * USD_TO_UZS) / 1000000);
    return `≈ ${mln.toLocaleString("ru-RU")} mln soʻm${suffix}`;
  }
  return `≈ $${usdAmount.toLocaleString("ru-RU")}${suffix}`;
}

let toastTimer;
function showToast(text) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- 4. UMUMIY HEADER, AUTH MENU VA DRAWERLAR ---------- */
function renderHeaderAuth() {
  const slot = $("#headerAuthSlot");
  if (!slot) return;
  const user = getCurrentUser();

  if (!user) {
    slot.innerHTML = `
      <a href="login.html" class="auth-login-btn" aria-label="Tizimga kirish">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
          <polyline points="10 17 15 12 10 7"/>
          <line x1="15" y1="12" x2="3" y2="12"/>
        </svg>
        <span class="auth-login-text">Kirish</span>
      </a>
    `;
    return;
  }

  const firstName = user.name.split(" ")[0];
  const initials = getUserInitials(user.name);

  slot.innerHTML = `
    <div class="user-menu-wrap">
      <button type="button" class="user-chip" id="userMenuBtn" aria-expanded="false" aria-haspopup="true">
        <span class="user-avatar">${initials}</span>
        <span class="user-chip-name">${firstName}</span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="user-dropdown" id="userDropdown" hidden>
        <div class="user-dd-head">
          <strong>${user.name}</strong>
          <small>${user.phone}</small>
        </div>
        <a href="profile.html" class="user-dd-link">
          <span>Shaxsiy kabinet</span>
          <span>→</span>
        </a>
        <a href="profile.html#saved" class="user-dd-link">
          <span>Saqlangan uylar</span>
          <span>${state.saved.size}</span>
        </a>
        <a href="logout.html" class="user-dd-link danger">
          <span>Tizimdan chiqish</span>
          <span>↪</span>
        </a>
      </div>
    </div>
  `;

  const btn = $("#userMenuBtn");
  const dd = $("#userDropdown");
  if (btn && dd) {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const willOpen = dd.hidden;
      dd.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  }
}

function updateCounters() {
  const s = $("#savedCount");
  const v = $("#visitCount");
  if (s) s.textContent = state.saved.size;
  if (v) v.textContent = state.visits.size;
}

function prefillFormsFromUser() {
  const user = getCurrentUser();
  if (!user) return;
  ["#visitName", "#cbName", "#contactName"].forEach(sel => {
    const input = $(sel);
    if (input && !input.value) input.value = user.name;
  });
  ["#visitPhone", "#cbPhone", "#contactPhone"].forEach(sel => {
    const input = $(sel);
    if (input && !input.value) input.value = user.phone;
  });
}

function bindGlobalUi() {
  // Valyuta almashtirish
  $$(".curr-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.curr === state.currency);
    btn.addEventListener("click", () => {
      state.currency = btn.dataset.curr;
      storage.set("uytop-currency", state.currency);
      $$(".curr-btn").forEach(b => b.classList.toggle("active", b.dataset.curr === state.currency));

      if ($("#propertiesGrid")) renderCatalog();
      if ($("#detailRoot")) renderDetailPage();
      if ($("#districtsFeatureGrid")) renderDistrictsPage();
      if ($("#profileRoot")) renderProfilePage();
      renderSavedDrawer();
      renderVisitsDrawer();
      if (state.activeModalId) openPropertyModal(state.activeModalId);
    });
  });

  // Mobile menu
  const mobBtn = $("#mobileMenuBtn");
  const mobDrawer = $("#mobileNavDrawer");
  if (mobBtn && mobDrawer) {
    mobBtn.addEventListener("click", () => {
      const open = mobDrawer.classList.toggle("open");
      mobBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Dropdown tashqarisiga bosilganda yopish
  document.addEventListener("click", e => {
    const dd = $("#userDropdown");
    const btn = $("#userMenuBtn");
    if (dd && !dd.hidden && !e.target.closest(".user-menu-wrap")) {
      dd.hidden = true;
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  });

  // Drawers
  const openSaved = $("#openSavedBtn");
  const openVisits = $("#openVisitsBtn");
  if (openSaved) openSaved.addEventListener("click", () => openDrawer("saved"));
  if (openVisits) openVisits.addEventListener("click", () => openDrawer("visits"));

  const closeSaved = $("#closeSavedBtn");
  const closeVisits = $("#closeVisitsBtn");
  const savedShade = $("#savedShade");
  const visitsShade = $("#visitsShade");
  if (closeSaved) closeSaved.addEventListener("click", closeDrawers);
  if (closeVisits) closeVisits.addEventListener("click", closeDrawers);
  if (savedShade) savedShade.addEventListener("click", closeDrawers);
  if (visitsShade) visitsShade.addEventListener("click", closeDrawers);

  const viewAllBtn = $("#viewAllCatalogBtn");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      closeDrawers();
      const kat = $("#katalog");
      if (kat) {
        kat.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = "uylar.html";
      }
    });
  }

  // Modal backdrop & ESC
  const propModal = $("#propertyModal");
  if (propModal) {
    propModal.addEventListener("click", e => {
      if (e.target.id === "propertyModal") closePropertyModal();
    });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (propModal && !propModal.hidden) closePropertyModal();
      closeDrawers();
    }
  });

  // Ko'rishga yozilish formasi (Drawer)
  const visitForm = $("#visitBookingForm");
  if (visitForm) {
    visitForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#visitName").value.trim();
      const phone = $("#visitPhone").value.trim();
      const time = $("#visitTime").value;
      if (!name || !phone) return;

      const selectedProps = [...state.visits].map(byId).filter(Boolean);
      const existingBookings = storage.get("uytop-bookings", []);
      const newBookings = selectedProps.map(p => ({
        id: Date.now() + p.id,
        propertyId: p.id,
        propertyTitle: p.title,
        district: p.district,
        name,
        phone,
        time,
        status: "Tasdiqlangan",
        createdAt: new Date().toLocaleDateString("uz-UZ")
      }));
      storage.set("uytop-bookings", [...newBookings, ...existingBookings]);

      $("#visitFeedback").textContent = `Rahmat, ${name}! Mutaxassisimiz ${time} uchun siz bilan bogʻlanadi.`;
      state.visits.clear();
      storage.set("uytop-visits", []);
      updateCounters();
      if ($("#propertiesGrid")) renderCatalog();
      if ($("#profileRoot")) renderProfilePage();

      setTimeout(() => {
        visitForm.reset();
        prefillFormsFromUser();
        renderVisitsDrawer();
        $("#visitFeedback").textContent = "";
        closeDrawers();
        showToast("Koʻrish soʻrovingiz muvaffaqiyatli yuborildi!");
      }, 2000);
    });
  }
}

/* ---------- 5. TOIFALAR, TUMANLAR VA KATALOG ---------- */
function renderCategoryTiles() {
  const box = $("#categoryTiles");
  if (!box) return;
  box.innerHTML = CATEGORY_TILES.map(tile => {
    const count = PROPERTIES.filter(p => p.type === tile.type).length;
    return `
      <article class="cat-tile" data-tile-type="${tile.type}" role="button" tabindex="0">
        <img src="${tile.img}" alt="${tile.title}" loading="lazy">
        <div class="cat-tile-overlay"></div>
        <div class="cat-tile-body">
          <small>${tile.sub}</small>
          <h3>${tile.title}</h3>
          <span class="cat-tile-link">${count} ta taklifni koʻrish →</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderDistricts() {
  const box = $("#districtsGrid");
  if (!box) return;
  const counts = {};
  PROPERTIES.forEach(p => {
    counts[p.district] = (counts[p.district] || 0) + 1;
  });

  box.innerHTML = Object.entries(counts).map(([district, count]) => `
    <button type="button" class="district-card" data-district="${district}">
      <div>
        <strong>${district}</strong>
        <span>${count} ta tekshirilgan uy mavjud</span>
      </div>
      <span class="district-arrow">→</span>
    </button>
  `).join("");
}

function renderTypeChips() {
  const box = $("#typeChips");
  if (!box) return;
  box.innerHTML = PROPERTY_TYPES.map(type => {
    const count = type === "Hammasi"
      ? PROPERTIES.length
      : PROPERTIES.filter(p => p.type === type).length;
    const isActive = state.type === type;
    return `
      <button type="button" class="type-chip ${isActive ? "active" : ""}" data-type="${type}">
        <span>${type}</span>
        <small>${count}</small>
      </button>
    `;
  }).join("");
}

function getFilteredProperties() {
  let list = [...PROPERTIES];

  if (state.deal !== "all") {
    list = list.filter(p => p.deal === state.deal);
  }
  if (state.type !== "Hammasi") {
    list = list.filter(p => p.type === state.type);
  }
  if (state.district) {
    list = list.filter(p => p.district === state.district);
  }
  if (state.rooms !== "all") {
    if (state.rooms === "4+") {
      list = list.filter(p => p.rooms >= 4);
    } else {
      const n = Number(state.rooms);
      list = list.filter(p => p.rooms === n);
    }
  }
  if (state.query.trim()) {
    const q = state.query.trim().toLowerCase();
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.district.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.amenities.some(a => a.toLowerCase().includes(q))
    );
  }

  if (state.sort === "price-asc") {
    list.sort((a, b) => a.priceUsd - b.priceUsd);
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => b.priceUsd - a.priceUsd);
  } else if (state.sort === "area-desc") {
    list.sort((a, b) => b.area - a.area);
  } else if (state.sort === "newest") {
    list.sort((a, b) => b.newestRank - a.newestRank);
  }

  return list;
}

function updateFilterUi() {
  $$(".deal-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.deal === state.deal);
  });

  const districtSelect = $("#districtFilter");
  if (districtSelect) {
    districtSelect.value = state.district || "";
  }

  const roomsSelect = $("#roomsFilter");
  if (roomsSelect) {
    roomsSelect.value = state.rooms;
  }

  const searchInput = $("#catalogSearch");
  if (searchInput && searchInput.value !== state.query) {
    searchInput.value = state.query;
  }

  const hasFilters = state.deal !== "all" || state.type !== "Hammasi" || state.rooms !== "all" || state.district !== "" || state.query.trim() !== "";
  const resetBtn = $("#resetFiltersBtn");
  if (resetBtn) resetBtn.hidden = !hasFilters;

  const clearBtn = $("#clearCatalogSearch");
  if (clearBtn) clearBtn.hidden = !state.query.trim();

  const heroFeatured = $(".hfc-price");
  if (heroFeatured) {
    heroFeatured.textContent = formatPrice(420000, "sale");
  }
}

function buildPropertyCardHtml(p) {
  const isSaved = state.saved.has(p.id);
  const isBooked = state.visits.has(p.id);
  const dealLabel = p.deal === "sale" ? "Sotiladi" : "Ijaraga";
  const hasModal = Boolean($("#propertyModal"));
  const detailTrigger = hasModal
    ? `onclick="openPropertyModal(${p.id})"`
    : `onclick="window.location.href='uy.html?id=${p.id}'"`;

  return `
    <article class="prop-card">
      <div class="prop-media" ${detailTrigger} role="button" tabindex="0" aria-label="${p.title} batafsil">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
        <div class="prop-badges">
          <span class="badge-deal ${p.deal}">${dealLabel}</span>
          ${p.tag ? `<span class="badge-tag">${p.tag}</span>` : ""}
        </div>
        <button type="button" class="save-heart-btn" data-save="${p.id}" aria-pressed="${isSaved}" aria-label="Saqlash" onclick="event.stopPropagation(); toggleSaved(${p.id});">
          <svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z"/></svg>
        </button>
        <span class="photo-count-pill">${p.images.length} ta rasm</span>
      </div>

      <div class="prop-body">
        <div class="prop-loc-row">
          <span class="prop-district">${p.district} • ${p.type}</span>
          <span class="verified-pill">✓ Tekshirilgan</span>
        </div>

        <h3 class="prop-title">
          <a href="uy.html?id=${p.id}">${p.title}</a>
        </h3>

        <div class="prop-specs">
          <span class="spec-chip">${p.rooms} xona</span>
          <span class="spec-chip">${p.area} m²</span>
          <span class="spec-chip">${p.floorLabel}</span>
        </div>

        <div class="prop-footer">
          <div class="prop-price">
            <strong>${formatPrice(p.priceUsd, p.deal)}</strong>
            <span>${formatSecondaryPrice(p.priceUsd, p.deal)}</span>
          </div>
          <div class="prop-actions">
            ${hasModal
              ? `<button type="button" class="btn-card-detail" onclick="openPropertyModal(${p.id})">Batafsil</button>`
              : `<a href="uy.html?id=${p.id}" class="btn-card-detail">Batafsil</a>`
            }
            <button type="button" class="btn-card-visit" onclick="addToVisits(${p.id})">${isBooked ? "Jadvalda ✓" : "Koʻrish"}</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  renderTypeChips();
  updateFilterUi();

  const filtered = getFilteredProperties();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / state.perPage));
  if (state.page > totalPages) state.page = 1;

  const start = (state.page - 1) * state.perPage;
  const slice = filtered.slice(start, start + state.perPage);

  const summary = $("#catalogSummary");
  if (summary) {
    if (total === 0) {
      summary.innerHTML = "Mos keluvchi uy topilmadi";
    } else {
      const from = start + 1;
      const to = Math.min(start + state.perPage, total);
      const districtNote = state.district ? ` • Hudud: <strong>${state.district}</strong>` : "";
      summary.innerHTML = `Jami <strong>${total} ta uy</strong> (koʻrsatilmoqda: ${from}–${to})${districtNote}`;
    }
  }

  const grid = $("#propertiesGrid");
  if (!grid) return;

  if (total === 0) {
    grid.innerHTML = `
      <div class="empty-box">
        <h3>Soʻrovingiz boʻyicha uy topilmadi</h3>
        <p>Qidiruv soʻzini oʻzgartiring yoki barcha filtrlarni tozalab koʻring.</p>
        <button type="button" class="btn-dark" onclick="resetAllFilters()">Barcha uylarni koʻrsatish</button>
      </div>
    `;
  } else {
    grid.innerHTML = slice.map(buildPropertyCardHtml).join("");
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const wrap = $("#paginationWrap");
  if (!wrap) return;
  if (totalPages <= 1) {
    wrap.innerHTML = "";
    return;
  }

  let nums = "";
  for (let i = 1; i <= totalPages; i++) {
    nums += `<button type="button" class="page-btn ${i === state.page ? "active" : ""}" data-page="${i}">${i}</button>`;
  }

  wrap.innerHTML = `
    <div class="paginator">
      <button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>‹ Oldingi</button>
      ${nums}
      <button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>Keyingi ›</button>
    </div>
  `;
}

function resetAllFilters() {
  state.deal = "all";
  state.type = "Hammasi";
  state.rooms = "all";
  state.district = "";
  state.query = "";
  state.page = 1;

  if ($("#catalogSearch")) $("#catalogSearch").value = "";
  if ($("#roomsFilter")) $("#roomsFilter").value = "all";
  if ($("#districtFilter")) $("#districtFilter").value = "";
  renderCatalog();
  showToast("Barcha filtrlar tozalandi");
}

/* ---------- 6. MODAL VA IPOTEKA KALKULYATORI ---------- */
function openPropertyModal(id) {
  const modal = $("#propertyModal");
  const content = $("#modalContent");
  if (!modal || !content) {
    window.location.href = `uy.html?id=${id}`;
    return;
  }

  const p = byId(id);
  if (!p) return;
  state.activeModalId = id;
  state.activePhotoIdx = 0;

  const isSaved = state.saved.has(id);
  const isBooked = state.visits.has(id);

  const thumbsHtml = p.images.map((src, idx) => `
    <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-thumb="${idx}" onclick="switchModalPhoto(${idx})">
      <img src="${src}" alt="${p.title} rasm ${idx + 1}">
    </button>
  `).join("");

  const mortgageHtml = p.deal === "sale" ? `
    <div class="mortgage-box">
      <div class="mortgage-head">
        <strong>Taxminiy oylik toʻlov (18% yillik)</strong>
        <span class="mortgage-result" id="mortgageResult"></span>
      </div>
      <div class="mortgage-controls">
        <label>
          Boshlangʻich toʻlov: <b id="downPctLabel">30%</b>
          <input type="range" id="downPctRange" min="15" max="70" step="5" value="30" oninput="updateMortgage(${p.priceUsd})">
        </label>
        <label>
          Muddat: <b id="yearsLabel">15 yil</b>
          <input type="range" id="yearsRange" min="5" max="20" step="1" value="15" oninput="updateMortgage(${p.priceUsd})">
        </label>
      </div>
    </div>
  ` : "";

  content.innerHTML = `
    <button type="button" class="modal-close-x" onclick="closePropertyModal()" aria-label="Yopish">✕</button>
    <div class="modal-layout">
      <div class="modal-gallery">
        <div class="modal-main-photo">
          <img id="modalMainImg" src="${p.images[0]}" alt="${p.title}">
        </div>
        <div class="modal-thumbs">${thumbsHtml}</div>
      </div>

      <div class="modal-info">
        <div class="modal-top-tags">
          <span class="badge-deal ${p.deal}">${p.deal === "sale" ? "Sotiladi" : "Ijaraga"}</span>
          <span class="verified-pill">✓ Hujjati tekshirilgan</span>
          ${p.tag ? `<span class="badge-tag">${p.tag}</span>` : ""}
        </div>

        <h2 id="modalTitle">${p.title}</h2>
        <div class="modal-address">${p.address}</div>

        <div class="modal-price-box">
          <strong>${formatPrice(p.priceUsd, p.deal)}</strong>
          <span>${formatSecondaryPrice(p.priceUsd, p.deal)}</span>
        </div>

        <div class="modal-specs-grid">
          <div class="ms-item"><small>Xonalar</small><strong>${p.rooms} xona</strong></div>
          <div class="ms-item"><small>Umumiy maydon</small><strong>${p.area} m²</strong></div>
          <div class="ms-item"><small>Qavat / Yer</small><strong>${p.floorLabel}</strong></div>
          <div class="ms-item"><small>Taʼmir va yili</small><strong>${p.repair} (${p.year})</strong></div>
        </div>

        <p class="modal-desc">${p.desc}</p>

        <div class="amenity-list">
          ${p.amenities.map(a => `<span class="amenity-pill">• ${a}</span>`).join("")}
        </div>

        ${mortgageHtml}

        <div class="modal-cta-row">
          <button type="button" class="btn-outline" onclick="toggleSaved(${p.id}); openPropertyModal(${p.id});">
            ${isSaved ? "♥ Saqlangan" : "♡ Saqlash"}
          </button>
          <a href="uy.html?id=${p.id}" class="btn-outline">Alohida sahifa ↗</a>
          <button type="button" class="btn-primary full" onclick="addToVisits(${p.id}); closePropertyModal(); openDrawer('visits');">
            ${isBooked ? "Koʻrish jadvalini ochish →" : "Koʻrishga yozilish"}
          </button>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (p.deal === "sale") updateMortgage(p.priceUsd);
}

function switchModalPhoto(index) {
  const p = byId(state.activeModalId);
  if (!p || !p.images[index]) return;
  state.activePhotoIdx = index;
  const img = $("#modalMainImg");
  if (img) img.src = p.images[index];
  $$("#modalContent .thumb-btn").forEach((b, i) => b.classList.toggle("active", i === index));
}

function updateMortgage(priceUsd) {
  const downRange = $("#downPctRange");
  const yearsRange = $("#yearsRange");
  const res = $("#mortgageResult");
  if (!downRange || !yearsRange || !res) return;

  const downPct = Number(downRange.value);
  const years = Number(yearsRange.value);
  $("#downPctLabel").textContent = `${downPct}%`;
  $("#yearsLabel").textContent = `${years} yil`;

  const loanUsd = priceUsd * (1 - downPct / 100);
  const monthlyRate = 0.18 / 12;
  const n = years * 12;
  const monthlyUsd = Math.round((loanUsd * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n)));

  res.textContent = formatPrice(monthlyUsd, "rent");
}

function closePropertyModal() {
  const modal = $("#propertyModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  state.activeModalId = null;
}

/* ---------- 7. SAQLANGANLAR VA KO'RISH JADVALI ---------- */
function toggleSaved(id) {
  const p = byId(id);
  if (!p) return;
  if (state.saved.has(id)) {
    state.saved.delete(id);
    showToast(`"${p.title}" saqlanganlardan olindi`);
  } else {
    state.saved.add(id);
    showToast(`"${p.title}" saqlandi`);
  }
  storage.set("uytop-saved", [...state.saved]);
  updateCounters();
  renderHeaderAuth();
  if ($("#propertiesGrid")) renderCatalog();
  if ($("#detailRoot")) renderDetailPage();
  if ($("#profileRoot")) renderProfilePage();
  renderSavedDrawer();
}

function addToVisits(id) {
  const p = byId(id);
  if (!p) return;
  if (!state.visits.has(id)) {
    state.visits.add(id);
    storage.set("uytop-visits", [...state.visits]);
    updateCounters();
    if ($("#propertiesGrid")) renderCatalog();
    if ($("#detailRoot")) renderDetailPage();
    if ($("#profileRoot")) renderProfilePage();
    renderVisitsDrawer();
    showToast(`"${p.title}" koʻrish jadvaliga qoʻshildi`);
  } else {
    openDrawer("visits");
  }
}

function removeFromVisits(id) {
  state.visits.delete(id);
  storage.set("uytop-visits", [...state.visits]);
  updateCounters();
  if ($("#propertiesGrid")) renderCatalog();
  if ($("#detailRoot")) renderDetailPage();
  if ($("#profileRoot")) renderProfilePage();
  renderVisitsDrawer();
}

function renderSavedDrawer() {
  const box = $("#savedList");
  if (!box) return;
  const list = [...state.saved].map(byId).filter(Boolean);
  if (list.length === 0) {
    box.innerHTML = `<div class="drawer-empty">Hozircha saqlangan uylar yoʻq. Yoqqan uydagi ♡ belgisini bosing.</div>`;
    return;
  }
  box.innerHTML = list.map(p => `
    <div class="drawer-item">
      <img src="${p.images[0]}" alt="${p.title}">
      <div class="drawer-item-info" onclick="closeDrawers(); openPropertyModal(${p.id});" style="cursor:pointer;">
        <strong>${p.title}</strong>
        <small>${p.district} • ${p.rooms} xona • ${p.area} m²</small>
        <span>${formatPrice(p.priceUsd, p.deal)}</span>
      </div>
      <button type="button" class="drawer-remove" onclick="toggleSaved(${p.id})" aria-label="Oʻchirish">✕</button>
    </div>
  `).join("");
}

function renderVisitsDrawer() {
  const box = $("#visitsList");
  if (!box) return;
  const list = [...state.visits].map(byId).filter(Boolean);
  const foot = $("#visitsFooter");

  if (list.length === 0) {
    box.innerHTML = `<div class="drawer-empty">Koʻrish uchun birorta uy tanlanmagan. Katalogdan “Koʻrish” tugmasini bosing.</div>`;
    if (foot) foot.style.display = "none";
    return;
  }

  if (foot) foot.style.display = "block";
  box.innerHTML = list.map(p => `
    <div class="drawer-item">
      <img src="${p.images[0]}" alt="${p.title}">
      <div class="drawer-item-info">
        <strong>${p.title}</strong>
        <small>${p.address}</small>
        <span>${formatPrice(p.priceUsd, p.deal)}</span>
      </div>
      <button type="button" class="drawer-remove" onclick="removeFromVisits(${p.id})" aria-label="Olib tashlash">✕</button>
    </div>
  `).join("");
}

function openDrawer(kind) {
  closeDrawers();
  if (kind === "saved") {
    renderSavedDrawer();
    $("#savedDrawer")?.classList.add("open");
    $("#savedShade")?.classList.add("open");
    $("#savedDrawer")?.setAttribute("aria-hidden", "false");
  } else {
    renderVisitsDrawer();
    $("#visitsDrawer")?.classList.add("open");
    $("#visitsShade")?.classList.add("open");
    $("#visitsDrawer")?.setAttribute("aria-hidden", "false");
  }
}

function closeDrawers() {
  $("#savedDrawer")?.classList.remove("open");
  $("#savedShade")?.classList.remove("open");
  $("#savedDrawer")?.setAttribute("aria-hidden", "true");
  $("#visitsDrawer")?.classList.remove("open");
  $("#visitsShade")?.classList.remove("open");
  $("#visitsDrawer")?.setAttribute("aria-hidden", "true");
}

/* ---------- 8. KATALOG FILTR HODISALARI (HOME VA UYLAR.HTML) ---------- */
function bindCatalogEvents() {
  const typeChips = $("#typeChips");
  if (typeChips) {
    typeChips.addEventListener("click", e => {
      const chip = e.target.closest("[data-type]");
      if (!chip) return;
      state.type = chip.dataset.type;
      state.page = 1;
      renderCatalog();
    });
  }

  $$(".deal-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.deal = btn.dataset.deal;
      state.page = 1;
      renderCatalog();
    });
  });

  const roomsFilter = $("#roomsFilter");
  if (roomsFilter) {
    roomsFilter.addEventListener("change", e => {
      state.rooms = e.target.value;
      state.page = 1;
      renderCatalog();
    });
  }

  const districtFilter = $("#districtFilter");
  if (districtFilter) {
    districtFilter.addEventListener("change", e => {
      state.district = e.target.value;
      state.page = 1;
      renderCatalog();
    });
  }

  const sortFilter = $("#sortFilter");
  if (sortFilter) {
    sortFilter.addEventListener("change", e => {
      state.sort = e.target.value;
      state.page = 1;
      renderCatalog();
    });
  }

  const catalogSearch = $("#catalogSearch");
  if (catalogSearch) {
    catalogSearch.addEventListener("input", e => {
      state.query = e.target.value;
      state.page = 1;
      renderCatalog();
    });
  }

  const clearCatalogSearch = $("#clearCatalogSearch");
  if (clearCatalogSearch) {
    clearCatalogSearch.addEventListener("click", () => {
      state.query = "";
      if (catalogSearch) catalogSearch.value = "";
      state.page = 1;
      renderCatalog();
    });
  }

  const resetBtn = $("#resetFiltersBtn");
  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

  const pagWrap = $("#paginationWrap");
  if (pagWrap) {
    pagWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      state.page = Number(btn.dataset.page);
      renderCatalog();
      ($("#katalog") || $(".page-hero"))?.scrollIntoView({ behavior: "smooth" });
    });
  }
}

/* ---------- 9. SAHIFALAR LOGIKASI ---------- */

// A. Bosh sahifa (index.html)
function initHomePage() {
  renderCategoryTiles();
  renderDistricts();
  renderCatalog();
  bindCatalogEvents();

  $$(".hs-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".hs-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  const heroForm = $("#heroSearchForm");
  if (heroForm) {
    heroForm.addEventListener("submit", e => {
      e.preventDefault();
      const activeTab = $(".hs-tab.active");
      state.deal = activeTab ? activeTab.dataset.deal : "all";
      state.query = $("#heroQuery").value.trim();
      state.type = $("#heroType").value;
      state.rooms = $("#heroRooms").value;
      state.district = "";
      state.page = 1;

      if ($("#catalogSearch")) $("#catalogSearch").value = state.query;
      if ($("#roomsFilter")) $("#roomsFilter").value = state.rooms;
      renderCatalog();
      $("#katalog")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  $("#categoryTiles")?.addEventListener("click", e => {
    const tile = e.target.closest("[data-tile-type]");
    if (!tile) return;
    state.type = tile.dataset.tileType;
    state.district = "";
    state.page = 1;
    renderCatalog();
    $("#katalog")?.scrollIntoView({ behavior: "smooth" });
  });

  $("#districtsGrid")?.addEventListener("click", e => {
    const card = e.target.closest("[data-district]");
    if (!card) return;
    state.district = card.dataset.district;
    state.page = 1;
    renderCatalog();
    $("#katalog")?.scrollIntoView({ behavior: "smooth" });
  });

  $("#callbackForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#cbName").value.trim();
    const phone = $("#cbPhone").value.trim();
    if (!name || !phone) return;
    $("#callbackMsg").textContent = `Arizangiz qabul qilindi, ${name}. 15 daqiqa ichida qoʻngʻiroq qilamiz!`;
    $("#callbackForm").reset();
    prefillFormsFromUser();
    showToast("Maslahat uchun soʻrov yuborildi!");
  });
}

// B. Katalog sahifasi (uylar.html)
function initCatalogPage() {
  state.perPage = 9;
  const params = new URLSearchParams(window.location.search);
  if (params.get("deal")) state.deal = params.get("deal");
  if (params.get("type")) state.type = params.get("type");
  if (params.get("district")) state.district = params.get("district");
  if (params.get("rooms")) state.rooms = params.get("rooms");
  if (params.get("q")) state.query = params.get("q");

  const distSelect = $("#districtFilter");
  if (distSelect) {
    const uniqueDistricts = [...new Set(PROPERTIES.map(p => p.district))];
    distSelect.innerHTML = `<option value="">Hudud: Hammasi</option>` +
      uniqueDistricts.map(d => `<option value="${d}">${d}</option>`).join("");
  }

  renderCatalog();
  bindCatalogEvents();
}

// C. Uy batafsil sahifasi (uy.html)
function switchDetailPhoto(index, id) {
  const p = byId(id);
  if (!p || !p.images[index]) return;
  const img = $("#detailMainImg");
  if (img) img.src = p.images[index];
  $$("#detailThumbs .thumb-btn").forEach((b, i) => b.classList.toggle("active", i === index));
}

function renderDetailPage() {
  const root = $("#detailRoot");
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  const reqId = Number(params.get("id")) || 1;
  const p = byId(reqId) || PROPERTIES[0];

  document.title = `${p.title} — UyTop Home Finder`;
  const crumbTitle = $("#detailCrumbTitle");
  if (crumbTitle) crumbTitle.textContent = p.title;

  const isSaved = state.saved.has(p.id);
  const isBooked = state.visits.has(p.id);
  const dealLabel = p.deal === "sale" ? "Sotiladi" : "Ijaraga";

  const thumbsHtml = p.images.map((src, idx) => `
    <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" onclick="switchDetailPhoto(${idx}, ${p.id})">
      <img src="${src}" alt="${p.title} rasm ${idx + 1}">
    </button>
  `).join("");

  const mortgageHtml = p.deal === "sale" ? `
    <div class="mortgage-box">
      <div class="mortgage-head">
        <strong>Taxminiy oylik ipoteka (18% yillik)</strong>
        <span class="mortgage-result" id="mortgageResult"></span>
      </div>
      <div class="mortgage-controls">
        <label>
          Boshlangʻich toʻlov: <b id="downPctLabel">30%</b>
          <input type="range" id="downPctRange" min="15" max="70" step="5" value="30" oninput="updateMortgage(${p.priceUsd})">
        </label>
        <label>
          Muddat: <b id="yearsLabel">15 yil</b>
          <input type="range" id="yearsRange" min="5" max="20" step="1" value="15" oninput="updateMortgage(${p.priceUsd})">
        </label>
      </div>
    </div>
  ` : "";

  const similar = PROPERTIES.filter(item => item.id !== p.id && (item.type === p.type || item.district === p.district)).slice(0, 3);

  root.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-gallery-card">
          <div class="detail-main-img">
            <img id="detailMainImg" src="${p.images[0]}" alt="${p.title}">
          </div>
          <div class="modal-thumbs" id="detailThumbs">${thumbsHtml}</div>
        </div>

        <div class="detail-body-box">
          <h2>Uy haqida batafsil</h2>
          <p class="modal-desc" style="margin-bottom: 18px;">${p.desc}</p>
          <div class="modal-specs-grid" style="margin-bottom: 18px;">
            <div class="ms-item"><small>Uy turi</small><strong>${p.type}</strong></div>
            <div class="ms-item"><small>Xonalar soni</small><strong>${p.rooms} xona</strong></div>
            <div class="ms-item"><small>Umumiy maydon</small><strong>${p.area} m²</strong></div>
            <div class="ms-item"><small>Qavat / Yer maydoni</small><strong>${p.floorLabel}</strong></div>
            <div class="ms-item"><small>Taʼmir holati</small><strong>${p.repair}</strong></div>
            <div class="ms-item"><small>Qurilgan yili</small><strong>${p.year}-yil</strong></div>
          </div>
          <h3 style="font-size: 18px; margin-bottom: 10px;">Qulayliklar va afzalliklar</h3>
          <div class="amenity-list">
            ${p.amenities.map(a => `<span class="amenity-pill">• ${a}</span>`).join("")}
          </div>
        </div>
      </div>

      <aside class="detail-side-card">
        <div class="modal-top-tags">
          <span class="badge-deal ${p.deal}">${dealLabel}</span>
          <span class="verified-pill">✓ Hujjati tekshirilgan</span>
          ${p.tag ? `<span class="badge-tag">${p.tag}</span>` : ""}
        </div>

        <h1>${p.title}</h1>
        <div class="modal-address">${p.address}</div>

        <div class="modal-price-box">
          <strong>${formatPrice(p.priceUsd, p.deal)}</strong>
          <span>${formatSecondaryPrice(p.priceUsd, p.deal)}</span>
        </div>

        ${mortgageHtml}

        <div class="modal-cta-row">
          <button type="button" class="btn-outline" onclick="toggleSaved(${p.id})">
            ${isSaved ? "♥ Saqlangan" : "♡ Saqlash"}
          </button>
          <button type="button" class="btn-primary full" onclick="addToVisits(${p.id}); openDrawer('visits');">
            ${isBooked ? "Koʻrish jadvalini ochish →" : "Uyni koʻrishga yozilish"}
          </button>
        </div>

        <div class="demo-box" style="margin-top: 4px;">
          <div>
            <small>Tezkor maslahat uchun</small>
            <strong>+998 (71) 200-88-99</strong>
          </div>
          <a href="aloqa.html" class="btn-outline" style="padding: 8px 14px; font-size: 13px;">Bogʻlanish</a>
        </div>
      </aside>
    </div>

    ${similar.length ? `
      <div style="margin-top: 56px;">
        <div class="section-head">
          <div>
            <span class="section-kicker">OʻXSHASH TAKLIFLAR</span>
            <h2>Sizga yoqishi mumkin boʻlgan uylar</h2>
          </div>
          <a href="uylar.html" class="btn-outline">Barchasini koʻrish →</a>
        </div>
        <div class="properties-grid">
          ${similar.map(buildPropertyCardHtml).join("")}
        </div>
      </div>
    ` : ""}
  `;

  if (p.deal === "sale") updateMortgage(p.priceUsd);
}

// D. Hududlar sahifasi (hududlar.html)
function renderDistrictsPage() {
  const box = $("#districtsFeatureGrid");
  if (!box) return;

  box.innerHTML = DISTRICTS_INFO.map(d => {
    const props = PROPERTIES.filter(p => p.district === d.name);
    const saleProps = props.filter(p => p.deal === "sale");
    const minPrice = saleProps.length
      ? formatPrice(Math.min(...saleProps.map(p => p.priceUsd)), "sale")
      : (props.length ? formatPrice(props[0].priceUsd, props[0].deal) : "");

    return `
      <article class="district-feature-card">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <div class="district-feature-body">
          <div>
            <span class="section-kicker" style="margin-bottom:4px;">${props.length} TA UY MAVJUD</span>
            <h3>${d.name}</h3>
            <p style="font-weight:600; color:var(--ink-2); margin: 4px 0 8px;">${d.tagline}</p>
            <p>${d.desc}</p>
          </div>
          <div class="district-meta">
            ${d.highlights.map(h => `<span class="amenity-pill">• ${h}</span>`).join("")}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding-top:8px; border-top:1px solid var(--bg-soft); flex-wrap:wrap;">
            <span style="font-size:13px; color:var(--muted);">Narxlar: <strong style="color:var(--ink);">${minPrice}</strong> dan</span>
            <a href="uylar.html?district=${encodeURIComponent(d.name)}" class="btn-dark" style="padding: 9px 14px; font-size:13px;">Uylarni koʻrish →</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// E. Aloqa sahifasi (aloqa.html)
function initContactPage() {
  const form = $("#contactPageForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#contactName").value.trim();
    const phone = $("#contactPhone").value.trim();
    if (!name || !phone) return;
    $("#contactFeedback").textContent = `Rahmat, ${name}! Mutaxassisimiz tez orada ${phone} raqamiga bogʻlanadi.`;
    form.reset();
    prefillFormsFromUser();
    showToast("Xabaringiz yuborildi!");
  });
}

// F. Login sahifasi (login.html)
function initLoginPage() {
  const form = $("#loginForm");
  const alertBox = $("#loginAlert");
  const toggleBtn = $("#toggleLoginPass");
  const passInput = $("#loginPassword");

  if (toggleBtn && passInput) {
    toggleBtn.addEventListener("click", () => {
      const isPass = passInput.type === "password";
      passInput.type = isPass ? "text" : "password";
      toggleBtn.textContent = isPass ? "Yashirish" : "Koʻrsatish";
    });
  }

  const demoBtn = $("#demoLoginBtn");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      setCurrentUser(DEMO_ACCOUNT);
      showToast(`Xush kelibsiz, ${DEMO_ACCOUNT.name}!`);
      setTimeout(() => {
        window.location.href = "profile.html";
      }, 450);
    });
  }

  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const identifier = normalizeIdentifier($("#loginIdentifier").value);
    const password = $("#loginPassword").value;

    const match = getAllAccounts().find(acc => {
      const phoneNorm = normalizeIdentifier(acc.phone);
      const emailNorm = normalizeIdentifier(acc.email);
      return (identifier === phoneNorm || (emailNorm && identifier === emailNorm)) && acc.password === password;
    });

    if (!match) {
      if (alertBox) {
        alertBox.className = "auth-alert error";
        alertBox.textContent = "Telefon/email yoki parol notoʻgʻri. Demo hisobdan foydalanib koʻrishingiz mumkin.";
        alertBox.hidden = false;
      }
      return;
    }

    setCurrentUser(match);
    if (alertBox) {
      alertBox.className = "auth-alert success";
      alertBox.textContent = `Xush kelibsiz, ${match.name}! Kabinetga yoʻnaltirilmoqda...`;
      alertBox.hidden = false;
    }
    showToast("Tizimga muvaffaqiyatli kirdingiz!");
    setTimeout(() => {
      const next = new URLSearchParams(window.location.search).get("next");
      window.location.href = next || "profile.html";
    }, 600);
  });
}

// G. Ro'yxatdan o'tish sahifasi (register.html)
function initRegisterPage() {
  const form = $("#registerForm");
  const alertBox = $("#registerAlert");
  const toggleBtn = $("#toggleRegPass");
  const passInput = $("#regPassword");

  if (toggleBtn && passInput) {
    toggleBtn.addEventListener("click", () => {
      const isPass = passInput.type === "password";
      passInput.type = isPass ? "text" : "password";
      toggleBtn.textContent = isPass ? "Yashirish" : "Koʻrsatish";
    });
  }

  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#regName").value.trim();
    const phone = $("#regPhone").value.trim();
    const email = $("#regEmail").value.trim();
    const role = $("#regRole").value;
    const password = $("#regPassword").value;
    const confirm = $("#regConfirm").value;

    const showErr = msg => {
      if (!alertBox) return;
      alertBox.className = "auth-alert error";
      alertBox.textContent = msg;
      alertBox.hidden = false;
    };

    if (name.length < 2) return showErr("Iltimos, toʻliq ismingizni kiriting.");
    if (normalizeIdentifier(phone).length < 9) return showErr("Telefon raqamingizni toʻgʻri kiriting.");
    if (password.length < 4) return showErr("Parol kamida 4 ta belgidan iborat boʻlishi kerak.");
    if (password !== confirm) return showErr("Parollar bir-biriga mos kelmadi.");

    const accounts = storage.get("uytop-accounts", []);
    const idNorm = normalizeIdentifier(phone);
    if (getAllAccounts().some(a => normalizeIdentifier(a.phone) === idNorm)) {
      return showErr("Bu telefon raqam allaqachon roʻyxatdan oʻtgan. Kirish sahifasidan kiring.");
    }

    const newUser = {
      id: "user-" + Date.now(),
      name,
      phone,
      email,
      role,
      password,
      joined: "2026-yil"
    };

    accounts.push(newUser);
    storage.set("uytop-accounts", accounts);
    setCurrentUser(newUser);

    if (alertBox) {
      alertBox.className = "auth-alert success";
      alertBox.textContent = "Hisobingiz yaratildi! Shaxsiy kabinetga oʻtilmoqda...";
      alertBox.hidden = false;
    }
    showToast("Roʻyxatdan oʻtish muvaffaqiyatli yakunlandi!");
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 700);
  });
}

// H. Shaxsiy kabinet sahifasi (profile.html)
function renderProfilePage() {
  const root = $("#profileRoot");
  if (!root) return;
  const user = getCurrentUser();

  if (!user) {
    root.innerHTML = `
      <div class="logout-wrap">
        <div class="logout-card">
          <div class="logout-icon">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <h1>Shaxsiy kabinetga kiring</h1>
          <p>Saqlangan uylar, koʻrish jadvali va profil sozlamalarini boshqarish uchun avval tizimga kiring yoki roʻyxatdan oʻting.</p>
          <div class="logout-actions">
            <a href="login.html?next=profile.html" class="btn-primary">Tizimga kirish</a>
            <a href="register.html" class="btn-outline">Roʻyxatdan oʻtish</a>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const savedList = [...state.saved].map(byId).filter(Boolean);
  const visitList = [...state.visits].map(byId).filter(Boolean);
  const bookings = storage.get("uytop-bookings", []);
  const initials = getUserInitials(user.name);
  const activeHash = window.location.hash === "#visits"
    ? "visits"
    : window.location.hash === "#settings"
      ? "settings"
      : "saved";

  root.innerHTML = `
    <div class="profile-banner">
      <div class="profile-user-info">
        <div class="profile-avatar-lg">${initials}</div>
        <div>
          <span class="badge-tag" style="margin-bottom:6px; display:inline-block;">${user.role || "Xaridor"}</span>
          <h1>${user.name}</h1>
          <p>${user.phone}${user.email ? ` • ${user.email}` : ""}</p>
        </div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="uylar.html" class="btn-outline" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.22);">Uylarni izlash</a>
        <a href="logout.html" class="btn-primary">Tizimdan chiqish ↪</a>
      </div>
    </div>

    <div class="profile-stats-row">
      <div class="profile-stat-card">
        <small>Saqlangan uylar</small>
        <strong>${savedList.length} ta</strong>
      </div>
      <div class="profile-stat-card">
        <small>Koʻrishga tanlangan</small>
        <strong>${visitList.length} ta</strong>
      </div>
      <div class="profile-stat-card">
        <small>Yuborilgan arizalar</small>
        <strong>${bookings.length} ta</strong>
      </div>
    </div>

    <div class="profile-tabs" role="tablist">
      <button type="button" class="profile-tab ${activeHash === "saved" ? "active" : ""}" data-ptab="saved">Saqlangan uylar (${savedList.length})</button>
      <button type="button" class="profile-tab ${activeHash === "visits" ? "active" : ""}" data-ptab="visits">Koʻrish jadvali (${visitList.length + bookings.length})</button>
      <button type="button" class="profile-tab ${activeHash === "settings" ? "active" : ""}" data-ptab="settings">Profil sozlamalari</button>
    </div>

    <div class="profile-panel" id="panel-saved" ${activeHash !== "saved" ? "hidden" : ""}>
      ${savedList.length ? `
        <div class="properties-grid">
          ${savedList.map(buildPropertyCardHtml).join("")}
        </div>
      ` : `
        <div class="empty-box" style="border:none; padding: 30px 12px;">
          <h3>Hozircha saqlangan uylar yoʻq</h3>
          <p>Yoqqan uylardagi ♡ belgisini bossangiz, ular shu yerda saqlanadi.</p>
          <a href="uylar.html" class="btn-primary">Uylar katalogiga oʻtish</a>
        </div>
      `}
    </div>

    <div class="profile-panel" id="panel-visits" ${activeHash !== "visits" ? "hidden" : ""}>
      <h3 style="font-size:22px; margin-bottom:14px;">Tanlangan uylar (yuborishga tayyor)</h3>
      ${visitList.length ? `
        <div class="booking-history-list" style="margin-bottom:24px;">
          ${visitList.map(p => `
            <div class="booking-row">
              <div>
                <strong>${p.title}</strong>
                <div style="font-size:13px; color:var(--muted);">${p.address} • ${formatPrice(p.priceUsd, p.deal)}</div>
              </div>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn-primary" style="padding:9px 14px; font-size:13px;" onclick="openDrawer('visits')">Vaqtni tanlash</button>
                <button type="button" class="btn-outline" style="padding:9px 14px; font-size:13px;" onclick="removeFromVisits(${p.id})">Olib tashlash</button>
              </div>
            </div>
          `).join("")}
        </div>
      ` : `<p style="color:var(--muted); margin-bottom:24px;">Hozircha navbatda tanlangan uy yoʻq.</p>`}

      <h3 style="font-size:22px; margin-bottom:14px;">Yuborilgan koʻrish buyurtmalari</h3>
      ${bookings.length ? `
        <div class="booking-history-list">
          ${bookings.map(b => `
            <div class="booking-row">
              <div>
                <strong>${b.propertyTitle}</strong>
                <div style="font-size:13px; color:var(--muted);">${b.district} • Vaqt: ${b.time} • Sana: ${b.createdAt}</div>
              </div>
              <span class="booking-status">${b.status}</span>
            </div>
          `).join("")}
        </div>
      ` : `<p style="color:var(--muted);">Siz hali birorta koʻrish buyurtmasini yubormagansiz.</p>`}
    </div>

    <div class="profile-panel" id="panel-settings" ${activeHash !== "settings" ? "hidden" : ""}>
      <h3 style="font-size:22px; margin-bottom:16px;">Shaxsiy maʼlumotlarni yangilash</h3>
      <form class="auth-form" id="profileEditForm" style="max-width:520px;">
        <div class="field-group">
          <label for="profName">Toʻliq ism</label>
          <div class="input-box"><input type="text" id="profName" value="${user.name}" required></div>
        </div>
        <div class="field-group">
          <label for="profPhone">Telefon raqami</label>
          <div class="input-box"><input type="tel" id="profPhone" value="${user.phone}" required></div>
        </div>
        <div class="field-group">
          <label for="profEmail">Email (ixtiyoriy)</label>
          <div class="input-box"><input type="email" id="profEmail" value="${user.email || ""}"></div>
        </div>
        <button type="submit" class="btn-primary" style="align-self:flex-start;">Oʻzgarishlarni saqlash</button>
      </form>
    </div>
  `;

  $$(".profile-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.ptab;
      $$(".profile-tab").forEach(t => t.classList.toggle("active", t === tab));
      $$(".profile-panel").forEach(p => {
        p.hidden = p.id !== `panel-${target}`;
      });
    });
  });

  $("#profileEditForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const updated = {
      ...user,
      name: $("#profName").value.trim() || user.name,
      phone: $("#profPhone").value.trim() || user.phone,
      email: $("#profEmail").value.trim()
    };
    setCurrentUser(updated);
    renderHeaderAuth();
    renderProfilePage();
    showToast("Profil maʼlumotlari saqlandi!");
  });
}

// I. Chiqish sahifasi (logout.html)
function initLogoutPage() {
  const prevUser = getCurrentUser();
  setCurrentUser(null);
  renderHeaderAuth();

  const titleEl = $("#logoutTitle");
  const descEl = $("#logoutDesc");
  if (titleEl && descEl) {
    if (prevUser) {
      titleEl.textContent = `Xayr, ${prevUser.name.split(" ")[0]}! Tizimdan chiqdingiz`;
      descEl.textContent = "Sessiyangiz xavfsiz yakunlandi. Saqlangan uylaringiz ushbu qurilmada saqlanib qoldi — istalgan vaqtda qayta kirishingiz mumkin.";
    } else {
      titleEl.textContent = "Siz tizimdan chiqqansiz";
      descEl.textContent = "Shaxsiy kabinetingizdan foydalanish uchun qaytadan tizimga kirishingiz yoki bosh sahifaga oʻtishingiz mumkin.";
    }
  }
}

/* ---------- 10. ISHGA TUSHIRISH ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "home";

  updateCounters();
  renderHeaderAuth();
  bindGlobalUi();
  prefillFormsFromUser();

  if (page === "home") initHomePage();
  else if (page === "catalog") initCatalogPage();
  else if (page === "detail") renderDetailPage();
  else if (page === "districts") renderDistrictsPage();
  else if (page === "contact") initContactPage();
  else if (page === "login") initLoginPage();
  else if (page === "register") initRegisterPage();
  else if (page === "profile") renderProfilePage();
  else if (page === "logout") initLogoutPage();
});
