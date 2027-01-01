// Closes the Projects menu with Escape. CSS opens it on hover and keyboard focus.
const menu = document.querySelector(".menu");

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (menu.querySelector("ul").contains(document.activeElement)) {
    menu.querySelector("a").focus();
  }
  menu.classList.add("closed");
});

// Lets the menu open again once the pointer or focus has left it.
menu.addEventListener("mouseleave", () => menu.classList.remove("closed"));
menu.addEventListener("focusout", (e) => {
  if (!menu.contains(e.relatedTarget)) menu.classList.remove("closed");
});
