// Tips shown before each level starts.
function Brief({ level, onBegin, onBack }) {
  return (
    <main className="screen">
      <h1>
        {level.title} ({level.difficulty})
      </h1>
      <p>
        You have {Math.floor(level.duration / 60)} minutes to check the inbox. Report any
        email you think is a scam, and choose why.
      </p>

      <h2>Tips for this level</h2>
      <ul>
        {level.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      <div className="button-row">
        <button type="button" onClick={onBegin}>
          Start level
        </button>
        <button type="button" onClick={onBack}>
          Back
        </button>
      </div>
    </main>
  );
}

export default Brief;