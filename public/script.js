document.documentElement.classList.add("js");

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

const filters = document.querySelector(".filters");
filters.hidden = false;
filters.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  for (const b of filters.children) b.setAttribute("aria-pressed", String(b === button));
  for (const card of document.querySelectorAll(".card")) {
    card.hidden = button.dataset.f !== "all" && card.dataset.cat !== button.dataset.f;
  }
});
