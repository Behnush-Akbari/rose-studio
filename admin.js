const STORAGE_KEY = "rose_nail_studio_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return { days: [], portfolio: [], bookings: [] };
}

let appState = loadState();
if (!appState.portfolio) appState.portfolio = [];

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 3000);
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
themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ---------- Portfolio Management ---------- */
let editingPortfolioId = null;

function renderAdminPortfolio() {
  const list = document.getElementById("adminPortfolioList");
  list.innerHTML = "";
  if (appState.portfolio.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted);text-align:center;">نمونه کاری ثبت نشده است.</p>`;
    return;
  }

  appState.portfolio.forEach((item) => {
    const row = document.createElement("div");
    row.className = "booking-item";
    row.innerHTML = `
      <div class="booking-info">
        <h4>${item.title}</h4>
        <div class="booking-meta"><span>${item.desc || "بدون توضیح"}</span></div>
      </div>
      <div class="booking-actions">
        <button class="btn-confirm" data-edit="${item.id}" type="button">ویرایش</button>
        <button class="btn-delete" data-id="${item.id}" type="button">حذف</button>
      </div>
    `;
    row.querySelector("[data-edit]").addEventListener("click", () => {
      editingPortfolioId = item.id;
      document.getElementById("pfTitle").value = item.title;
      document.getElementById("pfDesc").value = item.desc || "";
      document.querySelector("#addPortfolioForm button[type='submit']").textContent = "ذخیره تغییرات ✨";
      document.getElementById("pfTitle").focus();
    });
    row.querySelector("[data-id]").addEventListener("click", () => {
      appState.portfolio = appState.portfolio.filter((p) => p.id !== item.id);
      if (editingPortfolioId === item.id) {
        editingPortfolioId = null;
        document.getElementById("addPortfolioForm").reset();
        document.querySelector("#addPortfolioForm button[type='submit']").textContent = "افزودن نمونه کار ✨";
      }
      saveState();
      renderAdminPortfolio();
      showToast("نمونه کار حذف شد 🗑️");
    });
    list.appendChild(row);
  });
}

document.getElementById("addPortfolioForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("pfTitle").value.trim();
  const desc = document.getElementById("pfDesc").value.trim();
  const fileInput = document.getElementById("pfImageFile");
  const file = fileInput && fileInput.files[0];

  const finishSave = (imageUrl) => {
    if (editingPortfolioId) {
      const target = appState.portfolio.find((p) => p.id === editingPortfolioId);
      if (target) {
        target.title = title;
        target.desc = desc;
        if (imageUrl) target.imageUrl = imageUrl;
      }
      editingPortfolioId = null;
      document.querySelector("#addPortfolioForm button[type='submit']").textContent = "افزودن نمونه کار ✨";
      showToast("نمونه کار ویرایش شد ✅");
    } else {
      appState.portfolio.unshift({
        id: `pf-${Date.now()}`,
        title,
        desc,
        imageUrl: imageUrl || "",
        gradient: "linear-gradient(135deg, #f06595, #ffc2db)",
      });
      showToast("نمونه کار جدید اضافه شد ✨");
    }
    saveState();
    e.target.reset();
    renderAdminPortfolio();
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = () => finishSave(reader.result);
    reader.readAsDataURL(file);
  } else {
    finishSave("");
  }
});

let activeSourceFilter = "همه";
const SOURCE_FILTERS = ["همه", "سایت", "اینستاگرام", "تلگرام", "تماس", "پیامک", "حضوری"];

