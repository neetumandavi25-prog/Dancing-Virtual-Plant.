const plant = document.getElementById("plant");
const plantWrapper = document.getElementById("plantWrapper");
const waterBtn = document.getElementById("waterBtn");
const playBtn = document.getElementById("playBtn");
const music = document.getElementById("music");
const statusText = document.getElementById("status");

let growth = 1;
let musicLoaded = false;

// Load flag
music.addEventListener("canplaythrough", () => { musicLoaded = true; });

// Sync dance state with music
music.addEventListener("play", startDance);
music.addEventListener("pause", stopDance);
music.addEventListener("ended", stopDance);

function startDance() {
  plant.classList.add("dancing");
  plantWrapper.classList.add("happy");
  playBtn.textContent = "⏸ Pause Music";
}

function stopDance() {
  plant.classList.remove("dancing");
  plantWrapper.classList.remove("happy");
  playBtn.textContent = "▶ Play Music";
}

waterBtn.addEventListener("click", () => {
  growth = Math.min(growth + 0.06, 1.5);
  plantWrapper.style.transform = `scale(${growth.toFixed(2)})`;
  plantWrapper.classList.add("growing");
  triggerSparkle();

  plant.classList.add("dancing");
  setTimeout(() => {
    plantWrapper.classList.remove("growing");
    if (music.paused) stopDance();
  }, 1800);
  statusText.textContent = "So refreshing! The plant loved that.";
});

playBtn.addEventListener("click", () => {
  if (!musicLoaded) music.load();
  if (music.paused) {
    music.play().catch(() => {
      statusText.textContent = "Click again to allow music (browser blocked).";
    });
  } else {
    music.pause();
  }
});

function triggerSparkle() {
  const sparkle = document.querySelector(".sparkle");
  sparkle.style.animation = "none";
  void sparkle.offsetWidth; // reset
  sparkle.style.animation = "pulse 0.9s ease";
}

statusText.textContent = "Ready to grow and dance.";
