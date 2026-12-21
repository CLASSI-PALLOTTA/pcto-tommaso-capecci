// Comportamenti comuni a tutte le pagine:
// menu su schermi piccoli, comparsa delle sezioni allo scorrimento e anno nel piè di pagina.

const pulsanteMenu = document.querySelector(".menu-pulsante");
const menu = document.querySelector(".menu");

pulsanteMenu.addEventListener("click", () => {
  const aperto = menu.classList.toggle("aperto");
  pulsanteMenu.setAttribute("aria-expanded", aperto);
  pulsanteMenu.textContent = aperto ? "Chiudi" : "Menu";
});

// Gli elementi con la classe "rivela" compaiono quando entrano nello schermo
const movimentoRidotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function osservaElementi() {
  const elementi = document.querySelectorAll(".rivela:not(.visibile)");

  if (movimentoRidotto || !("IntersectionObserver" in window)) {
    elementi.forEach((elemento) => elemento.classList.add("visibile"));
    return;
  }

  const osservatore = new IntersectionObserver((voci) => {
    voci.forEach((voce) => {
      if (voce.isIntersecting) {
        voce.target.classList.add("visibile");
        osservatore.unobserve(voce.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  elementi.forEach((elemento) => osservatore.observe(elemento));
}

// Le pagine che creano contenuti con JavaScript li hanno già pronti a questo punto
window.addEventListener("DOMContentLoaded", osservaElementi);

document.querySelectorAll(".anno-corrente").forEach((elemento) => {
  elemento.textContent = new Date().getFullYear();
});

// Pulsante per passare dal tema scuro a quello chiaro e viceversa
document.querySelector(".tema-pulsante").addEventListener("click", () => {
  const nuovoTema = document.documentElement.dataset.tema === "chiaro" ? "scuro" : "chiaro";
  document.documentElement.dataset.tema = nuovoTema;
  try {
    localStorage.setItem("tema", nuovoTema);
  } catch (errore) {
    // se non si può salvare, il tema vale solo per questa pagina
  }
});
