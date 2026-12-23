// ============================================================
// GAME SETTINGS
// ============================================================

const STAGE_0_PASSWORD = "Q5U4EX7YY2E9N";

const OLD_PASSWORD = "667rfhh7r";


// ============================================================
// QUEEN'S RANDOM MESSAGES
// ============================================================

const QUEEN_MESSAGES = [

    "Keep looking.",

    "Did you even read the Email?",

    "You might want to check the Email again.",

    "The answer hasn't moved.",

    "Nothing has changed.",

    "Search more carefully.",

    "Interesting guess.",

    "You're overlooking something.",

    "The page rewards patience.",

    "You're reading, but not observing.",

    "The clue is still here.",

    "You can do better.",

    "Look closer.",

    "That was certainly a choice.",

    "Are you sure about that?",

    "Perhaps try thinking first.",

    "That wasn't quite it.",

    "You're getting warmer. Or not.",

    "I expected more from you.",

    "Try again.",

    "Was that really your best guess?",

    "You're guessing now, aren't you?",

    "Think about what you just saw.",

    "Maybe don't rush.",

    "That answer was almost impressive.",

    "Not even close.",

    "You had one job.",

    "Interesting strategy. Wrong, but interesting.",

    "I wouldn't go with that answer.",

    "You might want to reconsider.",

    "That is not the answer.",

    "The Queen is disappointed.",

    "Do you actually know the answer?",

    "You're making this harder than it needs to be.",

    "Perhaps the obvious answer isn't the answer.",

    "Try using your brain this time.",

    "Man you have no idea what you're doing, do you?"

];
//Do you thing your going to find the answer for stage 0 here? you wont

// ============================================================
// STAGE 1 QUESTIONS
// ============================================================

const questions = [

    {
        question: "The answer is really big",

        answers: [
            "ANSWER",
            "Really big",
            "∞",
            "An elephant"
        ],

        correct: 3
    },


    {
        question: "What follows December 2nd?",

        answers: [
            "A question mark",
            "December 3rd",
            "n",
            "142 dwarves"
        ],

        correct: 2
    },


    {
        question: ".sdrawkcab noitseuq siht rewsnA",

        answers: [
            "K.O",
            "What?",
            "I don't understand",
            "Tennis elbow"
        ],

        correct: 0
    },


    {
        question: "Which of these quotes were written by Napoleon Bonaparte?",

        answers: [
            "You write more fondly of your dog than you do of me. Should I bark to earn your affection?",

            "All of the above",

            "I told you. I spent it with my uncle in Alaska hunting wolverines.",

            "Some people think that being a leader means killing people and beating people, but that is not the way. Even the fallen heroes would not approve of that"
        ],

        correct: 0

        
    }, 
    {
    question: "如果您能讀懂這段文字，請按下第一個符號",

    answers: [
        "行不通",
        "試試那個日本的。",
        "ごめんなさい",
        "Ինչո՞ւ պետք է հայկական լիներ։"
    ],

    type: "firstCharacter"
},
];


// ============================================================
// GAME STATE
// ============================================================

let currentQuestion = 0;
let firstCharacterClickTimer = null;

// ============================================================
// ELEMENTS
// ============================================================

const stage0 = document.getElementById("stage0");
const stage1 = document.getElementById("stage1");
const stage2 = document.getElementById("stage2");
const stage3 = document.getElementById("stage3");
const stage4 = document.getElementById("stage4");
const stage5 = document.getElementById("stage5");
const stage6 = document.getElementById("stage6");
const stage7 = document.getElementById("stage7");
const stage8 = document.getElementById("stage8");
const stage9 = document.getElementById("stage9");
const failedScreen = document.getElementById("failedScreen");

const passwordInput = document.getElementById("passwordInput");
const passwordButton = document.getElementById("passwordButton");
const passwordMessage = document.getElementById("passwordMessage");


const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const questionMessage = document.getElementById("questionMessage");
const stage2ClickButton =
    document.getElementById("stage2ClickButton");

const stage2Counter =
    document.getElementById("stage2Counter");

const stage2Timer =
    document.getElementById("stage2Timer");
    const stage3Input =
    document.getElementById("stage3Input");

const stage3Button =
    document.getElementById("stage3Button");

const stage3Message =
    document.getElementById("stage3Message");


//Did you find what you were looking for dickhead? No? Well, keep looking, maybe you will find it. Or not.

// ============================================================
// SCREEN CONTROL
// ============================================================

