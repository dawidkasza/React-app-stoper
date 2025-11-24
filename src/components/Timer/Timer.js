import styles from "./Timer.module.scss";

const Timer = ({ time }) => {
   const hours = Math.floor(time / 3600000)
  .toString()
  .padStart(2, "0");

  const minutes = Math.floor(time / 60000)
    .toString()
    .padStart(2, "0");

  const seconds = Math.floor((time % 60000) / 1000)
    .toString()
    .padStart(2, "0");

  const milliseconds = Math.floor((time % 1000) / 100)
    .toString()
    .padStart(1, "0");

  return (
    <div className={styles.timer}>
      {hours}:{minutes}:{seconds}:{milliseconds}
    </div>
  );
};

export default Timer;