function renderSourceFilters() {
  const bar = document.getElementById("sourceFilterBar");
  if (!bar) return;
  bar.innerHTML = "";
  SOURCE_FILTERS.forEach((src) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn ${activeSourceFilter === src ? "active" : ""}`;
    btn.textContent = src;
    btn.addEventListener("click", () => {
      activeSourceFilter = src;
      renderBookingsAndStats();
    });
    bar.appendChild(btn);
  });
}

/* ---------- Bookings & Slots Management ---------- */
function renderBookingsAndStats() {
  renderSourceFilters();
  const total = appState.bookings.length;
  const pending = appState.bookings.filter((b) => b.status === "pending").length;
  const confirmed = appState.bookings.filter((b) => b.status === "confirmed").length;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statPending").textContent = pending;
  document.getElementById("statConfirmed").textContent = confirmed;

  const filtered = appState.bookings.filter((b) => {
    const src = b.source || "سایت";
    return activeSourceFilter === "همه" || src === activeSourceFilter;
  });

  const list = document.getElementById("bookingsList");
  list.innerHTML = "";
  if (filtered.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted);text-align:center;">رزروی در این دسته وجود ندارد.</p>`;
  } else {
    filtered.forEach((bk) => {
      let statusTag = `<span class="status-tag status-pending">در انتظار تایید</span>`;
      if (bk.status === "confirmed") {
        statusTag = `<span class="status-tag status-confirmed">ثبت / تایید شده</span>`;
      } else if (bk.status === "rejected") {
        statusTag = `<span class="status-tag" style="background:#ffe3e3;color:#c92a2a;">لغو شده</span>`;
      }

      const item = document.createElement("div");
      item.className = "booking-item";
      item.innerHTML = `
        <div class="booking-info">
          <h4>${bk.clientName} ${statusTag} <span class="chip" style="margin:0;">${bk.source || "سایت"}</span></h4>
          <div class="booking-meta">
            <span>📅 ${bk.dayLabel} - ${bk.time}</span>
            <span>📞 ${bk.clientPhone}</span>
            ${bk.color ? `<span>💅 ${bk.color} | ${bk.style || ""} | ${bk.shape || ""}</span>` : ""}
            ${bk.service ? `<span>✨ ${bk.service}</span>` : ""}
            ${bk.totalPrice ? `<span>💰 ${bk.totalPrice}</span>` : ""}
            ${bk.portfolioDesign ? `<span>🎨 نمونه کار: ${bk.portfolioDesign}</span>` : ""}
            ${bk.note ? `<span>📝 ${bk.note}</span>` : ""}
          </div>
        </div>
        <div class="booking-actions">
          ${bk.status !== "confirmed" ? `<button class="btn-confirm" data-action="confirm" data-id="${bk.id}" type="button">ثبت نوبت</button>` : ""}
          ${bk.status !== "rejected" ? `<button class="btn-delete" data-action="reject" data-id="${bk.id}" type="button">لغو</button>` : ""}
        </div>
      `;
      list.appendChild(item);
    });
  }

  const manageDaySelect = document.getElementById("manageDaySelect");
  if (appState.days.length > 0) {
    const prev = manageDaySelect.value || appState.days[0].id;
    manageDaySelect.innerHTML = "";
    appState.days.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${d.label} (${d.date})`;
      manageDaySelect.appendChild(opt);
    });
    manageDaySelect.value = prev;
    renderManageSlots();
  }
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
    chip.innerHTML = `${slot} <button type="button">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      day.slots = day.slots.filter((s) => s !== slot);
      saveState();
      renderManageSlots();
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
    showToast("نوبت ثبت و تایید شد ✅");
  } else if (action === "reject") {
    const bk = appState.bookings.find((b) => b.id === id);
    if (bk) bk.status = "rejected";
    showToast("نوبت لغو شد ❌");
  }
  saveState();
  renderBookingsAndStats();
});

/* ---------- Manual Booking (Instagram / Telegram / Phone / SMS / In-Person) ---------- */
function populateManualDaysAndTimes() {
  const daySel = document.getElementById("manualDay");
  const timeSel = document.getElementById("manualTime");
  if (!daySel || !timeSel || appState.days.length === 0) return;

  daySel.innerHTML = "";
  appState.days.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = d.id;
    opt.textContent = `${d.label} (${d.date})`;
    daySel.appendChild(opt);
  });

  const updateTimes = () => {
    const day = appState.days.find((d) => d.id === daySel.value);
    timeSel.innerHTML = "";
    if (!day) return;
    day.slots.forEach((t) => {
      const taken = appState.bookings.some(
        (b) => b.dayId === day.id && b.time === t && b.status !== "rejected"
      );
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = taken ? `${t} (پر شده)` : t;
      opt.disabled = taken;
      timeSel.appendChild(opt);
    });
  };
  daySel.addEventListener("change", updateTimes);
  updateTimes();
}

