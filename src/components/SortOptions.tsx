import type { SortBy, SortOption } from "@/utils";
import styles from "./SortOptions.module.css";

type Props = {
  options: SortOption[];
  selected: SortBy;
  onSelect: (value: SortBy) => void;
};

// TODO Questão 05: implement this component.
export default function SortOptions({ options, selected, onSelect }: Props) {
  return (
    <div className={styles.sort}>
      <span className={styles.label}>Ordenar por</span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={
            option.value === selected ? styles.optionActive : styles.option
          }
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
