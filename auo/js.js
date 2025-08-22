// musik playerrrrrrrrrr
const player = document.querySelector(".musik audio");
const icon = document.querySelector(".musik img");
let isPlaying = true;

document.querySelector(".musik").addEventListener("click", () => {
  if (!isPlaying) {
    player.muted = false;
    player.play();
    icon.src = "assets/musik/musical-note.png";
  } else {
    player.muted = true;
    player.pause();
    icon.src = "assets/musik/mute.png";
  }
  isPlaying = !isPlaying;
});

// liat ajaaa
