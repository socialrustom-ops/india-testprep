const express = require('express');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
const PORT = 3000;

// This tells the server where your HTML/CSS files are
app.use(express.static('public'));
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// This is the "Route" that generates the test
app.post('/generate-test', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
        // We ask Gemini to give us 5 questions in a very specific format
        const prompt = "Generate 5 multiple choice questions for Class 10 Physics Chapter 1. Return them as a simple JSON array of objects. Each object should have: question, options (array of 4), and answer.";
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        // Sometimes AI adds extra text, this helps clean it to just the JSON
        const cleanJson = text.replace(/```json|```/g, "");
        
        res.json(JSON.parse(cleanJson));
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ error: "Failed to generate test. Check your API key!" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running!`);
    console.log(`🔗 Click here to see your site: http://localhost:${PORT}`);
});