# My Brindesjö – Portfolio

Portfolio byggd med [Vite](https://vite.dev) och [React](https://react.dev).

## Kom igång

```bash
npm install     # installera beroenden (första gången)
npm run dev     # starta utvecklingsserver på http://localhost:5173
npm run build   # bygg produktionsversionen till dist/
npm run preview # förhandsgranska den byggda sajten
```

## Struktur

```
index.html                 # startpunkt för Vite
public/img/                # alla bilder (nås via img('Mapp/fil.png'))
src/
  main.jsx                 # startar React
  App.jsx                  # routes (sidor)
  styles.css               # all CSS
  context/SettingsContext.jsx  # tema (ljus/mörk) + språk (sv/en)
  components/              # Navbar, Footer, Profile, Skills, Prototypes ...
  pages/                   # en fil per sida
```

### Översättningar

Texter skrivs med `t('svensk text', 'English text')` från `useSettings()`.

### Nytt projekt

1. Lägg bilderna i `public/img/MittProjekt/`.
2. Kopiera t.ex. `src/pages/BuildBoard.jsx` till en ny fil och ändra innehållet.
3. Lägg till en `<Route>` i `src/App.jsx` och ett kort i `src/pages/Projects.jsx`.

## Publicering

Vid push till `main` bygger GitHub Actions sajten och publicerar den på GitHub Pages
(`.github/workflows/deploy.yml`). I repots **Settings → Pages** ska **Source** vara **GitHub Actions**.
