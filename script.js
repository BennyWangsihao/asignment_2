const video = document.querySelector("#custom-video-player");
const playPauseBtn = document.querySelector("#play-pause-btn");
const playPauseImg = document.querySelector("#play-pause-img");
const muteBtn = document.querySelector("#mute-btn");
const progressBar = document.querySelector("#progress-bar");
const progressBarFill = document.querySelector("#progress-bar-fill");

video.removeAttribute("controls");

/*
  I removed the default video controls so the player can use a custom interface.
  This keeps the design simple and consistent with the calm FocusFlow study theme.
*/

playPauseBtn.addEventListener("click", togglePlayPause);
muteBtn.addEventListener("click", toggleMute);
video.addEventListener("timeupdate", updateProgress);
progressBar.addEventListener("click", seekVideo);

function togglePlayPause() {
  if (video.paused) {
    video.play();
    playPauseImg.src = "https://img.icons8.com/ios-glyphs/30/pause--v1.png";
  } else {
    video.pause();
    playPauseImg.src = "https://img.icons8.com/ios-glyphs/30/play--v1.png";
  }
}

function toggleMute() {
  video.muted = !video.muted;

  if (video.muted) {
    muteBtn.textContent = "Unmute";
  } else {
    muteBtn.textContent = "Mute";
  }
}

function updateProgress() {
  const progress = (video.currentTime / video.duration) * 100;
  progressBarFill.style.width = progress + "%";
}

function seekVideo(event) {
  const barWidth = progressBar.offsetWidth;
  const clickPosition = event.offsetX;
  video.currentTime = (clickPosition / barWidth) * video.duration;
}

/*
  The focus timer is my additional interactive feature. It supports the study
  context by helping users work with calm music for a set focus session.
*/

const timerDisplay = document.querySelector("#timer-display");
const startTimerBtn = document.querySelector("#start-timer-btn");
const resetTimerBtn = document.querySelector("#reset-timer-btn");
const timerMessage = document.querySelector("#timer-message");

let timeLeft = 25 * 60;
let timer = null;

startTimerBtn.addEventListener("click", startTimer);
resetTimerBtn.addEventListener("click", resetTimer);

function startTimer() {
  if (timer !== null) return;

  timerMessage.textContent = "Focus session started.";

  timer = setInterval(function () {
    timeLeft--;

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
      minutes + ":" + seconds.toString().padStart(2, "0");

    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      timerMessage.textContent = "Session complete. Take a short break.";
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  timeLeft = 25 * 60;
  timerDisplay.textContent = "25:00";
  timerMessage.textContent = "Start a calm study session.";
}