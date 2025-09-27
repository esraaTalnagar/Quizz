const NextButton = ({ dispatch, answer , index , numQuestions}) => {
    if (answer === null) return null;
  if (index < numQuestions - 1) return (
      <button className="btn btn-ui" disabled={answer === null} onClick={() => dispatch({ type: "nextQuestion" })} >Next</button>
  );
  if (index === numQuestions - 1) return (
      <button className="btn btn-ui" disabled={answer === null} onClick={() => dispatch({ type: "finished" })} >Finish</button>
  );
}

export default NextButton;
