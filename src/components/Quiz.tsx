import React, { useState } from 'react';
// default import ашиглан хаалтгүй оруулж ирлээ
import QuizCore from '../core/QuizCore'; 
import './Quiz.css';

// 1. Core логикийн шинэ хувийг (instance) үүсгэх
const quizLogic = new QuizCore();

const Quiz: React.FC = () => {
  // 2. React-ийн төлөвүүдийг (state) үүсгэх
  const [currentQuestion, setCurrentQuestion] = useState(quizLogic.getCurrentQuestion());
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  // 3. Хариулт сонгох үед ажиллах функц
  const handleOptionSelect = (option: string) => {
    setSelectedAnswer(option);
    quizLogic.answerQuestion(option); // Core-д хариултыг хадгалах
  };

  // 4. "Next" эсвэл "Submit" товч дарах үед
  const handleNext = () => {
    if (quizLogic.hasNextQuestion()) {
      quizLogic.nextQuestion();
      setCurrentQuestion(quizLogic.getCurrentQuestion());
      setSelectedAnswer(null); // Сонголтыг дараагийн асуултанд зориулж хоослох
    } else {
      setIsFinished(true); // Асуулт дууссан бол төлөвийг өөрчлөх
    }
  };

  // 5. Хэрэв дууссан бол оноог харуулах хэсэг
  if (isFinished) {
    return (
      <div className="quiz-container">
        <h2>Асуулт хариулт дууслаа!</h2>
        <p className="score-display">
          Таны оноо: <strong>{quizLogic.getScore()} / {quizLogic.getTotalQuestions()}</strong>
        </p>
        <button onClick={() => window.location.reload()} className="restart-btn">
          Дахин эхлэх
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="question-card">
        <h2>{currentQuestion?.question}</h2>
        <div className="options">
          {currentQuestion?.options.map((option) => (
            <button
              key={option}
              // Хэрэв сонгосон хариулт мөн бол 'selected' гэдэг CSS класс нэмэх
              className={`option-btn ${selectedAnswer === option ? 'selected' : ''}`}
              onClick={() => handleOptionSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
        
        <button 
          className="next-btn"
          onClick={handleNext} 
          disabled={!selectedAnswer} // Хариулт сонгоогүй бол товчийг идэвхгүй болгох
        >
          {quizLogic.hasNextQuestion() ? 'Дараагийн асуулт' : 'Илгээх'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;