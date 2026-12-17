const STORAGE_KEY = "rose_nail_studio_v1";

const NAIL_COLORS = [
  { id: "natural", name: "نچرال (طبیعی)", hex: "#f7d9e0", price: 0 },
  { id: "red", name: "قرمز کلاسیک", hex: "#d62839", price: 20000 },
  { id: "babypink", name: "صورتی پاستلی", hex: "#ff9ebb", price: 20000 },
  { id: "rosegold", name: "رزگلد", hex: "#e08dac", price: 25000 },
  { id: "cherry", name: "زرشکی", hex: "#8b1e3f", price: 20000 },
  { id: "milk", name: "سفید شیری", hex: "#fff7fa", price: 15000 },
  { id: "lavender", name: "یاسی", hex: "#c792ea", price: 20000 },
  { id: "peach", name: "هلویی", hex: "#ffaa8a", price: 20000 },
  { id: "mint", name: "نعنایی", hex: "#8ce0c5", price: 20000 },
  { id: "black", name: "مشکی شیک", hex: "#2b2228", price: 20000 },
];

const NAIL_STYLES = [
  { id: "glossy", name: "ساده براق", price: 0 },
  { id: "matte", name: "مات مخملی", price: 15000 },
  { id: "french", name: "فرنچ سفید", price: 20000 },
  { id: "glitter", name: "اکلیلی (شاین)", price: 25000 },
  { id: "ombre", name: "آمبره", price: 30000 },
];

const NAIL_SHAPES = [
  { id: "nochange", name: "بدون تغییر فرم", scaleX: 1, scaleY: 1, price: 0 },
  { id: "almond", name: "بادامی", scaleX: 1, scaleY: 1, price: 0 },
  { id: "round", name: "گرد کوتاه", scaleX: 1, scaleY: 0.82, price: 0 },
  { id: "square", name: "مربعی", scaleX: 1.08, scaleY: 0.96, price: 0 },
  { id: "stiletto", name: "تیز (استیلتو)", scaleX: 0.86, scaleY: 1.18, price: 15000 },
];

const NAIL_LENGTHS = [
  { id: "short", name: "کوتاه", scaleL: 0.9, price: 0 },
  { id: "medium", name: "متوسط", scaleL: 1, price: 20000 },
  { id: "long", name: "بلند", scaleL: 1.15, price: 40000 },
];

const HAND_SERVICES = [
  { id: "h-initial", name: "کاشت اولیه", price: 200000 },
  { id: "h-refill", name: "ترمیم", price: 150000 },
  { id: "h-colleague", name: "ترمیم همکار", price: 170000 },
  { id: "h-gel", name: "ژلیش دست", price: 120000 },
];

const FOOT_SERVICES = [
  { id: "f-initial", name: "کاشت پا", price: 150000 },
  { id: "f-refill", name: "ترمیم پا", price: 120000 },
  { id: "f-gel", name: "ژلیش پا", price: 100000 },
];

const DEFAULT_PORTFOLIO = [
  {
    id: "pf-1",
    title: "فرنچ کلاسیک نگین‌دار",
    desc: "طراحی ظریف و دخترونه مناسب مهمانی",
    gradient: "linear-gradient(135deg, #ff9ebb, #ffd6e5)",
    imageUrl: "",
  },
  {
    id: "pf-2",
    title: "آمبره رزگلد و شاین",
    desc: "محو شدن ملایم رنگ با اکلیل ظریف",
    gradient: "linear-gradient(135deg, #e08dac, #f7d9e0)",
    imageUrl: "",
  },
  {
    id: "pf-3",
    title: "طراحی ماربل (مرمری)",
    desc: "رگه‌های مرمری قابل اجرا با هر رنگ دلخواه",
    gradient: "linear-gradient(135deg, #c792ea, #fbcfe8)",
    imageUrl: "",
  },
];

const DEFAULT_DAYS = [
  { id: "sat", label: "شنبه", date: "۲۶ آذر", slots: ["10:00", "11:30", "14:00", "16:00", "17:30"] },
  { id: "sun", label: "یکشنبه", date: "۲۷ آذر", slots: ["10:30", "12:00", "15:00", "17:00", "18:30"] },
  { id: "mon", label: "دوشنبه", date: "۲۸ آذر", slots: ["11:00", "13:30", "15:30", "17:30"] },
  { id: "tue", label: "سه‌شنبه", date: "۲۹ آذر", slots: ["10:00", "12:30", "14:30", "16:30", "18:00"] },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.days || parsed.days.length === 0) parsed.days = DEFAULT_DAYS;
      if (!parsed.portfolio) parsed.portfolio = DEFAULT_PORTFOLIO;
      if (!parsed.colors) parsed.colors = NAIL_COLORS;
      if (!parsed.styles) parsed.styles = NAIL_STYLES;
      if (!parsed.shapes) parsed.shapes = NAIL_SHAPES;
      if (!parsed.lengths) parsed.lengths = NAIL_LENGTHS;
      if (!parsed.handServices) parsed.handServices = HAND_SERVICES;
      if (!parsed.footServices) parsed.footServices = FOOT_SERVICES;
      if (!parsed.artistProfile) {
        parsed.artistProfile = {
          name: "ناخن‌کار استودیو رُز",
          bio: "طراحی و کاشت تخصصی ناخن با بهترین متریال",
          instagram: "rose.nail.studio",
          telegram: "rose_nail_studio",
          phone: "09123456789",
          address: "تهران، جردن، کوچه گلستان، پلاک ۱۲",
          avatar: "",
        };
      }
      return parsed;
    }
  } catch (e) {
    console.error(e);
  }
  return {
    days: DEFAULT_DAYS,
    colors: NAIL_COLORS,
    styles: NAIL_STYLES,
    shapes: NAIL_SHAPES,
    lengths: NAIL_LENGTHS,
    handServices: HAND_SERVICES,
    footServices: FOOT_SERVICES,
    portfolio: DEFAULT_PORTFOLIO,
    bookings: [
      {
        id: "demo-1",
        clientName: "نازنین رضایی",
        clientPhone: "09121112233",
        dayId: "sat",
        dayLabel: "شنبه ۲۶ آذر",
        time: "11:30",
        color: "صورتی پاستلی",
        style: "فرنچ سفید",
        shape: "بادامی",
        note: "ترمیم ناخن",
        status: "confirmed",
      },
    ],
  };
}

