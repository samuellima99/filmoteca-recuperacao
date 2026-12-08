import { fetchMovies, type Movie } from "@/api";
import MoviesScreen from "@/modules/movies/MoviesScreen";

export default async function HomePage() {
  let movies: Movie[] = [];
  let error: string | null = null;
  try {
    movies = await fetchMovies();
  } catch {
    error = "Não foi possível carregar os filmes. Verifique sua internet.";
  }

  return <MoviesScreen movies={movies} error={error} />;
}
