"use strict"



class Question {
    constructor(_title, _options, _corrAns) {
        this.title = _title;
        this.options = _options;
        this.correctAnswer = _corrAns;
    }

    getDomNodes(mainQuestionNo) {
        let questionsDiv = document.createElement("div");
        questionsDiv.className = "questions";

        let questionDescribe = document.createElement("div");
        questionDescribe.className = "question-describe";
        let questionNo = document.createElement("span");
        questionNo.className = "question-no";
        questionNo.textContent = mainQuestionNo + ')';
        let mainQuestion = document.createElement("span");
        mainQuestion.className = "main-question";
        mainQuestion.textContent = this.title;

        let answerDiv = document.createElement("div");
        answerDiv.className = "anwsers";
        const optionButtons = [];
        for (let item of this.options) {
            let answerBtn = document.createElement("button"); 
            answerBtn.className = "anw-btn";
            answerBtn.textContent = item;
            answerDiv.appendChild(answerBtn);
            optionButtons.push(answerBtn);
        }

        questionDescribe.append(questionNo, mainQuestion);
        questionsDiv.append(questionDescribe, answerDiv);

        return {mainNode: questionsDiv, optionButtons: optionButtons};
    }
    
}


class QuestionCategory {
    constructor(_category, _questions) { 
        this.category = _category;
        this.questions = _questions;
        this.currentIdx = 0;
        this.userAnswers = [];
        this.score = 0;
    }

    displayRestartMenuBtn() {
        let btnDiv = document.createElement("div");

        let restartBtn = document.createElement("button");
        restartBtn.className = "primary-btn";
        restartBtn.textContent = "Restart";

        let menuBtn = document.createElement("button");
        menuBtn.className = "primary-btn";
        menuBtn.textContent = "Menu";
        const mountNextBtn = document.querySelector(".app-container");

        btnDiv.append(restartBtn, menuBtn);
        mountNextBtn.appendChild(btnDiv);

        restartBtn.addEventListener('click', () => {
            restartBtn.style.display = "none"; 
            btnDiv.remove();
            this.restartQuiz();
        });

        menuBtn.addEventListener("click", () => {
            questionsCategorySection.classList.remove('hide-quiz-category-field');
            menuBtn.style.display = "none";
            this.cleanUp();
            btnDiv.remove();
            this.restartQuiz();
        });
    }

    showCategoryTitle() {
        // let categoryTitleEl = document.createElement('p');
        // categoryTitleEl.className = "category-title";
        const categoryTitleEl = document.querySelector(".category-title");
        categoryTitleEl.textContent = this.category;
        const mountNode = document.querySelector(".app-container");
        mountNode.appendChild(categoryTitleEl);
    }

    start() {
        this.displayQuestionAtIdx(0);

        this.showCategoryTitle();

        // let preBtn = document.createElement("button");
        // preBtn.className = "primary-btn";
        // preBtn.textContent = "Previous";
        // mountNextBtn.appendChild(preBtn);

        // preBtn.addEventListener('click', function() {
        //     premierLeagueCategory.previousQuestion();
        // })
    }

    clearCurrentQuestion() {
        const categoryTitleEl = document.querySelector('.category-container');
        categoryTitleEl.innerHTML = "";
    }

    cleanUp() {
        this.clearCurrentQuestion();
        const categoryTitleEl = document.querySelector(".category-title");
        categoryTitleEl.textContent = "";
    }

    handleOptionSelected(optionButton, correctAnswer) {
        if (optionButton.textContent == correctAnswer) {
            optionButton.style.backgroundColor = "green";
            optionButton.style.color = "white";

            this.score++;

            setTimeout(() => {
                this.nextQuestion();
            }, 300);
        } else {
            optionButton.style.backgroundColor = "red"; 
            optionButton.style.color = "white";

            setTimeout(() => {
                this.nextQuestion();
            }, 300);
        }
    }

    displayQuestionAtIdx(idx) {
        let questionAtIndex = this.questions[idx];
        const questionNode = questionAtIndex.getDomNodes(idx + 1);
        this.clearCurrentQuestion();
        const mountNode = document.querySelector('.category-container');
        mountNode.appendChild(questionNode.mainNode);
        questionNode.optionButtons.forEach((optionButton) => {
            optionButton.addEventListener('click', () => {
                this.handleOptionSelected(optionButton, questionAtIndex.correctAnswer)
            });
        });
    }

    nextQuestion() {
        this.currentIdx++;
        if (this.currentIdx < this.questions.length) {
            this.displayQuestionAtIdx(this.currentIdx);
        } else {
            this.result();
        }
    }
    
    restartQuiz() {
        this.currentIdx = 0;
        this.score = 0;
        this.start();
    }

    result() {
        this.clearCurrentQuestion();
        const mountNode = document.querySelector('.category-container');
        let resultEl = document.createElement("p");
        resultEl.className = "result";
        resultEl.textContent = `You scored ${this.score} / ${this.questions.length}`;
        
        if (this.score < Math.floor(((this.questions.length)/2))) {
            resultEl.style.color = "red";
            mountNode.appendChild(resultEl);
        } else {
            resultEl.style.color = "green";
            mountNode.appendChild(resultEl);
        }

        this.displayRestartMenuBtn();

    }

    previousQuestion() {
        if (this.currentIdx > 0) {
            this.currentIdx--;
            this.displayQuestionAtIdx(this.currentIdx);
        }
    }
    
}

