import Image from "next/image";
import type { Movie } from "@/api";
import { formatDuration } from "@/utils";
import ScoreBadge from "./ScoreBadge";
import styles from "./MovieCard.module.css";

type Props = {
  movie: Movie;
  favorite: boolean;
  onSelect: (id: string) => void;
  onToggleFavorite: (movie: Movie) => void;
};

export default function MovieCard({
  movie,
  favorite,
  onSelect,
  onToggleFavorite,
}: Props) {
  return (
    <article className={styles.card}>
      <button className={styles.open} onClick={() => onSelect(movie.id)}>
        <div className={styles.poster}>
          <Image
            className={styles.image}
            src={movie.image}
            alt={movie.title}
            fill
            sizes="220px"
            loading="eager"
          />
          <span className={styles.score}>
            <ScoreBadge score={movie.score} />
          </span>
        </div>
        <span className={styles.title}>{movie.title}</span>
        <span className={styles.original}>{movie.romanisedTitle}</span>
        <span className={styles.meta}>
          {movie.year} · {formatDuration(movie.runningTime)}
        </span>
        <span className={styles.director}>{movie.director}</span>
      </button>

      <button
        className={favorite ? styles.heartOn : styles.heart}
        onClick={() => onToggleFavorite(movie)}
        aria-label={favorite ? "Tirar da minha lista" : "Pôr na minha lista"}
      >
        {favorite ? "♥" : "♡"}
      </button>
    </article>
  );
}
