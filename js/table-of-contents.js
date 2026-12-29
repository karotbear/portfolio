// Case study contents: mark the section being read.
const toc = [...document.querySelectorAll(".toc a")];
if (toc.length) {
  const heads = toc.map((a) => document.getElementById(a.hash.slice(1)));
  const mark = () => {
    let i = 0;
    heads.forEach((h, n) => {
      if (h.getBoundingClientRect().top < innerHeight * 0.35) i = n;
    });
    toc.forEach((a, n) =>
      n === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
    );
  };
  addEventListener("scroll", mark, { passive: true });
  mark();
}
