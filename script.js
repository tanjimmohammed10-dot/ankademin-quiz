// ===== QUIZETS FRÅGOR =====

// Array som innehåller quizets 12 frågor
const questions = [

    // ===== Sant eller falskt =====

    {
        question: "Stockholm är Sveriges huvudstad.",
        type: "boolean",
        options: [true, false],
        answer: true
    },
    {
        question: "Jorden har två månar.",
        type: "boolean",
        options: [true, false],
        answer: false
    },
    {
        question: "Spindlar har sex ben.",
        type: "boolean",
        options: [true, false],
        answer: false
    },
    {
        question: "Mars kallas den röda planeten.",
        type: "boolean",
        options: [true, false],
        answer: true
    },

    // ===== Multiple choice =====

    {
        question: "Vad är Frankrikes huvudstad?",
        type: "multiple",
        options: ["London", "Paris", "Madrid", "Rom"],
        answer: "Paris"
    },
    {
        question: "Vilken är den största planeten i vårt solsystem?",
        type: "multiple",
        options: ["Mars", "Jorden", "Jupiter", "Venus"],
        answer: "Jupiter"
    },
    {
        question: "Hur många minuter finns det på två timmar?",
        type: "multiple",
        options: ["60", "90", "120", "180"],
        answer: "120"
    },
    {
        question: "Vilket land ligger Tokyo i?",
        type: "multiple",
        options: ["Kina", "Japan", "Thailand", "Indien"],
        answer: "Japan"
    },

    // ===== Frågor med flera rätta svar =====

    {
        question: "Vilka av följande är däggdjur?",
        type: "checkbox",
        options: ["Hund", "Haj", "Delfin", "Krokodil"],
        answer: ["Hund", "Delfin"]
    },
    {
        question: "Vilka av följande länder ligger i Europa?",
        type: "checkbox",
        options: ["Sverige", "Japan", "Spanien", "Italien"],
        answer: ["Sverige", "Spanien", "Italien"]
    },
    {
        question: "Vilka av följande tal är jämna?",
        type: "checkbox",
        options: ["2", "7", "9", "12"],
        answer: ["2", "12"]
    },
    {
        question: "Vilka av följande är planeter?",
        type: "checkbox",
        options: ["Mars", "Solen", "Jupiter", "Venus"],
        answer: ["Mars", "Jupiter", "Venus"]
    }
];


// ===== VARIABLER =====

// Håller koll på vilken fråga användaren befinner sig på
let currentQuestionIndex = 0;

// Håller koll på hur många rätt användaren har fått
let score = 0;

// Sparar användarens individuella svar
const userAnswers = [];


// ===== HÄMTAR HTML-ELEMENT =====

// Hämtar elementen som visar frågan och frågans nummer
const questionElement = document.querySelector("#question");
const questionNumber = document.querySelector("#question-number");

// Hämtar containern där svarsalternativen placeras
const answerButtons = document.querySelector("#answer-buttons");

// Hämtar feedbacken och knappen för nästa fråga
const feedback = document.querySelector("#feedback");
const nextBtn = document.querySelector("#next-btn");

// Hämtar sektionerna för quizet och resultatet
const quizContainer = document.querySelector("#quiz-container");
const resultContainer = document.querySelector("#result-container");

// Hämtar elementen som visar resultat och poäng
const scoreElement = document.querySelector("#score");
const resultMessage = document.querySelector("#result-message");

// Hämtar knappen som används för att byta tema
const themeBtn = document.querySelector("#theme-btn");

// Hämtar containern för genomgången av alla svar
const answerReview = document.querySelector("#answer-review");


// ===== VISA AKTUELL FRÅGA =====

// Visar den aktuella frågan på sidan
function showQuestion() {

    // Hämtar aktuell fråga från arrayen
    const currentQuestion = questions[currentQuestionIndex];

    // Visar frågans text
    questionElement.textContent = currentQuestion.question;

    // Visar frågans nummer och totalt antal frågor
    questionNumber.textContent = `Fråga ${currentQuestionIndex + 1} av ${questions.length}`;

    // Tömmer feedback från tidigare frågor
    feedback.textContent = "";

    // Skapar svarsalternativ för den aktuella frågan
    createAnswerButtons();

    // Förhindrar användaren från att gå vidare utan att svara
    nextBtn.disabled = true;

    // Kontrollerar om användaren befinner sig på sista frågan
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = "Se resultat";
    } else {
        nextBtn.textContent = "Nästa fråga";
    }
}


