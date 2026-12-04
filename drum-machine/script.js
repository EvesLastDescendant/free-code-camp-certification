const display = document.getElementById("display");

function playPad(pad) {
  const audio = pad.querySelector("audio.clip");
  if (audio) {
    audio.currentTime = 0;
    const result = audio.play();
    if (result && typeof result.catch === "function") {
      result.catch(() => {});
    }
  }
  display.innerText = pad.dataset.sound;
}

document.querySelectorAll(".drum-pad").forEach((pad) => {
  pad.addEventListener("click", () => playPad(pad));
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio && audio.classList.contains("clip")) {
    playPad(audio.parentElement);
  }
});