let appState = loadState();
let selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
let selectedStyle = appState.styles[0] || NAIL_STYLES[0];
let selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
let selectedLength = appState.lengths[1] || appState.lengths[0] || NAIL_LENGTHS[1];
let selectedHandService = appState.handServices[0] || null;
let selectedFootService = null;
let selectedPortfolio = null;
let appliedDiscount = null;
let selectedDayId = appState.days[0] ? appState.days[0].id : null;
let selectedTime = null;

function normalizePrice(num) {
  const n = Number(num || 0);
  if (n > 0 && n < 1000) return n * 1000;
  return n;
}

function formatPrice(num, isFree = false) {
  if (isFree) return "رایگان";
  const n = normalizePrice(num);
  if (n === 0) return "";
  return `${n.toLocaleString("fa-IR").replace(/٬/g, "/")} تومان`;
}

function calculateTotalPrice() {
  let total = 0;
  if (selectedHandService) total += normalizePrice(selectedHandService.price);
  if (selectedFootService) total += normalizePrice(selectedFootService.price);
  selectedColors.forEach((c) => (total += normalizePrice(c.price)));
  if (selectedStyle) total += normalizePrice(selectedStyle.price);
  if (selectedShape) total += normalizePrice(selectedShape.price);
  if (selectedLength) total += normalizePrice(selectedLength.price);
  if (appliedDiscount && appliedDiscount.percent > 0) {
    total = Math.round(total * (1 - appliedDiscount.percent / 100));
  }
  return total;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

/* ---------- Live Hand Nail Renderer ---------- */
function renderHandNails() {
  const nailUnits = document.querySelectorAll(".nail-unit");
  const ombreStop1 = document.getElementById("ombreStop1");
  const ombreStop2 = document.getElementById("ombreStop2");
  const primaryColor = selectedColors[0] || NAIL_COLORS[0];
  const secondaryColor = selectedColors[1] || primaryColor;

  ombreStop1.setAttribute("stop-color", selectedColors[1] ? secondaryColor.hex : "#fff7fa");
  ombreStop2.setAttribute("stop-color", primaryColor.hex);

  const lengthScale = selectedLength ? selectedLength.scaleL || 1 : 1;

  nailUnits.forEach((unit) => {
    const base = unit.querySelector(".nail-base");
    const tip = unit.querySelector(".nail-tip");
    const glitter = unit.querySelector(".nail-glitter");
    const gloss = unit.querySelector(".nail-gloss");
    const finger = unit.getAttribute("data-finger");

    // Apply shape & length scaling
    const baseTransform = unit.getAttribute("data-base-transform") || unit.getAttribute("transform");
    unit.setAttribute("data-base-transform", baseTransform);
    unit.setAttribute(
      "transform",
      `${baseTransform} scale(${selectedShape.scaleX || 1}, ${(selectedShape.scaleY || 1) * lengthScale})`
    );

    // Reset overlays
    tip.classList.add("hidden");
    glitter.classList.add("hidden");
    gloss.style.opacity = selectedStyle.id === "matte" ? "0" : "1";

    const nailColor = finger === "ring" && selectedColors[1] ? secondaryColor.hex : primaryColor.hex;

    if (selectedStyle.id === "ombre") {
      base.setAttribute("fill", "url(#ombreGrad)");
    } else {
      base.setAttribute("fill", nailColor);
    }

    if (selectedStyle.id === "french") {
      tip.classList.remove("hidden");
      tip.setAttribute("fill", "#ffffff");
    }

    if (selectedStyle.id === "glitter") {
      glitter.classList.remove("hidden");
    }
  });

  document.getElementById("selectedColorLabel").textContent = selectedColors.map((c) => c.name).join(" + ");
  document.getElementById("selectedStyleLabel").textContent = selectedStyle.name;
  document.getElementById("selectedShapeLabel").textContent = `${selectedShape.name} (${selectedLength.name})`;
  const totalEl = document.getElementById("totalPriceLabel");
  if (totalEl) totalEl.textContent = formatPrice(calculateTotalPrice());
}

/* ---------- Customizer Controls ---------- */
function renderCustomizer() {
  const handWrap = document.getElementById("handServiceOptions");
  if (handWrap) {
    handWrap.innerHTML = "";
    appState.handServices.forEach((srv) => {
      const active = selectedHandService && selectedHandService.id === srv.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill-btn ${active ? "active" : ""}`;
      btn.textContent = `${srv.name} (${formatPrice(srv.price)})`;
      btn.addEventListener("click", () => {
        selectedHandService = active ? null : srv;
        renderCustomizer();
        renderHandNails();
      });
      handWrap.appendChild(btn);
    });
  }

  const footWrap = document.getElementById("footServiceOptions");
  if (footWrap) {
    footWrap.innerHTML = "";
    appState.footServices.forEach((srv) => {
      const active = selectedFootService && selectedFootService.id === srv.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill-btn ${active ? "active" : ""}`;
      btn.textContent = `${srv.name} (${formatPrice(srv.price)})`;
      btn.addEventListener("click", () => {
        selectedFootService = active ? null : srv;
        renderCustomizer();
        renderHandNails();
      });
      footWrap.appendChild(btn);
    });
  }

  const colorPalette = document.getElementById("colorPalette");
  colorPalette.innerHTML = "";
  appState.colors.forEach((c) => {
    const isSelected = selectedColors.some((sc) => sc.id === c.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn ${isSelected ? "active" : ""}`;
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.gap = "8px";
    const priceStr = formatPrice(c.price, c.isFree);
    btn.innerHTML = `<span style="width:14px;height:14px;border-radius:50%;background:${c.hex};display:inline-block;border:1px solid rgba(0,0,0,0.2);flex-shrink:0;"></span><span>${c.name}${priceStr ? ` (${priceStr})` : ""}</span>`;
    btn.addEventListener("click", () => {
      if (isSelected) {
        if (selectedColors.length === 1) {
          showToast("حداقل ۱ رنگ باید انتخاب شود 🌸");
          return;
        }
        selectedColors = selectedColors.filter((sc) => sc.id !== c.id);
      } else {
        if (selectedColors.length >= 2) {
          showToast("حداکثر ۲ رنگ می‌توانید انتخاب کنید 🌸");
          return;
        }
        selectedColors.push(c);
      }
      renderCustomizer();
      renderHandNails();
    });
    colorPalette.appendChild(btn);
  });

  const styleOptions = document.getElementById("styleOptions");
  styleOptions.innerHTML = "";
  appState.styles.forEach((s) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn ${s.id === selectedStyle.id ? "active" : ""}`;
    const priceStr = formatPrice(s.price, s.isFree);
    btn.textContent = priceStr ? `${s.name} (+${priceStr})` : s.name;
    btn.addEventListener("click", () => {
      selectedStyle = s;
      renderCustomizer();
      renderHandNails();
    });
    styleOptions.appendChild(btn);
  });

  const shapeOptions = document.getElementById("shapeOptions");
  shapeOptions.innerHTML = "";
  appState.shapes.forEach((sh) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn ${sh.id === selectedShape.id ? "active" : ""}`;
    const priceStr = formatPrice(sh.price, sh.isFree);
    btn.textContent = priceStr ? `${sh.name} (+${priceStr})` : sh.name;
    btn.addEventListener("click", () => {
      selectedShape = sh;
      renderCustomizer();
      renderHandNails();
    });
    shapeOptions.appendChild(btn);
  });

  const lengthOptions = document.getElementById("lengthOptions");
  if (lengthOptions) {
    lengthOptions.innerHTML = "";
    appState.lengths.forEach((len) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill-btn ${len.id === selectedLength.id ? "active" : ""}`;
      const priceStr = formatPrice(len.price, len.isFree);
      btn.textContent = priceStr ? `${len.name} (+${priceStr})` : len.name;
      btn.addEventListener("click", () => {
        selectedLength = len;
        renderCustomizer();
        renderHandNails();
      });
      lengthOptions.appendChild(btn);
    });
  }
}

