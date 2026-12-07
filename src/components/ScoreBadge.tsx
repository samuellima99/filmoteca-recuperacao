import { SCORE_COLORS } from "@/utils";
import styles from "./ScoreBadge.module.css";

type Props = {
  score: number;
};

export default function ScoreBadge({ score }: Props) {
  let color = SCORE_COLORS.low;
  if (score >= 90) {
    color = SCORE_COLORS.high;
  } else if (score >= 70) {
    color = SCORE_COLORS.medium;
  }

  return (
    <span className={styles.badge} style={{ backgroundColor: color }}>
      {score}%
    </span>
  );
}
