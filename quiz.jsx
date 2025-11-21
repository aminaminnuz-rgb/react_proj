import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Quiz({ setPage, user }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes in seconds

  // Fetch questions from backend
  useEffect(() => {
    axios.get("http://localhost:5000/questions")
      .then(res => setQuestions(res.data))
      .catch(err => console.log(err));
  }, []);

  // Timer logic
  useEffect(() => {
    if (score !== null) return; // Stop timer after quiz submitted

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          submitQuiz(); // Auto-submit when timer reaches 0
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [score]);

  const choose = (id, opt) => {
    setAnswers({ ...answers, [id]: opt });
  };

  const submitQuiz = () => {
    let s = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct_option) s++;
    });
    setScore(s);
  };

  // Convert timeLeft to HH:MM:SS
  const formatTime = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2,"0")}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`;
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quiz</h2>

      {/* Timer Display */}
      <h3 style={{ color: "red" }}>Time Left: {formatTime(timeLeft)}</h3>

      {questions.map((q, i) => (
        <div key={q.id} style={{ marginBottom: "15px" }}>
          <h3>{i + 1}. {q.question_text}</h3>
          {[q.option1, q.option2, q.option3, q.option4].map((opt, idx) => (
            <button
              key={idx}
              onClick={() => choose(q.id, idx + 1)}
              style={{
                display: "block",
                margin: "5px 0",
                background: answers[q.id] === idx + 1 ? "#d1e7ff" : "#f0f0f0",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                cursor: "pointer",
                width: "100%",
                textAlign: "left"
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      ))}

      {/* Submit Button */}
      {score === null && (
        <button
          onClick={submitQuiz}
          style={{
            marginTop: 10,
            padding: "10px 15px",
            fontSize: "16px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      )}

      {/* Score Display */}
      {score !== null && (
        <h3 style={{ marginTop: 20 }}>Your Score: {score} / {questions.length}</h3>
      )}

      <button
        onClick={() => setPage("dashboard")}
        style={{ marginTop: 10 }}
      >
        Back to Dashboard
      </button>
    </div>
  );
}