/* ---------- Booking Days & Slots ---------- */
function isSlotBooked(dayId, time) {
  return appState.bookings.some(
    (b) => b.dayId === dayId && b.time === time && b.status !== "rejected"
  );
}

function renderBookingSchedule() {
  const daySelector = document.getElementById("daySelector");
  daySelector.innerHTML = "";

  appState.days.forEach((day) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `day-btn ${day.id === selectedDayId ? "active" : ""}`;
    btn.innerHTML = `<span>${day.label}</span><small>${day.date}</small>`;
    btn.addEventListener("click", () => {
      selectedDayId = day.id;
      selectedTime = null;
      renderBookingSchedule();
    });
    daySelector.appendChild(btn);
  });

  const currentDay = appState.days.find((d) => d.id === selectedDayId) || appState.days[0];
  const slotsGrid = document.getElementById("timeSlotsGrid");
  slotsGrid.innerHTML = "";

  if (!currentDay || currentDay.slots.length === 0) {
    slotsGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);font-size:0.86rem;">برای این روز وقتی ثبت نشده است.</p>`;
    return;
  }

  currentDay.slots.forEach((time) => {
    const booked = isSlotBooked(currentDay.id, time);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `slot-btn ${selectedTime === time ? "active" : ""}`;
    btn.textContent = time;
    btn.disabled = booked;
    if (!booked) {
      btn.addEventListener("click", () => {
        selectedTime = time;
        renderBookingSchedule();
      });
    }
    slotsGrid.appendChild(btn);
  });
}

/* ---------- Booking Submission ---------- */
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selectedTime) {
    showToast("لطفاً اول یک ساعت خالی انتخاب کن 🌸");
    return;
  }

  if (!selectedHandService && !selectedFootService) {
    showToast("لطفاً حداقل یکی از خدمات دست یا پا را انتخاب کن 🌸");
    return;
  }

  const clientName = document.getElementById("clientName").value.trim();
  const clientPhone = document.getElementById("clientPhone").value.trim();
  const clientNote = document.getElementById("clientNote").value.trim();
  const day = appState.days.find((d) => d.id === selectedDayId);

  const servicesList = [];
  if (selectedHandService) servicesList.push(`دست: ${selectedHandService.name}`);
  if (selectedFootService) servicesList.push(`پا: ${selectedFootService.name}`);

  const newBooking = {
    id: `bk-${Date.now()}`,
    clientName,
    clientPhone,
    dayId: day.id,
    dayLabel: `${day.label} ${day.date}`,
    time: selectedTime,
    color: selectedColors.map((c) => c.name).join(" + "),
    style: selectedStyle.name,
    shape: selectedShape.name,
    length: selectedLength.name,
    service: servicesList.join(" | "),
    totalPrice: formatPrice(calculateTotalPrice()),
    discountCode: appliedDiscount ? `${appliedDiscount.code} (${appliedDiscount.percent}٪)` : null,
    portfolioDesign: selectedPortfolio ? selectedPortfolio.title : null,
    source: "سایت",
    note: clientNote,
    status: "pending",
  };

  appState.bookings.unshift(newBooking);
  saveState();
  selectedTime = null;
  selectedPortfolio = null;
  appliedDiscount = null;
  const discMsg = document.getElementById("discountStatusMsg");
  if (discMsg) discMsg.textContent = "";
  e.target.reset();
  renderPortfolio();
  renderBookingSchedule();
  renderArtistPanel();
  showToast("نوبتت با موفقیت ثبت شد! منتظر تایید ناخن‌کار باش 💅✨");
});

document.getElementById("resetNailsBtn").addEventListener("click", () => {
  selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
  selectedStyle = appState.styles[0] || NAIL_STYLES[0];
  selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
  selectedLength = appState.lengths[1] || appState.lengths[0] || NAIL_LENGTHS[1];
  renderCustomizer();
  renderHandNails();
  showToast("ناخن‌ها به حالت نچرال برگشتند 🌸");
});

