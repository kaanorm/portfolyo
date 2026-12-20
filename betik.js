const dugme = document.getElementById("menuDugme");
const menu = document.getElementById("menu");
dugme.addEventListener("click", () => {
  const acik = menu.classList.toggle("acik");
  dugme.setAttribute("aria-expanded", acik);
  dugme.firstElementChild.className = acik ? "bx bx-x" : "bx bx-menu";
});
