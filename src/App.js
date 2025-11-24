import { useState, useEffect } from "react";
import Timer from "./components/Timer/Timer";
import Controls from "./components/Controls/Controls";

let timer = null;

const App = () => {
  const [time, setTime] = useState(0);

  const start = () => {
    if (timer) return;

    const startTime = Date.now() - time;

    timer = setInterval(() => {
      setTime(Date.now() - startTime);
    }, 100);
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => {
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <Timer time={time} />
      <Controls start={start} stop={stop} reset={reset} />
    </div>
  );
};

export default App;
