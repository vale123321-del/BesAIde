import express from "express";
import { analyzeScreen } from "./src/ai/brain.js";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "30mb" }));
app.use(express.static("public"));

app.post("/api/analyze", async (req, res) => {
  try {
    const { imageDataUrl, question } = req.body;

    if (!imageDataUrl) {
      return res.status(400).json({
        error: "Missing imageDataUrl"
      });
    }

    const result = await analyzeScreen({
      imageDataUrl,
      question: question || "What should I do next?"
    });

    res.json(result);
  } catch (error) {
    console.error("Analysis failed:", error);

    res.status(500).json({
      error: "Analysis failed",
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`SightSeeing running at http://localhost:${PORT}`);
});