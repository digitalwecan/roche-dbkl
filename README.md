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
├── theme/theme.js        ← boje i fontovi za JS deo (iste vrednosti kao u index.css)
├── index.css             ← DIZAJN SISTEM: boje, razmaci, dugmad, sve sekcije, responsive
├── App.jsx               ← redosled sekcija + brojač zelenih svetala
├── components/
│   └── shared.jsx        ← Reveal (animacija pri skrolu), Eyebrow, Arrow, Ribbon (mašna)
└── sections/             ← svaka sekcija u svom fajlu
    ├── Header.jsx        ← plutajući meni + mobilni meni (lista linkova NAV)
    ├── Hero.jsx          ← naslovni deo + kartica sa brojačem
    ├── Urgency.jsx       ← „U brojkama" (statistike)
    ├── AboutDBKL.jsx     ← šta je DBKL + put pacijenta (desktop i mobilna verzija)
    ├── Testimonials.jsx  ← priče / video
    ├── GreenLight.jsx    ← interaktivno „Daj zeleno svetlo"
    ├── Resources.jsx     ← resursi
    ├── FAQ.jsx           ← česta pitanja
    └── ContactFooter.jsx ← footer sa kontaktom i disclaimerom
```

## Kako da menjam dizajn

- **Boje, razmaci, zaobljenja, senke:** promenljive na vrhu `src/index.css` (`:root`).
- **Tekst neke sekcije:** otvori odgovarajući fajl u `src/sections/`.
- **Responsive:** na dnu `src/index.css` — tablet (≤ 1080px), put pacijenta (≤ 820px), telefon (≤ 640px).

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