document.getElementById("manualBookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const dayId = document.getElementById("manualDay").value;
  const time = document.getElementById("manualTime").value;
  if (!time) {
    showToast("ساعت خالی انتخاب نشده است!");
    return;
  }
  const day = appState.days.find((d) => d.id === dayId);
  appState.bookings.unshift({
    id: `bk-${Date.now()}`,
    clientName: document.getElementById("manualName").value.trim(),
    clientPhone: document.getElementById("manualPhone").value.trim(),
    source: document.getElementById("manualSource").value,
    dayId,
    dayLabel: `${day.label} ${day.date}`,
    time,
    note: document.getElementById("manualNote").value.trim(),
    status: "confirmed",
  });
  saveState();
  e.target.reset();
  renderBookingsAndStats();
  populateManualDaysAndTimes();
  showToast("نوبت دستی ثبت شد و ساعت پر شد ✅");
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.getAttribute("data-tab")).classList.add("active");
  });
});

renderAdminPortfolio();
renderBookingsAndStats();
populateManualDaysAndTimes();

/* ---------- Days Add / Delete ---------- */
document.getElementById("addDayBtn").addEventListener("click", () => {
  const label = document.getElementById("newDayLabel").value.trim();
  const date = document.getElementById("newDayDate").value.trim();
  if (!label || !date) {
    showToast("نام روز و تاریخ را وارد کنید 🌸");
    return;
  }
  appState.days.push({
    id: `day-${Date.now()}`,
    label,
    date,
    slots: ["10:00", "12:00", "15:00", "17:00"],
  });
  saveState();
  document.getElementById("newDayLabel").value = "";
  document.getElementById("newDayDate").value = "";
  renderBookingsAndStats();
  populateManualDaysAndTimes();
  showToast(`روز ${label} اضافه شد ✅`);
});

document.getElementById("deleteDayBtn").addEventListener("click", () => {
  const dayId = document.getElementById("manageDaySelect").value;
  if (appState.days.length <= 1) {
    showToast("حداقل یک روز باید باقی بماند!");
    return;
  }
  appState.days = appState.days.filter((d) => d.id !== dayId);
  saveState();
  renderBookingsAndStats();
  populateManualDaysAndTimes();
  showToast("روز انتخابی حذف شد 🗑️");
});

