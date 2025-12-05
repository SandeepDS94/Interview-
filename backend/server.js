const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/mernproject')
    .then(() => console.log('MongoDB Connected to mernproject'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Quiz Schema
const quizSchema = new mongoose.Schema({
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    answer: { type: String, required: true } // The correct option string
});

const Quiz = mongoose.model('Quiz', quizSchema);

// Contact Schema
const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// Routes

// Submit Contact Form
app.post('/api/contact', async (req, res) => {
    const { name, description } = req.body;
    if (!name || !description) {
        return res.status(400).json({ message: "Name and Description are required" });
    }

    try {
        const newContact = new Contact({ name, description });
        await newContact.save();
        res.status(201).json({ message: "Message sent successfully!" });
    } catch (err) {
        res.status(500).json({ message: "Failed to send message", error: err.message });
    }
});

// Get all questions
app.get('/api/questions', async (req, res) => {
    try {
        const questions = await Quiz.find();
        res.json(questions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Helper to shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Open Trivia DB Categories Mapping
const triviaCategories = {
    "general": 9,
    "books": 10,
    "film": 11,
    "movies": 11,
    "music": 12,
    "science": 17,
    "computers": 18,
    "math": 19,
    "mythology": 20,
    "sports": 21,
    "geography": 22,
    "history": 23,
    "politics": 24,
    "art": 25,
    "celebrities": 26,
    "animals": 27,
    "vehicles": 28,
    "comics": 29,
    "gadgets": 30,
    "anime": 31,
    "cartoons": 32
};

// Generate Quiz using Hybrid Approach (QuizAPI + Open Trivia DB)
app.post('/api/generate-quiz', async (req, res) => {
    const { topic } = req.body;
    const apiKey = "ydjLw68lEZSbZn3zHye31nEGzxjVyZmbky9EA5LS";

    if (!topic) {
        return res.status(400).json({ message: "Topic is required" });
    }

    const normalizedTopic = topic.toLowerCase();

    // CHECK 1: Open Trivia DB (General Topics)
    if (triviaCategories[normalizedTopic]) {
        try {
            console.log(`Fetching from Open Trivia DB for: ${normalizedTopic}`);
            const categoryId = triviaCategories[normalizedTopic];
            const response = await axios.get(`https://opentdb.com/api.php?amount=5&category=${categoryId}&type=multiple`);

            if (response.data.results && response.data.results.length > 0) {
                const questions = response.data.results.map(q => {
                    // Decode HTML entities (basic handling)
                    const decodeHtml = (html) => {
                        return html.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
                    };

                    const options = shuffleArray([...q.incorrect_answers, q.correct_answer]).map(decodeHtml);

                    return {
                        question: decodeHtml(q.question),
                        options: options,
                        answer: decodeHtml(q.correct_answer)
                    };
                });
                return res.json(questions);
            }
        } catch (err) {
            console.error("Open Trivia DB Error:", err.message);
            // Fall through to QuizAPI if this fails
        }
    }

    // CHECK 2: QuizAPI (Technical Topics)
    try {
        console.log(`Fetching from QuizAPI for: ${topic}`);
        const response = await axios.get('https://quizapi.io/api/v1/questions', {
            headers: { 'X-Api-Key': apiKey },
            params: {
                limit: 10,
                tags: topic, // Try to filter by topic
            }
        });

        if (response.data.length > 0) {
            // Transform QuizAPI data
            const questions = response.data.map(q => {
                const options = Object.values(q.answers).filter(opt => opt !== null);
                let correctAnswer = "";
                for (const [key, value] of Object.entries(q.correct_answers)) {
                    if (value === "true") {
                        const answerKey = key.replace("_correct", "");
                        correctAnswer = q.answers[answerKey];
                        break;
                    }
                }
                return {
                    question: q.question,
                    options: options,
                    answer: correctAnswer
                };
            });
            return res.json(questions);
        }
    } catch (err) {
        console.error("QuizAPI Error:", err.message);
    }

    // FALLBACK: Random Technical Quiz
    try {
        console.log("Fallback: Fetching random technical questions.");
        const fallbackResponse = await axios.get('https://quizapi.io/api/v1/questions', {
            headers: { 'X-Api-Key': apiKey },
            params: { limit: 10 }
        });

        const questions = fallbackResponse.data.map(q => {
            const options = Object.values(q.answers).filter(opt => opt !== null);
            let correctAnswer = "";
            for (const [key, value] of Object.entries(q.correct_answers)) {
                if (value === "true") {
                    const answerKey = key.replace("_correct", "");
                    correctAnswer = q.answers[answerKey];
                    break;
                }
            }
            return {
                question: q.question,
                options: options,
                answer: correctAnswer
            };
        });
        res.json(questions);
    } catch (err) {
        res.status(500).json({ message: "Failed to generate quiz", error: err.message });
    }
});

// Seed questions (for initial setup)
app.post('/api/seed', async (req, res) => {
    const questions = [
        {
            question: "What is the capital of France?",
            options: ["Berlin", "Madrid", "Paris", "Lisbon"],
            answer: "Paris"
        },
        {
            question: "Which language runs in a web browser?",
            options: ["Java", "C", "Python", "JavaScript"],
            answer: "JavaScript"
        },
        {
            question: "What does CSS stand for?",
            options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
            answer: "Cascading Style Sheets"
        },
        {
            question: "What does HTML stand for?",
            options: ["Hypertext Markup Language", "Hypertext Markdown Language", "Hyperloop Machine Language", "Helicopters Terminals Motorboats Lamborginis"],
            answer: "Hypertext Markup Language"
        },
        {
            question: "What year was JavaScript launched?",
            options: ["1996", "1995", "1994", "none of the above"],
            answer: "1995"
        }
    ];

    try {
        await Quiz.deleteMany({}); // Clear existing
        const createdQuestions = await Quiz.insertMany(questions);
        res.status(201).json(createdQuestions);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
