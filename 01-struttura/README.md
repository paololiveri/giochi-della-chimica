# Giochi della Chimica — Sezione Liguria SCI

Repository dedicata ai Giochi della Chimica della Sezione Liguria. Le gallerie fotografiche occupano una sottocartella: altri materiali potranno essere aggiunti senza cambiarne gli indirizzi.

## Gallerie

Questi URL diventano attivi **solo dopo il caricamento della repository e l’attivazione di GitHub Pages**.

| Anno | Foto | URL pubblico previsto |
| --- | ---: | --- |
| 2023 | 26 | [2023](https://paololiveri.github.io/giochi-della-chimica/gallerie/2023/) |
| 2024 | 50 | [2024](https://paololiveri.github.io/giochi-della-chimica/gallerie/2024/) |
| 2025 | 47 | [2025](https://paololiveri.github.io/giochi-della-chimica/gallerie/2025/) |
| 2026 | 99 | [2026](https://paololiveri.github.io/giochi-della-chimica/gallerie/2026/) |

Le pagine mostrano esclusivamente fotografie e i simboli di navigazione nell’ingrandimento. Nessun titolo, didascalia, nome di file o contatore visibile. I titoli delle schede del browser e le etichette per i lettori di schermo restano disponibili per accessibilità.

## Anteprima sul computer

Estrai l’archivio completo e apri, per esempio, `gallerie/2026/index.html` in Edge. Per questa anteprima non serve GitHub né un server locale. I collegamenti relativi funzionano perché le fotografie si trovano nello stesso pacchetto. Il pacchetto diviso in sei blocchi è invece destinato al caricamento web: i blocchi devono essere riuniti per una prova locale.

## Prima pubblicazione

1. Su GitHub, con l’account **paololiveri**, crea una repository **pubblica** chiamata **giochi-della-chimica**. Puoi inizializzarla con un README.
2. Carica i file di questo progetto nella radice della repository. Nel pacchetto per il caricamento web sono suddivisi in sei blocchi: apri ciascun blocco sul computer e trascinane il **contenuto** nella pagina **Add file → Upload files** della radice della repository. Conferma ogni caricamento con **Commit changes**. Non caricare gli ZIP né le cartelle `01-struttura`, `02-foto-2023`, ecc. come tali.
3. Vai in **Settings → Pages**. Seleziona **Deploy from a branch**, branch **main**, cartella **/(root)**, poi **Save**. Non impostare un dominio personalizzato.
4. Attendi che GitHub Pages completi la pubblicazione, quindi apri i quattro URL della tabella. Verifica una miniatura e l’ingrandimento prima di cambiare il sito SCI.
5. Nel sito SCI usa i blocchi di `documentazione/iframe-2023.txt`, ecc. La guida HTML contiene gli stessi blocchi con un pulsante per copiarli.

GitHub consente fino a **100 file per caricamento web**, con un limite di **25 MiB per file**. I sei blocchi rispettano questi limiti; le immagini sono già ottimizzate. Fonte: [GitHub — Adding a file to a repository](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

Configurazione Pages: [documentazione ufficiale](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Non servono workflow personalizzati, database o servizi esterni.

## Inserimento nel sito SCI

I quattro file `documentazione/iframe-ANNO.txt` contengono il blocco da incollare nella modalità HTML della pagina SCI. L’iframe contiene solo la galleria. Lo script associato adegua l’altezza al contenuto e apre la fotografia ingrandita sopra l’intera pagina SCI.

- **2023–2025:** sostituisci il vecchio iframe fotografico con il blocco nuovo. Nel 2025 lascia al suo posto l’iframe YouTube, che è indipendente.
- **2026:** sostituisci **l’intera vecchia integrazione fotografica**: il contenitore `gdc-embed-wrap`, il `gdc-modal`, il relativo CSS e lo script con `allowedOrigin` riferito ad analitica2022. Usa poi il blocco nuovo. Il vecchio script non è compatibile con il nuovo indirizzo.
- Mantieni titoli e testi già presenti nella pagina SCI, fuori dalla galleria, secondo le tue preferenze.
- Usa un formato HTML che conservi il tag `script`, come quello già utilizzato nella pagina 2026. Se l’editor rimuove lo script, le foto rimangono utilizzabili nell’iframe, ma non funzionano l’altezza automatica e l’ingrandimento sopra l’intera pagina ospitante.

## Aggiungere il 2027 e gli anni successivi

1. Apri **strumenti/prepara-galleria.html** con Edge, Chrome o Firefox. Puoi aprirlo direttamente dal computer, senza installare nulla.
2. Imposta l’anno e seleziona le fotografie. Puoi cambiare l’ordine, escludere foto oppure applicare un elenco di nomi.
3. Premi **Crea ZIP della galleria**, poi scarica ed estrai il file. Tutta l’elaborazione avviene nel browser; non vengono caricati gli originali su servizi esterni.
4. Carica il contenuto della cartella `gallerie` generata nella cartella `gallerie` già esistente nella repository. La struttura finale deve essere `gallerie/2027/index.html`, `gallerie/2027/photos`, `gallerie/2027/thumbs`, ecc. Non annidare due cartelle `gallerie`.
5. Per grandi selezioni, carica separatamente i file dell’anno e le sottocartelle `photos` e `thumbs`, in gruppi di massimo 100 file. Per più di 100 foto usa più gruppi all’interno delle rispettive sottocartelle.
6. Il generatore produce anche due `index.html` di reindirizzamento: quello nella radice porta all’anno nuovo, quello in `gallerie` fa lo stesso. Puoi caricarli per aggiornare i due indirizzi generali; gli URL dei singoli anni restano invariati.
7. Riutilizza il blocco iframe precedente cambiando soltanto l’anno nel `src` e nel `title`. Il percorso di `embed.js` rimane identico.

Se sostituisci le foto di un anno già pubblicato, elimina dalla cartella di quell’anno gli eventuali vecchi file non più necessari. Una semplice aggiunta di un nuovo anno non tocca le gallerie precedenti.

## Struttura

- `gallerie/2023/` … `gallerie/2026/`: pagine autonome, miniature, fotografie e inventario per ciascun anno.
- `gallerie/assets/`: stile condiviso, visualizzatore e integrazione iframe.
- `strumenti/prepara-galleria.html`: preparatore autonomo per gli anni futuri.
- `strumenti/import_archivi.py`: procedura tecnica riproducibile per gli archivi iniziali (richiede Python e Pillow; non serve nell’uso normale).
- `documentazione/`: istruzioni, blocchi iframe, inventario della selezione e risultati dei controlli.

## Foto e stile

- **2023:** tutte le 26 fotografie dei due archivi.
- **2024:** tutte le 50 fotografie dei due archivi.
- **2025:** 47 fotografie distinte. `g99.jpg` e `1743975992889.jpg` sono lo stesso file: ne è conservata una sola copia, nella posizione dell’immagine del primo archivio.
- **2026:** esattamente le 99 fotografie elencate nel README fornito, nello stesso ordine; le altre otto sono escluse.
- Ordine 2023–2025: primo archivio, poi secondo archivio; ordinamento naturale dei nomi all’interno di ciascun archivio.
- Originali invariati. Copie pubblicate in WebP, lato massimo 2048 px senza ingrandimenti; miniature fino a 640 px. Metadati EXIF rimossi dalle copie web.
- Stile ricavato dai file `restauro.css` e `restauro.js` forniti per Analitica 2015: griglia con spazio di 10 px, sfondo delle celle #eee, fotografie intere (`object-fit: contain`), miniature alte 145 px, oppure 110 px e due colonne sotto 768 px. Ingrandimento su sfondo scuro con gli stessi pulsanti bianchi.
- Il visualizzatore mantiene l’aspetto e aggiunge gestione del focus, comandi da tastiera, scorrimento touch e integrazione tra origini diverse negli iframe.

La galleria di riferimento è [Analitica 2015](https://paololiveri.github.io/analitica2015/galleria-fotografica.html). Lo script originale completo non è caricato: comprende anche funzioni del vecchio sito che qui non servono.
