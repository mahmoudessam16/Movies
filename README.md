# Movie App

A responsive movie discovery app built with **React**, **TMDB API**, and **Appwrite**.  
Users can dynamically search for movies, explore trending films, and view detailed information for each movie.

---

## Features

- **Dynamic Search** – Search movies in real-time using the TMDB search API.
- **Trending Section** – Displays the most searched movies using **Appwrite** backend.
- **Responsive Design** – Fully responsive for mobile, tablet, and desktop.
- **Movie Details Page** – Click on any movie to open a dedicated page with its details (overview, poster, release year, rating, etc.).
- **Trending Slider** – On mobile and tablet, the trending section is now a **slider** for smoother navigation.

---

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS
- **APIs:** [TMDB API](https://developer.themoviedb.org/)
- **Backend / DB:** [Appwrite](https://appwrite.io/) (for storing trending movies)
- **Utilities:** react-use (for `useDebounce` hook)
- **SwiperJS** (For slider)
- **TailwindCSS**

---

## How It Works

1. **Search Movies**

   - User types a movie name in the search bar.
   - After 500ms debounce, the query hits the **TMDB Search API**.
   - Results are displayed dynamically.

2. **Track Trending Movies**

   - When a user searches for a movie, its **search count** is updated in Appwrite DB.
   - The app fetches the most searched movies and displays them in the **Trending** section.

3. **Fallback Popular Movies**
   - If no search term is entered, the app shows popular movies using the **TMDB Discover API**.

---

## Project Structure

src/
├── components/
│ ├── Search.tsx # Search bar component
│ ├── Spinner.tsx # Loading spinner
│ ├── MoviesCard.tsx # Single movie card
│
├── appwrite.ts # Appwrite client and functions
├── App.tsx # Main app entry
└── main.tsx # Vite entry point

---

## Environment Variables

Create a `.env.local` file in the root with:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
```
