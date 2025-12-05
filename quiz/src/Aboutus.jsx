import React from 'react';
import './App.css';

const Aboutus = () => {
    return (
        <div className="about-container">
            <h1 className="about-title">About <span className="highlight">MERN Quiz</span></h1>
            <p className="about-subtitle">
                Revolutionizing the way you learn and test your knowledge through the power of AI.
            </p>

            <div className="mission-section">
                <h2>Our Mission</h2>
                <p>
                    To provide an engaging, dynamic, and limitless learning platform where curiosity meets technology.
                    Whether you're a developer, a student, or a trivia buff, MERN Quiz adapts to you.
                </p>
            </div>

            <div className="features-grid">
                <div className="feature-card">
                    <div className="feature-icon">🤖</div>
                    <h3>AI-Powered</h3>
                    <p>Generates unique quizzes on any topic instantly using advanced AI.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">⚡</div>
                    <h3>Real-Time</h3>
                    <p>Get instant feedback on your answers to learn as you go.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🌍</div>
                    <h3>Limitless Topics</h3>
                    <p>From Coding to History, explore quizzes on absolutely anything.</p>
                </div>
            </div>

            <div className="tech-stack-section">
                <h2>Built With</h2>
                <div className="tech-badges">
                    <span className="tech-badge">MongoDB</span>
                    <span className="tech-badge">Express</span>
                    <span className="tech-badge">React</span>
                    <span className="tech-badge">Node.js</span>
                </div>
            </div>
        </div>
    );
};

export default Aboutus;
