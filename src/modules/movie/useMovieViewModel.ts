import { useEffect, useState } from "react";
import { fetchMovie, type Movie } from "@/api";

export function useMovieViewModel(id: string) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      console.log("Carregando filme", id);
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMovie(id);
        setMovie(data);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  return { movie, loading, error };
}
