import React, { useState, useEffect } from 'react';
import styles from './App.module.scss';
import TimeDisplay from './TimeFormat/TimeFormat';


const App = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (running) {
      intervalId = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [running]);

  const handleStart = () => setRunning(true);
  const handleStop = () => setRunning(false);
  const handleReset = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <div>
      <div>
        <TimeDisplay milliseconds={time} />
        <div>
          <button className={styles.button} onClick={handleStart}>
            Start
          </button>

          <button className={styles.button} onClick={handleStop}>
            Stop
          </button>
          <button className={styles.button} onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;