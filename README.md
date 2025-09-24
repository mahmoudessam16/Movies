# Movie App

A full-stack **Movie Search App** built with **React + Vite**, integrated with **TMDB API** for fetching movies, and **Appwrite** for tracking and displaying trending movies.  
The app is fully responsive and supports dynamic search with debouncing for better performance.

---

## Features

- **Dynamic Search**  
  Search movies in real-time using **TMDB Search API** (with debouncing to avoid unnecessary API calls).

- **Trending Movies**  
  Integrated with **Appwrite Database** to track the most searched movies and display them in a trending section.

- **Movie List**  
  Browse through a list of movies fetched from TMDB with popularity-based sorting.

- **Responsive Design**  
  Fully responsive UI that works seamlessly across devices (desktop, tablet, mobile).

- **Loading & Error Handling**  
  Separate handling for different requests (`movies` and `trending movies`) with spinners and error messages.

---

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS
- **APIs:** [TMDB API](https://developer.themoviedb.org/)
- **Backend / DB:** [Appwrite](https://appwrite.io/) (for storing trending movies)
- **Utilities:** react-use (for `useDebounce` hook)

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
