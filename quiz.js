// Prompt Quizzer - Lab Assignment 4

// Array containing quiz questions and answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is used to structure web pages?",
        answer: "html"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which programming language is commonly used for web interactivity?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Ask question and get user input
        const userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
        );

        // Stop if the user presses Cancel
        if (userAnswer === null) {
            alert("Quiz cancelled.");
            return;
        }

        // Convert answer to lowercase and remove spaces
        const normalizedAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            score++;

            alert("Correct! Well done.");

        } else {

            alert(
                `Wrong answer! The correct answer is: ${quizQuestions[i].answer}`
            );

        }
    }

    // Display final score
    alert(
        `Quiz Over!\nYour final score is ${score} out of ${quizQuestions.length}.`
    );
}

// Start the quiz
runQuiz();