/* ---------- Nail Artist Management Panel ---------- */
function renderArtistPanel() {
  const statTotal = document.getElementById("statTotal");
  if (!statTotal) return;
  const total = appState.bookings.length;
  const pending = appState.bookings.filter((b) => b.status === "pending").length;
  const confirmed = appState.bookings.filter((b) => b.status === "confirmed").length;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statPending").textContent = pending;
  document.getElementById("statConfirmed").textContent = confirmed;

  const badge = document.getElementById("pendingCountBadge");
  if (pending > 0) {
    badge.textContent = pending;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  const list = document.getElementById("bookingsList");
  list.innerHTML = "";

  if (appState.bookings.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:20px;">هنوز رزروی ثبت نشده است.</p>`;
  } else {
    appState.bookings.forEach((bk) => {
      const item = document.createElement("div");
      item.className = "booking-item";
      item.innerHTML = `
        <div class="booking-info">
          <h4>${bk.clientName} <span class="status-tag ${bk.status === "confirmed" ? "status-confirmed" : "status-pending"}">${bk.status === "confirmed" ? "تایید شده" : "در انتظار تایید"}</span></h4>
          <div class="booking-meta">
            <span>📅 ${bk.dayLabel} - ساعت ${bk.time}</span>
            <span>📞 ${bk.clientPhone}</span>
            <span>💅 ${bk.color} | ${bk.style} | ${bk.shape}</span>
            ${bk.service ? `<span>✨ ${bk.service}</span>` : ""}
            ${bk.note ? `<span>📝 ${bk.note}</span>` : ""}
          </div>
        </div>
        <div class="booking-actions">
          ${bk.status === "pending" ? `<button class="btn-confirm" data-action="confirm" data-id="${bk.id}" type="button">تایید نوبت</button>` : ""}
          <button class="btn-delete" data-action="delete" data-id="${bk.id}" type="button">حذف / لغو</button>
        </div>
      `;
      list.appendChild(item);
    });
  }

  // Populate day select for slot manager
  const manageDaySelect = document.getElementById("manageDaySelect");
  const prevVal = manageDaySelect.value || appState.days[0].id;
  manageDaySelect.innerHTML = "";
  appState.days.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = d.id;
    opt.textContent = `${d.label} (${d.date})`;
    manageDaySelect.appendChild(opt);
  });
  manageDaySelect.value = prevVal;
  renderManageSlots();
}

function renderManageSlots() {
  const dayId = document.getElementById("manageDaySelect").value;
  const day = appState.days.find((d) => d.id === dayId);
  const container = document.getElementById("manageSlotsList");
  container.innerHTML = "";
  if (!day) return;

  day.slots.forEach((slot) => {
    const chip = document.createElement("span");
    chip.className = "manage-slot-chip";
    chip.innerHTML = `${slot} <button type="button" data-slot="${slot}" aria-label="حذف ساعت">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      day.slots = day.slots.filter((s) => s !== slot);
      saveState();
      renderManageSlots();
      renderBookingSchedule();
    });
    container.appendChild(chip);
  });
}

document.getElementById("manageDaySelect").addEventListener("change", renderManageSlots);

document.getElementById("addSlotBtn").addEventListener("click", () => {
  const dayId = document.getElementById("manageDaySelect").value;
  const input = document.getElementById("newSlotInput");
  const val = input.value.trim();
  if (!val) return;

  const day = appState.days.find((d) => d.id === dayId);
  if (day && !day.slots.includes(val)) {
    day.slots.push(val);
    day.slots.sort();
    saveState();
    input.value = "";
    renderManageSlots();
    renderBookingSchedule();
    showToast(`ساعت ${val} اضافه شد ✅`);
  }
});

document.getElementById("bookingsList").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = btn.getAttribute("data-id");
  const action = btn.getAttribute("data-action");

  if (action === "confirm") {
    const bk = appState.bookings.find((b) => b.id === id);
    if (bk) bk.status = "confirmed";
    showToast("نوبت تایید شد ✅");
  } else if (action === "delete") {
    appState.bookings = appState.bookings.filter((b) => b.id !== id);
    showToast("نوبت حذف شد 🗑️");
  }
  saveState();
  renderArtistPanel();
  renderBookingSchedule();
});

// Modal open/close & tabs
const artistModal = document.getElementById("artistModal");
const artistPanelBtn = document.getElementById("artistPanelBtn");
if (artistPanelBtn && artistModal) {
  artistPanelBtn.addEventListener("click", () => {
    renderArtistPanel();
    artistModal.classList.remove("hidden");
  });
}
const closeArtistModal = document.getElementById("closeArtistModal");
if (closeArtistModal && artistModal) {
  closeArtistModal.addEventListener("click", () => {
    artistModal.classList.add("hidden");
  });
  artistModal.addEventListener("click", (e) => {
    if (e.target === artistModal) artistModal.classList.add("hidden");
  });
}

/* ---------- Theme Toggle ---------- */
const themeToggleBtn = document.getElementById("themeToggleBtn");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem("rose_theme", theme);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}
applyTheme(localStorage.getItem("rose_theme") || "light");
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* ---------- Portfolio Gallery ---------- */
function renderPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  const banner = document.getElementById("selectedDesignBanner");
  const bannerName = document.getElementById("selectedDesignName");
  if (!grid) return;

  grid.innerHTML = "";
  appState.portfolio.forEach((item) => {
    const isSelected = selectedPortfolio && selectedPortfolio.id === item.id;
    const card = document.createElement("div");
    card.className = `portfolio-card ${isSelected ? "selected" : ""}`;
    const thumbHtml = item.imageUrl
      ? `<img class="portfolio-thumb" src="${item.imageUrl}" alt="${item.title}" />`
      : `<div class="portfolio-thumb" style="background:${item.gradient || "linear-gradient(135deg,#ff9ebb,#f06595)"}">💅</div>`;

    card.innerHTML = `
      ${thumbHtml}
      <div class="portfolio-body">
        <h4>${item.title}</h4>
        <p>${item.desc || ""}</p>
        <button type="button" class="pill-btn ${isSelected ? "active" : ""}">
          ${isSelected ? "انتخاب شده ✓" : "انتخاب این طراحی"}
        </button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => {
      selectedPortfolio = isSelected ? null : item;
      renderPortfolio();
      if (selectedPortfolio) {
        showToast(`طراحی «${item.title}» انتخاب شد! می‌تونی رنگ دلخواهت رو تو توضیحات بنویسی 🌸`);
      }
    });
    grid.appendChild(card);
  });

  if (banner && bannerName) {
    if (selectedPortfolio) {
      bannerName.textContent = selectedPortfolio.title;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }
}

const clearDesignBtn = document.getElementById("clearDesignBtn");
if (clearDesignBtn) {
  clearDesignBtn.addEventListener("click", () => {
    selectedPortfolio = null;
    renderPortfolio();
  });
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.getAttribute("data-tab")).classList.add("active");
  });
});

// Initialize
renderCustomizer();
renderHandNails();
renderBookingSchedule();
renderPortfolio();
renderArtistPanel();

/* ---------- Client Auth & Dashboard ---------- */
let currentClient = null;
try {
  const savedClient = localStorage.getItem("rose_current_client");
  if (savedClient) currentClient = JSON.parse(savedClient);
} catch (e) {}

function updateClientUI() {
  const btnText = document.getElementById("clientPanelBtnText");
  const authView = document.getElementById("clientAuthView");
  const dashView = document.getElementById("clientDashboardView");
  const loggedName = document.getElementById("loggedClientName");

  if (currentClient) {
    if (btnText) btnText.textContent = `پنل ${currentClient.name}`;
    if (authView) authView.classList.add("hidden");
    if (dashView) dashView.classList.remove("hidden");
    if (loggedName) loggedName.textContent = currentClient.name;

    const nameInput = document.getElementById("clientName");
    const phoneInput = document.getElementById("clientPhone");
    if (nameInput && !nameInput.value) nameInput.value = currentClient.name;
    if (phoneInput && !phoneInput.value) phoneInput.value = currentClient.phone;

    renderClientBookings();
  } else {
    if (btnText) btnText.textContent = "ورود / پنل مشتری";
    if (authView) authView.classList.remove("hidden");
    if (dashView) dashView.classList.add("hidden");
  }
}

function renderClientBookings() {
  const list = document.getElementById("clientBookingsList");
  if (!list || !currentClient) return;
  const myBookings = appState.bookings.filter((b) => b.clientPhone === currentClient.phone);
  list.innerHTML = "";

  if (myBookings.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:16px;">هنوز نوبتی با شماره شما ثبت نشده است.</p>`;
    return;
  }

  myBookings.forEach((bk) => {
    let statusBadge = `<span class="status-tag status-pending">⏳ در انتظار تایید ناخن‌کار</span>`;
    if (bk.status === "confirmed") {
      statusBadge = `<span class="status-tag status-confirmed">✅ تایید شده توسط ناخن‌کار</span>`;
    } else if (bk.status === "rejected") {
      statusBadge = `<span class="status-tag" style="background:#ffe3e3;color:#c92a2a;">❌ لغو شده توسط ناخن‌کار</span>`;
    }

    const item = document.createElement("div");
    item.className = "booking-item";
    item.innerHTML = `
      <div class="booking-info">
        <h4>${bk.dayLabel} - ساعت ${bk.time} ${statusBadge}</h4>
        <div class="booking-meta">
          <span>💅 ${bk.color} | ${bk.style} | ${bk.shape}</span>
          ${bk.service ? `<span>✨ ${bk.service}</span>` : ""}
          ${bk.portfolioDesign ? `<span>🎨 ${bk.portfolioDesign}</span>` : ""}
        </div>
      </div>
    `;
    list.appendChild(item);
  });
}

const clientModal = document.getElementById("clientModal");
document.getElementById("clientPanelBtn").addEventListener("click", () => {
  appState = loadState();
  const applyDiscountBtn = document.getElementById("applyDiscountBtn");
if (applyDiscountBtn) {
  applyDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("discountCodeInput").value.trim().toLowerCase();
    const msgEl = document.getElementById("discountStatusMsg");
    if (!code) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "";
      renderHandNails();
      return;
    }
    const found = (appState.discounts || []).find((d) => d.code.toLowerCase() === code);
    if (!found) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "کد تخفیف معتبر نیست ❌";
      renderHandNails();
      return;
    }
    appliedDiscount = found;
    if (msgEl) msgEl.textContent = `کد تخفیف ${found.percent}٪ اعمال شد ✅`;
    renderHandNails();
    showToast(`تخفیف ${found.percent}٪ اعمال شد 🎉`);
  });
}

