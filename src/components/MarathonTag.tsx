import { MARATHON_COLORS } from "@/utils";
import styles from "./MarathonTag.module.css";

type Props = {
  minutes: number;
};

export default function MarathonTag({ minutes }: Props) {
  const color =
    minutes <= 180
      ? MARATHON_COLORS.short
      : minutes <= 360
      ? MARATHON_COLORS.medium
      : MARATHON_COLORS.long;

  return (
    <span className={styles.tag} style={{ backgroundColor: color }}>
      {minutes <= 180
        ? "Dá para ver hoje"
        : minutes <= 360
        ? "Programa de fim de semana"
        : "Maratona de férias"}
    </span>
  );
}
