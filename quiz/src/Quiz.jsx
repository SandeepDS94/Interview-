import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

function Quiz() {
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isAnswerProcessed, setIsAnswerProcessed] = useState(false);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const topic = location.state?.topic;
                let response;
                if (topic) {
                    response = await axios.post('http://localhost:5000/api/generate-quiz', { topic });
                } else {
                    response = await axios.get('http://localhost:5000/api/questions');
                }
                setQuestions(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching questions:", error);
                setLoading(false);
            }
        };
        fetchQuestions();
    }, [location.state]);

    const handleAnswerOptionClick = (selectedOption) => {
        if (isAnswerProcessed) return; // Prevent multiple clicks

        setSelectedAnswer(selectedOption);
        setIsAnswerProcessed(true);

        const isCorrect = selectedOption === questions[currentQuestion].answer;

        if (isCorrect) {
            setScore(score + 1);
        }

        // Delay to show feedback
        setTimeout(() => {
            const nextQuestion = currentQuestion + 1;
            if (nextQuestion < questions.length) {
                setCurrentQuestion(nextQuestion);
                setSelectedAnswer(null);
                setIsAnswerProcessed(false);
            } else {
                setShowScore(true);
            }
        }, 1000); // 1 second delay
    };

    const getOptionClass = (option) => {
        if (!selectedAnswer) return "option-btn";

        const correctAnswer = questions[currentQuestion].answer;

        if (option === correctAnswer) {
            return "option-btn correct"; // Always show correct answer in green
        }

        if (option === selectedAnswer && option !== correctAnswer) {
            return "option-btn incorrect"; // Show wrong selection in red
        }

        return "option-btn";
    };

    if (loading) {
        return (
            <div className="quiz-fullscreen">
                <div className="loading-spinner"></div>
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div className="quiz-fullscreen">
                <div className="container"><h2>No questions found. Please try again.</h2></div>
            </div>
        );
    }

    return (
        <div className="quiz-fullscreen">
            <div className="quiz-container">
                {showScore ? (
                    <div className="score-section">
                        <h2 className="score-title">Quiz Completed!</h2>
                        <div className="score-value">
                            You scored {score} out of {questions.length}
                        </div>
                        <div className="action-buttons">
                            <button className="restart-btn" onClick={() => window.location.reload()}>Play Again</button>
                            <button className="home-btn" onClick={() => navigate('/')}>Home</button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="quiz-header">
                            <span className="question-count">
                                Question {currentQuestion + 1}/{questions.length}
                            </span>
                            {/* Timer could go here */}
                        </div>
                        <div className="question-text">
                            {questions[currentQuestion].question}
                        </div>
                        <div className="options-grid">
                            {questions[currentQuestion].options.map((option, index) => (
                                <button
                                    key={index}
                                    className={getOptionClass(option)}
                                    onClick={() => handleAnswerOptionClick(option)}
                                    disabled={isAnswerProcessed}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Quiz;