/* ---------- Catalog Options (Hand/Foot Services, Colors, Styles, Shapes, Lengths) ---------- */
function renderOptionChips(listId, items, isColor = false) {
  const container = document.getElementById(listId);
  if (!container) return;
  container.innerHTML = "";
  (items || []).forEach((item) => {
    const chip = document.createElement("span");
    chip.className = "manage-slot-chip";
    const dot = isColor
      ? `<span style="width:14px;height:14px;border-radius:50%;background:${item.hex};display:inline-block;border:1px solid #ccc;"></span>`
      : "";
    const numPrice = Number(item.price || 0);
    const displayPrice = numPrice > 0 && numPrice < 1000 ? numPrice * 1000 : numPrice;
    const priceText = item.isFree
      ? " (رایگان)"
      : displayPrice > 0
      ? ` (${displayPrice.toLocaleString("fa-IR").replace(/٬/g, "/")} ت)`
      : "";
    chip.innerHTML = `${dot} <span class="chip-name" style="cursor:pointer;" title="برای ویرایش نام و قیمت کلیک کنید">${item.name}${priceText}</span> <button type="button" aria-label="حذف">×</button>`;

    chip.querySelector(".chip-name").addEventListener("click", () => {
      const updatedName = prompt("نام جدید را وارد کنید:", item.name);
      if (updatedName && updatedName.trim()) {
        item.name = updatedName.trim();
      }
      const updatedPrice = prompt("قیمت (تومان - برای بدون قیمت خالی بگذارید، یا بنویسید رایگان):", item.isFree ? "رایگان" : item.price || "");
      if (updatedPrice !== null) {
        if (updatedPrice.trim() === "رایگان") {
          item.isFree = true;
          item.price = 0;
        } else {
          item.isFree = false;
          item.price = updatedPrice.trim() === "" ? 0 : Number(updatedPrice);
        }
      }
      saveState();
      /* ---------- Admin Auth Gate (SHA-256 Hashed) ---------- */
const DEFAULT_ADMIN_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function checkAdminAuth() {
  const isAuthed = sessionStorage.getItem("rose_admin_auth") === "true";
  const loginCard = document.getElementById("adminLoginCard");
  const mainContent = document.getElementById("adminMainContent");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (isAuthed) {
    loginCard.classList.add("hidden");
    mainContent.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    loginCard.classList.remove("hidden");
    mainContent.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  }
}

document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const u = document.getElementById("adminUser").value.trim();
  const p = document.getElementById("adminPass").value;
  const enteredHash = await sha256(p);
  const storedHash = localStorage.getItem("rose_admin_hash") || DEFAULT_ADMIN_HASH;

  if (u === "admin" && enteredHash === storedHash) {
    sessionStorage.setItem("rose_admin_auth", "true");
    e.target.reset();
    checkAdminAuth();
    showToast("خوش آمدید 👩‍🎨✨");
  } else {
    showToast("نام کاربری یا رمز عبور اشتباه است ❌");
  }
});

const changeAdminPassBtn = document.getElementById("changeAdminPassBtn");
if (changeAdminPassBtn) {
  changeAdminPassBtn.addEventListener("click", async () => {
    const newPass = document.getElementById("newAdminPass").value;
    if (!newPass || newPass.length < 4) {
      showToast("رمز جدید باید حداقل ۴ کاراکتر باشد 🌸");
      return;
    }
    const newHash = await sha256(newPass);
    localStorage.setItem("rose_admin_hash", newHash);
    document.getElementById("newAdminPass").value = "";
    showToast("رمز عبور ادمین با موفقیت تغییر یافت 🔐✅");
  });
}

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("rose_admin_auth");
  checkAdminAuth();
  showToast("از پنل ادمین خارج شدید");
});

checkAdminAuth();
renderAllOptions();

/* ---------- Discount Codes Management ---------- */
function renderDiscounts() {
  const container = document.getElementById("manageDiscountsList");
  if (!container) return;
  container.innerHTML = "";
  (appState.discounts || []).forEach((d) => {
    const chip = document.createElement("span");
    chip.className = "manage-slot-chip";
    chip.innerHTML = `${d.code} (${d.percent}٪) <button type="button" aria-label="حذف">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      appState.discounts = appState.discounts.filter((x) => x.code !== d.code);
      saveState();
      renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
      showToast("کد تخفیف حذف شد 🗑️");
    });
    container.appendChild(chip);
  });
}

const addDiscountBtn = document.getElementById("addDiscountBtn");
if (addDiscountBtn) {
  addDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("newDiscountCode").value.trim();
    const percent = Number(document.getElementById("newDiscountPercent").value || 0);
    if (!code || percent <= 0 || percent > 100) {
      showToast("کد تخفیف و درصد معتبر (۱ تا ۱۰۰) وارد کنید 🌸");
      return;
    }
    if (!appState.discounts) appState.discounts = [];
    appState.discounts.push({ code, percent });
    saveState();
    document.getElementById("newDiscountCode").value = "";
    document.getElementById("newDiscountPercent").value = "";
    renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
    showToast(`کد تخفیف «${code}» (${percent}٪) اضافه شد ✅`);
  });
}

renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
      showToast("ویرایش انجام شد ✅");
    });

    chip.querySelector("button").addEventListener("click", () => {
      const idx = items.findIndex((x) => x.id === item.id);
      if (idx > -1) items.splice(idx, 1);
      saveState();
      /* ---------- Admin Auth Gate (SHA-256 Hashed) ---------- */
const DEFAULT_ADMIN_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function checkAdminAuth() {
  const isAuthed = sessionStorage.getItem("rose_admin_auth") === "true";
  const loginCard = document.getElementById("adminLoginCard");
  const mainContent = document.getElementById("adminMainContent");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (isAuthed) {
    loginCard.classList.add("hidden");
    mainContent.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    loginCard.classList.remove("hidden");
    mainContent.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  }
}

document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const u = document.getElementById("adminUser").value.trim();
  const p = document.getElementById("adminPass").value;
  const enteredHash = await sha256(p);
  const storedHash = localStorage.getItem("rose_admin_hash") || DEFAULT_ADMIN_HASH;

  if (u === "admin" && enteredHash === storedHash) {
    sessionStorage.setItem("rose_admin_auth", "true");
    e.target.reset();
    checkAdminAuth();
    showToast("خوش آمدید 👩‍🎨✨");
  } else {
    showToast("نام کاربری یا رمز عبور اشتباه است ❌");
  }
});

const changeAdminPassBtn = document.getElementById("changeAdminPassBtn");
if (changeAdminPassBtn) {
  changeAdminPassBtn.addEventListener("click", async () => {
    const newPass = document.getElementById("newAdminPass").value;
    if (!newPass || newPass.length < 4) {
      showToast("رمز جدید باید حداقل ۴ کاراکتر باشد 🌸");
      return;
    }
    const newHash = await sha256(newPass);
    localStorage.setItem("rose_admin_hash", newHash);
    document.getElementById("newAdminPass").value = "";
    showToast("رمز عبور ادمین با موفقیت تغییر یافت 🔐✅");
  });
}

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("rose_admin_auth");
  checkAdminAuth();
  showToast("از پنل ادمین خارج شدید");
});

checkAdminAuth();
renderAllOptions();

/* ---------- Discount Codes Management ---------- */
function renderDiscounts() {
  const container = document.getElementById("manageDiscountsList");
  if (!container) return;
  container.innerHTML = "";
  (appState.discounts || []).forEach((d) => {
    const chip = document.createElement("span");
    chip.className = "manage-slot-chip";
    chip.innerHTML = `${d.code} (${d.percent}٪) <button type="button" aria-label="حذف">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      appState.discounts = appState.discounts.filter((x) => x.code !== d.code);
      saveState();
      renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
      showToast("کد تخفیف حذف شد 🗑️");
    });
    container.appendChild(chip);
  });
}

