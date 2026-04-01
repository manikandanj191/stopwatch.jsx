import React, { useState, useEffect } from 'react'

export default function Stopwatch() {

  const [time, setTime] = useState(0);        
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval); 
  }, [isRunning]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setTime(0);
  };


  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div >

      <h2>
        {minutes}:{seconds < 10 ? "0" + seconds : seconds}
      </h2>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>

    </div>
  )
}
