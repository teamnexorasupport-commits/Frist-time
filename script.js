// For My Trishu — Interactive Romantic Animations & Video Controls

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------
     1. Floating Hearts Animation
     ------------------------------------------------ */
  const heartsContainer = document.getElementById("hearts-container");
  const heartSymbols = ["❤️", "💗", "💖", "💕", "🥹", "🌹"];

  function spawnHeart() {
    if (!heartsContainer) return;
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    const left = Math.random() * 100;
    const size = 14 + Math.random() * 18;
    const duration = 9 + Math.random() * 9;
    const drift = (Math.random() - 0.5) * 90;

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.setProperty("--drift", `${drift}px`);

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000 + 200);
  }

  // Gentle initial stream (not crowded)
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnHeart, i * 450);
  }
  setInterval(spawnHeart, 1300);

  /* ------------------------------------------------
     2. Video Player Controls (Play/Pause + Volume)
     ------------------------------------------------ */
  const video = document.getElementById("romanticVideo");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const playPauseIcon = document.getElementById("playPauseIcon");
  const playPauseLabel = document.getElementById("playPauseLabel");
  const muteBtn = document.getElementById("muteBtn");
  const muteIcon = document.getElementById("muteIcon");
  const volumeSlider = document.getElementById("volumeSlider");

  if (video) {
    // Ensure sound is enabled by default
    video.muted = false;
    video.volume = 1;

    function syncPlayUI() {
      if (video.paused) {
        playPauseIcon.textContent = "▶";
        playPauseLabel.textContent = "Play";
      } else {
        playPauseIcon.textContent = "⏸";
        playPauseLabel.textContent = "Pause";
      }
    }

    function syncVolumeUI() {
      if (video.muted || video.volume === 0) {
        muteIcon.textContent = "🔇";
      } else if (video.volume < 0.5) {
        muteIcon.textContent = "🔉";
      } else {
        muteIcon.textContent = "🔊";
      }
      volumeSlider.value = video.muted ? 0 : video.volume;
    }

    playPauseBtn.addEventListener("click", () => {
      if (video.paused) {
        video.muted = false;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncPlayUI();
    });

    video.addEventListener("play", syncPlayUI);
    video.addEventListener("pause", syncPlayUI);
    video.addEventListener("ended", syncPlayUI);

    muteBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted && video.volume === 0) {
        video.volume = 0.8;
      }
      syncVolumeUI();
    });

    volumeSlider.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      video.volume = val;
      video.muted = val === 0;
      syncVolumeUI();
    });

    video.addEventListener("volumechange", syncVolumeUI);

    syncPlayUI();
    syncVolumeUI();
  }

  /* ------------------------------------------------
     3. Scroll Reveal for Love Letter
     ------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((el) => observer.observe(el));
});
