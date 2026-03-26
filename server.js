const express = require("express");
const fetch = require("node-fetch");

console.log("Server starting...");

const app = express();
app.use(express.json());

app.post("/ask", async (req, res) => {
    const prompt = req.body.prompt;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": "Bearer YOUR_API_KEY",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: "You help with homework and puzzles. Keep answers simple." },
                    { role: "user", content: prompt }
                ]
            })
        });

        const data = await response.json();

        res.json({
            reply: data.choices[0].message.content
        });

    } catch (error) {
        res.json({ reply: "Server error" });
    }
});

app.listen(3000, () => console.log("Running on port 3000"));