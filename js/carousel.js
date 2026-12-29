// Image sequences: previous / next buttons.
document.querySelectorAll(".carousel").forEach((c) => {
  const track = c.querySelector(".track");
  const total = track.children.length;
  const bar = document.createElement("div");
  bar.className = "steps";
  bar.innerHTML =
    '<button type="button" class="btn">Previous<span class="visually-hidden"> image</span></button><button type="button" class="btn">Next<span class="visually-hidden"> image</span></button><span role="status"></span>';
  track.after(bar);
  const [prev, next, label] = bar.children;
  const at = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (n) =>
    track.scrollTo({
      left: track.children[(n + total) % total].offsetLeft - track.children[0].offsetLeft,
    });
  const show = () => {
    const text = `${at() + 1} of ${total}`;
    if (label.textContent !== text) label.textContent = text;
  };
  prev.onclick = () => go(at() - 1);
  next.onclick = () => go(at() + 1);
  track.addEventListener("scroll", show, { passive: true });
  show();
});
