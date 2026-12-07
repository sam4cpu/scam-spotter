import { SAFETY_STEPS } from "../data/safetysteps";

// The "what to do if you fell for a scam" steps. Written in a calm tone,
// so players are not afraid to seek help.
function SafetySteps() {
  return (
    <ol className="safety-steps">
      {SAFETY_STEPS.map((step) => (
        <li key={step.title}>
          <strong>{step.title}.</strong> {step.detail}
        </li>
      ))}
    </ol>
  );
}

export default SafetySteps;