/* ==========================================================================
   Indu & Jayakumar — Wedding Invitation Scripts
   ========================================================================== */

// Music Section Configuration (in seconds)
const MUSIC_CLIP = {
  startTime: 45,
  endTime: 75,
};

let isPlaying = false;

// DOM Elements
const audioEl = document.getElementById("wedding-audio");
const gatefoldOverlay = document.getElementById("gatefold-overlay");
const openSealBtn = document.getElementById("open-seal-btn");
const replayOpenBtn = document.getElementById("replay-open-btn");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const musicStatusText = document.getElementById("music-status-text");

/* --------------------------------------------------------------------------
   Falling Blush Petals
   -------------------------------------------------------------------------- */
function initPetals() {
  const container = document.getElementById("petals-container");
  if (!container) return;

  const petalCount = 16;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${9 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 10}s`;
    const scale = 0.7 + Math.random() * 0.6;
    petal.style.transform = `scale(${scale})`;
    container.appendChild(petal);
  }
}

function spawnBurstPetals() {
  const container = document.getElementById("petals-container");
  if (!container) return;

  for (let i = 0; i < 14; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${20 + Math.random() * 60}%`;
    petal.style.animationDuration = `${4.5 + Math.random() * 3.5}s`;
    petal.style.animationDelay = `${Math.random() * 0.45}s`;
    const scale = 0.8 + Math.random() * 0.7;
    petal.style.transform = `scale(${scale})`;
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 9000);
  }
}

/* --------------------------------------------------------------------------
   Scroll Reveal
   -------------------------------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("visible", entry.isIntersecting);
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Countdown Timer (Dec 28, 2026 at 12:06 PM IST)
   -------------------------------------------------------------------------- */
function initCountdown() {
  const targetTime = new Date("2026-12-28T12:06:00+05:30").getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  function update() {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   Calendar (.ics) Download for Wedding & Reception
   -------------------------------------------------------------------------- */
function initCalendarDownload() {
  const btn = document.getElementById("download-ics-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Indu & Jayakumar Wedding//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "SUMMARY:Wedding of Indu & Jayakumar (Muhoortham)",
      "DTSTART;TZID=Asia/Kolkata:20261228T120600",
      "DTEND;TZID=Asia/Kolkata:20261228T124500",
      "LOCATION:Shree Cheerumba Bhagavathi Kalyana Mantapam, Narayanamangalam, Naikap",
      "DESCRIPTION:Wedding Muhoortham of Indu & Jayakumar. Ph: 7293593302",
      "END:VEVENT",
      "BEGIN:VEVENT",
      "SUMMARY:Wedding Reception of Indu & Jayakumar",
      "DTSTART;TZID=Asia/Kolkata:20261228T190000",
      "DTEND;TZID=Asia/Kolkata:20261228T220000",
      "LOCATION:Sarovaram Auditorium, Chowki",
      "DESCRIPTION:Wedding Reception of Indu & Jayakumar.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Indu-Jayakumar-Wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

/* --------------------------------------------------------------------------
   Music Section Player (Play / Pause)
   -------------------------------------------------------------------------- */
function updateMusicUI() {
  if (isPlaying) {
    musicToggleBtn.classList.add("playing");
    musicToggleBtn.setAttribute("aria-pressed", "true");
    musicStatusText.textContent = "Pause Music";
  } else {
    musicToggleBtn.classList.remove("playing");
    musicToggleBtn.setAttribute("aria-pressed", "false");
    musicStatusText.textContent = "Play Music";
  }
}

async function playSection() {
  if (
    audioEl.currentTime < MUSIC_CLIP.startTime ||
    audioEl.currentTime >= MUSIC_CLIP.endTime
  ) {
    audioEl.currentTime = MUSIC_CLIP.startTime;
  }
  audioEl.volume = 0.85;
  try {
    await audioEl.play();
    isPlaying = true;
  } catch {
    isPlaying = false;
  }
  updateMusicUI();
}

function pauseMusic() {
  audioEl.pause();
  isPlaying = false;
  updateMusicUI();
}

function initMusicPlayer() {
  if (!audioEl) return;

  audioEl.addEventListener("timeupdate", () => {
    const { startTime, endTime } = MUSIC_CLIP;
    const t = audioEl.currentTime;

    if (t >= endTime) {
      audioEl.currentTime = startTime;
      return;
    }

    const fadeWindow = Math.min(1.5, (endTime - startTime) / 3);
    if (t < startTime + fadeWindow) {
      const ratio = Math.max(0.05, (t - startTime) / fadeWindow);
      audioEl.volume = Math.min(0.85, ratio * 0.85);
    } else if (t > endTime - fadeWindow) {
      const ratio = Math.max(0.05, (endTime - t) / fadeWindow);
      audioEl.volume = Math.min(0.85, ratio * 0.85);
    } else {
      audioEl.volume = 0.85;
    }
  });

  musicToggleBtn.addEventListener("click", () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playSection();
    }
  });

  if (openSealBtn && gatefoldOverlay) {
    openSealBtn.addEventListener("click", () => {
      const rootEl = document.documentElement;
      const reqFullscreen =
        rootEl.requestFullscreen ||
        rootEl.webkitRequestFullscreen ||
        rootEl.msRequestFullscreen;
      if (reqFullscreen && !document.fullscreenElement) {
        Promise.resolve(reqFullscreen.call(rootEl)).catch(() => {});
      }

      window.scrollTo({ top: 0, behavior: "instant" });
      gatefoldOverlay.classList.add("is-open");
      document.body.classList.add("invitation-opened");
      document.querySelectorAll(".hero-section .reveal").forEach((el) => el.classList.add("visible"));
      spawnBurstPetals();
      playSection();
    });
  }

  if (replayOpenBtn && gatefoldOverlay) {
    replayOpenBtn.addEventListener("click", () => {
      document.body.classList.remove("invitation-opened");
      gatefoldOverlay.classList.remove("is-open");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------------------------------
   Initialize
   -------------------------------------------------------------------------- */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

document.addEventListener("DOMContentLoaded", () => {
  window.scrollTo(0, 0);
  initPetals();
  initReveal();
  initCountdown();
  initCalendarDownload();
  initMusicPlayer();
});
