const video = document.getElementById("video");
const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const time = document.getElementById("time");
const controls = document.getElementById("controls");
const fullscreen = document.getElementById("fullscreen");
const container = document.getElementById("playerContainer");

// Play / Pause
playPause.onclick = () => {
  if (video.paused) {
    video.play();
    playPause.textContent = "❚❚";
  } else {
    video.pause();
    playPause.textContent = "▶";
  }
};

// Update progress
video.addEventListener("timeupdate", () => {
  progress.value = (video.currentTime / video.duration) * 100 || 0;

  const current = formatTime(video.currentTime);
  const total = formatTime(video.duration);
  time.textContent = `${current} / ${total}`;
});

// Seek
progress.addEventListener("input", () => {
  video.currentTime = (progress.value / 100) * video.duration;
});

// Show / hide controls (YouTube style)
let controlsTimeout;
container.addEventListener("click", () => {
  controls.style.opacity = 1;
  clearTimeout(controlsTimeout);
  controlsTimeout = setTimeout(() => {
    controls.style.opacity = 0;
  }, 3000);
});

// Fullscreen
fullscreen.onclick = () => {
  if (!document.fullscreenElement) {
    container.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
};

// Double tap seek (mobile)
let lastTap = 0;
video.addEventListener("touchend", e => {
  const now = Date.now();
  const tapLength = now - lastTap;

  if (tapLength < 300 && tapLength > 0) {
    const x = e.changedTouches[0].clientX;
    const width = window.innerWidth;

    if (x < width / 2) {
      video.currentTime -= 10; // back
    } else {
      video.currentTime += 10; // forward
    }
  }
  lastTap = now;
});

function formatTime(sec) {
  if (!sec) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}