updateClientUI();

/* ---------- Nail Artist Profile Modal ---------- */
const artistProfileModal = document.getElementById("artistProfileModal");
const artistProfileBtn = document.getElementById("artistProfileBtn");
if (artistProfileBtn && artistProfileModal) {
  artistProfileBtn.addEventListener("click", () => {
    appState = loadState();
    const p = appState.artistProfile || {};
    document.getElementById("profName").textContent = p.name || "ناخن‌کار استودیو رُز";
    document.getElementById("profBio").textContent = p.bio || "";
    const avatarWrap = document.getElementById("artistProfileAvatarWrap");
    avatarWrap.innerHTML = p.avatar
      ? `<img src="${p.avatar}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
      : "👩‍🎨";

    const insta = (p.instagram || "").replace(/^@/, "");
    document.getElementById("profInstaText").textContent = insta ? `@${insta}` : "ثبت نشده";
    document.getElementById("profInstaLink").href = insta ? `https://instagram.com/${insta}` : "#";

    const tele = (p.telegram || "").replace(/^@/, "");
    document.getElementById("profTeleText").textContent = tele ? `@${tele}` : "ثبت نشده";
    document.getElementById("profTeleLink").href = tele ? `https://t.me/${tele}` : "#";

    document.getElementById("profPhoneText").textContent = p.phone || "ثبت نشده";
    document.getElementById("profPhoneLink").href = p.phone ? `tel:${p.phone}` : "#";
    document.getElementById("profAddressText").textContent = p.address || "ثبت نشده";

    artistProfileModal.classList.remove("hidden");
  });

  document.getElementById("closeArtistProfileModal").addEventListener("click", () => {
    artistProfileModal.classList.add("hidden");
  });
  artistProfileModal.addEventListener("click", (e) => {
    if (e.target === artistProfileModal) artistProfileModal.classList.add("hidden");
  });
}