function showStage(stage) {
    stage0.classList.remove("active");
    stage1.classList.remove("active");
    stage2.classList.remove("active");
    stage3.classList.remove("active");
    stage4.classList.remove("active");
    stage5.classList.remove("active");
    stage6.classList.remove("active");
    stage7.classList.remove("active");
    stage8.classList.remove("active");
    stage9.classList.remove("active");
    document.getElementById("stage10").classList.remove("active");
    document.getElementById("fakeStage0").classList.remove("active");
    document.getElementById("winScreen").classList.remove("active");
    failedScreen.classList.remove("active");
    

        stage.classList.add("active");

    if (stage.id !== "creditsScreen") {
        switchStageMusic(stage.id);
    }
}


// ============================================================
// STAGE 0 PASSWORD
// ============================================================

passwordButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkPassword();
    }

});


function checkPassword() {

    const enteredPassword =
        passwordInput.value.trim();


    // ========================================================
    // OLD PASSWORD EASTER EGG
    // ========================================================

    if (enteredPassword === OLD_PASSWORD) {

        passwordMessage.textContent =
            "Really? You really thought I would use the same code twice?";

        passwordInput.value = "";

        return;
    }


    // ========================================================
    // CORRECT PASSWORD
    // ========================================================

    if (enteredPassword === STAGE_0_PASSWORD) {

        currentQuestion = 0;

        passwordMessage.textContent = "";

        showStage(stage1);

        loadQuestion();

        return;
    }


    // ========================================================
    // WRONG PASSWORD
    // ========================================================

    passwordInput.value = "";

    const randomIndex =
        Math.floor(Math.random() * QUEEN_MESSAGES.length);

    passwordMessage.textContent =
        QUEEN_MESSAGES[randomIndex];

}


// ============================================================
// LOAD STAGE 1 QUESTION
// ============================================================
var firstCharacterClicks = 0;

function loadQuestion() {

    const question =
        questions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1);

    questionText.innerHTML = "";

    answersContainer.innerHTML = "";

    questionMessage.textContent = "";


    // SPECIAL QUESTION: he he he
   

    if (question.type === "firstCharacter") {

        const firstCharacter =
            question.question.charAt(0);

        const remainingText =
            question.question.substring(1);


        const clickableCharacter =
            document.createElement("span");

        clickableCharacter.textContent =
            firstCharacter;

        clickableCharacter.addEventListener("click", function() {

    firstCharacterClicks++;

    if (firstCharacterClicks === 1) {

        firstCharacterClickTimer = setTimeout(function() {
            firstCharacterClicks = 0;
            firstCharacterClickTimer = null;
        }, 2000);

        return;
    }

    clearTimeout(firstCharacterClickTimer);

    firstCharacterClicks = 0;
    firstCharacterClickTimer = null;

    currentQuestion++;

    if (currentQuestion >= questions.length) {
        startStage2();
        return;
    }

    loadQuestion();

});


        const questionRest =
            document.createElement("span");

        questionRest.textContent =
            remainingText;


        questionText.appendChild(clickableCharacter);
        questionText.appendChild(questionRest);




        question.answers.forEach(function(answer) {

            const button =
                document.createElement("button");

            button.classList.add("answerButton");

            button.textContent =
                answer;

            button.addEventListener("click", function() {

                failStage1();

            });

            answersContainer.appendChild(button);

        });

        return;
    }


    // ========================================================
    // NORMAL QUESTIONS
    // ========================================================

    questionText.textContent =
        question.question;


    question.answers.forEach(function(answer, index) {

        const button =
            document.createElement("button");

        button.classList.add("answerButton");

        button.textContent =
            answer;


        // Special styling for Question 1

        if (currentQuestion === 0 && index === 0) {

            button.classList.add("hugeAnswer");

        }


        if (currentQuestion === 0 && index === 2) {

            button.classList.add("hugeInfinity");

        }


        button.addEventListener("click", function() {

            answerQuestion(index);

        });


        answersContainer.appendChild(button);

    });

}

// ANSWER QUESTION

function answerQuestion(selectedAnswer) {

    const question =
        questions[currentQuestion];


    // ========================================================
    // CORRECT ANSWER
    // ========================================================

    if (selectedAnswer === question.correct) {

        currentQuestion++;

      if (currentQuestion >= questions.length) {

    startStage2();

    return;
}

        loadQuestion();

    }
    // WRONG ANSWER
    else {

        failStage1();

    }
}
// STAGE 1 FAILURE

function failStage1() {

    const randomIndex =
        Math.floor(Math.random() * QUEEN_MESSAGES.length);

    const message =
        QUEEN_MESSAGES[randomIndex];


    // Show the failure immediately
    failedScreen.querySelector("p").textContent = message;

    showStage(failedScreen);


    setTimeout(function() {

        currentQuestion = 0;

        passwordInput.value = "";

        passwordMessage.textContent = "";

        showStage(stage0);

    }, 1500);

}
// ============================================================
// STAGE 2
// ============================================================

