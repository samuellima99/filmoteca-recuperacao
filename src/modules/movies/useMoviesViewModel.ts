import { useEffect, useState } from "react";
import type { FavoriteMovie, Movie } from "@/api";
import { getDirectors, matchesSearch, sortMovies, type SortBy } from "@/utils";

export function useMoviesViewModel(movies: Movie[]) {
  const [search, setSearch] = useState("");
  const [director, setDirector] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("year");
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const directors = getDirectors(movies);

  const foundMovies = movies.filter((movie) => {
    const matchesDirector = director === "" || movie.director === director;
    return matchesSearch(movie, search) && matchesDirector;
  });
  const filteredMovies = sortMovies(foundMovies, sortBy);

  useEffect(() => {
    console.log("Atualizando o título da aba");
    document.title =
      favorites.length > 0 ? `(${favorites.length}) Filmoteca` : "Filmoteca";
  }, [favorites.length]);

  function isFavorite(id: string) {
    return favorites.some((movie) => movie.id === id);
  }

  function toggleFavorite(movie: Movie) {
    if (isFavorite(movie.id)) {
      setFavorites(favorites.filter((item) => item.id !== movie.id));
    } else {
      setFavorites([...favorites, { ...movie, watched: false }]);
    }
  }

  function toggleWatched(id: string) {
    setFavorites((currentFavorites) =>
      currentFavorites.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  }

  const selectedIndex = filteredMovies.findIndex(
    (movie) => movie.id === selectedId,
  );
  const previousMovie =
    selectedIndex > 0 ? filteredMovies[selectedIndex - 1] : null;
  const nextMovie =
    selectedIndex >= 0 && selectedIndex < filteredMovies.length - 1
      ? filteredMovies[selectedIndex + 1]
      : null;

  function openMovie(id: string) {
    setSelectedId(id);
  }

  function closeMovie() {
    setSelectedId(null);
  }

  return {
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
  };
}
