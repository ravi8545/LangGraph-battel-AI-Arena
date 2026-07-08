import express from 'express';
import cors from 'cors';
import runGraph from './ai/graph.ai.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
   const result = await runGraph("Who is Bhagat Singh?");
    res.json(result);

});

app.post("/battle", async (req, res) => {
    const { problem } = req.body;
    if (!problem || typeof problem !== "string") {
        res.status(400).json({ error: "A 'problem' string is required." });
        return;
    }
    try {
        const result = await runGraph(problem);
        res.json(result);
    } catch (err: any) {
        console.error("Battle error:", err.message);
        res.status(500).json({ error: err.message || "Something went wrong. Please try again." });
    }
});

export default app;