const addDiscountBtn = document.getElementById("addDiscountBtn");
if (addDiscountBtn) {
  addDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("newDiscountCode").value.trim();
    const percent = Number(document.getElementById("newDiscountPercent").value || 0);
    if (!code || percent <= 0 || percent > 100) {
      showToast("کد تخفیف و درصد معتبر (۱ تا ۱۰۰) وارد کنید 🌸");
      return;
    }
    if (!appState.discounts) appState.discounts = [];
    appState.discounts.push({ code, percent });
    saveState();
    document.getElementById("newDiscountCode").value = "";
    document.getElementById("newDiscountPercent").value = "";
    renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
    showToast(`کد تخفیف «${code}» (${percent}٪) اضافه شد ✅`);
  });
}

renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
      showToast("حذف شد 🗑️");
    });

    container.appendChild(chip);
  });
}

function renderAllOptions() {
  renderOptionChips("manageHandServicesList", appState.handServices);
  renderOptionChips("manageFootServicesList", appState.footServices);
  renderOptionChips("manageColorsList", appState.colors, true);
  renderOptionChips("manageStylesList", appState.styles);
  renderOptionChips("manageShapesList", appState.shapes);
  renderOptionChips("manageLengthsList", appState.lengths);
}

function bindSimpleAdd(btnId, nameId, priceId, listKey, extra = {}) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener("click", () => {
    const name = document.getElementById(nameId).value.trim();
    const price = Number(document.getElementById(priceId).value || 0);
    if (!name) return;
    if (!appState[listKey]) appState[listKey] = [];
    const newItem = { id: `${listKey}-${Date.now()}`, name, price, ...extra };
    if (listKey === "colors") newItem.hex = document.getElementById("newColorHex").value;
    appState[listKey].push(newItem);
    saveState();
    document.getElementById(nameId).value = "";
    document.getElementById(priceId).value = "";
    /* ---------- Admin Auth Gate (SHA-256 Hashed) ---------- */
const DEFAULT_ADMIN_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function checkAdminAuth() {
  const isAuthed = sessionStorage.getItem("rose_admin_auth") === "true";
  const loginCard = document.getElementById("adminLoginCard");
  const mainContent = document.getElementById("adminMainContent");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (isAuthed) {
    loginCard.classList.add("hidden");
    mainContent.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    loginCard.classList.remove("hidden");
    mainContent.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  }
}

document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const u = document.getElementById("adminUser").value.trim();
  const p = document.getElementById("adminPass").value;
  const enteredHash = await sha256(p);
  const storedHash = localStorage.getItem("rose_admin_hash") || DEFAULT_ADMIN_HASH;

  if (u === "admin" && enteredHash === storedHash) {
    sessionStorage.setItem("rose_admin_auth", "true");
    e.target.reset();
    checkAdminAuth();
    showToast("خوش آمدید 👩‍🎨✨");
  } else {
    showToast("نام کاربری یا رمز عبور اشتباه است ❌");
  }
});

