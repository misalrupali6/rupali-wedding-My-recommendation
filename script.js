const openBtn = document.getElementById("openBtn");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");
const musicBtn = document.getElementById("musicBtn");

openBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  invitation.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "Ⅱ Pause music";
    } catch {
      musicBtn.textContent = "Add music/wedding-music.mp3";
    }
  } else {
    music.pause();
    musicBtn.textContent = "♫ Play music";
  }
});