function syncFromStorage() {
  appState = loadState();
  selectedColors = selectedColors.filter((sc) => appState.colors.some((c) => c.id === sc.id));
  if (selectedColors.length === 0) selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
  if (!appState.styles.some((s) => s.id === selectedStyle.id)) {
    selectedStyle = appState.styles[0] || NAIL_STYLES[0];
  }
  if (!appState.shapes.some((sh) => sh.id === selectedShape.id)) {
    selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
  }
  if (!appState.lengths.some((l) => l.id === selectedLength.id)) {
    selectedLength = appState.lengths[0] || NAIL_LENGTHS[0];
  }
  if (selectedHandService && !appState.handServices.some((h) => h.id === selectedHandService.id)) {
    selectedHandService = appState.handServices[0] || null;
  }
  if (selectedFootService && !appState.footServices.some((f) => f.id === selectedFootService.id)) {
    selectedFootService = null;
  }
  if (!appState.days.some((d) => d.id === selectedDayId) && appState.days[0]) {
    selectedDayId = appState.days[0].id;
  }
  renderCustomizer();
  renderHandNails();
  renderBookingSchedule();
  renderPortfolio();
  renderArtistPanel();
}

window.addEventListener("storage", syncFromStorage);
window.addEventListener("focus", syncFromStorage);
  clientModal.classList.remove("hidden");
});
document.getElementById("closeClientModal").addEventListener("click", () => {
  clientModal.classList.add("hidden");
});
clientModal.addEventListener("click", (e) => {
  if (e.target === clientModal) clientModal.classList.add("hidden");
});

document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-auth-tab]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.getAttribute("data-auth-tab");
    document.getElementById("loginForm").classList.toggle("hidden", target !== "loginForm");
    document.getElementById("registerForm").classList.toggle("hidden", target !== "registerForm");
  });
});

document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const pass = document.getElementById("regPass").value;
  if (!appState.clients) appState.clients = [];

  if (appState.clients.some((c) => c.phone === phone)) {
    showToast("این شماره قبلاً ثبت‌نام کرده است. وارد شوید 🌸");
    return;
  }
  const newClient = { name, phone, pass };
  appState.clients.push(newClient);
  saveState();
  currentClient = { name, phone };
  localStorage.setItem("rose_current_client", JSON.stringify(currentClient));
  e.target.reset();
  const applyDiscountBtn = document.getElementById("applyDiscountBtn");
if (applyDiscountBtn) {
  applyDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("discountCodeInput").value.trim().toLowerCase();
    const msgEl = document.getElementById("discountStatusMsg");
    if (!code) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "";
      renderHandNails();
      return;
    }
    const found = (appState.discounts || []).find((d) => d.code.toLowerCase() === code);
    if (!found) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "کد تخفیف معتبر نیست ❌";
      renderHandNails();
      return;
    }
    appliedDiscount = found;
    if (msgEl) msgEl.textContent = `کد تخفیف ${found.percent}٪ اعمال شد ✅`;
    renderHandNails();
    showToast(`تخفیف ${found.percent}٪ اعمال شد 🎉`);
  });
}

updateClientUI();

/* ---------- Nail Artist Profile Modal ---------- */
const artistProfileModal = document.getElementById("artistProfileModal");
const artistProfileBtn = document.getElementById("artistProfileBtn");
if (artistProfileBtn && artistProfileModal) {
  artistProfileBtn.addEventListener("click", () => {
    appState = loadState();
    const p = appState.artistProfile || {};
    document.getElementById("profName").textContent = p.name || "ناخن‌کار استودیو رُز";
    document.getElementById("profBio").textContent = p.bio || "";
    const avatarWrap = document.getElementById("artistProfileAvatarWrap");
    avatarWrap.innerHTML = p.avatar
      ? `<img src="${p.avatar}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
      : "👩‍🎨";

    const insta = (p.instagram || "").replace(/^@/, "");
    document.getElementById("profInstaText").textContent = insta ? `@${insta}` : "ثبت نشده";
    document.getElementById("profInstaLink").href = insta ? `https://instagram.com/${insta}` : "#";

    const tele = (p.telegram || "").replace(/^@/, "");
    document.getElementById("profTeleText").textContent = tele ? `@${tele}` : "ثبت نشده";
    document.getElementById("profTeleLink").href = tele ? `https://t.me/${tele}` : "#";

    document.getElementById("profPhoneText").textContent = p.phone || "ثبت نشده";
    document.getElementById("profPhoneLink").href = p.phone ? `tel:${p.phone}` : "#";
    document.getElementById("profAddressText").textContent = p.address || "ثبت نشده";

    artistProfileModal.classList.remove("hidden");
  });

  document.getElementById("closeArtistProfileModal").addEventListener("click", () => {
    artistProfileModal.classList.add("hidden");
  });
  artistProfileModal.addEventListener("click", (e) => {
    if (e.target === artistProfileModal) artistProfileModal.classList.add("hidden");
  });
}

function syncFromStorage() {
  appState = loadState();
  selectedColors = selectedColors.filter((sc) => appState.colors.some((c) => c.id === sc.id));
  if (selectedColors.length === 0) selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
  if (!appState.styles.some((s) => s.id === selectedStyle.id)) {
    selectedStyle = appState.styles[0] || NAIL_STYLES[0];
  }
  if (!appState.shapes.some((sh) => sh.id === selectedShape.id)) {
    selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
  }
  if (!appState.lengths.some((l) => l.id === selectedLength.id)) {
    selectedLength = appState.lengths[0] || NAIL_LENGTHS[0];
  }
  if (selectedHandService && !appState.handServices.some((h) => h.id === selectedHandService.id)) {
    selectedHandService = appState.handServices[0] || null;
  }
  if (selectedFootService && !appState.footServices.some((f) => f.id === selectedFootService.id)) {
    selectedFootService = null;
  }
  if (!appState.days.some((d) => d.id === selectedDayId) && appState.days[0]) {
    selectedDayId = appState.days[0].id;
  }
  renderCustomizer();
  renderHandNails();
  renderBookingSchedule();
  renderPortfolio();
  renderArtistPanel();
}

window.addEventListener("storage", syncFromStorage);
window.addEventListener("focus", syncFromStorage);
  showToast("ثبت‌نام با موفقیت انجام شد ✨");
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("loginPhone").value.trim();
  const pass = document.getElementById("loginPass").value;
  const found = (appState.clients || []).find((c) => c.phone === phone && c.pass === pass);
  if (!found) {
    showToast("شماره تماس یا رمز عبور اشتباه است ❌");
    return;
  }
  currentClient = { name: found.name, phone: found.phone };
  localStorage.setItem("rose_current_client", JSON.stringify(currentClient));
  e.target.reset();
  const applyDiscountBtn = document.getElementById("applyDiscountBtn");
