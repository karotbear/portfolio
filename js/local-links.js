// Lets folder links work when pages are opened straight from disk.
if (location.protocol === "file:") {
  document.querySelectorAll("a[href]").forEach((a) => {
    const h = a.getAttribute("href");
    if (!/^(\w+:|#)/.test(h) && h.endsWith("/")) a.href = h + "index.html";
  });
}
