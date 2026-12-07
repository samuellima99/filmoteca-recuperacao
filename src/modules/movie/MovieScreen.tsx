import Image from "next/image";
import type { Movie } from "@/api";
import FilmReel from "@/components/FilmReel";
import Modal from "@/components/Modal";
import ScoreBadge from "@/components/ScoreBadge";
import { formatDuration } from "@/utils";
import styles from "./MovieScreen.module.css";
import { useMovieViewModel } from "./useMovieViewModel";

type Props = {
  id: string;
  favorite: boolean;
  previousMovie: Movie | null;
  nextMovie: Movie | null;
  onSelect: (id: string) => void;
  onClose: () => void;
  onToggleFavorite: (movie: Movie) => void;
};

export default function MovieScreen({
  id,
  favorite,
  previousMovie,
  nextMovie,
  onSelect,
  onClose,
  onToggleFavorite,
}: Props) {
  const { movie, loading, error } = useMovieViewModel(id);

  if (loading) {
    return (
      <Modal onClose={onClose}>
        <div className={styles.center}>
          <FilmReel size={56} className={styles.spinner} />
          <p className={styles.muted}>Carregando filme...</p>
        </div>
      </Modal>
    );
  }

  if (error || !movie) {
    return (
      <Modal onClose={onClose}>
        <div className={styles.center}>
          <span className={styles.errorIcon}>!</span>
          <p className={styles.errorText}>{error}</p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal onClose={onClose}>
      <div className={styles.banner}>
        <Image
          className={styles.bannerImage}
          src={movie.banner}
          alt=""
          fill
          sizes="860px"
          preload
        />
        <div className={styles.bannerText}>
          <h1 className={styles.title}>{movie.title}</h1>
          <p className={styles.original}>
            {movie.originalTitle} · {movie.romanisedTitle}
          </p>
        </div>
      </div>

      <div className={styles.body}>
        <Image
          className={styles.poster}
          src={movie.image}
          alt={movie.title}
          width={180}
          height={270}
        />

        <div className={styles.details}>
          <div className={styles.facts}>
            <div className={styles.fact}>
              <span className={styles.label}>Nota</span>
              <ScoreBadge score={movie.score} />
            </div>
            <div className={styles.fact}>
              <span className={styles.label}>Ano</span>
              <span className={styles.value}>{movie.year}</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.label}>Duração</span>
              <span className={styles.value}>
                {formatDuration(movie.runningTime)}
              </span>
            </div>
            <div className={styles.fact}>
              <span className={styles.label}>Direção</span>
              <span className={styles.value}>{movie.director}</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.label}>Produção</span>
              <span className={styles.value}>{movie.producer}</span>
            </div>
          </div>

          <h2 className={styles.section}>Sinopse</h2>
          <p className={styles.description}>{movie.description}</p>

          <button
            className={favorite ? styles.favoriteOn : styles.favorite}
            onClick={() => onToggleFavorite(movie)}
          >
            {favorite ? "♥ Na minha lista" : "♡ Adicionar à minha lista"}
          </button>
        </div>
      </div>

      <nav className={styles.nav}>
        {previousMovie ? (
          <button
            className={styles.navButton}
            onClick={() => onSelect(previousMovie.id)}
          >
            ← {previousMovie.title}
          </button>
        ) : (
          <span />
        )}
        {nextMovie ? (
          <button
            className={styles.navButton}
            onClick={() => onSelect(nextMovie.id)}
          >
            {nextMovie.title} →
          </button>
        ) : null}
      </nav>
    </Modal>
  );
}