let stage2Clicks = 0;
let stage2Time = 10;
let stage2TimerInterval = null;
let stage2Phase = 1;


// ============================================================
// START STAGE 2
// ============================================================

function startStage2() {

    stage2Clicks = 0;
    stage2Time = 10;
    stage2Phase = 1;

    stage2Timer.textContent = "10";

    stage2ClickButton.textContent = "CLICK AS FAST AS YOU CAN!!!";
    stage2ClickButton.style.display = "block";
    stage2ClickButton.disabled = false;

    document.querySelector("#stage2Part1 h1").textContent = "...";

    showStage(stage2);

    if (stage2TimerInterval !== null) {
        clearInterval(stage2TimerInterval);
    }

    
    stage2TimerInterval = setInterval(function() {

        stage2Time--;

        stage2Timer.textContent = stage2Time;

        // First 10 seconds are over
        if (stage2Time <= 0) {

            clearInterval(stage2TimerInterval);
            stage2TimerInterval = null;

            if (stage2Clicks === 0) {
                startStage2Phase2();
            } else {
                returnToQueen();
            }
        }

    }, 1000);

}


// ============================================================
// STAGE 2 BUTTON
// ============================================================

stage2ClickButton.addEventListener("click", function() {

    if (stage2Phase === 1) {
        stage2Click();
    }

    else if (stage2Phase === 2) {
        stage2Phase2Click();
    }

});


// ============================================================
// STAGE 2 PART 1 CLICKING
// ============================================================

function stage2Click() {

    if (stage2Phase !== 1) {
        return;
    }

    stage2Clicks++;

    if (stage2Clicks >= 5) {

        clearInterval(stage2TimerInterval);
        stage2TimerInterval = null;

        returnToQueen();
    }

}

// ============================================================
// STAGE 2 PART 2
// ============================================================

function startStage2Phase2() {

    stage2Phase = 2;

    stage2Time = 10;

    stage2Timer.textContent = "10";

    stage2ClickButton.style.display = "none";
    stage2ClickButton.disabled = true;

    document.querySelector("#stage2Part1 h1").textContent =
        "DON'T CLICK ANYTHING";

    stage2TimerInterval = setInterval(function() {

        stage2Time--;

        stage2Timer.textContent = stage2Time;

        // Show the button with 3 seconds remaining
        if (stage2Time === 3) {

            stage2ClickButton.textContent = "okay click here";

            stage2ClickButton.style.display = "block";
            stage2ClickButton.disabled = false;

            stage2ClickButton.style.width = "190px";
            stage2ClickButton.style.height = "70px";
        }

        // Time ran out
        if (stage2Time <= 0) {

            clearInterval(stage2TimerInterval);
            stage2TimerInterval = null;

            returnToQueen();
        }

    }, 1000);

}


// ============================================================
// PART 2 BUTTON CLICK
// ============================================================

function stage2Phase2Click() {

    if (stage2Phase !== 2) {
        return;
    }

    // Only works during the final 3 seconds
    if (stage2Time > 3 || stage2Time <= 0) {
        return;
    }

    clearInterval(stage2TimerInterval);
    stage2TimerInterval = null;

    startStage3();
}




// ============================================================
// STAGE 3
// ============================================================
//You came here to find answers you prick. Didn't you? You like snooping around my code to find hints.
//Welcome to the coordinates stage. Good luck figuring it out. Or maybe you just came here to steal the asnwer

const STAGE_3_CODE = "FLUNCH"; //<-- the correct code cheater 3:

const STAGE3_MESSAGES = [
    "That wasn't it.",
    "Try looking at it again.",
    "Still wrong.",
    "Interesting answer.",
    "Maybe reverse your thinking.",
    "That code isn't correct.",
    "Keep working.",
    "You're missing something.",
    "Not quite.",
    "The answer is right in front of you.",
    "Nope."
];


function startStage3() {

    if (stage2TimerInterval !== null) {
        clearInterval(stage2TimerInterval);
        stage2TimerInterval = null;
    }

    stage3Input.value = "";
    stage3Message.textContent = "";

    showStage(stage3);

    stage3Input.focus();
}


stage3Button.addEventListener("click", checkStage3Code);


stage3Input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkStage3Code();
    }

});


function checkStage3Code() {

    const enteredCode =
        stage3Input.value.trim().toUpperCase();

    if (enteredCode === STAGE_3_CODE) {
    startStage4();
    return;
}

    stage3Input.value = "";

    const randomIndex =
        Math.floor(Math.random() * STAGE3_MESSAGES.length);

    stage3Message.textContent =
        STAGE3_MESSAGES[randomIndex];

}


