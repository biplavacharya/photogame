// Quiz data
const quizData = [
    {
        question: "What is the primary purpose of observation drawing?",
        options: [
            "To draw from imagination",
            "To accurately represent what you see",
            "To copy other artists' work",
            "To create abstract art"
        ],
        correct: 1
    },
    {
        question: "Why is it important to understand human proportions in portrait drawing?",
        options: [
            "To make the drawing look more interesting",
            "To create realistic and believable portraits",
            "To make the drawing process faster",
            "To use more colors"
        ],
        correct: 1
    },
    {
        question: "Where are the eyes typically located on the head?",
        options: [
            "At the very top of the head",
            "Approximately halfway down the head, not the face",
            "At the bottom of the head",
            "Anywhere on the face"
        ],
        correct: 1
    },
    {
        question: "Where is the nose typically positioned on the face?",
        options: [
            "At the top of the forehead",
            "Halfway between the eyes and the chin",
            "Below the chin",
            "Directly above the mouth"
        ],
        correct: 1
    },
    {
        question: "Where is the mouth located in relation to the nose and chin?",
        options: [
            "Exactly halfway between the nose and chin",
            "Closer to the chin than the nose",
            "A little closer to the nose than halfway between the nose and chin",
            "Directly under the nose"
        ],
        correct: 2
    },
    {
        question: "Where are the ears typically aligned on the head?",
        options: [
            "In line with the top of the head and the chin",
            "In line with the eyes and nose",
            "Below the chin",
            "Above the eyes"
        ],
        correct: 1
    },
    {
        question: "How wide is the mouth compared to the nose?",
        options: [
            "The same width as the nose",
            "Narrower than the nose",
            "Much wider than the nose, almost halfway along the eye",
            "Slightly wider than the nose"
        ],
        correct: 2
    },
    {
        question: "What is the approximate space between the nose and mouth?",
        options: [
            "About a full chin",
            "About half a chin",
            "Very little space, almost touching",
            "The same as the space between the mouth and chin"
        ],
        correct: 1
    },
    {
        question: "Approximately how many eyes can fit across the width of the head?",
        options: [
            "One eye",
            "Three eyes",
            "About five eyes",
            "Seven eyes"
        ],
        correct: 2
    },
    {
        question: "What is the main purpose of using a grid in drawing?",
        options: [
            "To make the drawing look more artistic",
            "To help accurately transfer proportions and details from a reference image to a drawing surface",
            "To make the drawing process more challenging",
            "To save time while drawing"
        ],
        correct: 1
    },
    {
        question: "How do you use the grid method for a portrait?",
        options: [
            "By drawing random lines on the paper",
            "By drawing a grid on the reference photo and a corresponding grid on your drawing paper, then transferring details square by square",
            "By only drawing a grid on the blank paper",
            "By only drawing a grid on the reference photo"
        ],
        correct: 1
    },
    {
        question: "What size grid squares did we use in class for the portrait drawing exercise?",
        options: [
            "1x1 cm",
            "10x10 cm",
            "5x5 cm",
            "2x2 cm"
        ],
        correct: 2
    }
];

// Game state
let currentQuestion = 0;
let score = 0;
let gameActive = false;

// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const questionText = document.getElementById('question-text');
const answerButtons = document.querySelectorAll('.answer-btn');
const finalScoreText = document.getElementById('final-score-text');
const percentageScore = document.getElementById('percentage-score');
const performanceText = document.getElementById('performance-text');

// Audio elements
const backgroundMusic = document.getElementById('background-music');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');

// Event listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

answerButtons.forEach(button => {
    button.addEventListener('click', selectAnswer);
});

// Initialize the quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    gameActive = true;
    
    // Start background music
    backgroundMusic.volume = 0.3;
    backgroundMusic.play().catch(e => console.log('Audio autoplay prevented'));
    
    showScreen(quizScreen);
    loadQuestion();
}

function restartQuiz() {
    startQuiz();
}

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }
    
    const question = quizData[currentQuestion];
    
    // Update UI
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    scoreDisplay.textContent = `Score: ${score}/${quizData.length}`;
    questionText.textContent = question.question;
    
    // Load answer options
    answerButtons.forEach((button, index) => {
        const answerText = button.querySelector('.answer-text');
        answerText.textContent = question.options[index];
        button.classList.remove('correct', 'incorrect', 'disabled');
        button.style.pointerEvents = 'auto';
    });
}

function selectAnswer(event) {
    if (!gameActive) return;
    
    const selectedButton = event.currentTarget;
    const selectedIndex = Array.from(answerButtons).indexOf(selectedButton);
    const correctIndex = quizData[currentQuestion].correct;
    
    // Disable all buttons
    answerButtons.forEach(button => {
        button.classList.add('disabled');
        button.style.pointerEvents = 'none';
    });
    
    // Show correct/incorrect feedback
    if (selectedIndex === correctIndex) {
        selectedButton.classList.add('correct');
        score++;
        correctSound.currentTime = 0;
        correctSound.play().catch(e => console.log('Audio play failed'));
    } else {
        selectedButton.classList.add('incorrect');
        answerButtons[correctIndex].classList.add('correct');
        wrongSound.currentTime = 0;
        wrongSound.play().catch(e => console.log('Audio play failed'));
    }
    
    // Update score display
    scoreDisplay.textContent = `Score: ${score}/${quizData.length}`;
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 2500);
}

function endQuiz() {
    gameActive = false;
    backgroundMusic.pause();
    
    // Calculate percentage
    const percentage = Math.round((score / quizData.length) * 100);
    
    // Update final score display
    finalScoreText.textContent = `You answered ${score} out of ${quizData.length} questions correctly!`;
    percentageScore.textContent = `${percentage}%`;
    
    // Performance message
    let message = "";
    if (percentage >= 90) {
        message = "Excellent! You have a great understanding of portrait drawing proportions!";
    } else if (percentage >= 75) {
        message = "Well done! You have a good grasp of the basics.";
    } else if (percentage >= 60) {
        message = "Not bad! Keep practicing and reviewing the proportions.";
    } else if (percentage >= 40) {
        message = "You're getting there! Review the lesson materials and try again.";
    } else {
        message = "Keep studying! Portrait proportions take practice to master.";
    }
    
    performanceText.textContent = message;
    
    showScreen(endScreen);
}

// Initialize audio on first user interaction
document.addEventListener('click', function initAudio() {
    backgroundMusic.load();
    correctSound.load();
    wrongSound.load();
    document.removeEventListener('click', initAudio);
}, { once: true });

