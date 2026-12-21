// Pagina Attestati: al clic su un attestato si apre la finestra con l'immagine grande.

const visore = document.querySelector("#visore");
const immagine = visore.querySelector("#visore-immagine");
const gruppo = visore.querySelector("#visore-gruppo");
const titolo = visore.querySelector("#visore-titolo");
const testo = visore.querySelector("#visore-testo");
const link = visore.querySelector("#visore-link");

document.querySelectorAll(".certificato").forEach((certificato) => {
  certificato.addEventListener("click", () => {
    const dati = certificato.dataset;
    immagine.src = dati.immagine;
    immagine.alt = dati.titolo;
    gruppo.textContent = dati.gruppo;
    titolo.textContent = dati.titolo;
    testo.textContent = dati.testo;
    link.href = dati.immagine;
    visore.showModal();
  });
});

visore.querySelector("[data-chiudi]").addEventListener("click", () => visore.close());

// Chiude anche cliccando fuori dalla finestra
visore.addEventListener("click", (evento) => {
  if (evento.target === visore) visore.close();
});