// ============================================================
// RETURN TO THE QUEEN'S CHALLENGE
// ============================================================

function returnToQueen() {

    if (stage2TimerInterval !== null) {

        clearInterval(stage2TimerInterval);

        stage2TimerInterval = null;

    }


    stage2Clicks = 0;
    stage2Time = 10;


    stage2Timer.textContent = "10";

    passwordInput.value = "";
    passwordMessage.textContent = "";

    showStage(stage0);
    stage2ClickButton.disabled = false;
stage2ClickButton.style.animation = "urgencyPulse 0.7s ease-in-out infinite";

}
// ============================================================
// PREVENT COPYING / PASTING (CUZ I HATE YOU)
// ============================================================

document.addEventListener("copy", function(event) {
    event.preventDefault();
});

document.addEventListener("cut", function(event) {
    event.preventDefault();
});

document.addEventListener("contextmenu", function(event) {
    event.preventDefault();
});



function startStage4() {
    const message = document.getElementById("stage4Message");
    const afterMessage = document.getElementById("stage4After");

    showStage(stage4);

    afterMessage.style.display = "none";
    message.style.display = "block";

 
    message.style.animation = "none";
    message.style.left = "100%";
    message.offsetWidth;

   
    message.style.animation = "morseAcross 8s linear forwards";

    message.onanimationend = function () {
        message.style.display = "none";
        afterMessage.style.display = "block";
    };
}

const stage4Input = document.getElementById("stage4Input");
const stage4Button = document.getElementById("stage4Button");
const stage4Feedback = document.getElementById("stage4Feedback");

// The answer is ABVGDYEYO (you fucking cheater asshole 3:
const STAGE_4_ANSWER = ["A", "B", "V", "G", "D", "Y", "E", "Y", "O"].join("");

function checkStage4Answer() {
    const answer = stage4Input.value.trim().toUpperCase();

    if (answer === STAGE_4_ANSWER) {
        stage4Feedback.textContent = "";
        startStage5();
        return;
    }

    stage4Input.value = "";
    stage4Feedback.textContent = "Not quite. Try again.";
}

stage4Button.addEventListener("click", checkStage4Answer);

stage4Input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkStage4Answer();
    }
});
function startStage5() {
    showStage(stage5);
}

function checkStage5Answer() {
    const answer = document
        .getElementById("stage5Input")
        .value.trim()
        .toLowerCase();

    if (answer === "the brutal ballad of fangus klot") {
    startStage6();
    return;
}

}
document.getElementById("stage5Button")
    .addEventListener("click", checkStage5Answer);

document.getElementById("stage5Input")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") checkStage5Answer();
    });

// =========================
// STAGE 6
// =========================

const stage6Input = document.getElementById("stage6Input");
const stage6Button = document.getElementById("stage6Button");
const stage6Message = document.getElementById("stage6Message");

const stage6ClueButton = document.getElementById("stage6ClueButton");

const STAGE_6_ANSWER = "LOCKEDOUT";

const STAGE6_MESSAGES = [
    "No.",
    "Still no.",
    "You're guessing now, aren't you?",
    "Try again.",
    "That was unfortunate.",
    "Not even close.",
    "Interesting. Wrong, but interesting.",
    "You really thought that would work?",
    "Keep trying. This is getting embarrassing.",
    "I'm sure you'll figure it out eventually.",
    "Man i'm getting tired of your shit.",
    "I expected more from you.",
    "You're brighter than that",
    "Have you tried looking at the email again?",
    "The answer is right in front of you.",
    "You might want to reconsider.",
    "Have you tried using your light?",
    "The answer is hidden in plain sight."

];

function startStage6() {
    stage6Input.value = "";
    stage6Message.textContent = "";
    stage6ClueButton.textContent = "Click here for clue →";

    showStage(stage6);
    stage6Input.focus();
}

function checkStage6Answer() {
    const answer = stage6Input.value.trim().toUpperCase();

   if (answer === STAGE_6_ANSWER) {
    stage6Message.textContent = "";
    startStage7();
    return;
}

    stage6Input.value = "";

    const randomIndex = Math.floor(
        Math.random() * STAGE6_MESSAGES.length
    );

    stage6Message.textContent = STAGE6_MESSAGES[randomIndex];
}

stage6Button.addEventListener("click", checkStage6Answer);

stage6Input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkStage6Answer();
    }
});

stage6ClueButton.addEventListener("click", function() {
    stage6ClueButton.textContent = "Fuck you";
});

// =========================
// STAGE 7
// =========================

