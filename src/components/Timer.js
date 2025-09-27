import { useEffect } from "react"



const Timer = ({ dispatch, secondsRemaining }) => {
    const minute = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;

    useEffect(() => {
        const intervalId = setInterval(() => {
            dispatch({ type: 'tick' });
        }, 1000);
        return () => clearInterval(intervalId);
    }, [dispatch]);
  return (
    <div className="timer">
      {minute < 10 ? '0' : ''}{minute}:{seconds < 10 ? '0' : ''}{seconds}
    </div>
  )
}

export default Timer
