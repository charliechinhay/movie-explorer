# Movie Explorer

Web app in React per scoprire film, vederne i dettagli e salvare i preferiti. Design scuro ispirato all'app Apple TV.

Live demo: https://movie-explorer-five-omega.vercel.app/

## Funzionalità

- **Film in uscita:** carosello a tutto schermo con i film dei prossimi 6 mesi
- **Sezioni:** Trending, Action, Horror, Romance, Anime
- **Ricerca** per titolo
- **Dettaglio film:** trama, voto, data di uscita, durata e generi
- **Preferiti** salvati nel browser (`localStorage`)
- **Responsive:** mobile, tablet e desktop

I dati arrivano da [TMDB](https://www.themoviedb.org/).

## Tecnologie

- React 19, React Router 7
- Vite
- Bootstrap / React Bootstrap
- Icone SVG proprie (`client/src/components/Icons.jsx`)
- Deploy su Vercel

## Avvio in locale

1. Installa le dipendenze:

   ```bash
   npm install
   ```

2. Crea `client/.env` con la tua chiave API di TMDB (vedi `client/.env.example`):

   ```
   VITE_TMDB_API_KEY=la_tua_chiave
   ```

3. Avvia il server di sviluppo:

   ```bash
   npm run dev
   ```

## Script

| Comando           | Cosa fa                                 |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Avvia il server di sviluppo             |
| `npm run build`   | Crea la build di produzione in `dist/`  |
| `npm run preview` | Mostra in locale la build di produzione |
| `npm run lint`    | Controlla il codice con ESLint          |

## Struttura

```
client/
  index.html
  src/
    components/   NavBar, Footer, CardMovie, MovieRow, HeroCarousel, Icons
    pages/        Landing, Home, MovieDetails, Favorites
    Contexts/     FavoritesContext
    services/     movieService (chiamate a TMDB)
```

## Autore

Charlie Chinchay – [LinkedIn](https://linkedin.com/in/charlie-chinchay-824393394)
