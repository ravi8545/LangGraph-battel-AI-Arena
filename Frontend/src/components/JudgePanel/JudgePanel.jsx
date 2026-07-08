/** Judge Panel Component */
function JudgePanel({ judge, animClass = '' }) {
  const winner = judge.solution_1_score > judge.solution_2_score ? 'Solution 1' : 'Solution 2'

  return (
    <div className={`judge-panel glass-panel ${animClass}`}>
      <div className="judge-bg" />

      <div className="judge-inner">
        <div className="judge-content">
          <div className="judge-header">
            <span className="material-symbols-outlined filled">gavel</span>
            <h2>Judge Recommendation</h2>
          </div>

          <div className="judge-reasoning sol1">
            <h4>⚡ Solution 1 — Score: {judge.solution_1_score}/10</h4>
            <p>{judge.solution_1_reasoning}</p>
          </div>

          <div className="judge-reasoning sol2">
            <h4>🔮 Solution 2 — Score: {judge.solution_2_score}/10</h4>
            <p>{judge.solution_2_reasoning}</p>
          </div>
        </div>

        <div className="verdict-box">
          <span className="verdict-label">Verdict</span>
          <div className="verdict-badge">🏆 Winner: {winner}</div>
        </div>
      </div>
    </div>
  )
}

export default JudgePanel
