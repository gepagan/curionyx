/* Curionyx Sound Room — Custom Dark HTML5 Audio Player
 *
 * To add your own tracks:
 * 1. Drop .mp3 files into curionyx-site/audio/
 * 2. Update the file, title, mood, and duration entries in TRACKS below.
 */
(function () {
  "use strict";

  const TRACKS = [
    {
      title: "Nocturne for an Open Window",
      mood: "Quiet rain, low felt piano, slow breath",
      duration: "04:18",
      file: "../audio/nocturne-for-an-open-window.mp3"
    },
    {
      title: "Brass and Rain on Slate",
      mood: "Warm tape drift, muted harmonic drone",
      duration: "05:42",
      file: "../audio/brass-and-rain-on-slate.mp3"
    },
    {
      title: "Threshold in Minor Thirds",
      mood: "Sparse cello resonance for late reading",
      duration: "03:54",
      file: "../audio/threshold-in-minor-thirds.mp3"
    }
  ];

  const audio = document.getElementById("curionyx-audio");
  const titleEl = document.getElementById("player-title");
  const moodEl = document.getElementById("player-mood");
  const statusEl = document.getElementById("player-status");
  const playBtn = document.getElementById("btn-play");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const muteBtn = document.getElementById("btn-mute");
  const seekInput = document.getElementById("player-seek");
  const volumeInput = document.getElementById("player-volume");
  const currentTimeEl = document.getElementById("time-current");
  const totalTimeEl = document.getElementById("time-total");
  const trackListEl = document.getElementById("track-list");

  if (!audio || !trackListEl) return;

  let activeIndex = 0;
  let isSeeking = false;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function renderTrackList() {
    trackListEl.innerHTML = "";
    TRACKS.forEach((track, idx) => {
      const li = document.createElement("li");
      li.className = "track-item" + (idx === activeIndex ? " is-active" : "");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "track-select";
      btn.setAttribute("aria-current", idx === activeIndex ? "true" : "false");

      const titleSpan = document.createElement("span");
      titleSpan.className = "track-title";
      titleSpan.textContent = track.title;

      const moodSpan = document.createElement("span");
      moodSpan.className = "track-mood";
      moodSpan.textContent = track.mood;

      const durSpan = document.createElement("span");
      durSpan.className = "track-duration tabular";
      durSpan.textContent = track.duration;

      btn.append(titleSpan, moodSpan, durSpan);
      btn.addEventListener("click", () => {
        loadTrack(idx, true);
      });

      li.appendChild(btn);
      trackListEl.appendChild(li);
    });
  }

  function updateActiveRow() {
    const items = trackListEl.querySelectorAll(".track-item");
    items.forEach((item, idx) => {
      const active = idx === activeIndex;
      item.classList.toggle("is-active", active);
      const btn = item.querySelector(".track-select");
      if (btn) btn.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function loadTrack(index, autoplay) {
    activeIndex = (index + TRACKS.length) % TRACKS.length;
    const track = TRACKS[activeIndex];

    titleEl.textContent = track.title;
    moodEl.textContent = track.mood;
    currentTimeEl.textContent = "00:00";
    totalTimeEl.textContent = track.duration;
    seekInput.value = "0";
    statusEl.textContent = "";

    audio.src = track.file;
    audio.load();
    updateActiveRow();

    if (autoplay) {
      attemptPlay();
    } else {
      playBtn.textContent = "Play";
      playBtn.setAttribute("aria-label", "Play track");
    }
  }

  function attemptPlay() {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          playBtn.textContent = "Pause";
          playBtn.setAttribute("aria-label", "Pause track");
          statusEl.textContent = "Playing from local audio archive.";
        })
        .catch(() => {
          playBtn.textContent = "Play";
          playBtn.setAttribute("aria-label", "Play track");
          const filename = TRACKS[activeIndex].file.replace("../audio/", "");
          statusEl.textContent = `Audio file not found yet. Add ${filename} into curionyx-site/audio/ to listen.`;
        });
    }
  }

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      attemptPlay();
    } else {
      audio.pause();
      playBtn.textContent = "Play";
      playBtn.setAttribute("aria-label", "Play track");
      statusEl.textContent = "Paused.";
    }
  });

  prevBtn.addEventListener("click", () => loadTrack(activeIndex - 1, !audio.paused));
  nextBtn.addEventListener("click", () => loadTrack(activeIndex + 1, !audio.paused));

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
  });

  volumeInput.addEventListener("input", () => {
    audio.volume = Number(volumeInput.value);
    if (audio.volume > 0 && audio.muted) {
      audio.muted = false;
      muteBtn.textContent = "Mute";
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(audio.duration)) {
      totalTimeEl.textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (!isSeeking && Number.isFinite(audio.duration) && audio.duration > 0) {
      seekInput.value = String((audio.currentTime / audio.duration) * 100);
      currentTimeEl.textContent = formatTime(audio.currentTime);
    }
  });

  audio.addEventListener("ended", () => {
    loadTrack(activeIndex + 1, true);
  });

  audio.addEventListener("error", () => {
    playBtn.textContent = "Play";
    const filename = TRACKS[activeIndex].file.replace("../audio/", "");
    statusEl.textContent = `Waiting for local audio file: curionyx-site/audio/${filename}`;
  });

  seekInput.addEventListener("input", () => {
    isSeeking = true;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const target = (Number(seekInput.value) / 100) * audio.duration;
      currentTimeEl.textContent = formatTime(target);
    }
  });

  seekInput.addEventListener("change", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(seekInput.value) / 100) * audio.duration;
    }
    isSeeking = false;
  });

  renderTrackList();
  loadTrack(0, false);
})();
