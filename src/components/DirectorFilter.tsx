import styles from "./DirectorFilter.module.css";

type Props = {
  directors: string[];
  selected: string;
  onSelect: (director: string) => void;
};

export default function DirectorFilter({
  directors,
  selected,
  onSelect,
}: Props) {
  return (
    <div className={styles.filters}>
      <button
        className={selected === "" ? styles.chipActive : styles.chip}
        onClick={() => onSelect("")}
      >
        Todos
      </button>
      {directors.map((director) => (
        <button
          key={director}
          className={selected === director ? styles.chipActive : styles.chip}
          onClick={() => onSelect(director)}
        >
          {director}
        </button>
      ))}
    </div>
  );
}
