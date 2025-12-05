import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [topic, setTopic] = useState('');
    const navigate = useNavigate();

    const handleStartQuiz = () => {
        navigate('/quiz', { state: { topic } });
    };

    return (
        <div className="home-container">
            <h1 className="home-title">Welcome to <span className="highlight">QuizMaster</span></h1>
            <p className="home-subtitle">Test your knowledge or generate a unique quiz on any topic instantly with AI.</p>

            <div className="input-group">
                <input
                    type="text"
                    placeholder="Enter a topic (e.g., Space, History)"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="topic-input"
                />
                <button onClick={handleStartQuiz} className="start-btn">
                    Start Quiz
                </button>
            </div>
        </div>
    );
}

export default Home;