if (applyDiscountBtn) {
  applyDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("discountCodeInput").value.trim().toLowerCase();
    const msgEl = document.getElementById("discountStatusMsg");
    if (!code) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "";
      renderHandNails();
      return;
    }
    const found = (appState.discounts || []).find((d) => d.code.toLowerCase() === code);
    if (!found) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "کد تخفیف معتبر نیست ❌";
      renderHandNails();
      return;
    }
    appliedDiscount = found;
    if (msgEl) msgEl.textContent = `کد تخفیف ${found.percent}٪ اعمال شد ✅`;
    renderHandNails();
    showToast(`تخفیف ${found.percent}٪ اعمال شد 🎉`);
  });
}

updateClientUI();

/* ---------- Nail Artist Profile Modal ---------- */
const artistProfileModal = document.getElementById("artistProfileModal");
const artistProfileBtn = document.getElementById("artistProfileBtn");
if (artistProfileBtn && artistProfileModal) {
  artistProfileBtn.addEventListener("click", () => {
    appState = loadState();
    const p = appState.artistProfile || {};
    document.getElementById("profName").textContent = p.name || "ناخن‌کار استودیو رُز";
    document.getElementById("profBio").textContent = p.bio || "";
    const avatarWrap = document.getElementById("artistProfileAvatarWrap");
    avatarWrap.innerHTML = p.avatar
      ? `<img src="${p.avatar}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
      : "👩‍🎨";

    const insta = (p.instagram || "").replace(/^@/, "");
    document.getElementById("profInstaText").textContent = insta ? `@${insta}` : "ثبت نشده";
    document.getElementById("profInstaLink").href = insta ? `https://instagram.com/${insta}` : "#";

    const tele = (p.telegram || "").replace(/^@/, "");
    document.getElementById("profTeleText").textContent = tele ? `@${tele}` : "ثبت نشده";
    document.getElementById("profTeleLink").href = tele ? `https://t.me/${tele}` : "#";

    document.getElementById("profPhoneText").textContent = p.phone || "ثبت نشده";
    document.getElementById("profPhoneLink").href = p.phone ? `tel:${p.phone}` : "#";
    document.getElementById("profAddressText").textContent = p.address || "ثبت نشده";

    artistProfileModal.classList.remove("hidden");
  });

  document.getElementById("closeArtistProfileModal").addEventListener("click", () => {
    artistProfileModal.classList.add("hidden");
  });
  artistProfileModal.addEventListener("click", (e) => {
    if (e.target === artistProfileModal) artistProfileModal.classList.add("hidden");
  });
}

function syncFromStorage() {
  appState = loadState();
  selectedColors = selectedColors.filter((sc) => appState.colors.some((c) => c.id === sc.id));
  if (selectedColors.length === 0) selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
  if (!appState.styles.some((s) => s.id === selectedStyle.id)) {
    selectedStyle = appState.styles[0] || NAIL_STYLES[0];
  }
  if (!appState.shapes.some((sh) => sh.id === selectedShape.id)) {
    selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
  }
  if (!appState.lengths.some((l) => l.id === selectedLength.id)) {
    selectedLength = appState.lengths[0] || NAIL_LENGTHS[0];
  }
  if (selectedHandService && !appState.handServices.some((h) => h.id === selectedHandService.id)) {
    selectedHandService = appState.handServices[0] || null;
  }
  if (selectedFootService && !appState.footServices.some((f) => f.id === selectedFootService.id)) {
    selectedFootService = null;
  }
  if (!appState.days.some((d) => d.id === selectedDayId) && appState.days[0]) {
    selectedDayId = appState.days[0].id;
  }
  renderCustomizer();
  renderHandNails();
  renderBookingSchedule();
  renderPortfolio();
  renderArtistPanel();
}

window.addEventListener("storage", syncFromStorage);
window.addEventListener("focus", syncFromStorage);
  showToast(`خوش اومدی ${found.name} 🌸`);
});

document.getElementById("clientLogoutBtn").addEventListener("click", () => {
  currentClient = null;
  localStorage.removeItem("rose_current_client");
  const applyDiscountBtn = document.getElementById("applyDiscountBtn");
if (applyDiscountBtn) {
  applyDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("discountCodeInput").value.trim().toLowerCase();
    const msgEl = document.getElementById("discountStatusMsg");
    if (!code) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "";
      renderHandNails();
      return;
    }
    const found = (appState.discounts || []).find((d) => d.code.toLowerCase() === code);
    if (!found) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "کد تخفیف معتبر نیست ❌";
      renderHandNails();
      return;
    }
    appliedDiscount = found;
    if (msgEl) msgEl.textContent = `کد تخفیف ${found.percent}٪ اعمال شد ✅`;
    renderHandNails();
    showToast(`تخفیف ${found.percent}٪ اعمال شد 🎉`);
  });
}

updateClientUI();

/* ---------- Nail Artist Profile Modal ---------- */
const artistProfileModal = document.getElementById("artistProfileModal");
const artistProfileBtn = document.getElementById("artistProfileBtn");
if (artistProfileBtn && artistProfileModal) {
  artistProfileBtn.addEventListener("click", () => {
    appState = loadState();
    const p = appState.artistProfile || {};
    document.getElementById("profName").textContent = p.name || "ناخن‌کار استودیو رُز";
    document.getElementById("profBio").textContent = p.bio || "";
    const avatarWrap = document.getElementById("artistProfileAvatarWrap");
    avatarWrap.innerHTML = p.avatar
      ? `<img src="${p.avatar}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
      : "👩‍🎨";

    const insta = (p.instagram || "").replace(/^@/, "");
    document.getElementById("profInstaText").textContent = insta ? `@${insta}` : "ثبت نشده";
    document.getElementById("profInstaLink").href = insta ? `https://instagram.com/${insta}` : "#";

    const tele = (p.telegram || "").replace(/^@/, "");
    document.getElementById("profTeleText").textContent = tele ? `@${tele}` : "ثبت نشده";
    document.getElementById("profTeleLink").href = tele ? `https://t.me/${tele}` : "#";

    document.getElementById("profPhoneText").textContent = p.phone || "ثبت نشده";
    document.getElementById("profPhoneLink").href = p.phone ? `tel:${p.phone}` : "#";
    document.getElementById("profAddressText").textContent = p.address || "ثبت نشده";

    artistProfileModal.classList.remove("hidden");
  });

  document.getElementById("closeArtistProfileModal").addEventListener("click", () => {
    artistProfileModal.classList.add("hidden");
  });
  artistProfileModal.addEventListener("click", (e) => {
    if (e.target === artistProfileModal) artistProfileModal.classList.add("hidden");
  });
}

