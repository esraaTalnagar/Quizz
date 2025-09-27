

const StartScreen = ({ numQuestions , dispatch}) => {
  return (
    <div className="start">
      <h2>Welcome to the Quiz</h2>
      <h3>Test your knowledge in {numQuestions} questions!</h3>
      <button className="btn btn-ui" onClick={() => dispatch({ type: "start" })} >Start Quiz</button>
    </div>
  );
};

export default StartScreen
