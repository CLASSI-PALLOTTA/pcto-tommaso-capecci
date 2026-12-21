// Ricerca nel sito: si apre con il pulsante "Cerca" oppure con Ctrl+K (Cmd+K su Mac).
// Mentre si scrive vengono mostrati i contenuti che contengono tutte le parole cercate.

const finestraRicerca = document.querySelector("#ricerca");
const campoRicerca = document.querySelector("#ricerca-campo");
const elencoRisultati = document.querySelector("#ricerca-risultati");
const messaggioRicerca = document.querySelector("#ricerca-messaggio");

// Pagine e sezioni, più tutti i progetti
const indiceRicerca = [
  ...CONTENUTI_RICERCA,
  ...PROGETTI.map((progetto) => ({
    tipo: "Progetto",
    titolo: progetto.titolo,
    descrizione: progetto.sommario,
    url: `progetto.html?id=${progetto.id}`,
    parole: [...progetto.tag, progetto.tipo, ...Object.entries(progetto.dettagli).flat()].join(" ")
  }))
];

let selezionato = 0;

// Minuscole e senza accenti, così "attivita" trova anche "attività"
function normalizza(testo) {
  return testo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function cerca(testo) {
  // Tolgo la vocale finale alle parole lunghe, così "brevetto" trova anche "brevetti"
  const parole = normalizza(testo)
    .split(/\s+/)
    .filter(Boolean)
    .map((parola) => (parola.length > 4 ? parola.replace(/[aeio]$/, "") : parola));
  if (parole.length === 0) return indiceRicerca.filter((voce) => voce.tipo === "Pagina");

  return indiceRicerca.filter((voce) => {
    const testoVoce = normalizza(`${voce.titolo} ${voce.descrizione} ${voce.parole}`);
    return parole.every((parola) => testoVoce.includes(parola));
  });
}

function mostraRisultati() {
  const risultati = cerca(campoRicerca.value);
  selezionato = 0;

  elencoRisultati.innerHTML = risultati.map((voce, indice) => `
    <li>
      <a class="risultato" href="${voce.url}" ${indice === 0 ? 'aria-selected="true"' : ""}>
        <span class="risultato-tipo">${voce.tipo}</span>
        <strong>${voce.titolo}</strong>
        <span>${voce.descrizione}</span>
      </a>
    </li>
  `).join("");

  if (campoRicerca.value.trim() === "") {
    messaggioRicerca.textContent = "Pagine del sito";
  } else if (risultati.length === 0) {
    messaggioRicerca.textContent = "Nessun risultato. Prova con un'altra parola, per esempio C#, brevetto o Menerva.";
  } else {
    messaggioRicerca.textContent = `${risultati.length} ${risultati.length === 1 ? "risultato" : "risultati"}`;
  }
}

function evidenzia(nuovo) {
  const voci = elencoRisultati.querySelectorAll(".risultato");
  if (voci.length === 0) return;
  selezionato = (nuovo + voci.length) % voci.length;
  voci.forEach((voce, indice) => {
    if (indice === selezionato) {
      voce.setAttribute("aria-selected", "true");
      voce.scrollIntoView({ block: "nearest" });
    } else {
      voce.removeAttribute("aria-selected");
    }
  });
}

function apriRicerca() {
  campoRicerca.value = "";
  mostraRisultati();
  finestraRicerca.showModal();
  campoRicerca.focus();
}

document.querySelectorAll("[data-apri-ricerca]").forEach((pulsante) => {
  pulsante.addEventListener("click", apriRicerca);
});

campoRicerca.addEventListener("input", mostraRisultati);

campoRicerca.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowDown") {
    evento.preventDefault();
    evidenzia(selezionato + 1);
  } else if (evento.key === "ArrowUp") {
    evento.preventDefault();
    evidenzia(selezionato - 1);
  } else if (evento.key === "Escape") {
    // senza questo il primo Esc svuoterebbe solo il campo
    evento.preventDefault();
    finestraRicerca.close();
  } else if (evento.key === "Enter") {
    const voce = elencoRisultati.querySelectorAll(".risultato")[selezionato];
    if (voce) voce.click();
  }
});

// Chiude la finestra quando si sceglie un risultato della pagina corrente
elencoRisultati.addEventListener("click", (evento) => {
  if (evento.target.closest(".risultato")) finestraRicerca.close();
});

finestraRicerca.addEventListener("click", (evento) => {
  if (evento.target === finestraRicerca) finestraRicerca.close();
});

window.addEventListener("keydown", (evento) => {
  if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === "k") {
    evento.preventDefault();
    apriRicerca();
  }
});
