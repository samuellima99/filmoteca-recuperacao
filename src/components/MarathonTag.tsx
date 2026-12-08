import { MARATHON_COLORS } from "@/utils";
import styles from "./MarathonTag.module.css";

type Props = {
  minutes: number;
};

// TODO Questão 04: implement this component.
export default function MarathonTag({ minutes }: Props) {
  let color;
  let text;
  if(minutes<= 180){
    color = MARATHON_COLORS.short;
    text = "Dá para ver hoje";
  }else if(minutes>180 && minutes<=360){
    color = MARATHON_COLORS.medium;
    text = "Programa de fim de semana";
  }else{
    color = MARATHON_COLORS.long;
    text = "Maratona de férias";
  }
  return (
    <span className={styles.tag} style={{backgroundColor: color}}>
        {text}
    </span>
  );
}