const changeAdminPassBtn = document.getElementById("changeAdminPassBtn");
if (changeAdminPassBtn) {
  changeAdminPassBtn.addEventListener("click", async () => {
    const newPass = document.getElementById("newAdminPass").value;
    if (!newPass || newPass.length < 4) {
      showToast("رمز جدید باید حداقل ۴ کاراکتر باشد 🌸");
      return;
    }
    const newHash = await sha256(newPass);
    localStorage.setItem("rose_admin_hash", newHash);
    document.getElementById("newAdminPass").value = "";
    showToast("رمز عبور ادمین با موفقیت تغییر یافت 🔐✅");
  });
}

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("rose_admin_auth");
  checkAdminAuth();
  showToast("از پنل ادمین خارج شدید");
});

checkAdminAuth();
renderAllOptions();

/* ---------- Discount Codes Management ---------- */
function renderDiscounts() {
  const container = document.getElementById("manageDiscountsList");
  if (!container) return;
  container.innerHTML = "";
  (appState.discounts || []).forEach((d) => {
    const chip = document.createElement("span");
    chip.className = "manage-slot-chip";
    chip.innerHTML = `${d.code} (${d.percent}٪) <button type="button" aria-label="حذف">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      appState.discounts = appState.discounts.filter((x) => x.code !== d.code);
      saveState();
      renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
      showToast("کد تخفیف حذف شد 🗑️");
    });
    container.appendChild(chip);
  });
}

const addDiscountBtn = document.getElementById("addDiscountBtn");
if (addDiscountBtn) {
  addDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("newDiscountCode").value.trim();
    const percent = Number(document.getElementById("newDiscountPercent").value || 0);
    if (!code || percent <= 0 || percent > 100) {
      showToast("کد تخفیف و درصد معتبر (۱ تا ۱۰۰) وارد کنید 🌸");
      return;
    }
    if (!appState.discounts) appState.discounts = [];
    appState.discounts.push({ code, percent });
    saveState();
    document.getElementById("newDiscountCode").value = "";
    document.getElementById("newDiscountPercent").value = "";
    renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
    showToast(`کد تخفیف «${code}» (${percent}٪) اضافه شد ✅`);
  });
}

renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
    showToast(`«${name}» اضافه شد ✨`);
  });
}

bindSimpleAdd("addHandServiceBtn", "newHandServiceName", "newHandServicePrice", "handServices");
bindSimpleAdd("addFootServiceBtn", "newFootServiceName", "newFootServicePrice", "footServices");
bindSimpleAdd("addColorBtn", "newColorName", "newColorPrice", "colors");
bindSimpleAdd("addStyleBtn", "newStyleName", "newStylePrice", "styles");
bindSimpleAdd("addShapeBtn", "newShapeName", "newShapePrice", "shapes", { scaleX: 1, scaleY: 1 });
bindSimpleAdd("addLengthBtn", "newLengthName", "newLengthPrice", "lengths", { scaleL: 1 });

/* ---------- Admin Auth Gate (SHA-256 Hashed) ---------- */
const DEFAULT_ADMIN_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function checkAdminAuth() {
  const isAuthed = sessionStorage.getItem("rose_admin_auth") === "true";
  const loginCard = document.getElementById("adminLoginCard");
  const mainContent = document.getElementById("adminMainContent");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (isAuthed) {
    loginCard.classList.add("hidden");
    mainContent.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    loginCard.classList.remove("hidden");
    mainContent.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  }
}

document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const u = document.getElementById("adminUser").value.trim();
  const p = document.getElementById("adminPass").value;
  const enteredHash = await sha256(p);
  const storedHash = localStorage.getItem("rose_admin_hash") || DEFAULT_ADMIN_HASH;

  if (u === "admin" && enteredHash === storedHash) {
    sessionStorage.setItem("rose_admin_auth", "true");
    e.target.reset();
    checkAdminAuth();
    showToast("خوش آمدید 👩‍🎨✨");
  } else {
    showToast("نام کاربری یا رمز عبور اشتباه است ❌");
  }
});

const changeAdminPassBtn = document.getElementById("changeAdminPassBtn");
if (changeAdminPassBtn) {
  changeAdminPassBtn.addEventListener("click", async () => {
    const newPass = document.getElementById("newAdminPass").value;
    if (!newPass || newPass.length < 4) {
      showToast("رمز جدید باید حداقل ۴ کاراکتر باشد 🌸");
      return;
    }
    const newHash = await sha256(newPass);
    localStorage.setItem("rose_admin_hash", newHash);
    document.getElementById("newAdminPass").value = "";
    showToast("رمز عبور ادمین با موفقیت تغییر یافت 🔐✅");
  });
}

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("rose_admin_auth");
  checkAdminAuth();
  showToast("از پنل ادمین خارج شدید");
});

checkAdminAuth();
renderAllOptions();

/* ---------- Discount Codes Management ---------- */
function renderDiscounts() {
  const container = document.getElementById("manageDiscountsList");
  if (!container) return;
  container.innerHTML = "";
  (appState.discounts || []).forEach((d) => {
    const chip = document.createElement("span");
    chip.className = "manage-slot-chip";
    chip.innerHTML = `${d.code} (${d.percent}٪) <button type="button" aria-label="حذف">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      appState.discounts = appState.discounts.filter((x) => x.code !== d.code);
      saveState();
      renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
      showToast("کد تخفیف حذف شد 🗑️");
    });
    container.appendChild(chip);
  });
}