const stage7Dialogue = document.getElementById("stage7Dialogue");
const stage7Audio = document.getElementById("stage7Audio");
const stage7AnswerArea = document.getElementById("stage7AnswerArea");
const stage7Input = document.getElementById("stage7Input");
const stage7Button = document.getElementById("stage7Button");
const stage7Feedback = document.getElementById("stage7Feedback");
const stage7ReplayButton = document.getElementById("stage7ReplayButton");

const STAGE_7_ANSWER = "clifford the big red dog";

const STAGE7_MESSAGES = [
    "No. Listen more carefully.",
    "That was not what she said.",
    "Really? That's your answer?",
    "You had two chances to listen.",
    "I thought you were paying attention.",
    "Try remembering what you heard.",
    "Not even close.",
    "Interesting guess. Still wrong.",
    "Are you even listening?",
    "The answer was spoken. Literally."
];

const STAGE7_DIALOGUE = [
    { text: "Too easy?", duration: 2200 },
    { text: "Well, it's going to get a lot harder now", duration: 3000 },
    { text: "3", duration: 1000 },
    { text: "2", duration: 1000 },
    { text: "1", duration: 1000 }
];

let stage7AutoPlaysCompleted = 0;
let stage7ReplayUsed = false;
let stage7DialogueTimers = [];

function startStage7() {

    showStage(stage7);

    stage7Audio.pause();
    stage7Audio.currentTime = 0;

    stage7AutoPlaysCompleted = 0;
    stage7ReplayUsed = false;

    stage7AnswerArea.style.display = "none";
    stage7ReplayButton.style.display = "none";
    stage7ReplayButton.disabled = false;

    stage7Input.value = "";
    stage7Feedback.textContent = "";

    stage7DialogueTimers.forEach(clearTimeout);
    stage7DialogueTimers = [];

    showStage7Dialogue(0);
}

function showStage7Dialogue(index) {

    if (index >= STAGE7_DIALOGUE.length) {
        stage7Dialogue.textContent = "Listen";
        playStage7Audio();
        return;
    }

    const line = STAGE7_DIALOGUE[index];

    stage7Dialogue.textContent = line.text;

    const timer = setTimeout(function() {
        showStage7Dialogue(index + 1);
    }, line.duration);

    stage7DialogueTimers.push(timer);
}

function playStage7Audio(showListen = true) {

    if (showListen) {
        stage7Dialogue.style.display = "block";
        stage7Dialogue.textContent = "Listen ";
    } else {
        stage7Dialogue.textContent = "";
        stage7Dialogue.style.display = "none";
    }

    stage7Audio.currentTime = 0;

    stage7Audio.play().catch(function(error) {
        console.error("Stage 7 audio could not play:", error);
    });
}

stage7Audio.addEventListener("ended", function() {

    // Automatically play twice
    if (stage7AutoPlaysCompleted < 2) {

        stage7AutoPlaysCompleted++;

        if (stage7AutoPlaysCompleted < 2) {
            playStage7Audio();
            return;
        }

        // Both automatic plays are finished
        stage7Dialogue.textContent = "";
stage7Dialogue.style.display = "none";

stage7AnswerArea.style.display = "flex";
stage7ReplayButton.style.display = "block";

        stage7Input.focus();
        return;
    }

    // Replay has finished
    stage7Dialogue.textContent = "";
});

function checkStage7Answer() {

    const answer = stage7Input.value
        .trim()
        .toLowerCase()
        .replace(/[.!?]/g, "")
        .replace(/\s+/g, " ");

    if (answer === STAGE_7_ANSWER) {

        stage7Feedback.textContent = "";

        startStage8();
return;
    }

    stage7Input.value = "";

    const randomIndex = Math.floor(
        Math.random() * STAGE7_MESSAGES.length
    );

    stage7Feedback.textContent = STAGE7_MESSAGES[randomIndex];
}

stage7Button.addEventListener("click", checkStage7Answer);

stage7Input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkStage7Answer();
    }
});

stage7ReplayButton.addEventListener("click", function() {

    if (stage7ReplayUsed || stage7Audio.paused === false) {
        return;
    }

    stage7ReplayUsed = true;

    stage7ReplayButton.disabled = true;
    stage7Dialogue.textContent = "Listen";

    playStage7Audio(false);
});
// =========================
// STAGE 8
// =========================

const stage8Submit = document.getElementById("stage8Submit");
const stage8Feedback = document.getElementById("stage8Feedback");

const statueButtons = document.querySelectorAll(".statueAnswer");

const statueAnswers = [
    null, null, null, null, null, null
];

// Correct solution: four liars, two truth-tellers.
const correctStatueAnswers = [
    "LIE",
    "LIE",
    "LIE",
    "LIE",
    "TRUTH",
    "TRUTH"
];

