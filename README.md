# francescotonucci.it

Proposta di nuovo sito per **francescotonucci.it**, oggi su Google Sites. Sito statico, senza dipendenze, pubblicabile con GitHub Pages dal ramo `main`. Grafica «carta e inchiostro» in tonalità blu, coerente con [Changing Cities](https://www.changingcities.eu): stessi caratteri (Roboto Slab e Inter) e stesso blu.

## Lingue

Il sito è in 9 lingue, le stesse di Changing Cities: italiano alla radice, poi `es/`, `ca/`, `en/`, `fr/`, `pt/`, `de/`, `nl/`, `sv/`. Ogni lingua ha le stesse pagine con gli stessi percorsi (per esempio `en/francesco/biografia/`), così il selettore di lingua in alto a destra porta sempre alla stessa pagina nell'altra lingua. Le note «Da completare» compaiono solo nella versione italiana.

## Struttura

Ogni pagina è una cartella con un `index.html`, così **gli indirizzi italiani restano quelli del sito attuale** e i link già in giro non si rompono.

- `index.html`: home
- `francesco/`: panoramica, con `biografia/`, `curriculo/`, `proposte-politiche/` (e `la-citta-dei-bambini/`), `proposte-educative/`, `premi-e-riconoscimenti/`, `pubblicazioni/`
- `frato/` e `frato/pubblicazioni/`
- `video/`: ricerca dei video online; i dati sono in `video/video.json`, generato da un Excel (non modificarlo a mano), stile e funzioni in `video.css` e `video.js`
- `contatti/`, `copyright/`
- `principale_1/`: rimanda alla home (vecchio indirizzo di Google Sites)
- `404.html`: pagina non trovata
- `style.css`: stile condiviso
- `img/`: immagini (vedi `img/LEGGIMI.md`)

