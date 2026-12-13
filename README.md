# francescotonucci.it

Proposta di nuovo sito per **francescotonucci.it**, oggi su Google Sites. Sito statico, senza dipendenze, pubblicabile con GitHub Pages dal ramo `main`. Grafica «carta e inchiostro» in tonalità blu, coerente con [Changing Cities](https://www.changingcities.eu): stessi caratteri (Roboto Slab e Inter) e stesso blu.

## Struttura

Ogni pagina è una cartella con un `index.html`, così **gli indirizzi restano quelli del sito attuale** e i link già in giro non si rompono.

- `index.html`: home
- `francesco/`: panoramica, con `biografia/`, `curriculo/`, `proposte-politiche/` (e `la-citta-dei-bambini/`), `proposte-educative/`, `premi-e-riconoscimenti/`, `pubblicazioni/`
- `frato/` e `frato/pubblicazioni/`
- `contatti/`, `copyright/`
- `principale_1/`: rimanda alla home (vecchio indirizzo di Google Sites)
- `404.html`: pagina non trovata
- `style.css`: stile condiviso
- `img/`: immagini (vedi `img/LEGGIMI.md`)

## Da completare

I riquadri tratteggiati con «Da completare» indicano dove incollare i testi integrali del sito attuale o caricare immagini. La versione spagnola resta per ora su es.francescotonucci.it.

## Andare online

1. Settings → Pages → Deploy from branch → `main` / root.
2. Quando il sito è pronto: aggiungere il file `CNAME` con `www.francescotonucci.it` e puntare il DNS su GitHub Pages (come per changingcities.eu).