function syncFromStorage() {
  appState = loadState();
  selectedColors = selectedColors.filter((sc) => appState.colors.some((c) => c.id === sc.id));
  if (selectedColors.length === 0) selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
  if (!appState.styles.some((s) => s.id === selectedStyle.id)) {
    selectedStyle = appState.styles[0] || NAIL_STYLES[0];
  }
  if (!appState.shapes.some((sh) => sh.id === selectedShape.id)) {
    selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
  }
  if (!appState.lengths.some((l) => l.id === selectedLength.id)) {
    selectedLength = appState.lengths[0] || NAIL_LENGTHS[0];
  }
  if (selectedHandService && !appState.handServices.some((h) => h.id === selectedHandService.id)) {
    selectedHandService = appState.handServices[0] || null;
  }
  if (selectedFootService && !appState.footServices.some((f) => f.id === selectedFootService.id)) {
    selectedFootService = null;
  }
  if (!appState.days.some((d) => d.id === selectedDayId) && appState.days[0]) {
    selectedDayId = appState.days[0].id;
  }
  renderCustomizer();
  renderHandNails();
  renderBookingSchedule();
  renderPortfolio();
  renderArtistPanel();
}

window.addEventListener("storage", syncFromStorage);
window.addEventListener("focus", syncFromStorage);
  showToast("از پنل خارج شدی");
});

const applyDiscountBtn = document.getElementById("applyDiscountBtn");
if (applyDiscountBtn) {
  applyDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("discountCodeInput").value.trim().toLowerCase();
    const msgEl = document.getElementById("discountStatusMsg");
    if (!code) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "";
      renderHandNails();
      return;
    }
    const found = (appState.discounts || []).find((d) => d.code.toLowerCase() === code);
    if (!found) {
      appliedDiscount = null;
      if (msgEl) msgEl.textContent = "کد تخفیف معتبر نیست ❌";
      renderHandNails();
      return;
    }
    appliedDiscount = found;
    if (msgEl) msgEl.textContent = `کد تخفیف ${found.percent}٪ اعمال شد ✅`;
    renderHandNails();
    showToast(`تخفیف ${found.percent}٪ اعمال شد 🎉`);
  });
}

updateClientUI();

/* ---------- Nail Artist Profile Modal ---------- */
const artistProfileModal = document.getElementById("artistProfileModal");
const artistProfileBtn = document.getElementById("artistProfileBtn");
if (artistProfileBtn && artistProfileModal) {
  artistProfileBtn.addEventListener("click", () => {
    appState = loadState();
    const p = appState.artistProfile || {};
    document.getElementById("profName").textContent = p.name || "ناخن‌کار استودیو رُز";
    document.getElementById("profBio").textContent = p.bio || "";
    const avatarWrap = document.getElementById("artistProfileAvatarWrap");
    avatarWrap.innerHTML = p.avatar
      ? `<img src="${p.avatar}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
      : "👩‍🎨";

    const insta = (p.instagram || "").replace(/^@/, "");
    document.getElementById("profInstaText").textContent = insta ? `@${insta}` : "ثبت نشده";
    document.getElementById("profInstaLink").href = insta ? `https://instagram.com/${insta}` : "#";

    const tele = (p.telegram || "").replace(/^@/, "");
    document.getElementById("profTeleText").textContent = tele ? `@${tele}` : "ثبت نشده";
    document.getElementById("profTeleLink").href = tele ? `https://t.me/${tele}` : "#";

    document.getElementById("profPhoneText").textContent = p.phone || "ثبت نشده";
    document.getElementById("profPhoneLink").href = p.phone ? `tel:${p.phone}` : "#";
    document.getElementById("profAddressText").textContent = p.address || "ثبت نشده";

    artistProfileModal.classList.remove("hidden");
  });

  document.getElementById("closeArtistProfileModal").addEventListener("click", () => {
    artistProfileModal.classList.add("hidden");
  });
  artistProfileModal.addEventListener("click", (e) => {
    if (e.target === artistProfileModal) artistProfileModal.classList.add("hidden");
  });
}

function syncFromStorage() {
  appState = loadState();
  selectedColors = selectedColors.filter((sc) => appState.colors.some((c) => c.id === sc.id));
  if (selectedColors.length === 0) selectedColors = [appState.colors[0] || NAIL_COLORS[0]];
  if (!appState.styles.some((s) => s.id === selectedStyle.id)) {
    selectedStyle = appState.styles[0] || NAIL_STYLES[0];
  }
  if (!appState.shapes.some((sh) => sh.id === selectedShape.id)) {
    selectedShape = appState.shapes[0] || NAIL_SHAPES[0];
  }
  if (!appState.lengths.some((l) => l.id === selectedLength.id)) {
    selectedLength = appState.lengths[0] || NAIL_LENGTHS[0];
  }
  if (selectedHandService && !appState.handServices.some((h) => h.id === selectedHandService.id)) {
    selectedHandService = appState.handServices[0] || null;
  }
  if (selectedFootService && !appState.footServices.some((f) => f.id === selectedFootService.id)) {
    selectedFootService = null;
  }
  if (!appState.days.some((d) => d.id === selectedDayId) && appState.days[0]) {
    selectedDayId = appState.days[0].id;
  }
  renderCustomizer();
  renderHandNails();
  renderBookingSchedule();
  renderPortfolio();
  renderArtistPanel();
}

window.addEventListener("storage", syncFromStorage);
window.addEventListener("focus", syncFromStorage);
