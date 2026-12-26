function OptionButton({ option, onAnswer, selectedOption, correctAnswer }) {
     let resultClass = ''
     if (selectedOption) {
          if (option === correctAnswer) {
               resultClass = 'correct';
          } else if (option === selectedOption) {
               resultClass = 'incorrect';
          }
     }

     return (
          <button
               onClick={() => onAnswer(option)}
               className={`option-btn ${resultClass}`}
               disabled={false}
          >
               {option}
          </button>
     );
}

export default OptionButton;