const stage8Messages = [
    "That doesn't seem right.",
    "Perhaps reconsider your choices.",
    "The statues disagree.",
    "Interesting. Unfortunately, incorrect.",
    "You were close. Or perhaps not.",
    "Try thinking about the statements together.",
    "Can you Focus?",
    "She told me lies.",
    "I don't think that's the answer.",
    "OW OW IT HURTS",
    "whatchamacalit",
    "What is this?",
    "You can't pull that crap on me.",
    "I mean if you used your brain",
    "Stop guessing, you will never learn"

];

function startStage8() {

    statueAnswers.fill(null);

    statueButtons.forEach(function(button) {
        button.textContent = "SELECT";
        button.dataset.answer = "";
    });

    stage8Feedback.textContent = "";

    showStage(stage8);
}

statueButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const index = Number(button.dataset.statue);

        if (statueAnswers[index] === null) {
            statueAnswers[index] = "TRUTH";
        } else if (statueAnswers[index] === "TRUTH") {
            statueAnswers[index] = "LIE";
        } else {
            statueAnswers[index] = null;
        }

        button.textContent =
            statueAnswers[index] || "SELECT";

        button.dataset.answer =
            statueAnswers[index] || "";

    });

});

stage8Submit.addEventListener("click", function() {

    if (statueAnswers.some(answer => answer === null)) {
        stage8Feedback.textContent =
            "You haven't made a decision for every statue.";
        return;
    }

    const correct = statueAnswers.every(function(answer, index) {
        return answer === correctStatueAnswers[index];
    });

    if (correct) {

        stage8Feedback.textContent = "Correct.";

        setTimeout(function() {
    startStage9();
}, 800);

        return;
    }

    const randomIndex = Math.floor(
        Math.random() * stage8Messages.length
    );

    stage8Feedback.textContent =
        stage8Messages[randomIndex];

});
// =============================================
// STAGE 9 - WORD PUZZLES
// =============================================

const stage9QuestionNumber =
    document.getElementById("stage9QuestionNumber");

const stage9Riddle =
    document.getElementById("stage9Riddle");

const stage9LetterBoxes =
    document.getElementById("stage9LetterBoxes");

const stage9Button =
    document.getElementById("stage9Button");

const stage9Feedback =
    document.getElementById("stage9Feedback");


const STAGE9_QUESTIONS = [
    {
        riddle: "Old Man's Crushed Nuts! (7)",
        answer: "ALMONDS"
    },
    {
        riddle: "Truth Totally Hides It! (6)",
        answer: "VERITY"
    },
    {
        riddle: "Sow Every Second Spring (3)",
        answer: "PIG"
    }
];


const STAGE9_MESSAGES = [
    "No.",
    "Not quite.",
    "You can do better than that.",
    "Interesting guess. Wrong, though.",
    "Try again.",
    "Are you even reading the question?",
    "That was unfortunate.",
    "Close. Not really, but close."
];


let stage9CurrentQuestion = 0;


function startStage9() {

    stage9CurrentQuestion = 0;

    stage9Feedback.textContent = "";
    stage9Button.disabled = false;

    showStage(stage9);

    loadStage9Question();
}


function loadStage9Question() {

    const question = STAGE9_QUESTIONS[stage9CurrentQuestion];

    stage9QuestionNumber.textContent =
        "Question " + (stage9CurrentQuestion + 1) + " of 3";

    stage9Riddle.textContent = question.riddle;

    stage9Feedback.textContent = "";

    stage9LetterBoxes.innerHTML = "";

    for (let i = 0; i < question.answer.length; i++) {

        const box = document.createElement("input");

        box.type = "text";
        box.maxLength = 1;
        box.autocomplete = "off";
        box.spellcheck = false;
        box.classList.add("stage9Letter");

        box.setAttribute("aria-label", "Letter " + (i + 1));

        box.addEventListener("input", function() {

            box.value = box.value
                .replace(/[^a-z]/gi, "")
                .slice(-1)
                .toUpperCase();

            const nextBox = stage9LetterBoxes.children[i + 1];

            if (box.value && nextBox) {
                nextBox.focus();
            }

        });

        box.addEventListener("keydown", function(event) {

            if (
                event.key === "Backspace" &&
                box.value === "" &&
                i > 0
            ) {
                stage9LetterBoxes.children[i - 1].focus();
            }

            if (event.key === "Enter") {
                checkStage9Answer();
            }

        });

        stage9LetterBoxes.appendChild(box);
    }

    stage9LetterBoxes.children[0].focus();
}

