import { useState } from 'react'
import flashcards from "./data"
import OptionButton from './components/OptionButton'

function randomNumber(max) {
     return Math.floor(Math.random() * max);
}

function App() {
     const [cardIndex, setCardIndex] = useState(randomNumber(flashcards.length));
     const currentFlashcard = flashcards[cardIndex];
     const [score, setScore] = useState(0);
     const [selectedOption, setSelectedOption] = useState(null);

     function handleAnswer(selectedOption) {
          setSelectedOption(selectedOption);
          if (selectedOption === currentFlashcard.back) {
               console.log("Correct!");
               setScore(prevScore => prevScore + 1);
          } else {
               console.log("Incorrect!");
               setScore(0);
          }

          setTimeout(() => {
               setSelectedOption(null);
               const nextIndex = (cardIndex + 1) % flashcards.length;
               setCardIndex(nextIndex);
          }, 2000);

     }

     return (
          <main className='App'>
               <header>
                    <h2>Quizlette</h2>

                    <span>Score: <strong>{score}</strong></span>
               </header>

               <div className="flashcard">
                    <h3>{currentFlashcard.front}</h3>
               </div>

               <div className="answers">
                    {currentFlashcard.options.map((option, index) => (
                         <OptionButton
                              key={index}
                              option={option}
                              onAnswer={handleAnswer}
                              selectedOption={selectedOption}
                              correctAnswer={currentFlashcard.back}
                         />
                    ))}
               </div>

               <p className="game-hint">
                    Every correct answer gives you 1 points. One wrong answer resets the score.
               </p>
          </main>
     )
}

export default App