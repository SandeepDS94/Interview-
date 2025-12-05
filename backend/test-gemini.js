const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI("AIzaSyADxLvOwC9MhVzbOZoYnxtp8-KE8dk03lQ");

async function run() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = "Write a story about a magic backpack.";
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log(text);
    } catch (error) {
        console.error("Error:", error);
    }
}

run();
