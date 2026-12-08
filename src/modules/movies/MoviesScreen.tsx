"use client";

import type { Movie } from "@/api";
import DirectorFilter from "@/components/DirectorFilter";
import FavoriteList from "@/components/FavoriteList";
import FilmReel from "@/components/FilmReel";
import MovieCard from "@/components/MovieCard";
import SortOptions from "@/components/SortOptions";
import MovieScreen from "@/modules/movie/MovieScreen";
import { SORT_OPTIONS } from "@/utils";
import styles from "./MoviesScreen.module.css";
import { useMoviesViewModel } from "./useMoviesViewModel";

type Props = {
  movies: Movie[];
  error: string | null;
};

export default function MoviesScreen({ movies, error }: Props) {
  const {
    search,
    setSearch,
    director,
    setDirector,
    directors,
    sortBy,
    setSortBy,
    filteredMovies,
    favorites,
    isFavorite,
    toggleFavorite,
    toggleWatched,
    selectedId,
    previousMovie,
    nextMovie,
    openMovie,
    closeMovie,
  } = useMoviesViewModel(movies);

  return (
    <>
      <header className={styles.toolbar}>
        <div className={styles.logo}>
          <FilmReel size={38} className={styles.logoIcon} />
          <div>
            <span className={styles.logoName}>Filmoteca</span>
            <span className={styles.logoSub}>Studio Ghibli</span>
          </div>
        </div>

        <input
          className={styles.input}
          type="search"
          placeholder="Buscar pelo título em inglês ou em japonês"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <p className={styles.count}>
          <strong>{filteredMovies.length}</strong>{" "}
          {filteredMovies.length === 1 ? "filme" : "filmes"}
        </p>
      </header>

      <DirectorFilter
        directors={directors}
        selected={director}
        onSelect={setDirector}
      />

      <div className={styles.layout}>
        <main>
          <SortOptions
            options={SORT_OPTIONS}
            selected={sortBy}
            onSelect={setSortBy}
          />

          {error ? <p className={styles.error}>{error}</p> : null}

          {filteredMovies.length === 0 && !error ? (
            <p className={styles.empty}>Nenhum filme encontrado.</p>
          ) : null}

          <div className={styles.grid}>
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                favorite={isFavorite(movie.id)}
                onSelect={openMovie}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </main>

        <FavoriteList
          favorites={favorites}
          onSelect={openMovie}
          onRemove={toggleFavorite}
          onToggleWatched={toggleWatched}
        />
      </div>

      {selectedId !== null ? (
        <MovieScreen
          id={selectedId}
          favorite={isFavorite(selectedId)}
          previousMovie={previousMovie}
          nextMovie={nextMovie}
          onSelect={openMovie}
          onClose={closeMovie}
          onToggleFavorite={toggleFavorite}
        />
      ) : null}
    </>
  );
}
