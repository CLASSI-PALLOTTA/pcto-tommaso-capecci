// Pagina di dettaglio: legge l'id dall'indirizzo (progetto.html?id=...) e mostra il progetto.

const id = new URLSearchParams(window.location.search).get("id");
const progetto = PROGETTI.find((elemento) => elemento.id === id);
const contenuto = document.querySelector("#contenuto");

// Il codice contiene caratteri come < e > che vanno mostrati come testo
function proteggiTesto(testo) {
  return testo.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function creaSezione(sezione) {
  let html = `<section class="rivela"><h2>${sezione.titolo}</h2>`;

  if (sezione.testo) {
    html += sezione.testo.map((paragrafo) => `<p>${paragrafo}</p>`).join("");
  }
  if (sezione.elenco) {
    html += `<ul>${sezione.elenco.map((voce) => `<li>${voce}</li>`).join("")}</ul>`;
  }
  if (sezione.immagine) {
    html += `
      <figure>
        <img src="${sezione.immagine.src}" alt="" loading="lazy">
        <figcaption>${sezione.immagine.didascalia}</figcaption>
      </figure>
    `;
  }
  return html + "</section>";
}

function creaGioco() {
  if (progetto.giocoEsterno) {
    return `
      <section class="rivela">
        <h2>Prova il gioco</h2>
        <p>Clicca sul gioco e premi Gioca. Si usano le frecce o i tasti A e D; da telefono si tocca il lato sinistro o destro.</p>
        <div class="gioco gioco-verticale">
          <iframe src="${progetto.giocoEsterno}" title="${progetto.titolo}" loading="lazy"></iframe>
        </div>
        <a class="pulsante pulsante-vuoto" href="${progetto.giocoEsterno}" target="_blank" rel="noopener"><span>Apri a schermo intero</span></a>
      </section>
    `;
  }
  if (!progetto.gioco) return "";
  return `
    <section class="rivela">
      <h2>Prova il gioco</h2>
      <p>Ho riprodotto il gioco in JavaScript con la stessa logica del progetto in C#, così si può provare dal sito. Si gioca con la barra spaziatrice, la freccia su o toccando lo schermo.</p>
      <div class="gioco">
        <canvas id="gioco" width="480" height="560" tabindex="0" aria-label="Gioco: premi spazio o tocca per far volare l'uccellino"></canvas>
      </div>
    </section>
  `;
}

function creaCodice() {
  if (!progetto.codice) return "";
  const download = progetto.download
    ? `<a class="pulsante" href="${progetto.download}" download><span>Scarica il progetto completo</span></a>`
    : "";
  return `
    <section class="rivela">
      <h2>Il codice</h2>
      <p>${progetto.codice.spiegazione}</p>
      <div class="codice">
        <div class="codice-barra">
          <span></span><span></span><span></span>
          <small>Estratto semplificato da ${progetto.codice.file}</small>
        </div>
        <pre><code>${proteggiTesto(progetto.codice.testo)}</code></pre>
      </div>
      ${download}
    </section>
  `;
}

// Evidenzia nel menu la sezione a cui appartiene il progetto
function evidenziaMenu(sezione) {
  const voce = document.querySelector(`.menu a[href="${sezione}"]`);
  if (voce) voce.setAttribute("aria-current", "page");
}

// Il progetto "fratello" della stessa sezione, se c'è
function creaAltroProgetto() {
  const altro = PROGETTI.find((elemento) => elemento.sezione === progetto.sezione && elemento.id !== progetto.id);
  if (!altro) return "";
  return `
    <nav class="altri rivela" aria-label="Altro progetto della stessa sezione">
      <a href="progetto.html?id=${altro.id}">
        <small>Altro progetto</small>
        <strong>${altro.titolo}</strong>
        <span class="freccia" aria-hidden="true"></span>
      </a>
    </nav>
  `;
}

function mostraProgetto() {
  document.title = `${progetto.titolo} | Tommaso Capecci`;
  evidenziaMenu(progetto.sezione);

  const dati = Object.entries(progetto.dettagli)
    .map(([nome, valore]) => `<div><dt>${nome}</dt><dd>${valore}</dd></div>`)
    .join("");
  const tecnologie = progetto.tag.map((tag) => `<li>${tag}</li>`).join("");
  const collegamento = progetto.collegamento
    ? `<a class="pulsante pulsante-vuoto" href="${progetto.collegamento.href}"><span>${progetto.collegamento.testo}</span></a>`
    : "";

  contenuto.innerHTML = `
    <header class="banner banner-progetto">
      <img src="${progetto.copertina}" alt="">
      <div class="banner-testo">
        <p class="occhiello">${progetto.tipo}</p>
        <h1>${progetto.titolo}</h1>
        <p>${progetto.sommario}</p>
        <ul class="tecnologie">${tecnologie}</ul>
      </div>
    </header>

    <div class="progetto-corpo">
      <aside>
        <dl class="scheda-tecnica">${dati}</dl>
      </aside>
      <div class="racconto">
        ${creaGioco()}
        ${progetto.sezioni.map(creaSezione).join("")}
        ${creaCodice()}
        ${collegamento}
      </div>
    </div>

    ${creaAltroProgetto()}
  `;

  const canvas = document.querySelector("#gioco");
  if (canvas) avviaGioco(canvas);
}

if (progetto) {
  mostraProgetto();
} else {
  contenuto.innerHTML = `
    <section class="pagina-vuota">
      <h1>Progetto non trovato</h1>
      <p>L'indirizzo non corrisponde a nessun progetto. Usa il menu in alto per tornare alle sezioni.</p>
    </section>
  `;
}