// ===== SKAPA SVARSKNAPPAR =====

// Skapar svarsalternativ utifrån frågans typ
function createAnswerButtons() {

    // Hämtar den aktuella frågan
    const currentQuestion = questions[currentQuestionIndex];

    // Tar bort svarsalternativen från föregående fråga
    answerButtons.innerHTML = "";

    // Skapar checkboxar om frågan har flera rätta svar
    if (currentQuestion.type === "checkbox") {
        createCheckboxes(currentQuestion);
        return;
    }

    // Går igenom samtliga svarsalternativ
    currentQuestion.options.forEach(option => {

        // Skapar en ny knapp
        const button = document.createElement("button");

        // Använder vår gemensamma funktion för att visa text
        button.textContent = formatAnswer(option);

        // Kontrollerar användarens svar vid klick
        button.addEventListener("click", () => {
            checkAnswer(option);
        });

        // Lägger till knappen på sidan
        answerButtons.appendChild(button);
    });
}

// ===== SKAPA CHECKBOXAR =====

// Skapar checkboxar för frågor med flera rätta svar
function createCheckboxes(currentQuestion) {

    // Går igenom frågans svarsalternativ
    currentQuestion.options.forEach(option => {

        // Skapar en label som håller ihop checkboxen och texten
        const label = document.createElement("label");
        label.classList.add("checkbox-option");

        // Skapar en checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        // Sparar svarsalternativet som checkboxens värde
        checkbox.value = option;

        // Lägger checkboxen och alternativets text i label
        label.appendChild(checkbox);
        label.append(option);

        // Lägger till label i containern
        answerButtons.appendChild(label);
    });

    // Skapar en knapp för att bekräfta användarens svar
    const submitBtn = document.createElement("button");
    submitBtn.textContent = "Bekräfta svar";
    submitBtn.classList.add("submit-btn");

    // Körs när användaren klickar på bekräftelseknappen
    submitBtn.addEventListener("click", () => {

        // Hämtar alla checkboxar i containern
        const checkboxes = answerButtons.querySelectorAll("input");

        // Omvandlar checkboxarna till en array
        // Behåller endast markerade checkboxar
        // Hämtar sedan deras värden
        const selectedAnswers = Array.from(checkboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        // Kontrollerar att användaren har valt minst ett alternativ
        if (selectedAnswers.length === 0) {
            feedback.textContent = "Välj minst ett alternativ.";
            feedback.style.color = "var(--incorrect)";
            return;
        }

        // Skickar användarens val till checkAnswer
        checkAnswer(selectedAnswers);
    });

    // Lägger till bekräftelseknappen på sidan
    answerButtons.appendChild(submitBtn);
}


// ===== KONTROLLERA ANVÄNDARENS SVAR =====

// Kontrollerar om användarens svar är rätt eller fel
function checkAnswer(userAnswer) {

    // Hämtar den aktuella frågan
    const currentQuestion = questions[currentQuestionIndex];

    // Håller koll på om användarens svar är rätt
    let isCorrect;

    // Kontrollerar frågor med flera rätta svar
    if (currentQuestion.type === "checkbox") {

        // Kontrollerar att antalet svar stämmer
        // och att alla valda alternativ är rätt
        isCorrect =
            userAnswer.length === currentQuestion.answer.length &&
            userAnswer.every(answer =>
                currentQuestion.answer.includes(answer)
            );

    } else {

        // Kontrollerar sant/falskt och multiple choice
        isCorrect = userAnswer === currentQuestion.answer;
    }

    // Sparar information om den besvarade frågan
    userAnswers.push({
        question: currentQuestion.question,
        userAnswer: userAnswer,
        correctAnswer: currentQuestion.answer,
        isCorrect: isCorrect
    });

    // Ökar poängen och visar feedback vid rätt svar
    if (isCorrect) {
        score++;
        feedback.textContent = "Rätt svar! Bra jobbat!";
        feedback.style.color = "var(--correct)";

    } else {

        // Visar feedback vid fel svar
        feedback.textContent = "Fel svar!";
        feedback.style.color = "var(--incorrect)";
    }

    // Hämtar alla svarsknappar och checkboxar
    const answerElements =
        answerButtons.querySelectorAll("button, input");

    // Förhindrar att användaren ändrar sitt svar
    answerElements.forEach(element => {
        element.disabled = true;
    });

    // Aktiverar knappen för nästa fråga
    nextBtn.disabled = false;
}


// ===== GÅ VIDARE TILL NÄSTA FRÅGA =====

// Går vidare till nästa fråga eller visar slutresultatet
function nextQuestion() {

    // Ökar index med 1
    currentQuestionIndex++;

    // Kontrollerar om det finns fler frågor kvar
    if (currentQuestionIndex < questions.length) {

        // Visar nästa fråga
        showQuestion();

    } else {

        // Visar resultatet när alla frågor är besvarade
        showResult();
    }
}

// Gör om svaren till text som användaren kan läsa
function formatAnswer(answer) {

    // Om svaret är true visas Sant
    if (answer === true) {
        return "Sant";
    }

    // Om svaret är false visas Falskt
    if (answer === false) {
        return "Falskt";
    }

    // Om svaret är en array separeras svaren med kommatecken
    if (Array.isArray(answer)) {
        return answer.join(", ");
    }

    // Returnerar vanliga textsvar utan ändringar
    return answer;
}

// Visar en genomgång av alla besvarade frågor
function showAnswerReview() {

    // Tömmer containern innan innehållet skapas
    answerReview.innerHTML = "";

    // Går igenom alla sparade svar
    userAnswers.forEach((answer, index) => {

        // Skapar en container för varje besvarad fråga
        const reviewItem = document.createElement("article");
        reviewItem.classList.add("review-item");

        // Skapar text som visar frågans nummer och resultat
        const status = document.createElement("h4");

        // Kontrollerar om användaren svarade rätt
        if (answer.isCorrect) {
            status.textContent = `Fråga ${index + 1}: Rätt`;
            reviewItem.classList.add("correct");
        } else {
            status.textContent = `Fråga ${index + 1}: Fel`;
            reviewItem.classList.add("incorrect");
        }

        // Skapar ett element för frågans text
        const question = document.createElement("p");
        question.textContent = answer.question;

        // Skapar text som visar användarens svar
        const userAnswerText = document.createElement("p");
        userAnswerText.textContent =
            `Ditt svar: ${formatAnswer(answer.userAnswer)}`;

        // Skapar text som visar rätt svar
        const correctAnswerText = document.createElement("p");
        correctAnswerText.textContent =
            `Rätt svar: ${formatAnswer(answer.correctAnswer)}`;

       // Lägger till all information i resultatkortet
        reviewItem.append(
            status,
            question,
            userAnswerText,
            correctAnswerText
        );

        // Lägger till resultatkortet på resultatsidan
        answerReview.appendChild(reviewItem);
    });
}


// Visar användarens slutresultat
function showResult() {

    // Döljer quizet och visar resultatsektionen
    quizContainer.hidden = true;
    resultContainer.hidden = false;

    // Beräknar andelen rätt i procent
    const percentage = (score / questions.length) * 100;

    // Visar antal rätt och procent
    scoreElement.textContent =
        `Du fick ${score} av ${questions.length} rätt (${Math.round(percentage)}%).`;

    // Visar resultatmeddelande beroende på procent
    if (percentage < 50) {
        resultMessage.textContent = "Underkänt";
        resultMessage.style.color = "var(--incorrect)";

    } else if (percentage <= 75) {
        resultMessage.textContent = "Bra!";
        resultMessage.style.color = "var(--warning)";

    } else {
        resultMessage.textContent = "Riktigt bra jobbat!";
        resultMessage.style.color = "var(--correct)";
    }

    // Visar en detaljerad genomgång av alla svar
    showAnswerReview();
}

// ===== DARK MODE OCH LIGHT MODE =====

// Växlar mellan dark mode och light mode
function toggleTheme() {

    // Byter tema och sparar om dark mode är aktivt
    const isDarkMode = document.body.classList.toggle("dark-mode");

    // Uppdaterar knappens text beroende på aktivt tema
    if (isDarkMode) {
        themeBtn.textContent = "Light mode";
    } else {
        themeBtn.textContent = "Dark mode";
    }
}


// ===== EVENT LISTENERS =====

// Lyssnar efter klick på knappen för nästa fråga
nextBtn.addEventListener("click", nextQuestion);

// Lyssnar efter klick på temaknappen
themeBtn.addEventListener("click", toggleTheme);


// ===== STARTAR QUIZET =====

// Visar första frågan när sidan laddas
showQuestion();