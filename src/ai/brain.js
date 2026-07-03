import { analyzeWithPrototypeBrain } from "./prototypeBrain.js";

export async function analyzeScreen({ imageDataUrl, question }) {
  return analyzeWithPrototypeBrain({
    imageDataUrl,
    question
  });
}