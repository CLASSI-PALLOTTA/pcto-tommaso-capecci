// Versione web del gioco di fine terza, con la stessa logica del progetto in C#:
// gravità sull'uccellino, tubi che scorrono e controllo degli urti tra rettangoli.

function avviaGioco(canvas) {
  const ctx = canvas.getContext("2d");
  const LARGHEZZA = canvas.width;
  const ALTEZZA = canvas.height;
  const TERRENO = ALTEZZA - 40;

  const GRAVITA = 0.45;
  const SPINTA = -7.5;
  const VELOCITA_TUBI = 2.6;
  const SPAZIO_TUBI = 150;
  const LARGHEZZA_TUBO = 64;
  const DISTANZA_TUBI = 220;

  let uccello;
  let tubi;
  let punteggio;
  let record = 0;
  let stato = "titolo"; // titolo, gioco, fine

  function nuovaPartita() {
    uccello = { x: 90, y: ALTEZZA / 2 + 70, lato: 30, velocita: 0 };
    tubi = [];
    punteggio = 0;
    for (let i = 0; i < 3; i++) {
      aggiungiTubo(LARGHEZZA + 120 + i * DISTANZA_TUBI);
    }
  }

  function aggiungiTubo(x) {
    const minimo = 60;
    const massimo = TERRENO - SPAZIO_TUBI - 60;
    const inizioSpazio = minimo + Math.random() * (massimo - minimo);
    tubi.push({ x, inizioSpazio, superato: false });
  }

  function salta() {
    if (stato === "titolo" || stato === "fine") {
      nuovaPartita();
      stato = "gioco";
    }
    uccello.velocita = SPINTA;
  }

  // Due rettangoli si toccano se si sovrappongono sia in orizzontale sia in verticale
  function siToccano(a, b) {
    return a.x < b.x + b.larghezza && a.x + a.larghezza > b.x &&
           a.y < b.y + b.altezza && a.y + a.altezza > b.y;
  }

  function aggiorna() {
    if (stato !== "gioco") return;

    uccello.velocita += GRAVITA;
    uccello.y += uccello.velocita;

    tubi.forEach((tubo) => {
      tubo.x -= VELOCITA_TUBI;
      if (!tubo.superato && tubo.x + LARGHEZZA_TUBO < uccello.x) {
        tubo.superato = true;
        punteggio++;
      }
    });

    // Quando un tubo esce a sinistra ne rientra uno nuovo a destra
    if (tubi[0].x + LARGHEZZA_TUBO < 0) {
      tubi.shift();
      aggiungiTubo(tubi[tubi.length - 1].x + DISTANZA_TUBI);
    }

    const rettangoloUccello = { x: uccello.x, y: uccello.y, larghezza: uccello.lato, altezza: uccello.lato - 6 };
    const urtoTubo = tubi.some((tubo) =>
      siToccano(rettangoloUccello, { x: tubo.x, y: 0, larghezza: LARGHEZZA_TUBO, altezza: tubo.inizioSpazio }) ||
      siToccano(rettangoloUccello, { x: tubo.x, y: tubo.inizioSpazio + SPAZIO_TUBI, larghezza: LARGHEZZA_TUBO, altezza: TERRENO })
    );

    if (urtoTubo || uccello.y + uccello.lato > TERRENO || uccello.y < -40) {
      stato = "fine";
      record = Math.max(record, punteggio);
    }
  }

  function disegnaUccello() {
    const { x, y, lato } = uccello;
    ctx.save();
    ctx.translate(x + lato / 2, y + lato / 2);
    ctx.rotate(Math.max(-0.4, Math.min(0.8, uccello.velocita / 12)));
    ctx.fillStyle = "#ff6a3d";
    ctx.beginPath();
    ctx.ellipse(0, 0, lato / 2, lato / 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffd3c2";
    ctx.beginPath();
    ctx.ellipse(-5, 4, 8, 5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(6, -5, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0a0f17";
    ctx.beginPath();
    ctx.arc(8, -5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffb347";
    ctx.beginPath();
    ctx.moveTo(12, 1);
    ctx.lineTo(22, 4);
    ctx.lineTo(12, 8);
    ctx.fill();
    ctx.restore();
  }

  function disegnaTubo(x, y, altezza) {
    ctx.fillStyle = "#3ec6e0";
    ctx.fillRect(x, y, LARGHEZZA_TUBO, altezza);
    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    ctx.fillRect(x + 8, y, 8, altezza);
  }

  function scrivi(testo, y, dimensione, colore = "#eef2f6") {
    ctx.fillStyle = colore;
    ctx.font = `600 ${dimensione}px "Clash Display", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(testo, LARGHEZZA / 2, y);
  }

  function disegna() {
    const cielo = ctx.createLinearGradient(0, 0, 0, ALTEZZA);
    cielo.addColorStop(0, "#132238");
    cielo.addColorStop(1, "#0a0f17");
    ctx.fillStyle = cielo;
    ctx.fillRect(0, 0, LARGHEZZA, ALTEZZA);

    tubi.forEach((tubo) => {
      const inizioBasso = tubo.inizioSpazio + SPAZIO_TUBI;
      disegnaTubo(tubo.x, 0, tubo.inizioSpazio);
      disegnaTubo(tubo.x, inizioBasso, TERRENO - inizioBasso);
      // Il bordo più largo all'imbocco dei tubi
      ctx.fillStyle = "#7fdcec";
      ctx.fillRect(tubo.x - 5, tubo.inizioSpazio - 18, LARGHEZZA_TUBO + 10, 18);
      ctx.fillRect(tubo.x - 5, inizioBasso, LARGHEZZA_TUBO + 10, 18);
    });

    ctx.fillStyle = "#18212f";
    ctx.fillRect(0, TERRENO, LARGHEZZA, ALTEZZA - TERRENO);
    ctx.fillStyle = "#ff6a3d";
    ctx.fillRect(0, TERRENO, LARGHEZZA, 3);

    disegnaUccello();

    if (stato === "gioco") {
      scrivi(punteggio, 64, 48);
    } else if (stato === "titolo") {
      scrivi("Flappy Bird", ALTEZZA / 2 - 40, 44);
      scrivi("Premi spazio o tocca per volare", ALTEZZA / 2 + 4, 18, "#93a0b4");
    } else {
      scrivi(`Punteggio: ${punteggio}`, ALTEZZA / 2 - 40, 40);
      scrivi(`Record: ${record}`, ALTEZZA / 2, 20, "#93a0b4");
      scrivi("Premi spazio o tocca per riprovare", ALTEZZA / 2 + 36, 18, "#93a0b4");
    }
  }

  function ciclo() {
    aggiorna();
    disegna();
    requestAnimationFrame(ciclo);
  }

  canvas.addEventListener("pointerdown", (evento) => {
    evento.preventDefault();
    canvas.focus();
    salta();
  });

  // La tastiera funziona quando il gioco è selezionato o una partita è in corso
  window.addEventListener("keydown", (evento) => {
    const tastoGiusto = evento.code === "Space" || evento.code === "ArrowUp";
    const giocoAttivo = document.activeElement === canvas || stato === "gioco";
    if (tastoGiusto && giocoAttivo) {
      evento.preventDefault();
      salta();
    }
  });

  nuovaPartita();
  ciclo();
}
