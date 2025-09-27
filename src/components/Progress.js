const Progress = ({ index, numQuestions, points, maxPoints, answer }) => {
  return (
    <header className="progress">
      <progress value={index + Number(answer !== null)} max={numQuestions} />
      <p>
        Question <strong>{index + 1}</strong> of {numQuestions}
      </p>
      <p>
        Points:{" "}
        <strong>
          {points}/{maxPoints}
        </strong>
      </p>
    </header>
  );
};

export default Progress;
