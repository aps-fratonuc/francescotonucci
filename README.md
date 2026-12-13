# francescotonucci.it

Proposta di nuovo sito per **francescotonucci.it**, oggi su Google Sites. Sito statico, senza dipendenze, pubblicabile con GitHub Pages dal ramo `main`. Grafica «carta e inchiostro» in tonalità blu, coerente con [Changing Cities](https://www.changingcities.eu): stessi caratteri (Roboto Slab e Inter) e stesso blu.

## Lingue

Il sito è in 9 lingue, le stesse di Changing Cities: italiano alla radice, poi `es/`, `ca/`, `en/`, `fr/`, `pt/`, `de/`, `nl/`, `sv/`. Ogni lingua ha le stesse pagine con gli stessi percorsi (per esempio `en/francesco/biografia/`), così il selettore di lingua in alto a destra porta sempre alla stessa pagina nell'altra lingua. Le note «Da completare» compaiono solo nella versione italiana.

## Struttura

Ogni pagina è una cartella con un `index.html`, così **gli indirizzi italiani restano quelli del sito attuale** e i link già in giro non si rompono.

- `index.html`: home
- `francesco/`: panoramica, con `biografia/`, `curriculo/`, `proposte-politiche/` (e `la-citta-dei-bambini/`), `proposte-educative/`, `premi-e-riconoscimenti/`, `pubblicazioni/`
- `frato/` e `frato/pubblicazioni/`
- `contatti/`, `copyright/`
- `principale_1/`: rimanda alla home (vecchio indirizzo di Google Sites)
- `404.html`: pagina non trovata
- `style.css`: stile condiviso
- `img/`: immagini (vedi `img/LEGGIMI.md`)
- `files/`: documenti scaricabili (bibliografia completa in PDF)

## Testi e immagini

I testi vengono dalla cartella Drive «2. Segreteria/Siti Web/FrancescoTonucci.it»: biografia, biografia fotografica (44 foto con didascalie), «La storia di Frato» con le 10 tavole commentate, premi, curriculum breve e bibliografia (con il PDF completo in `files/`). Sono tradotti in tutte le 9 lingue.

## Da completare

I riquadri tratteggiati con «Da completare» indicano dove incollare i testi integrali del sito attuale o caricare immagini. La versione spagnola ora è in `es/`: quando il sito va online, conviene far puntare es.francescotonucci.it a www.francescotonucci.it/es/.

## Andare online

1. Settings → Pages → Deploy from branch → `main` / root.
2. Quando il sito è pronto: aggiungere il file `CNAME` con `www.francescotonucci.it` e puntare il DNS su GitHub Pages (come per changingcities.eu).
