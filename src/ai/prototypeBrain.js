export async function analyzeWithPrototypeBrain({ question }) {
  return {
    label: "Click here",
    x: 640,
    y: 360,
    radius: 55,
    reason: question
      ? `PrototypeBrain received your question: "${question}"`
      : "PrototypeBrain marked the center of the screen."
  };
}