import Image from "next/image";
import type { FavoriteMovie } from "@/api";
import { formatDuration } from "@/utils";
import MarathonTag from "./MarathonTag";
import styles from "./FavoriteList.module.css";

type Props = {
  favorites: FavoriteMovie[];
  onSelect: (id: string) => void;
  onRemove: (movie: FavoriteMovie) => void;
  onToggleWatched: (id: string) => void;
};

export default function FavoriteList({
  favorites,
  onSelect,
  onRemove,
  onToggleWatched,
}: Props) {
  const totalMinutes = favorites.reduce(
    (total, movie) => total + movie.runningTime,
    0,
  );
  const watchedCount = favorites.filter((movie) => movie.watched).length;

  return (
    <aside className={styles.panel}>
      <h2 className={styles.title}>
        Minha lista
        <span className={styles.count}>{favorites.length}</span>
      </h2>

      {favorites.length === 0 ? (
        <p className={styles.empty}>
          Nenhum filme na sua lista. Clique no ♡ de um filme para adicionar.
        </p>
      ) : (
        <>
          <ul className={styles.list}>
            {favorites.map((movie) => (
              <li
                key={movie.id}
                className={movie.watched ? styles.itemWatched : styles.item}
              >
                <button
                  className={styles.open}
                  onClick={() => onSelect(movie.id)}
                >
                  <Image
                    className={styles.thumb}
                    src={movie.image}
                    alt=""
                    width={40}
                    height={60}
                  />
                  <span className={styles.info}>
                    <span className={styles.name}>{movie.title}</span>
                    <span className={styles.meta}>
                      {movie.year} · {formatDuration(movie.runningTime)}
                    </span>
                  </span>
                </button>
                <button
                  className={movie.watched ? styles.watchOn : styles.watch}
                  onClick={() => onToggleWatched(movie.id)}
                  aria-label={
                    movie.watched
                      ? `Desmarcar ${movie.title} como assistido`
                      : `Marcar ${movie.title} como assistido`
                  }
                >
                  ✓
                </button>
                <button
                  className={styles.remove}
                  onClick={() => onRemove(movie)}
                  aria-label={`Tirar ${movie.title} da lista`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <p className={styles.progress}>
            ✓ {watchedCount} de {favorites.length} assistidos
          </p>

          <p className={styles.total}>
            Maratona <strong>{formatDuration(totalMinutes)}</strong>
          </p>
          <MarathonTag minutes={totalMinutes} />
        </>
      )}
    </aside>
  );
}
