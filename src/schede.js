// Crea le schede dei progetti nelle pagine Scuola e Formazione Scuola Lavoro.
// Ogni contenitore indica con data-sezione quali progetti mostrare.

function creaScheda(progetto) {
  const tecnologie = progetto.tag.map((tag) => `<li>${tag}</li>`).join("");

  // L'intera scheda è un unico collegamento
  return `
    <a class="scheda rivela" href="progetto.html?id=${progetto.id}">
      <span class="scheda-foto">
        <img src="${progetto.copertina}" alt="" loading="lazy">
      </span>
      <span class="scheda-testo">
        <span class="scheda-tipo">${progetto.tipo}</span>
        <strong>${progetto.titolo}</strong>
        <span class="scheda-sommario">${progetto.sommario}</span>
        <ul class="tecnologie">${tecnologie}</ul>
        <span class="scheda-azione">Apri il progetto <span class="freccia" aria-hidden="true"></span></span>
      </span>
    </a>
  `;
}

document.querySelectorAll(".elenco-schede").forEach((elenco) => {
  const progetti = PROGETTI.filter((progetto) => progetto.sezione === elenco.dataset.sezione);
  elenco.innerHTML = progetti.map(creaScheda).join("");
});
