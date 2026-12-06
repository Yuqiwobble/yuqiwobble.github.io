const gallery = Array.from(document.querySelectorAll("[data-photo]"));
const dialogue = document.querySelector(".photo-dialog");
const image = dialogue.querySelector("img");
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + gallery.length) % gallery.length;
  const link = gallery[currentPhoto];
  image.alt = link.getAttribute("aria-label");
  image.src = link.href;
}

if (typeof dialogue.showModal === "function") {
  gallery.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      showPhoto(index);
      dialogue.showModal();
    });
  });

  dialogue.querySelector("[data-previous]").addEventListener("click", () => showPhoto(currentPhoto - 1));
  dialogue.querySelector("[data-next]").addEventListener("click", () => showPhoto(currentPhoto + 1));
  dialogue.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
    if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
  });
}
