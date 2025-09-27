
const FinishScreen = ({ points, maxPossiblePoints, dispatch }) => {
    const percentage = (points / maxPossiblePoints) * 100;
  return (
    <div>
      <p className="result">
        Your score: {points}/{maxPossiblePoints}({Math.ceil(percentage)}%)
      </p>
      <button className="btn btn-ui" onClick={() => dispatch({ type: "restart" })}>Restart</button>
    </div>
  );
}

export default FinishScreen