const addDiscountBtn = document.getElementById("addDiscountBtn");
if (addDiscountBtn) {
  addDiscountBtn.addEventListener("click", () => {
    const code = document.getElementById("newDiscountCode").value.trim();
    const percent = Number(document.getElementById("newDiscountPercent").value || 0);
    if (!code || percent <= 0 || percent > 100) {
      showToast("کد تخفیف و درصد معتبر (۱ تا ۱۰۰) وارد کنید 🌸");
      return;
    }
    if (!appState.discounts) appState.discounts = [];
    appState.discounts.push({ code, percent });
    saveState();
    document.getElementById("newDiscountCode").value = "";
    document.getElementById("newDiscountPercent").value = "";
    renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
    showToast(`کد تخفیف «${code}» (${percent}٪) اضافه شد ✅`);
  });
}

renderDiscounts();

/* ---------- Artist Profile Management ---------- */
function loadArtistProfileForm() {
  const p = appState.artistProfile || {};
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
  };
  setVal("profEditName", p.name);
  setVal("profEditPhone", p.phone);
  setVal("profEditInsta", p.instagram);
  setVal("profEditTele", p.telegram);
  setVal("profEditBio", p.bio);
  setVal("profEditAddress", p.address);
}

const artistProfileForm = document.getElementById("artistProfileForm");
if (artistProfileForm) {
  loadArtistProfileForm();
  artistProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("profEditAvatar");
    const file = fileInput && fileInput.files[0];

    const saveProf = (avatarData) => {
      const prevAvatar = (appState.artistProfile && appState.artistProfile.avatar) || "";
      appState.artistProfile = {
        name: document.getElementById("profEditName").value.trim(),
        phone: document.getElementById("profEditPhone").value.trim(),
        instagram: document.getElementById("profEditInsta").value.trim(),
        telegram: document.getElementById("profEditTele").value.trim(),
        bio: document.getElementById("profEditBio").value.trim(),
        address: document.getElementById("profEditAddress").value.trim(),
        avatar: avatarData || prevAvatar,
      };
      saveState();
      showToast("پروفایل ناخن‌کار ذخیره شد ✅");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveProf(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveProf("");
    }
  });
}
