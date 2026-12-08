import { MARATHON_COLORS } from "@/utils";
import styles from "./MarathonTag.module.css";

type Props = {
  minutes: number;
};

// TODO Questão 04: implement this component.
export default function MarathonTag({ minutes }: Props) {
  return (
    <>
    {minutes <= 180 ? (<span className={styles.marathonTag} style={{color: MARATHON_COLORS.short}}>Dá para ver hoje</span>) :
    ((minutes > 180 && minutes <= 360) ? (<span className={styles.marathonTag} style={{color: MARATHON_COLORS.medium}}>Programa de fim de semana</span>) : 
    (<span className={styles.marathonTag} style={{color: MARATHON_COLORS.long}}>Maratona de férias</span>) )
    }
    </>
  );
}
