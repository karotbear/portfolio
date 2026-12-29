// Click an image to enlarge it.
const zoom = document.getElementById("zoom");
if (zoom) {
  const big = zoom.querySelector("img");
  document.querySelectorAll("button.shot").forEach((b) =>
    b.addEventListener("click", () => {
      const img = b.querySelector("img");
      big.src = img.src;
      big.alt = img.alt;
      zoom.showModal();
    }),
  );
  zoom.addEventListener("click", (e) => {
    if (e.target !== big) zoom.close();
  });
}
