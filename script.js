document.addEventListener('DOMContentLoaded', () => {
    const demoBtn = document.getElementById('demo-btn');

    if (demoBtn) {
        demoBtn.addEventListener('click', () => {
            alert("kaiser system online:anime energy!");
        });
    }
});

console.log("KAISER Hub Loaded: No Errors Detected.");
function toggleMusic() {
  const music = document.getElementById("bgmusic");

  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
function toggleMusic() {
  const music = document.getElementById("bgmusic");

  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}