function checkStage9Answer() {

    const question = STAGE9_QUESTIONS[stage9CurrentQuestion];

    let enteredAnswer = "";

    Array.from(stage9LetterBoxes.children).forEach(function(box) {
        enteredAnswer += box.value;
    });

    if (enteredAnswer === question.answer) {

        stage9CurrentQuestion++;

        if (stage9CurrentQuestion >= STAGE9_QUESTIONS.length) {

            stage9Feedback.textContent = "Stage 9 complete.";

            setTimeout(startStage10, 1200);

            stage9Button.disabled = true;

            Array.from(stage9LetterBoxes.children).forEach(function(box) {
                box.disabled = true;
            });

            return;
        }

        loadStage9Question();

        return;
    }

    const randomIndex = Math.floor(
        Math.random() * STAGE9_MESSAGES.length
    );

    stage9Feedback.textContent =
        STAGE9_MESSAGES[randomIndex];

    stage9LetterBoxes.querySelectorAll("input").forEach(function(box) {
        box.value = "";
    });

    stage9LetterBoxes.children[0].focus();
}


stage9Button.addEventListener("click", checkStage9Answer);

// STAGE MUSIC MANAGER (stolen music because fl studio is hard to use and I don't have the patience to learn it)

const STAGE_MUSIC = {
    stage1: {
        src: "Audio/The Trials (LOOPED).mp3",
        delay: 2000,
        fadeIn: 1500,
        fadeOut: 800
    },

    stage2: {
        src: "Audio/War Room (LOOPED).mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },

    stage3: {
        src: "Audio/Manic Hotel.mp3",
        delay: 0,
        fadeIn: 2000,
        fadeOut: 2000,
        loopFade: 2000
    },

    stage4: {
        src: "Audio/Scrabian Slig Action (LOOPED).mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },

    stage5: {
        src: "Audio/Secret Fork in the Road.mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },

    stage6: {
        src: "Audio/Back Alley Crime.mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },

       stage8: {
        src: "Audio/Crawl.mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },

    stage9: {
        src: "Audio/Subway Meditation 09.mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },

    // the fake restart screen has no music on purpose, so this just cuts off
    stage10: {
        src: "Audio/Subway Meditation 10.mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 0
    },
    // starts when you beat the game, keeps going through the credits
    winScreen: {
        src: "Audio/Fighting Outlaws.mp3",
        delay: 0,
        fadeIn: 0,
        fadeOut: 800
    }
};

let activeMusicAudio = null;
let activeMusicConfig = null;
let musicStartTimeout = null;

const musicFadeTimers = new WeakMap();

function fadeMusic(audio, target, duration, callback) {

    const previousTimer = musicFadeTimers.get(audio);

    if (previousTimer) clearInterval(previousTimer);

    if (!duration) {
        audio.volume = target;
        if (callback) callback();
        return;
    }

    const startingVolume = audio.volume;
    const startTime = performance.now();

    const timer = setInterval(function() {

        const progress = Math.min(
            (performance.now() - startTime) / duration,
            1
        );

        audio.volume =
            startingVolume + (target - startingVolume) * progress;

        if (progress >= 1) {
            clearInterval(timer);
            musicFadeTimers.delete(audio);
            if (callback) callback();
        }

    }, 30);

    musicFadeTimers.set(audio, timer);
}

function switchStageMusic(stageId) {

    const config = STAGE_MUSIC[stageId];

    if (activeMusicAudio) {

        const oldAudio = activeMusicAudio;
        const oldConfig = activeMusicConfig;

        clearTimeout(musicStartTimeout);

        if (oldConfig.fadeOut) {
            fadeMusic(oldAudio, 0, oldConfig.fadeOut, function() {
                oldAudio.pause();
                oldAudio.currentTime = 0;
            });
        } else {
            oldAudio.pause();
            oldAudio.currentTime = 0;
        }
    }

    activeMusicAudio = null;
    activeMusicConfig = null;

    if (!config) return;

    const audio = new Audio(config.src);

    audio.preload = "auto";
    audio.volume = 0;
    audio.loop = !config.loopFade;

    activeMusicAudio = audio;
    activeMusicConfig = config;

    let loopFadeStarted = false;

    if (config.loopFade) {

        audio.addEventListener("timeupdate", function() {

            if (
                Number.isFinite(audio.duration) &&
                audio.duration > config.loopFade / 1000 + 1 &&
                audio.currentTime >=
                    audio.duration - config.loopFade / 1000 &&
                !loopFadeStarted
            ) {
                loopFadeStarted = true;
                fadeMusic(audio, 0, config.loopFade);
            }

        });

        audio.addEventListener("ended", function() {

            if (activeMusicAudio !== audio) return;

            loopFadeStarted = false;
            audio.currentTime = 0;

            audio.play().then(function() {
                fadeMusic(audio, 1, config.loopFade);
            }).catch(console.error);

        });
    }

    function beginPlayback() {

        if (activeMusicAudio !== audio) return;

        audio.play().then(function() {

            if (config.fadeIn) {
                fadeMusic(audio, 1, config.fadeIn);
            } else {
                audio.volume = 1;
            }

        }).catch(console.error);
    }

    if (config.delay) {
        musicStartTimeout = setTimeout(beginPlayback, config.delay);
    } else {
        beginPlayback();
    }
}

// =============================================
// STAGE 10 - THE END (finally)
// =============================================

// part 1: III·1 means stage 3 answer, letter 1. ignore spaces
// part 2: looks like you lost. you didn't. click the d
// stop reading this you cheater 3:

const STAGE_10_ANSWER = "LOYAL";
const FINAL_ANSWER = "CHECKMATE";

const stage10Input = document.getElementById("stage10Input");
const stage10Button = document.getElementById("stage10Button");
const stage10Feedback = document.getElementById("stage10Feedback");

const fakeInput = document.getElementById("fakeInput");
const fakeButton = document.getElementById("fakeButton");
const fakeMessage = document.getElementById("fakeMessage");
const sneakyD = document.getElementById("sneakyD");
const finalCode = document.getElementById("finalCode");

const STAGE10_MESSAGES = [
    "You already gave me every letter.",
    "You did write them down, right?",
    "Look back. Waaay back.",
    "Nine stages and that's what you've got?"
];


function startStage10() {

    stage10Input.value = "";
    stage10Feedback.textContent = "";

    showStage(document.getElementById("stage10"));

    stage10Input.focus();
}


function checkStage10Answer() {

    const answer = stage10Input.value.trim().toUpperCase();

    if (answer !== STAGE_10_ANSWER) {
        stage10Input.value = "";
        stage10Feedback.textContent =
            STAGE10_MESSAGES[Math.floor(Math.random() * STAGE10_MESSAGES.length)];
        return;
    }

    // pretend they messed up lol
    failedScreen.querySelector("p").textContent = "You made a mistake.";
    showStage(failedScreen);

    setTimeout(function() {
        fakeInput.value = "";
        fakeMessage.textContent = "";
        finalCode.textContent = "";
        showStage(document.getElementById("fakeStage0"));
    }, 1500);
}


function checkFinalAnswer() {

    const answer = fakeInput.value.trim().toUpperCase();

    if (answer === FINAL_ANSWER) {
        showStage(document.getElementById("winScreen"));
                setTimeout(startCredits, 15000);
        return;
    }
    document.getElementById("creditsScreen").classList.remove("active");
    // typed the real password? back to the start you go
    if (answer === STAGE_0_PASSWORD) {
        passwordInput.value = "";
        passwordMessage.textContent = "Oh no. You actually fell for it.";
        showStage(stage0);
        return;
    }

    fakeInput.value = "";
    fakeMessage.textContent =
        QUEEN_MESSAGES[Math.floor(Math.random() * QUEEN_MESSAGES.length)];
}


sneakyD.addEventListener("click", function() {
    finalCode.textContent = "III·5  III·6  VI·5  VI·3  VI·4  IX·3  IV·1  VI·9  VI·5";
});

stage10Button.addEventListener("click", checkStage10Answer);

stage10Input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") checkStage10Answer();
});

fakeButton.addEventListener("click", checkFinalAnswer);

fakeInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") checkFinalAnswer();
});


// =============================================
// END CREDITS
// =============================================

const creditsScreen = document.getElementById("creditsScreen");

const CREDIT_SLIDES = [
    { id: "creditSlide1", time: 3000 },
    { id: "creditSlide2", time: 3000 },
    { id: "creditSlide3", time: 3000 },
    { id: "creditSlideQuote", time: 7000 },   
    { id: "creditSlide4", time: 0 }           
];


function showCreditSlide(index) {

    CREDIT_SLIDES.forEach(function(slide) {
        document.getElementById(slide.id).classList.remove("active");
    });

    document.getElementById(CREDIT_SLIDES[index].id).classList.add("active");

    // last slide stays forever
    if (index < CREDIT_SLIDES.length - 1) {
        setTimeout(function() {
            showCreditSlide(index + 1);
        }, CREDIT_SLIDES[index].time);
    }
}


function startCredits() {

    showStage(creditsScreen);

    showCreditSlide(0);
}

//I mean are you happy with youself? you've cheated to find every answer i've painstakingly hidden and worked hours to create.
//You've won nothing and I've learned.