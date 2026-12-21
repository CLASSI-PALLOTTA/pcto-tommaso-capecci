// Applica il tema prima che la pagina venga disegnata, così non c'è il lampo di colore.
// Vale la scelta salvata; se non c'è, quella del sistema operativo.
(function () {
  let tema = null;
  try {
    tema = localStorage.getItem("tema");
  } catch (errore) {
    // il browser non permette di salvare: si usa il tema del sistema
  }
  if (!tema) {
    tema = window.matchMedia("(prefers-color-scheme: light)").matches ? "chiaro" : "scuro";
  }
  document.documentElement.dataset.tema = tema;
  document.documentElement.classList.add("js");
})();
