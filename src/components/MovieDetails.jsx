import { Link, useParams } from "react-router";
import { API_BASE_URL, API_KEY, API_OPTIONS } from "../App";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
import { FaArrowLeft } from "react-icons/fa";

const MovieDetails = () => {
  const { movieId } = useParams();
  const [movieDetails, setMovieDetails] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchMovieDetails = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch(
        `${API_BASE_URL}/movie/${movieId}?api_key=${API_KEY}`,
        API_OPTIONS
      );

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      setMovieDetails(data || null);
    } catch (error) {
      console.log("Error fetching this movie, try again later! " + error);
      setErrorMsg("Error fetching this movie, try again later!");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  const formatRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatBudget = (budget) => {
    if (budget === 0) return "Not disclosed";
    if (budget >= 1000000) return `$${(budget / 1000000).toFixed(1)}M`;
    if (budget >= 1000) return `$${(budget / 1000).toFixed(1)}K`;
    return `$${budget}`;
  };

  const formatRevenue = (revenue) => {
    if (revenue === 0) return "Not disclosed";
    if (revenue >= 1000000000) return `$${(revenue / 1000000000).toFixed(1)}B`;
    if (revenue >= 1000000) return `$${(revenue / 1000000).toFixed(1)}M`;
    if (revenue >= 1000) return `$${(revenue / 1000).toFixed(1)}K`;
    return `$${revenue}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not available";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <Spinner />
        </div>
      ) : errorMsg ? (
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-red-400 text-xl bg-red-900/20 px-6 py-4 rounded-lg border border-red-500/30">
            {errorMsg}
          </p>
        </div>
      ) : movieDetails ? (
        <div className="relative">
          {/* Backdrop Image with Overlay */}
          {movieDetails.backdrop_path && (
            <div className="absolute inset-0 w-full h-full">
              <img
                src={`https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}`}
                alt={movieDetails.title}
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/60"></div>
            </div>
          )}

          {/* Main Content */}
          <div className="relative z-10 container mx-auto px-4 py-8 lg:py-16">
            <Link to={`/`}>
              <FaArrowLeft className="mb-5 rounded-full bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/60 text-white w-20 h-10 p-2 transition-transform duration-300 hover:scale-105 cursor-pointer" />
            </Link>
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-12">
              {/* Poster */}
              <div className="flex-shrink-0 mx-auto lg:mx-0">
                <div className="relative group">
                  <img
                    src={
                      movieDetails.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
                        : "/placeholder-poster.jpg"
                    }
                    alt={movieDetails.title}
                    className="w-80 h-auto rounded-2xl shadow-2xl transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Main Info */}
              <div className="flex-1 text-center lg:text-left">
                {/* Title and Rating */}
                <div className="mb-6">
                  <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                    {movieDetails.title}
                  </h1>

                  {movieDetails.tagline && (
                    <p className="text-xl text-purple-300 mb-4 italic">
                      "{movieDetails.tagline}"
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
                    {/* Rating */}
                    <div className="flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full border border-yellow-500/30">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-white font-semibold">
                        {movieDetails.vote_average.toFixed(1)}/10
                      </span>
                      <span className="text-gray-300 text-sm">
                        ({movieDetails.vote_count})
                      </span>
                    </div>

                    {/* Year and Runtime */}
                    <div className="flex items-center gap-4 text-gray-300">
                      <span className="bg-gray-700/50 px-3 py-1 rounded-full">
                        {new Date(movieDetails.release_date).getFullYear()}
                      </span>
                      <span className="bg-gray-700/50 px-3 py-1 rounded-full">
                        {movieDetails.adult ? "R" : "PG-13"}
                      </span>
                      {movieDetails.runtime && (
                        <span className="bg-gray-700/50 px-3 py-1 rounded-full">
                          {formatRuntime(movieDetails.runtime)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Genres */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
                    {movieDetails.genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-4 py-2 bg-purple-600/30 text-purple-200 rounded-full border border-purple-500/40 text-sm font-medium"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Overview */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Overview
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed max-w-4xl">
                    {movieDetails.overview || "No overview available."}
                  </p>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {/* Release Date */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <h4 className="text-gray-400 text-sm font-medium mb-2">
                  Release Date
                </h4>
                <p className="text-white text-lg font-semibold">
                  {formatDate(movieDetails.release_date)}
                </p>
              </div>

              {/* Countries */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <h4 className="text-gray-400 text-sm font-medium mb-2">
                  Countries
                </h4>
                <p className="text-white text-lg font-semibold">
                  {movieDetails.production_countries
                    .map((country) => country.name)
                    .join(", ")}
                </p>
              </div>

              {/* Status */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <h4 className="text-gray-400 text-sm font-medium mb-2">
                  Status
                </h4>
                <p className="text-white text-lg font-semibold">
                  {movieDetails.status}
                </p>
              </div>

              {/* Languages */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <h4 className="text-gray-400 text-sm font-medium mb-2">
                  Languages
                </h4>
                <p className="text-white text-lg font-semibold">
                  {movieDetails.spoken_languages
                    .map((lang) => lang.english_name)
                    .join(", ")}
                </p>
              </div>

              {/* Budget */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <h4 className="text-gray-400 text-sm font-medium mb-2">
                  Budget
                </h4>
                <p className="text-white text-lg font-semibold">
                  {formatBudget(movieDetails.budget)}
                </p>
              </div>

              {/* Revenue */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <h4 className="text-gray-400 text-sm font-medium mb-2">
                  Revenue
                </h4>
                <p className="text-white text-lg font-semibold">
                  {formatRevenue(movieDetails.revenue)}
                </p>
              </div>
            </div>

            {/* Production Companies */}
            {movieDetails.production_companies &&
              movieDetails.production_companies.length > 0 && (
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Production Companies
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {movieDetails.production_companies.map((company) => (
                      <div
                        key={company.id}
                        className="flex items-center gap-4 bg-slate-700/30 rounded-lg p-4 border border-slate-600/30"
                      >
                        {company.logo_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                            alt={company.name}
                            className="w-12 h-12 object-contain bg-white rounded-lg p-2"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-slate-600 rounded-lg flex items-center justify-center">
                            <span className="text-slate-400 text-xs font-bold">
                              {company.name.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-white font-semibold text-sm">
                            {company.name}
                          </p>
                          <p className="text-gray-400 text-xs">
                            {company.origin_country}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-gray-400 text-xl">No movie details available.</p>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
