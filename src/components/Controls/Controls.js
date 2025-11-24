import styles from "./Controls.module.scss";

const Controls = ({ start, stop, reset }) => {
  return (
    <div className={styles.controls}>
      <button onClick={start}>START</button>
      <button onClick={stop}>STOP</button>
      <button onClick={reset}>RESET</button>
    </div>
  );
};

export default Controls;
