
const track = document.querySelector(".gallery-track");
const images = document.querySelectorAll(".gallery-track img");

function updateActiveImage() {
  const center = track.scrollLeft + track.offsetWidth / 2;

  images.forEach(img => {
    const imgCenter = img.offsetLeft + img.offsetWidth / 2;
    img.classList.toggle(
      "active",
      Math.abs(center - imgCenter) < img.offsetWidth / 2
    );
  });
}

track.addEventListener("scroll", updateActiveImage);
updateActiveImage();

/* Drag to scroll (desktop) */
let isDown = false, startX, scrollLeft;

track.addEventListener("mousedown", e => {
  isDown = true;
  startX = e.pageX - track.offsetLeft;
  scrollLeft = track.scrollLeft;
});

window.addEventListener("mouseup", () => isDown = false);
window.addEventListener("mousemove", e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - track.offsetLeft;
  track.scrollLeft = scrollLeft - (x - startX);
});

/* Modal */
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");

images.forEach(img => {
  img.addEventListener("click", () => {
    modal.classList.add("show");
    modalImg.src = img.src;
  });
});

document.querySelector(".close").onclick = () =>
  modal.classList.remove("show");
