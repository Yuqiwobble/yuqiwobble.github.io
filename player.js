const player = document.querySelector(".player");
const video = player.querySelector("video");
const title = player.querySelector("h2");
const errorMessage = player.querySelector(".player-error");
const download = errorMessage.querySelector("a");

if (typeof player.showModal === "function") {
  document.querySelectorAll("[data-video]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      title.textContent = link.dataset.title;
      errorMessage.hidden = true;
      download.href = link.href;
      video.src = link.href;
      player.showModal();
      video.play().catch(() => {
        // Browser playback policy can require pressing the native play button.
      });
    });
  });

  video.addEventListener("error", () => {
    if (player.open) errorMessage.hidden = false;
  });

  player.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
}
