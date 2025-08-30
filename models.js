"use strick"


class questionCategoryTitles {
    constructor(_questionTitles) {
        this.questionTitles = _questionTitles;
    }

    displayQuestionTitles() {
        this.questionTitles.forEach((questionTitle) => {
            let TitleEl = document.createElement("li");
            TitleEl.textContent = questionTitle;
            const questionTitlesEl = document.getElementById("questionTitles");
            questionTitlesEl.appendChild(TitleEl);
        })
    }
}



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

    // displayRestartBtn() {
    //     let restartBtn = document.createElement("button");
    //     restartBtn.className = "primary-btn";
    //     restartBtn.textContent = "Restart";
    //     const mountNextBtn = document.querySelector(".app-container");
    //     mountNextBtn.appendChild(restartBtn);

    //     restartBtn.addEventListener('click', () => {
    //         restartBtn.style.display = "none"; 
    //         this.restartQuiz();
    //     });

        
    // }

    // displayMenuBtn() {
    //     let menuBtn = document.createElement("button");
    //     menuBtn.className = "primary-btn";
    //     menuBtn.textContent = "Menu";
    //     const mountNextBtn = document.querySelector(".app-container");
    //     mountNextBtn.appendChild(menuBtn);
    //     menuBtn.addEventListener("click", () => {
    //         questionsCategorySection.classList.remove('hide-quiz-category-field');
    //         menuBtn.style.display = "none";
    //         this.restartQuiz();
    //     });
    // }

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

        // this.displayRestartBtn();

        // this.displayMenuBtn();

        this.displayRestartMenuBtn();

        // restartBtn.style.display = "block";
    }

    previousQuestion() {
        if (this.currentIdx > 0) {
            this.currentIdx--;
            this.displayQuestionAtIdx(this.currentIdx);
        }
    }
    
}

const premierLeagueQuestions = [
    new Question("Which player scored the fasetest hat-trick in the Premier League?", ["Erling Haaland", "Bukayo Saks", "Sadio Mane", "Mohamed Salah"], "Sadio Mane"),
    new Question("Which player, with 653 games, has made the most Premier League appearances", ["Gareth Barry", "Tosin Adarabioyo", "Amine Adli", "Zach Abbott"], "Gareth Barry"),
    new Question("How many clubs competed in the inaugural Premier League season", [25, 20, 10, 22], 22),
    new Question("With 202 clean sheets, whicht goalkeeper has the best record in the Premier League?", ["David Raya", "Matz Sels", "Peter Cech", "Roberto Clemente"], "Peter Cech"),
    new Question("When was the inaugural Premier League season?", [1981, 1992, 1985, 1990], 1992),
    new Question("With 260 goals, who is the Premier League's all-time top scorer?", ["Dominik Szoboszlai", "Nayef Aguerd", "Alan Shearer", "Ola Aina"], "Alan Shearer"),
    new Question("Which team won the first Premier League title?", ["Manchester United", "Real Madrid", "Barcelona", "Paris Saint-Germain"], "Manchester United"),
    new Question("What year was Premier League founded?", [1992, 1990, 1978, 1985], 1992),
    new Question("What was the highest-scoring match in Premier League history?", ["5-11", "5-0", "9-0", "2-10"], "9-0"),
    new Question("Who holds the record for most Premier League assists?", ["Alex Ferguson", "Ryan Giggs", "Andy Cole", "Alan Shearer"], "Ryan Giggs"),
    new Question("Who has won the most Premier League titles", ["Manchester City", "Liverpool", "Arsenal", "Manchester United"], "Manchester United"),
    new Question("Who won the Premier League in 1994", ["Blackburn Rovers", "Crystal Palace", "Barcelona", "Chelsea"], "Blackburn Rovers"),
    new Question("Who won the Premier League in 1997", ["Hove Albion", "Brentford", "Arsenal", "Brighton"], "Arsenal"),
    new Question("Who won the Premier League in 2005", ["Dortmund", "Chelsea", "Sri Lanka", "Bayern Munchen"], "Chelsea"),
    new Question("Who won the Premier League in 2015", ["Real Madrid", "Manchester United", "Liverpool", "Leicester City"], "Leicester City"),
    new Question("Who holds the record for most goals scored in a single Premier League season?", ["Andy Cole", "Alan Shearer", "Sam Allardyce", "Sir Alex Ferguson"], "Alan Shearer"),
    new Question("Who holds the record for most Premier League red cards?", ["Kai Havertz", "Bruno Fernandes", "Patrick Vieira", "Daniel Adu-Adjei"], "Patrick Vieira"),
    new Question("Who holds the record for most Premier League own goals?", ["Richard Dunne", "Omar Marmoush", "Nayef Aguerd", "Antony"], "Richard Dunne"),
    new Question("Who holds the record for most Premier League penalties scored?", ["Simon Adingra", "Zach Abbott", "Amine Adli", "Alan Shearer"], "Alan Shearer")
]

const priemierLeagueCategory = new QuestionCategory("Premier League quiz questions", premierLeagueQuestions);

const allCategories = [
    priemierLeagueCategory 
];

const questionTitles = document.getElementById("questionTitles");
const questionsCategorySection = document.getElementById('questions-category-section');

for (let category of allCategories) {
    let categoryListItem = document.createElement("li");
    categoryListItem.className = "category";
    categoryListItem.textContent = category.category;
    questionTitles.appendChild(categoryListItem);

    categoryListItem.addEventListener("click", function() {
        category.start();
        questionsCategorySection.classList.add('hide-quiz-category-field');
    })
}