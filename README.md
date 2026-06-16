# Dajmo zeleno svetlo — landing stranica

Prototip landing stranice kampanje, napravljen u React + Vite.

## Pokretanje (u VS Code)

Treba ti instaliran **Node.js** (verzija 18 ili novija) — preuzmi sa https://nodejs.org

Otvori folder u VS Code, pa u terminalu (Terminal → New Terminal) pokreni:

```bash
npm install      # instalira sve što je potrebno (jednom)
npm run dev      # pokreće sajt lokalno
```

Otvori adresu koju ti terminal ispiše (obično http://localhost:5173).
Svaka izmena u kodu se odmah vidi u browseru (hot-reload).

Za finalnu verziju (za postavljanje na internet):

```bash
npm run build    # pravi optimizovanu verziju u folderu /dist
npm run preview  # pregled te finalne verzije
```

## Struktura projekta

```
src/
├── theme/theme.js        ← SVE BOJE I FONTOVI (menjaj ovde)
├── index.css             ← globalni stilovi, animacije, responsive
├── App.jsx               ← redosled sekcija
├── components/
│   └── shared.jsx        ← komponente koje se koriste više puta
│                           (mašna, naslov sekcije, polja forme...)
└── sections/             ← svaka sekcija u svom fajlu
    ├── Header.jsx
    ├── Hero.jsx          ← naslovni deo + key visual
    ├── Urgency.jsx       ← sekcija hitnosti (statistike)
    ├── AboutDBKL.jsx     ← šta je DBKL + put pacijenta
    ├── Argument.jsx      ← tabela poređenja za donosioce
    ├── Testimonials.jsx  ← priče / video
    ├── GreenLight.jsx    ← interaktivno "Daj zeleno svetlo"
    ├── Resources.jsx     ← resursi / saznaj više
    ├── FAQ.jsx           ← česta pitanja
    └── ContactFooter.jsx ← kontakt + footer
```

## Kako da menjam dizajn

- **Boje i fontovi:** sve je u `src/theme/theme.js`. Promeniš jednu vrednost — menja se na celom sajtu.
- **Tekst neke sekcije:** otvori odgovarajući fajl u `src/sections/`.
- **Razmaci, animacije, responsive ponašanje:** `src/index.css`.

## Šta je još placeholder (za zamenu pre objave)

- **Key visual** (Hero) — sada je ilustracija; zameni pravom fotografijom iz kampanje.
- **Video i citati** (Testimonials) — placeholder; ubaci pravi materijal.
- **Brojač** (GreenLight) — sada je samo vizuelni (broj raste lokalno).
  Za pravi, deljeni brojač potreban je backend/baza — radi se u sledećoj fazi.
- **Forma** — trenutno ne šalje podatke nigde.
- **Statistike** (Urgency) — brojeve i izvore potvrditi sa stručnim timom.
- **Kontakt podaci** i **og:image** u `index.html`.

## Napomena

Kampanja je neutralna — nigde se ne pominje proizvođač, sponzor niti ime
konkretnog leka. Govori se o „savremenoj / inovativnoj terapiji" kao kategoriji.
