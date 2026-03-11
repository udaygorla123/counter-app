import "./ScoreCard.css";
function ScoreCard(props) {
  let { score } = props;
  return (
    <div className="scoreboard-container flex-center">
      <h1 className="score">{score}</h1>
    </div>
  );
}
export default ScoreCard;
