# 🎬 Movie Explorer

A responsive movie discovery web app built with **React**, **Tailwind CSS** and the **TMDB API**. Browse trending and popular movies, search by title, view details, and save favourites to a personal watchlist.

**Live Demo:** [https://explorer-movie.vercel.app/](https://explorer-movie.vercel.app/)
**GitHub:** [https://github.com/sahilkaingade/movie-explorer](https://github.com/sahilkaingade/movie-explorer)

---

## ✨ Features

- Browse trending, popular and top-rated movies
- Search movies by title
- Movie details page with poster, rating, genres, runtime, overview and cast
- Add or remove movies from your **watchlist** (saved in `localStorage`)
- Fully responsive layout (mobile, tablet, desktop)
- Loading states and error handling for API requests

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Frontend | React.js, React Router |
| Styling | Tailwind CSS, DM Sans font |
| Build tool | Vite |
| Data |
| Deployment | Vercel |

## 📁 Project Structure

```
movie-explorer/
├── public/
├── src/
│   ├── assets/
│   ├── components/     
│   ├── pages/          
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── index.html
├── package.json
└── tailwind.config.js
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sahilkaingade/movie-explorer.git

# 2. Go into the project folder
cd movie-explorer

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

The app will run at `http://localhost:5173`.

> Never commit your `.env` file. Make sure it is listed in `.gitignore`.

## 📜 Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |

## 🔮 Future Improvements

- User login and a watchlist synced across devices (MongoDB)
- Filter by genre, year and rating
- Infinite scroll or pagination
- Trailer playback
- Dark / light theme toggle

## 🙏 Acknowledgements

This product uses the TMDB API but is not endorsed or certified by TMDB.

## 👤 Author

**Sahil**
GitHub: [@sahilkaingade](https://github.com/sahilkaingade)