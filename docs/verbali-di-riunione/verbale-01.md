# Documentazione del progetto: portfolio personale

**Tommaso Capecci**, classe 5AM, Informatica e Telecomunicazioni, IIS Marconi Pieralisi di Jesi. *Dicembre 2026*

## Obiettivo

Il progetto consiste in un sito web personale, in forma di portfolio, da usare a supporto dell’esposizione orale dell’esame di maturità 2027. Il sito presenta il percorso scolastico, la Formazione Scuola Lavoro, le esperienze di lavoro, i progetti e gli attestati.

## Cosa bisognava progettare

Bisognava progettare un portfolio personale online, chiaro e facile da consultare. I requisiti che ho deciso di rispettare per svolgere il progetto erano:

- sezioni separate con una navigazione intuitiva;
- progetti presentati con schede di anteprima e pagine di approfondimento;
- grafica moderna, pulita e leggibile, con animazioni leggere;
- curriculum da aprire e scaricare in PDF;
- testi chiari e non troppo lunghi nelle pagine principali.

## Contenuti trattati

| Sezione | Contenuti |
| --- | --- |
| **Home** | Presentazione, dati principali, accesso alle sezioni e ai progetti |
| **Scuola** | Indirizzo, materie, linguaggi, quinto anno, Flappy Bird, corsi sulla sicurezza |
| **Formazione Scuola Lavoro** | Azienda Menerva, organizzazione, Gestionale aziendale, MiniDesk, considerazioni finali |
| **Lavoro** | Assistente bagnante a Portonovo, estate 2026 |
| **Progetti personali** | Swim Rush |
| **Attestati** | Sicurezza sul lavoro, primo soccorso, brevetti di salvamento |
| **Chi sono** | Presentazione, sport, metodo di studio, competenze, percorso, obiettivi, contatto |

## I progetti presentati

| Progetto | Contesto | Descrizione | Tecnologie |
| --- | --- | --- | --- |
| **Gestionale aziendale** | Stage, maggio e giugno 2026 | Anagrafiche, clienti, fornitori, articoli, magazzino, ordini, bolle e stampe PDF | C#, .NET 6, Windows Forms, SQL Server, QuestPDF |
| **MiniDesk** | Stage, settembre 2026 | Gestione dei ticket di assistenza con ruoli cliente, tecnico e amministratore | ASP.NET Core Razor Pages, Entity Framework Core, SQL Server |
| **Flappy Bird** | Progetto di gruppo di terza, giugno 2025 | Versione del gioco con gravità, tubi e controllo degli urti | C#, Windows Forms |
| **Swim Rush** | Progetto personale | Gioco in piscina con ostacoli, medaglie, bonus e personaggi da sbloccare | HTML, CSS, JavaScript |

## Come è stato implementato

### Tecnologie e struttura

Il sito è statico, realizzato in HTML, CSS e JavaScript senza librerie esterne. Si apre da `index.html`, anche senza server e senza connessione.

| Percorso | Funzione |
| --- | --- |
| `index.html`, `scuola.html`, `stage.html`, `personali.html`, `certificati.html`, `chi-sono.html` | Pagine delle sezioni |
| `progetto.html` | Modello unico per le schede di dettaglio |
| `css/` | Caratteri (`font.css`) e grafica (`style.css`) |
| `data/` | Contenuti dei progetti e della ricerca |
| `src/` | Script delle funzioni |
| `assets/` | Immagini, font, attestati, curriculum, giochi e file da scaricare |

### Schede dei progetti

I dati di progetti ed esperienze sono raccolti nell’array `PROGETTI` di `data/progetti.js`. Lo script `schede.js` crea le anteprime nelle pagine di sezione, in base al campo `sezione`. Lo script `progetto.js` legge l’identificativo dall’indirizzo (`progetto.html?id=minidesk`) e compone la pagina con descrizione, dati, codice e download. In questo modo un nuovo progetto si aggiunge senza creare un’altra pagina HTML.

### Funzioni interattive

| Funzione | Realizzazione |
| --- | --- |
| **Ricerca (lente o Ctrl+K)** | `ricerca.js` confronta le parole scritte con un indice di pagine e progetti, ignorando maiuscole e accenti |
| **Tema chiaro e scuro** | `tema.js` e `menu.js` cambiano le variabili CSS; la scelta è salvata con `localStorage` |
| **Menu per schermi piccoli** | Un pulsante apre e chiude l’elenco delle voci |
| **Comparsa delle sezioni** | `IntersectionObserver` attiva l’animazione quando un elemento entra nello schermo |
| **Ingrandimento degli attestati** | `visore.js` apre l’immagine in una finestra `dialog` |
| **Contatto** | Il collegamento apre un nuovo messaggio Gmail con l’indirizzo già inserito |

### Grafica

Lo sfondo è blu notte, con arancio salvagente e azzurro acqua come colori di accento. È disponibile anche il tema chiaro. I titoli usano il font **Clash Display** e i testi **Satoshi**, entrambi salvati nel progetto. I colori sono definiti come variabili CSS. Il layout usa Grid, Flexbox e media query; chi ha attivato la riduzione del movimento non vede le animazioni.

## Privacy e sicurezza

- Nelle immagini degli attestati sono stati coperti codice fiscale, indirizzo e data di nascita.
- Nel codice scaricabile dello stage le password del database sono state sostituite con `INSERISCI_PASSWORD`.

## Evoluzione del progetto

| Fase | Modifiche |
| --- | --- |
| **Raccolta delle informazioni** | Definizione dei requisiti, domande e raccolta dei materiali |
| **Prima versione** | Struttura a pagine, ricerca e filtri, schede di dettaglio |
| **Seconda versione** | Pagina unica con menu in basso, poi scartata a favore di sezioni separate |
| **Revisione dei contenuti** | Menu in alto, sezioni ampliate, collegamenti non ripetuti |
| **Revisione grafica** | Nuovi colori e font, animazioni, testi più semplici, foto personali |
| **Versione finale** | Ricerca in tutto il sito, tema chiaro e scuro, Swim Rush, giochi disponibili come download |
