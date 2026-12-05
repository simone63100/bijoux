# Branding Bijoux: la regola contro il gusto di Simone

Scritto il 6 dic su richiesta di Simone (non è un brand designer, ha molto gusto). Serve a lui e a Claude per avere un confronto: **cosa dice la regola** contro **cosa vuole Simone**. Le regole sono parafrasate da fonti online (elenco in fondo). Dove c'è scritto "mio" è un parere di Claude, non una decisione.

Nessuna di queste regole è obbligatoria. Rompere una regola va bene se si sa perché.

## Decisioni già prese da Simone

- Il logo non si tocca ("letteralmente perfetto").
- Due soli temi: scuro + un chiaro, con toggle. Prova da fare: chiaro biancastro contro chiaro arancio.
- Niente verde salvia.
- Arancio originale `#f78b43` (usato anche da logo e icona), al massimo un po' più chiaro. Non più saturo.
- Carattere del sito: dolci e cioccolato (confetterie, zucchero).
- Sticker fuori dalle copertine, restano solo nella scheda aperta.
- Palette da prendere dalla foto Luxe Chocolat.

## Regole vs gusto

| Tema | La regola dice | Bijoux oggi / gusto di Simone | Decisione |
|---|---|---|---|
| Quanti colori | Una palette ha pochi colori con un ruolo preciso; serve anche un set di neutri (almeno 4 valori) | 5 colori in prova 1 | da decidere |
| Proporzioni | 60% sfondo, 30% superfici/testo secondario, 10% accento | arancio come accento, sfondo chiaro o scuro | da decidere |
| Contrasto testo | Testo normale almeno 4.5:1, testo grande almeno 3:1 (WCAG) | vedi tabella sotto | da decidere |
| Accento unico | Un solo colore forte, usato poco, così risalta | arancio ovunque (stripe, bottoni, tag) | da decidere |
| Dark mode | Niente nero puro né bianco puro; accenti meno saturi perché su scuro "vibrano"; la profondità si fa con superfici più chiare, non con ombre | il tema scuro usa l'arancio saturo | da decidere |
| Scuri | Neutri coerenti con la temperatura della palette | `#332727` e `#483334` sono grigio-rossastri (sat. ~25%); nella foto sono marroni caldi (sat. ~50%) | mio: scaldarli, ma è gusto |
| Coerenza | Stessi colori nello stesso ruolo in tutto il sito, logo incluso | `--or` è anche logo e icona | già rispettata |

## Contrasti misurati (WCAG)

| Coppia | Prova 1 (Coolors) | Dalla foto |
|---|---|---|
| scuro su arancio | 5.7 | 5.9 |
| bianco su arancio | 2.5 | 3.0 |
| arancio su bianco caldo | 2.2 | 2.5 |
| ruggine su bianco caldo | 3.6 | 6.4 |
| bianco caldo su scuro | 12.5 | 15.1 |

Lettura: testo bianco su arancio non passa in nessuna delle due. Sull'arancio serve testo scuro. Arancio come testo su fondo chiaro non passa: per il testo colorato serve la ruggine. La ruggine della prova 1 (`#cf5828`) regge solo come testo grande; quella della foto (`#92381e`) regge anche il testo piccolo.

## Palette dalla foto Luxe Chocolat (misurata sulla scatola)

| Ruolo | Colore |
|---|---|
| arancio (circa 18% della foto) | `#eb7432` |
| scuro, cioccolato fondente | `#261412` |
| marrone | `#513028` |
| ruggine | `#92381e` |
| bianco caldo | `#f3ece8` |
| caramello (opzionale) | `#865c48` |
| grigio chiaro (opzionale) | `#e1e1df` |

Dal sito Luxe: pesca per barre e footer `#fbe3d6`, accento `#ffa06c`.

Confronto visivo con la prova 1: `refs/palette-confronto.png`.

Attenzione: l'arancio della foto `#eb7432` è più scuro e più saturo del nostro `#f78b43`, mentre Simone ha chiesto di schiarire. L'arancio più vicino a quella richiesta è il pesca `#ffa06c` del sito Luxe. Da decidere.

Il grigio-azzurro `#ced8da` della foto è escluso (Simone, 6 dic).

## Palette di Simone aggiustata con le regole (6 dic)

Simone tiene la sua prova 1 e chiede di correggerla secondo le regole. Correzioni fatte da Claude (valori miei, misurati), immagine: `refs/palette-aggiustata.png`.

| Ruolo | Prova 1 | Aggiustato | Perché |
|---|---|---|---|
| arancio, accento (10%) | `#f6843b` | `#f78b43` | quasi identico; si usa quello del logo per coerenza |
| scuro, sfondo tema scuro (60%) | `#332727` | `#332b27` | stessa luce e saturazione, tinta spostata verso l'arancio: i neutri seguono la temperatura della palette |
| scuro 2, superfici tema scuro (30%) | `#483334` | `#483b33` | come sopra; superficie più chiara dello sfondo = profondità senza ombre |
| bianco caldo, sfondo tema chiaro (60%) | `#f3eeea` | `#f3eeea` | invariato |
| ruggine, testo colorato e link | `#cf5828` | `#b14b22` | prima 3.6:1 sul bianco caldo (solo testo grande), ora 4.7:1 |

Aggiunte che le regole chiedono:

| Ruolo | Colore | Perché |
|---|---|---|
| testo secondario tema chiaro | `#78685e` | servono almeno 4 neutri; 4.6:1 sul bianco caldo |
| superficie tema chiaro (30%) | `#e7dfda` | card e bordi su sfondo chiaro |
| arancio per il tema scuro | `#e58f55` | accento meno saturo sullo scuro (non vibra); 5.5:1 sullo scuro |

Regole d'uso: sull'arancio solo testo scuro (5.8:1), mai bianco (2.5:1). L'arancio non va usato come testo su fondo chiaro: per il testo colorato c'è la ruggine.

## Fonti

- Adobe Express: componenti di una brand guideline e errori sui colori (adobe.com/express)
- Shopify: brand guidelines (shopify.com/blog/brand-guidelines)
- Pitt: gerarchia dei colori (brand.pitt.edu/color-palette-hierarchy)
- DreamHost: come costruire la palette (dreamhost.com/blog/build-your-color-palette)
- WisdmLabs: neutri, almeno 4 valori (wisdmlabs.com)
- Toptal, UX Planet, Wix Studio, Superhuman, LogRocket: regole per il dark mode

## Controlli da Brandkit (6 dic, fatti da Claude)

- **Logo a un colore e in negativo:** funziona. Simulato con lo scuro `#332b27` e il bianco caldo, togliendo arancio, rosso e giallo: la scritta resta leggibile con il solo contorno e ancora meglio con l'estrusione a righe.
- **Logo a 24px:** l'icona (la "b") si legge, le righe si perdono ma non disturbano. La scritta intera a 24px di altezza si legge a fatica: in piccolo va usata la "b".
- **Colori del logo:** il rosso `#b3121b` e il giallo `#ffd23f` non sono nella palette. Va bene finché restano solo nel logo.
- **Font:** il sito ne carica 4. Fraunces solo per il logo (non conta), Corben per i titoli dei film, Newsreader per sottotitoli corsivi e testi in serif, Archivo per l'interfaccia. La regola chiede al massimo 2 famiglie: siamo a 3. Da decidere con Simone.
