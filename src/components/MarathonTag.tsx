import { MARATHON_COLORS } from "@/utils";
import styles from "./MarathonTag.module.css";

type Props = {
  minutes: number;
};

// TODO Questão 04: implement this component.
export default function MarathonTag({ minutes }: Props) {
  return (
    <span
      className={styles.tag}>
      {minutes <= 180
        ? "Dá para ver hoje"
        : minutes <= 360
        ? "Programa de fim de semana"
        : "Maratona de férias"}
    </span>
  );
}
