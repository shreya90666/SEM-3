// ================================
// QUIZ QUESTIONS
// ================================

const questions = [

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "variable",
            "var",
            "int",
            "define"
        ],
        answer: 1
    },

    {
        question: "What is the output of typeof 25?",
        options: [
            "number",
            "integer",
            "float",
            "value"
        ],
        answer: 0
    },

    {
        question: "Which symbol is used to create an array in JavaScript?",
        options: [
            "( )",
            "{ }",
            "[ ]",
            "< >"
        ],
        answer: 2
    },

    {
        question: "Which keyword is used to define a function?",
        options: [
            "function",
            "method",
            "define",
            "func"
        ],
        answer: 0
    },

    {
        question: "Which keyword allows a variable's value to be changed later?",
        options: [
            "const",
            "fixed",
            "let",
            "static"
        ],
        answer: 2
    }

];


// ================================
// GET HTML ELEMENTS
// ================================

const infoPage = document.getElementById("infoPage");

const quizPage = document.getElementById("quizPage");

const resultPage = document.getElementById("resultPage");

const infoForm = document.getElementById("infoForm");

const questionContainer =
    document.getElementById("questionContainer");

const nextButton =
    document.getElementById("nextButton");

const questionNumber =
    document.getElementById("questionNumber");


// ================================
// VARIABLES
// ================================

let currentQuestion = 0;

let score = 0;

let userName = "";

let answered = false;


// ================================
// START QUIZ
// ================================

infoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    userName =
        document.getElementById("name").value;

    infoPage.classList.add("hidden");

    quizPage.classList.remove("hidden");

    showQuestion();

});


// ================================
// SHOW QUESTION
// ================================

function showQuestion() {

    let q = questions[currentQuestion];

    // Reset answer status
    answered = false;

    // Disable Next button
    nextButton.disabled = true;


    // Question number
    questionNumber.innerText =
        "Question " +
        (currentQuestion + 1) +
        " of " +
        questions.length;


    // Create question
    let html = "";

    html += '<div class="question">';

    html += "<h2>" + q.question + "</h2>";


    // Create options
    q.options.forEach(function(option, index) {

        html +=
            '<label class="option">' +

            '<input type="radio" ' +
            'name="answer" ' +
            'value="' + index + '">' +

            '<span>' + option + '</span>' +

            '</label>';

    });


    // Feedback area
    html += '<div id="feedback"></div>';

    html += "</div>";


    questionContainer.innerHTML = html;


    // Add change event to every option
    let options =
        document.querySelectorAll(
            'input[name="answer"]'
        );


    options.forEach(function(option) {

        option.addEventListener(
            "change",
            checkAnswer
        );

    });


    // Last question button
    if (currentQuestion === questions.length - 1) {

        nextButton.innerText = "Finish Quiz ✓";

    } else {

        nextButton.innerText = "Next Question →";

    }

}


// ================================
// CHECK ANSWER IMMEDIATELY
// ================================

function checkAnswer(event) {

    // Prevent changing answer again
    if (answered) {
        return;
    }

    answered = true;


    // Get selected answer
    let selectedAnswer =
        parseInt(event.target.value);


    // Get correct answer
    let correctAnswer =
        questions[currentQuestion].answer;


    // Get all options
    let options =
        document.querySelectorAll(
            'input[name="answer"]'
        );


    // Disable all options
    options.forEach(function(option) {

        option.disabled = true;

    });


    // Get feedback box
    let feedback =
        document.getElementById("feedback");


    // Check answer
    if (selectedAnswer === correctAnswer) {

        score++;

        feedback.innerText =
            "✅ Correct! Great job!";

        feedback.className = "correct";

        // Add green class to selected option
        event.target.parentElement.classList.add(
            "correct-option"
        );

    } else {

        feedback.innerText =
            "❌ Wrong answer! The correct answer is: " +
            questions[currentQuestion].options[correctAnswer];

        feedback.className = "wrong";

        // Add red class to selected option
        event.target.parentElement.classList.add(
            "wrong-option"
        );

        // Highlight correct answer
        options[correctAnswer]
            .parentElement
            .classList.add("correct-option");
    }


    // Enable next button
    nextButton.disabled = false;

}


// ================================
// NEXT BUTTON
// ================================

nextButton.addEventListener("click", function() {

    // Don't move until answer is selected
    if (!answered) {

        alert("Please select an answer first!");

        return;

    }


    // Move to next question
    currentQuestion++;


    // More questions available
    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// ================================
// SHOW RESULT
// ================================

function showResult() {

    quizPage.classList.add("hidden");

    resultPage.classList.remove("hidden");


    document.getElementById("resultName").innerText =
        "Well done, " + userName + "!";


    document.getElementById("score").innerText =
        score + " / " + questions.length;


    let message;


    if (score === questions.length) {

        message =
            "🔥 Perfect! You know your JavaScript basics.";

    }

    else if (score >= 3) {

        message =
            "🌿 Good job! Keep practicing JavaScript.";

    }

    else {

        message =
            "📚 Keep learning! Practice makes perfect.";

    }


    document.getElementById("resultMessage").innerText =
        message;

}


// ================================
// RESTART QUIZ
// ================================

function restartQuiz() {

    score = 0;

    currentQuestion = 0;

    answered = false;

    resultPage.classList.add("hidden");

    infoPage.classList.remove("hidden");

    infoForm.reset();

}
document.addEventListener("keydown", (event) => {
    if (quizPage.classList.contains("hidden") || event.repeat) return;
    if (!answered && /^[1-4]$/.test(event.key)) {
        document.querySelectorAll('input[name="answer"]')[Number(event.key) - 1].click();
    } else if (answered && event.key === "Enter") {
        event.preventDefault();
        nextButton.click();
    }
});
