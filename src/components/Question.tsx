type FAQProps = {
  question: string;
  answer: string;

  selectedQuestion: string;
  setSelectedQuestion: (question: string) => void;
};

const Question = ({
  question,
  answer,
  selectedQuestion,
  setSelectedQuestion,
}: FAQProps) => {
  const questionHandler = (question: string, selectedQuestion: string) => {
    if (selectedQuestion === "") {
      setSelectedQuestion(question);
    } else if (selectedQuestion !== "" && selectedQuestion !== question) {
      setSelectedQuestion(question);
    } else {
      setSelectedQuestion("");
    }
  };

  const showQuestion = selectedQuestion === question;

  return (
    <div className="w-3/4 px-3 py-6 border-t border-[#8a8385] hover:border-black hover:text-black urbanist cursor-pointer flex flex-col gap-4">
      <span
        className={
          showQuestion
            ? "black-text cursor-pointer text-[19.2px]"
            : "text-[#8a8385] hover:text-black cursor-pointer text-[19.2px]"
        }
        onClick={() => questionHandler(question, selectedQuestion)}
      >
        {question}
      </span>

      <span
        className={
          showQuestion
            ? "urbanist gray-text text-[17.6px] max-h-fit transition-all duration-300"
            : "urbanist gray-text text-[17.6px] max-h-0 transition-all duration-300 overflow-hidden"
        }
      >
        {answer}
      </span>
    </div>
  );
};

export default Question;

// to do: animatie la actionarea elementelor
