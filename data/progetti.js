// Progetti ed esperienze mostrati nella pagina progetto.html?id=...
// "sezione" indica a quale voce del menu appartiene il progetto.

const PROGETTI = [
  {
    id: "gestionale-aziendale",
    sezione: "stage.html",
    tipo: "Formazione Scuola Lavoro, primo periodo",
    titolo: "Gestionale aziendale",
    sommario: "Applicazione desktop per la gestione di clienti, fornitori, articoli, magazzino, ordini e bolle, collegata a un database SQL Server.",
    copertina: "assets/img/foto/ufficio.webp",
    tag: ["C#", "Windows Forms", "SQL Server", "Database"],
    dettagli: {
      "Quando": "Maggio – giugno 2026, 3 settimane",
      "Dove": "Menerva, Camerata Picena (AN)",
      "Come": "Da solo, seguito dal tutor aziendale",
      "Strumenti": "C#, .NET 6, Windows Forms, SQL Server, SQL Server Management Studio, Visual Studio, QuestPDF, Codex"
    },
    download: "assets/download/Gestionale_Aziendale.zip",
    codice: {
      file: "GestioneArticoli.cs",
      spiegazione: "Il metodo che salva un nuovo articolo. I valori arrivano come parametri (@descrizione, @tipo…) e non vengono mai incollati dentro la query: così il database è protetto dalla SQL injection.",
      testo: `private void InserisciArticolo(Articolo a)
{
    string query = @"
        INSERT INTO dbo.Articolo
            (descrizione, tipo, unita_misura, prezzo_vendita, scorta_minima)
        VALUES
            (@descrizione, @tipo, @unita_misura, @prezzo_vendita, @scorta_minima)";

    using (SqlConnection conn = new SqlConnection(connectionString))
    {
        conn.Open();
        using (SqlCommand cmd = new SqlCommand(query, conn))
        {
            cmd.Parameters.AddWithValue("@descrizione", a.Descrizione);
            cmd.Parameters.AddWithValue("@tipo", a.Tipo);
            cmd.Parameters.AddWithValue("@unita_misura", a.UnitaMisura);
            cmd.Parameters.AddWithValue("@prezzo_vendita", a.PrezzoVendita);
            cmd.Parameters.AddWithValue("@scorta_minima", a.ScortaMinima);
            cmd.ExecuteNonQuery();
        }
    }
}`
    },
    sezioni: [
      {
        titolo: "L'obiettivo",
        testo: [
          "Il tutor mi ha chiesto di realizzare un gestionale per una generica azienda: un programma per computer che tiene traccia di clienti, fornitori, articoli e magazzino.",
          "Il gestionale non viene usato dall'azienda, che si occupa di altro: è servito come esercitazione per imparare a collegare un'applicazione a un database."
        ]
      },
      {
        titolo: "Cosa si può fare",
        elenco: [
          "Anagrafiche: inserire, modificare, eliminare e cercare le persone e le aziende con cui si lavora, e attivarle o disattivarle.",
          "Clienti e fornitori: aggiungere a ogni anagrafica i dati commerciali, come condizioni di pagamento, sconto, IBAN e referente.",
          "Articoli: descrizione, unità di misura, aliquota IVA, costo, prezzo di vendita e scorta minima.",
          "Magazzino: registrare carichi e scarichi e vedere la giacenza; gli articoli sotto la scorta minima diventano rossi.",
          "Ordini e bolle di accompagnamento per clienti e fornitori, con le righe dei prodotti e il totale calcolato in automatico.",
          "Stampe in PDF: elenco delle anagrafiche, situazione del magazzino, ordini e bolle."
        ]
      },
      {
        titolo: "Come l'ho costruito",
        testo: [
          "Ogni parte del programma è una finestra (un form di Windows Forms) con caselle di testo, pulsanti e una tabella che mostra i dati.",
          "Il programma si collega a SQL Server: per leggere i dati riempie le tabelle a schermo, per salvarli esegue comandi SQL. I valori scritti dall'utente vengono passati come parametri e non incollati dentro la query, così il database è protetto da inserimenti sbagliati o malevoli (SQL injection).",
          "Per creare i PDF ho usato la libreria QuestPDF."
        ]
      },
      {
        titolo: "Il database",
        testo: [
          "Il database ha 13 tabelle. Clienti e fornitori non ripetono i dati anagrafici: ognuno è collegato a una riga della tabella Anagrafica e aggiunge solo i propri dati commerciali.",
          "Ordini e bolle sono divisi in testata e righe: la testata contiene data, cliente o fornitore e stato, ogni riga indica articolo, quantità e prezzo. Il totale è la somma delle righe."
        ],
        immagine: {
          src: "assets/img/schemi/gestionale-database.svg",
          didascalia: "Le tabelle del database e i collegamenti tra loro."
        }
      },
      {
        titolo: "Difficoltà e soluzioni",
        testo: [
          "All'inizio non sapevo da dove partire. A scuola avevo usato Visual Studio, ma non avevo mai collegato un programma a un database: ho dovuto cercare da solo come si fa.",
          "Sono andato avanti con le indicazioni del tutor e con l'aiuto dell'intelligenza artificiale (Codex), fino a completare l'applicazione."
        ]
      },
      {
        titolo: "Cosa ho imparato",
        testo: [
          "Ho imparato a lavorare in autonomia e a organizzare il mio tempo, perché in azienda conta il risultato finale."
        ]
      }
    ]
  },
  {
    id: "minidesk",
    sezione: "stage.html",
    tipo: "Formazione Scuola Lavoro, secondo periodo",
    titolo: "MiniDesk",
    sommario: "Applicazione web per la gestione delle richieste di assistenza (ticket), con accesso per clienti, tecnici e amministratori.",
    copertina: "assets/img/foto/codice1.webp",
    tag: ["C#", "ASP.NET", "Web app", "SQL Server", "Database"],
    dettagli: {
      "Quando": "Settembre 2026, 2 settimane",
      "Dove": "Menerva, Camerata Picena (AN)",
      "Come": "Da solo, seguito dal tutor aziendale",
      "Strumenti": "C#, ASP.NET Core Razor Pages, Entity Framework Core, SQL Server, Visual Studio"
    },
    download: "assets/download/MiniDesk.zip",
    codice: {
      file: "Pages/Login.cshtml.cs",
      spiegazione: "Il controllo del login. L'utente viene cercato per email con Entity Framework; poi la password scritta viene confrontata con quella cifrata salvata nel database. Se è giusta, il sito ricorda nome e ruolo dell'utente.",
      testo: `public async Task<IActionResult> OnPostAsync()
{
    Utente utente = await _context.Utenti
        .FirstOrDefaultAsync(u => u.email == Email);

    if (utente == null)
    {
        Errore = "Email o password non corretti.";
        return Page();
    }

    PasswordHasher<Utente> passwordHasher = new PasswordHasher<Utente>();
    PasswordVerificationResult risultato =
        passwordHasher.VerifyHashedPassword(utente, utente.password_hash, Password);

    if (risultato == PasswordVerificationResult.Failed)
    {
        Errore = "Email o password non corretti.";
        return Page();
    }

    List<Claim> claims = new List<Claim>();
    claims.Add(new Claim(ClaimTypes.Name, utente.nome + " " + utente.cognome));
    claims.Add(new Claim(ClaimTypes.Role, utente.ruolo));
    // ...
}`
    },
    sezioni: [
      {
        titolo: "L'obiettivo",
        testo: [
          "Nel secondo periodo ho realizzato un'applicazione web, che si usa dal browser invece di essere installata sul computer.",
          "MiniDesk serve a un'azienda che offre assistenza: raccoglie le richieste dei clienti, le assegna a un tecnico e tiene traccia del loro stato. Non è collegata al gestionale del primo periodo."
        ]
      },
      {
        titolo: "Chi la usa e cosa può fare",
        elenco: [
          "Cliente: si registra, apre un ticket scegliendo la priorità e scrive messaggi al tecnico.",
          "Tecnico: vede i ticket da prendere in carico, li lavora e cambia lo stato fino alla risoluzione.",
          "Amministratore: gestisce utenti e clienti e decide il ruolo di ciascuno.",
          "Ogni ticket ha una priorità (bassa, media, alta o critica) e uno stato che avanza: aperto, in lavorazione, risolto, chiuso.",
          "Dentro ogni ticket c'è la conversazione tra cliente e tecnico."
        ]
      },
      {
        titolo: "Come l'ho costruita",
        testo: [
          "Ho usato ASP.NET Core con Razor Pages: ogni pagina del sito è formata da un file con l'HTML e da un file C# che prepara i dati e risponde ai pulsanti.",
          "L'accesso avviene con email e password. Le password non sono salvate in chiaro: nel database c'è solo la loro versione cifrata (hash). Dopo il login il sito ricorda chi sei e quale ruolo hai, e mostra solo le pagine che puoi usare.",
          "Per leggere e scrivere i dati ho usato Entity Framework Core, che collega le classi C# alle tabelle del database senza scrivere a mano ogni query."
        ]
      },
      {
        titolo: "Il database",
        testo: [
          "Le tabelle sono cinque: Clienti, Utenti, Ticket, MessaggiTicket e CategorieTicket. Ogni ticket sa a quale cliente appartiene, chi l'ha aperto e quale tecnico lo segue."
        ],
        immagine: {
          src: "assets/img/schemi/minidesk-database.svg",
          didascalia: "Lo schema del database di MiniDesk."
        }
      },
      {
        titolo: "Difficoltà e soluzioni",
        testo: [
          "A scuola non avevamo mai realizzato un'applicazione web con login e permessi diversi per ogni ruolo, quindi ho dovuto imparare queste parti da solo, chiedendo al tutor quando avevo dubbi."
        ]
      },
      {
        titolo: "Cosa ho imparato",
        testo: [
          "Ho completato anche questo progetto da solo e ho imparato a cercare le soluzioni quando non le conoscevo."
        ]
      }
    ]
  },
  {
    id: "assistente-bagnante",
    sezione: "progetto.html?id=assistente-bagnante",
    tipo: "Lavoro estivo",
    titolo: "Assistente bagnante",
    sommario: "Assistente bagnante allo stabilimento La Spiaggina di Portonovo, da giugno a settembre 2026.",
    copertina: "assets/img/foto/torretta.webp",
    tag: ["Salvamento", "Primo soccorso"],
    dettagli: {
      "Quando": "Giugno – settembre 2026",
      "Dove": "Stabilimento La Spiaggina, Portonovo e Giacchetti (AN)",
      "Turni": "Da 5 a 7 giorni a settimana, dalle 4 alle 8 ore a partire dalle 10",
      "Brevetti": "Assistente bagnanti piscine e Mare interno piscina (FIN), BLSD-PBLSD"
    },
    sezioni: [
      {
        titolo: "La preparazione",
        testo: [
          "Ho praticato nuoto per dodici anni. Per diventare assistente bagnante ho seguito i corsi della Federazione Italiana Nuoto: da novembre 2025 il corso per le piscine, con l'esame a febbraio 2026, e poi la specializzazione Mare interno piscina, conseguita a maggio 2026.",
          "Negli allenamenti abbiamo lavorato soprattutto sulle tecniche per trasportare un ferito in acqua. Per il brevetto ho fatto anche il corso BLSD-PBLSD, sulla rianimazione cardiopolmonare di adulti e bambini con il defibrillatore."
        ],
        immagine: {
          src: "assets/img/foto/piscina.webp",
          didascalia: "La piscina di Chiaravalle, dove ho sostenuto l'esame del brevetto."
        }
      },
      {
        titolo: "Organizzazione del lavoro",
        testo: [
          "Lavoravo dai cinque ai sette giorni a settimana. I turni cambiavano: di solito quattro ore, dalle 10 alle 14, oppure otto, dalle 10 alle 18, a volte cinque o sette.",
          "In torretta ero da solo e sorvegliavo il tratto di spiaggia che mi era stato assegnato."
        ],
        immagine: {
          src: "assets/img/foto/spiaggia-portonovo-larga.webp",
          didascalia: "La spiaggia di Portonovo."
        }
      },
      {
        titolo: "Cosa facevo",
        elenco: [
          "Sorvegliavo il mare e la spiaggia nel mio tratto.",
          "Aiutavo i bagnanti che ne avevano bisogno.",
          "Svolgevo le altre mansioni del bagnino durante la giornata.",
          "Quando un collega vicino interveniva per aiutare un bagnante, coprivo anche la sua postazione."
        ]
      },
      {
        titolo: "Cosa ho imparato",
        testo: [
          "Non ho mai dovuto affrontare un'emergenza, né in acqua né a terra, ma mi sento preparato nel caso dovesse capitare.",
          "Questo lavoro mi ha aiutato a essere più aperto con le persone e a prendermi delle responsabilità. Lavorando da solo in torretta, invece, non ho avuto molte occasioni di lavorare in gruppo."
        ]
      }
    ],
    collegamento: { testo: "Vedi i brevetti", href: "certificati.html#salvamento" }
  },
  {
    id: "gioco-flappy",
    sezione: "scuola.html",
    tipo: "Progetto scolastico, classe terza",
    titolo: "Flappy Bird in C#",
    sommario: "Progetto di fine anno della classe terza: una versione di Flappy Bird realizzata in C# con Windows Forms.",
    copertina: "assets/img/progetti/gioco-flappy.svg",
    tag: ["C#", "Windows Forms", "Videogioco"],
    dettagli: {
      "Quando": "Giugno 2025, classe terza",
      "Come": "Progetto di gruppo",
      "Strumenti": "C#, Windows Forms, .NET Framework, Visual Studio"
    },
    download: "assets/download/Flappy_Bird.zip",
    codice: {
      file: "Form1.cs",
      spiegazione: "Il controllo degli urti. Il programma passa in rassegna tutti gli elementi della finestra: se uno è un tubo o il terreno e il suo rettangolo tocca quello dell'uccellino, la partita finisce.",
      testo: `foreach (Control controlloCorrente in this.Controls)
{
    // se l'uccellino tocca un tubo oppure la terra
    if (controlloCorrente.Tag != null && controlloCorrente.Tag.ToString() == "tubo"
        || controlloCorrente.Tag != null && controlloCorrente.Tag.ToString() == "terra")
    {
        if (pbUccello.Bounds.IntersectsWith(controlloCorrente.Bounds))
        {
            timerPunteggio.Stop();
            timer1.Stop();
            timerGravita.Stop();

            MessageBox.Show($"Il punteggio: {contatore} punti");
        }
    }
}`
    },
    sezioni: [
      {
        titolo: "Come si gioca",
        elenco: [
          "Si parte dalla schermata del titolo premendo Start.",
          "Con la freccia su l'uccellino si alza, mentre la gravità lo riporta verso il basso.",
          "I tubi scorrono verso sinistra; quando escono dallo schermo rientrano da destra a un'altezza diversa.",
          "Il punteggio cresce finché si resta in volo.",
          "Se l'uccellino tocca un tubo o il terreno la partita finisce, compare il punteggio e si torna al titolo."
        ]
      },
      {
        titolo: "Come è fatto",
        testo: [
          "Il gioco si basa su tre timer: uno sposta i tubi, uno applica la gravità all'uccellino e uno fa salire il punteggio.",
          "Per capire se c'è stato un urto il programma controlla, per ogni tubo e per il terreno, se il suo rettangolo si sovrappone a quello dell'uccellino, con il metodo IntersectsWith."
        ]
      }
    ]
  },
  {
    id: "swim-rush",
    sezione: "personali.html",
    tipo: "Progetto personale",
    titolo: "Swim Rush",
    sommario: "Gioco per browser ambientato in una piscina: il nuotatore cambia corsia per evitare gli ostacoli e raccogliere medaglie e bonus.",
    copertina: "assets/img/progetti/swim-rush.webp",
    tag: ["JavaScript", "HTML", "CSS"],
    dettagli: {
      "Tipo": "Progetto personale",
      "Dove si gioca": "Nel browser, scaricando il file",
      "Strumenti": "HTML, CSS, JavaScript"
    },
    download: "assets/download/Swim_Rush.zip",
    codice: {
      file: "swim-rush.html",
      spiegazione: "La funzione che crea una nuova fila di ostacoli. Le corsie vengono mescolate e gli ostacoli occupano solo alcune di quelle disponibili: in ogni fila resta sempre almeno una corsia libera, dove può comparire una medaglia o un bonus. Più si va avanti, più ostacoli possono comparire nella stessa fila.",
      testo: `function spawnRow() {
  const lanes = [...Array(CONFIG.lanes).keys()];
  shuffle(lanes);

  // Più si va avanti, più ostacoli compaiono nella stessa fila (max 3)
  const difficulty = Math.min(3, 1 + Math.floor(game.distance / 120));
  const obstacleCount = 1 + Math.floor(Math.random() * difficulty);

  for (let i = 0; i < obstacleCount; i++) {
    game.items.push({ type: pick(OBSTACLES), lane: lanes.pop(), y: -60 });
  }

  // Nelle corsie libere può comparire una medaglia o un bonus
  const freeLane = lanes[0];
  const roll = Math.random();
  if (roll < 0.6)       game.items.push({ type: 'coin', lane: freeLane, y: -60 });
  else if (roll < 0.68) game.items.push({ type: pick(POWERUPS), lane: freeLane, y: -60 });
}`
    },
    sezioni: [
      {
        titolo: "Il progetto",
        testo: [
          "Swim Rush è un gioco a scorrimento infinito ambientato in una piscina, lo sport che ho praticato per dodici anni. Il nuotatore avanza in una vasca divisa in cinque corsie e il giocatore lo sposta a destra o a sinistra per evitare gli ostacoli.",
          "L'obiettivo è nuotare il più lontano possibile: il punteggio dipende dai metri percorsi e dalle medaglie raccolte."
        ]
      },
      {
        titolo: "Come si gioca",
        elenco: [
          "Con le frecce o con i tasti A e D si cambia corsia; da telefono basta toccare il lato sinistro o destro dello schermo.",
          "Palloni, tavolette e salvagenti sono ostacoli: toccarne uno fa perdere una delle tre vite.",
          "Le medaglie valgono 10 punti ciascuna.",
          "I bonus sono tre: lo scudo, che assorbe un colpo; il turbo, che per quattro secondi aumenta la velocità e permette di passare attraverso gli ostacoli; il cuore, che restituisce una vita.",
          "La velocità aumenta con il tempo, quindi la partita diventa sempre più difficile.",
          "Con il tasto P si mette in pausa; il gioco si ferma da solo anche quando si cambia scheda del browser.",
          "Superando alcuni punteggi si sbloccano nuovi personaggi: alieno, delfino, pinguino e rana."
        ]
      },
      {
        titolo: "Come è fatto",
        testo: [
          "Il gioco è un'unica pagina HTML: la grafica è disegnata in JavaScript su un elemento canvas, senza immagini esterne, e si adatta alla dimensione dello schermo mantenendo il rapporto 2:3.",
          "Tutti i valori che regolano la difficoltà (numero di corsie, velocità iniziale e massima, accelerazione, vite, durata dei bonus) sono raccolti in un unico oggetto di configurazione, così si possono modificare facilmente.",
          "I suoni sono generati con la Web Audio API, quindi non servono file audio. Il record viene salvato nel browser con il localStorage e resta anche dopo aver chiuso la pagina."
        ]
      }
    ]
  }
];
