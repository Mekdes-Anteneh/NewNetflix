import { useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Info, Play } from "lucide-react";
import Header from "./Components/Header/Header.jsx";
import { movies } from "./assets/Data/Data.js";
import banner from "./assets/image/banner.jpeg";
import "./App.css";

const catalogRows = [
  { id: "trending", title: "Netflix Trending", titles: movies },
  { id: "popular", title: "Popular on Netflix", titles: [...movies].reverse() },
  {
    id: "action",
    title: "Action & Adventure",
    titles: movies.filter((movie) =>
      movie.genres.some((genre) => ["Action", "Adventure"].includes(genre)),
    ),
  },
  {
    id: "drama",
    title: "Thrillers & Drama",
    titles: movies.filter((movie) =>
      movie.genres.some((genre) => ["Thriller", "Drama", "Crime"].includes(genre)),
    ),
  },
].filter((row) => row.titles.length > 0);

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <img
        className="movie-card__poster"
        src={movie.poster_path}
        alt={`${movie.title} poster`}
        loading="lazy"
      />
      <div className="movie-card__details">
        <h3>{movie.title}</h3>
        <div className="movie-card__meta">
          <span>{movie.matureRating}</span>
          <span>{movie.quality}</span>
          <span>{movie.category}</span>
        </div>
        <p>{movie.genres.join(" · ")}</p>
      </div>
    </article>
  );
}

function MovieRow({ id, title, titles }) {
  const rowRef = useRef(null);

  const scrollRow = (direction) => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({
      left: direction * rowRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="movie-row" id={id} aria-labelledby={`${id}-title`}>
      <div className="movie-row__heading">
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="movie-row__controls">
          <button
            aria-label={`Scroll ${title} left`}
            className="row-control"
            onClick={() => scrollRow(-1)}
            type="button"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label={`Scroll ${title} right`}
            className="row-control"
            onClick={() => scrollRow(1)}
            type="button"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
      <div
        aria-label={`${title} titles`}
        className="movie-row__track"
        ref={rowRef}
        tabIndex={0}
      >
        {titles.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isInMyList, setIsInMyList] = useState(false);

  const visibleMovies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return movies;

    return movies.filter((movie) =>
      [movie.title, movie.category, ...movie.genres]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [searchQuery]);

  return (
    <div className="app" id="home">
      <Header onSearch={setSearchQuery} />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero__image" src={banner} alt="" />
          <div className="hero__shade" />
          <div className="hero__content">
            <p className="eyebrow">Stories worth staying in for</p>
            <h1 id="hero-title">A world of stories</h1>
            <p className="hero__description">
              Find your next favorite in a collection of unforgettable movies
              and series.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#browse">
                <Play size={20} fill="currentColor" />
                Browse titles
              </a>
              <button
                className="button button--muted"
                onClick={() => setIsInMyList((current) => !current)}
                type="button"
              >
                {isInMyList ? <Check size={20} /> : <Info size={20} />}
                {isInMyList ? "Added to My List" : "Add to My List"}
              </button>
            </div>
          </div>
          <div className="hero__bottom-fade" />
        </section>

        <section className="catalog" id="browse" aria-label="Browse movies">
          {searchQuery.trim() ? (
            <section className="search-results" aria-labelledby="search-title">
              <div className="catalog__heading">
                <h2 id="search-title">Search results</h2>
                <button
                  className="clear-search"
                  onClick={() => setSearchQuery("")}
                  type="button"
                >
                  Clear search
                </button>
              </div>
              {visibleMovies.length > 0 ? (
                <div className="movie-grid">
                  {visibleMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              ) : (
                <p className="empty-state" role="status">
                  No titles match “{searchQuery}”. Try a different title or genre.
                </p>
              )}
            </section>
          ) : (
            catalogRows.map((row) => <MovieRow key={row.id} {...row} />)
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Netflix Clone · Built for learning</p>
      </footer>
    </div>
  );
}

export default App;
