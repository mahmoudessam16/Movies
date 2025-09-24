import { useEffect, useState } from "react";
import { useDebounce } from "react-use";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MoviesCard from "./components/MoviesCard";
import { getTrendingMovies, updateSearchCount } from "./appwrite";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router";

export const API_BASE_URL = "https://api.themoviedb.org/3";
export const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const API_OPTIONS = {
  method: "GET",
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    accept: "application/json",
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessageMovies, setErrorMessageMovies] = useState("");
  const [errorMessageTrending, setErrorMessageTrending] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [isLoadingMovies, setIsLoadingMovies] = useState(false);
  const [isLoadingTrending, setIsLoadingTrending] = useState(false);
  const [debounceSearchTerm, setDebounceSearchTerm] = useState("");

  useDebounce(() => setDebounceSearchTerm(searchTerm), 500, [searchTerm]);

  const fetchMovies = async (query = "") => {
    setIsLoadingMovies(true);
    setErrorMessageMovies("");
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();

      if (data.Response === "False") {
        setErrorMessageMovies(data.Error || "No movies found.");
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);

      if (query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setErrorMessageMovies("Failed to fetch movies. Please try again later.");
    } finally {
      setIsLoadingMovies(false);
    }
  };

  const loadTrendingMovies = async () => {
    setIsLoadingTrending(true);
    setErrorMessageTrending("");
    try {
      const trendingMovies = await getTrendingMovies();
      setTrendingMovies(trendingMovies || []);
    } catch (error) {
      console.log("Error loading trending movies:", error);
      setErrorMessageTrending(
        "Failed to load trending movies. Please try again later."
      );
    } finally {
      setIsLoadingTrending(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <img
          src="/logo.svg"
          alt="logo"
          width={100}
          style={{ margin: "auto" }}
        />
        <header>
          <img src="/hero.png" alt="hero" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        <section className="trending">
          <h2>Trending</h2>
          {isLoadingTrending ? (
            <Spinner />
          ) : errorMessageTrending ? (
            <p className="text-red-500">{errorMessageTrending}</p>
          ) : (
            trendingMovies.length > 0 && (
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={25}
                slidesPerView={6}
                breakpoints={{
                  320: { slidesPerView: 2 }, // Mobile
                  640: { slidesPerView: 4 }, // Small tablets
                  1024: { slidesPerView: 6 }, // Desktop
                }}
                navigation
                pagination={{ clickable: true }}
              >
                {trendingMovies.map((movie, index) => (
                  <SwiperSlide key={movie.$id}>
                    <Link to={`/${movie.movie_id}`}>
                      <li>
                        <p className="mb-2">{index + 1}</p>
                        <img
                          src={movie.poster_url}
                          alt={movie.title}
                          className="rounded-lg shadow-md"
                        />
                      </li>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            )
          )}
        </section>

        <section className="all-movies">
          <h2 className="mt-[20px]">All Movies</h2>

          {isLoadingMovies ? (
            <Spinner />
          ) : errorMessageMovies ? (
            <p className="text-red-500">{errorMessageMovies}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MoviesCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default App;
