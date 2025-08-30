
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Yaounde", "Paris", "Acra", "Lagos"],
        answer: "Paris"
    },
    {
        question: "How many borns are in the human body?",
        options: [100, 204, 206, 150],
        answer: 206
    },
    {
        question: "Which is the larges continent in the world?",
        options: ["Africa", "North America", "Europe", "Asia"],
        answer: "Asia"
    },
    {
        question: "Which club won the fifa club world cup 2025?",
        options: ["Cheasee", "intermami", "Real madre", "Paris"],
        answer: "Cheasee"
    },
    {
        question: "Which is the most tricky player?",
        options: ["Ronaldo", "Messi", "Nethma", "Abobaca"],
        answer: "Messi"
    }
];



const mainQuestionEl = document.querySelector('.main-question');
const questionNo = document.querySelector('.question-no');
// const anwBtns = document.querySelectorAll('.anw-btn');
const anwBtns = document.querySelector('.anw-btn');
const anwsersEl = document.querySelector('.anwsers');
const nextBtnEl = document.querySelector('.next-btn');

const anwser1 = document.querySelectorAll('.anwser');
const questionDescribe = document.querySelector('.question-describe');

// create account el
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const pwd = document.getElementById('pwd');
const primaryBtn = document.getElementById('primaryBtn');
const errorHandle = document.querySelector('.error-handle');
const createAccountSection  = document.getElementById('create-account-section');

const questionsCategorySection = document.getElementById('questions-category-section');
const appSection = document.getElementById('app-section');

questionsCategorySection.classList.add('hide-quiz-category-field');
appSection.classList.add('hide-app-section');
// createAccountSection.classList.add('show-account-field');

let questionIndex = 0; 
let score = 0;
nextBtnEl.style.display = "none";

function clearDom(questionIndex, currentQestion) {
    if (questionIndex >= 1) {
        questionIndex--;
    }
    let preAnwser = questions[questionIndex]
    preAnwser.options.forEach((option) => {
        let button = document.createElement("button");
        button.className = "anw-btn";
        button.innerHTML = option;
        anwsersEl.appendChild(button);
        button.style.display = 'none';
    });
    console.log(preAnwser.options) 
}


function setQuestionAnwser() {
    let currentQestion = questions[questionIndex];
    clearDom(questionIndex, currentQestion);

    questionNo.innerHTML = questionIndex + 1;
    mainQuestionEl.innerHTML = currentQestion.question;

    currentQestion.options.forEach((option) => {
        let button = document.createElement("button");
        button.className = "anw-btn";
        button.innerHTML = option;
        anwsersEl.appendChild(button);
    });
}

// nextBtnEl.addEventListener('click' , nextQuestion);

function nextQuestion() {
    questionIndex++;
    setQuestionAnwser();
}


// setQuestionAnwser();



// NEW APPROCH

let optionIndex = 0;

function setQuestionAnwserCha() {
    let currentQestion = questions[questionIndex];
    questionNo.innerHTML = questionIndex + 1;
    mainQuestionEl.innerHTML = currentQestion.question;
    console.log(anwser1)
    anwser1.innerHTML = currentQestion.options[optionIndex];
    anwser1.forEach((anwser) => {
        anwser.innerHTML = currentQestion.options[optionIndex];
        optionIndex++;

        anwser.addEventListener('click' , userChoice)
    });
}

function userChoice(event) {
    let useranwser = event.target;
    let correctAnswer = questions[questionIndex].answer;

    if (useranwser.innerHTML == correctAnswer) { 
        score++;
        useranwser.className += " correct"; 
    } else {
        useranwser.className += " incorrect"; 
    }

    nextQuestionCha();
    console.log(useranwser)  
}
// nextBtnEl.addEventListener('click' , nextQuestionCha);

function nextQuestionCha() {
    questionIndex++;
    optionIndex = 0;

    if (questionIndex < questions.length) {
        setQuestionAnwserCha(); 
    } else {
        showResult();
    }
}

function showResult() {
    anwsersEl.remove();
    nextBtnEl.style.display = 'none';
    questionDescribe.innerHTML = `You score ${score} / ${questions.length}`;
}


setQuestionAnwserCha();




primaryBtn.addEventListener('click', emailValidation)

function emailValidation() {
    if (fullName.value.trim().search(' ') !== -1) {
        errorHandle.innerHTML = "";

        if (email.value.match(/[a-zA-Z0-9-_\.]+[@]+[a-zA-Z]+[\.]+[a-zA-Z]/)) {
            errorHandle.innerHTML = "";

            if (pwd.value.match(/[a-zA-Z0-9]+[@#$]/)) {
                errorHandle.style.color = "green";
                errorHandle.innerHTML = "Processing your informations...";

                setTimeout(function() {
                    errorHandle.innerHTML = "Your account has been created.";
                }, 3000);

                setTimeout(function() {
                    createAccountSection.classList.add('hide-account-field');
                    questionsCategorySection.classList.remove('hide-quiz-category-field');
                }, 6000);

            } else {
                errorHandle.innerHTML = "Enter a strong password with (@, #, $) at the end";
            }
        } else { 
            errorHandle.innerHTML = "Please enter a valid email";
        }
    } else {
        errorHandle.innerHTML = "Enter your full name";
    }
}




function randFootballQestions() {
    questionsCategorySection.classList.add('hide-quiz-category-field');
    appSection.classList.remove('hide-app-section');
}



// function reset(wholeQuestion) {
//     let question = wholeQuestion.question;
//     let options = wholeQuestion.options;
//     let correctAnwser = wholeQuestion.answer;
//     console.log(question,options,correctAnwser)

//     mainQuestionEl.innerHTML = wholeQuestion.question; 
//     questionNo.innerHTML = questionIndex + 1;

//     wholeQuestion.options.forEach((option) => {
//         let button = document.createElement("button");
//         button.className = "anw-btn";
//         button.innerHTML = option;
//         anwsersEl.appendChild(button);

//         button.addEventListener('click' , userAnswer);
//     });
// }


// function showQuestion() {
//     let currentQestion = questions[questionIndex];
//     reset(currentQestion);

    

    
// }


// function userAnswer(event) {

//     let userChoice = event.target;
//     let correvtAnswer = questions[questionIndex].answer;

//     // when user anwser is correct
//     if (userChoice.innerHTML === correvtAnswer) {
//         score + 1; 
//         userChoice.style.backgroundColor = "green";  
//     } else {
//         userChoice.style.backgroundColor = "red"; 
//         // userChoice.style.cursor = "not-allowed";
//     }

// }


// nextBtnEl.addEventListener('click' , () => {
    
//     if (questionIndex < questions.length) {
//         questionIndex += 1; 
//         showQuestion();
//     } else {
//         showResult(); 
//         nextBtnEl.style.display = 'none';
//     }
//     console.log(anwsersEl)
// });


// function showResult() {
//     mainQuestionEl.innerHTML = `You scored ${score} / 3`;
//     questionNo.innerHTML = "";
//     // anwsersEl.innerHTML = "";
//     // nextBtnEl.style.display = "none";
// }

// showQuestion();
// showQuestion();
// showQuestion();
// showQuestion();