import type { SortBy, SortOption } from "@/utils";
import styles from "./SortOptions.module.css";

type Props = {
  options: SortOption[];
  selected: SortBy;
  onSelect: (value: SortBy) => void;
};

// TODO Questão 05: implement this component.
export default function SortOptions({ options, selected, onSelect }: Props) {
  return null;
}
