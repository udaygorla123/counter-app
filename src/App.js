import { useState } from "react";
import "./App.css";
import ScoreCard from "./components/scoreCard/ScoreCard";
import ScoreCardOperations from "./components/scoreCardOperations/ScoreCardOperations";
function App() {
  let [score, scoreFun] = useState(10);
  console.log("app component rendering", score);
  //let counter = 0;

  function incrementCounter(value) {
    console.log("Iam incrementing");
    score = score + value;
    scoreFun(score);
    console.log("updated counter", score);
  }

  //function normalTestFun() {
  //  console.log("Hi Hi Hi");
  //}

  return (
    <div>
      <ScoreCard score={score} />
      <ScoreCardOperations incrementScore={incrementCounter} />
    </div>
  );
}

export default App;
