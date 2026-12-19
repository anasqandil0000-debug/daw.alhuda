const STORAGE_KEY = "daw_alhuda_user_v1";

const PRAYERS = [
  { id: "fajr", name: "الفجر", points: 25 },
  { id: "dhuhr", name: "الظهر", points: 15 },
  { id: "asr", name: "العصر", points: 20 },
  { id: "maghrib", name: "المغرب", points: 15 },
  { id: "isha", name: "العشاء", points: 20 }
];

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { name: "", totalPoints: 0, history: {} };
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderGreeting(state) {
  const el = document.getElementById("greeting-text");
  if (!el) return;
  if (state.name) {
    el.textContent = `أهلاً ${state.name} ✨`;
  } else {
    el.textContent = "أهلاً بك في ضوء الهدى";
  }
}

function setupOnboarding(state) {
  const modal = document.getElementById("welcome-modal");
  const form = document.getElementById("welcome-form");
  const input = document.getElementById("user-name-input");
  const changeBtn = document.getElementById("change-name-btn");

  if (!modal || !form || !input) return;

  if (!state.name) {
    modal.classList.add("show");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const clean = input.value.trim();
    if (!clean) return;
    state.name = clean;
    saveState(state);
    renderGreeting(state);
    modal.classList.remove("show");
  });

  if (changeBtn) {
    changeBtn.addEventListener("click", () => {
      input.value = state.name || "";
      modal.classList.add("show");
    });
  }
}

function renderPrayerTracker(state) {
  const grid = document.getElementById("prayer-grid");
  const totalPointsEl = document.getElementById("total-points");
  const todayCountEl = document.getElementById("today-count");
  const totalPrayersEl = document.getElementById("total-prayers");

  if (!grid) return;

  const today = getTodayKey();
  if (!state.history[today]) state.history[today] = {};
  const todayLog = state.history[today];

  const todayDone = Object.values(todayLog).filter(Boolean).length;
  let allDone = 0;
  Object.values(state.history).forEach(day => {
    allDone += Object.values(day).filter(Boolean).length;
  });

  if (totalPointsEl) totalPointsEl.textContent = state.totalPoints;
  if (todayCountEl) todayCountEl.textContent = `${todayDone} / 5`;
  if (totalPrayersEl) totalPrayersEl.textContent = allDone;

  grid.innerHTML = "";
  PRAYERS.forEach(p => {
    const isDone = Boolean(todayLog[p.id]);
    const card = document.createElement("div");
    card.className = `prayer-card ${isDone ? "done" : ""}`;
    card.innerHTML = `
      <h3>${p.name}</h3>
      <span class="pts">+${p.points} نقطة</span>
      <button class="btn ${isDone ? "done-btn" : ""}" data-id="${p.id}">
        ${isDone ? "تمت الصلاة ✓" : "سجّل صلاتي"}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      if (todayLog[p.id]) {
        todayLog[p.id] = false;
        state.totalPoints = Math.max(0, state.totalPoints - p.points);
      } else {
        todayLog[p.id] = true;
        state.totalPoints += p.points;
      }
      saveState(state);
      renderPrayerTracker(state);
    });
    grid.appendChild(card);
  });
}

function renderCategoryList(categoryKey) {
  const container = document.getElementById("items-container");
  if (!container || !window.DAW_DATA) return;
  const items = window.DAW_DATA[categoryKey] || [];
  container.innerHTML = items.map(item => `
    <article class="card">
      <span class="tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.body}</p>
      <div class="source">${item.source}</div>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const state = loadState();
  renderGreeting(state);
  setupOnboarding(state);
  renderPrayerTracker(state);

  const pageCat = document.body.dataset.category;
  if (pageCat) renderCategoryList(pageCat);
});
