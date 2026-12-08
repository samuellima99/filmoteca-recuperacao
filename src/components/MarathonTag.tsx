import { MARATHON_COLORS } from "@/utils";
import styles from "./MarathonTag.module.css";

type Props = {
  minutes: number;
};

// TODO Questão 04: implement this component.
export default function MarathonTag({ minutes }: Props) {
  let text: string;
  let color: string;

  if (minutes <= 180) {
    text = "Dá para ver hoje";
    color = MARATHON_COLORS.short;
  } else if (minutes <= 360) {
    text = "Programa de fim de semana";
    color = MARATHON_COLORS.medium;
  } else {
    text = "Maratona de férias";
    color = MARATHON_COLORS.long;
  }

  return (
    <span className={styles.tag} style={{ backgroundColor: color }}>
      {text}
    </span>
  );
}
