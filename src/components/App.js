
import Header from './Header'
import Main from './main'
import Loader from './Loader'
import Error from './Error'
import StartScreen from './startScreen'
import Question from './Question'
import NextButton from './NextButton'
import Progress from './Progress'
import FinishScreen from './FinishScreen'
import Timer from './Timer'
import { useEffect, useReducer, useMemo } from 'react';

const SECS_PER_QUESTION = 30;
const initialState = {
  questions: [],
  status: 'loading', // loading, error, success, active, finished
  index: 0,
  answer: null,
  points: 0,
  secondsRemaining: null,
}
function reducer(state, action) {
  console.log('Reducer called:', action.type, action, state);
  switch (action.type) {
    case 'dataReceived':
      return { ...state, questions: action.payload, status: 'ready' };
    case 'dataFailed':
      return { ...state, status: 'error' };
    case 'start':

      return { ...state, status: 'active', secondsRemaining: state.questions.length * SECS_PER_QUESTION };
    case 'newAnswer':
      const question = state.questions[state.index];
      return { ...state, answer: action.payload, points: action.payload === question.correctOption ? state.points + question.points : state.points };
    case 'nextQuestion':
      return { ...state, index: state.index + 1, answer: null };
    case 'finished':
      return { ...state, status: 'finished' };
    case 'restart':
      return { ...initialState, questions: state.questions, status: 'ready' };
      // return {...state, index: 0, points: 0, answer: null, status: 'ready'};
      case 'tick':
        return {
          ...state,
          secondsRemaining: state.secondsRemaining - 1,
          status: state.secondsRemaining === 0 ? 'finished' : state.status
        };
    default:
      throw new Error('Unknown action type: ' + action.type);
  }
}
function App() {
  const [{ questions, status, index, answer, points, secondsRemaining }, dispatch] = useReducer(reducer, initialState);

  const numQuestions = questions.length;
  const maxPoints = useMemo(() => {
    console.log('Calculating maxPoints');
    return questions.reduce((prev, curr) => prev + curr.points, 0);
  }, [questions]);

  useEffect(function () {
    console.log('useEffect called: fetching questions');
    fetch("http://localhost:8000/questions")
      .then(res => res.json())
      .then(data => dispatch({ type: 'dataReceived', payload: data }))
      .catch(err => dispatch({ type: 'dataFailed' }))
  }, []);
  return (
    <div className="app">
      <Header />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
            <Progress
              index={index}
              numQuestions={numQuestions}
              points={points}
              maxPoints={maxPoints}
              answer={answer}
            />
            <Question
              question={questions[index]}
              dispatch={dispatch}
              answer={answer}
            />
            <footer>
              <Timer dispatch={dispatch} secondsRemaining={secondsRemaining} />
              <NextButton
                dispatch={dispatch}
                answer={answer}
                index={index}
                numQuestions={numQuestions}
              />
            </footer>
          </>
        )}
        {status === "finished" && (
          <FinishScreen
            points={points}
            maxPossiblePoints={maxPoints}
            dispatch={dispatch}
          />
        )}
      </Main>
    </div>
  );
}

export default App;
