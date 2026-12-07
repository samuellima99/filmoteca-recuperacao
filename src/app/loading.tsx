import FilmReel from "@/components/FilmReel";
import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={styles.screen}>
      <FilmReel size={72} className={styles.reel} />
      <p className={styles.text}>Carregando filmes...</p>
    </div>
  );
}
