const audio = document.querySelector("#custom-audio-player");
const playBtn = document.querySelector("#play-btn");
const playImg = document.querySelector("#play-img");
const muteBtn = document.querySelector("#mute-btn");
const progress = document.querySelector("#progress");
const progressFill = document.querySelector("#progress-fill");

audio.removeAttribute("controls");

/*
  I removed the browser's default audio controls so the player could have a
  custom interface that matches the FocusFlow design. The JavaScript only adds
  the essential media functions: play and pause, mute and unmute, progress
  feedback, and progress seeking. I kept the code simple because the context is
  study music, so the interaction should be easy to understand and not visually
  busy. The progress bar gives useful feedback by showing how far the audio has
  played, and clicking the bar allows the user to move through the track directly.
*/

playBtn.addEventListener("click", function () {
  if (audio.paused) {
    audio.play();
    playImg.src = "https://img.icons8.com/ios-glyphs/30/pause--v1.png";
  } else {
    audio.pause();
    playImg.src = "https://img.icons8.com/ios-glyphs/30/play--v1.png";
  }
});

muteBtn.addEventListener("click", function () {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
});

audio.addEventListener("timeupdate", function () {
  const percent = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = percent + "%";
});

progress.addEventListener("click", function (event) {
  const percent = event.offsetX / progress.offsetWidth;
  audio.currentTime = percent * audio.duration;
});

/*
  The focus timer is my additional interactive feature. I chose it because study
  music is often used with timed work sessions, so the feature connects directly
  to the selected context rather than feeling decorative. When the user starts
  the timer, the countdown provides clear feedback and encourages them to stay in
  a focused state. The reset button gives control back to the user if they want
  to restart the session. AI assistance was used to help plan and simplify the
  structure of this code, but the final design decisions were based on the
  assignment context and the need for a calm, usable media player.
*/

const timerDisplay = document.querySelector("#timer-display");
const timerMessage = document.querySelector("#timer-message");
const startBtn = document.querySelector("#start-btn");
const resetBtn = document.querySelector("#reset-btn");

let timeLeft = 25 * 60;
let timer = null;

startBtn.addEventListener("click", function () {
  if (timer) return;

  timerMessage.textContent = "Focus session started.";

  timer = setInterval(function () {
    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
      minutes + ":" + seconds.toString().padStart(2, "0");

    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      timerMessage.textContent = "Session complete. Take a short break.";
    }
  }, 1000);
});

resetBtn.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  timeLeft = 25 * 60;
  timerDisplay.textContent = "25:00";
  timerMessage.textContent = "Start a calm study session.";
});