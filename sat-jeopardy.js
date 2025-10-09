// SAT Jeopardy Game Logic
// Quiz-show format with categories and point values

let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let currentStreak = 0;
let questionsAnswered = 0;
let timer = null;
let timeLeft = 30;

// Categories and Questions
const categories = [
    {
        name: 'SAT Math',
        icon: '📐',
        questions: [
            {
                value: 200,
                question: 'If 3x + 5 = 20, what is the value of x?',
                options: ['5', '6', '7', '8'],
                correct: 0
            },
            {
                value: 400,
                question: 'What is the slope of a line passing through points (2, 3) and (6, 11)?',
                options: ['1', '2', '3', '4'],
                correct: 1
            },
            {
                value: 600,
                question: 'If f(x) = 2x² - 3x + 1, what is f(3)?',
                options: ['8', '10', '12', '14'],
                correct: 1
            },
            {
                value: 800,
                question: 'In a circle with radius 5, what is the area? (Use π ≈ 3.14)',
                options: ['78.5', '31.4', '15.7', '62.8'],
                correct: 0
            }
        ]
    },
    {
        name: 'SAT Reading',
        icon: '📚',
        questions: [
            {
                value: 200,
                question: 'Which word is a synonym for "ubiquitous"?',
                options: ['Rare', 'Everywhere', 'Ancient', 'Modern'],
                correct: 1
            },
            {
                value: 400,
                question: 'What literary device is "The wind whispered through the trees"?',
                options: ['Metaphor', 'Simile', 'Personification', 'Hyperbole'],
                correct: 2
            },
            {
                value: 600,
                question: 'In a passage, the author\'s tone can best be described as:',
                options: ['Objective', 'Sarcastic', 'Nostalgic', 'Informative'],
                correct: 3
            },
            {
                value: 800,
                question: 'Which transition word shows contrast?',
                options: ['Furthermore', 'However', 'Additionally', 'Similarly'],
                correct: 1
            }
        ]
    },
    {
        name: 'SAT Writing',
        icon: '✍️',
        questions: [
            {
                value: 200,
                question: 'Which sentence is grammatically correct?',
                options: [
                    'Me and him went to the store',
                    'Him and I went to the store',
                    'He and I went to the store',
                    'I and he went to the store'
                ],
                correct: 2
            },
            {
                value: 400,
                question: 'Choose the correctly punctuated sentence:',
                options: [
                    'The student, who studied hard, passed the exam.',
                    'The student who studied hard, passed the exam.',
                    'The student who studied hard passed, the exam.',
                    'The student, who studied hard passed the exam.'
                ],
                correct: 0
            },
            {
                value: 600,
                question: 'Which word should be used? "The effect/affect of the new policy was significant."',
                options: ['effect', 'affect', 'either', 'neither'],
                correct: 0
            },
            {
                value: 800,
                question: 'Identify the sentence with a dangling modifier:',
                options: [
                    'Running quickly, the finish line came into view.',
                    'Running quickly, she saw the finish line.',
                    'She ran quickly to the finish line.',
                    'The finish line was visible as she ran quickly.'
                ],
                correct: 0
            }
        ]
    },
    {
        name: 'Vocabulary',
        icon: '📖',
        questions: [
            {
                value: 200,
                question: 'What does "benevolent" mean?',
                options: ['Kind', 'Mean', 'Neutral', 'Angry'],
                correct: 0
            },
            {
                value: 400,
                question: 'What is an antonym for "gregarious"?',
                options: ['Sociable', 'Friendly', 'Introverted', 'Outgoing'],
                correct: 2
            },
            {
                value: 600,
                question: 'Which word means "to make worse"?',
                options: ['Ameliorate', 'Exacerbate', 'Alleviate', 'Mitigate'],
                correct: 1
            },
            {
                value: 800,
                question: 'What does "obsequious" mean?',
                options: [
                    'Overly obedient',
                    'Rebellious',
                    'Independent',
                    'Confident'
                ],
                correct: 0
            }
        ]
    }
];

let usedQuestions = new Set();

// Initialize game board
function initializeBoard() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';

    // Create headers
    categories.forEach(category => {
        const header = document.createElement('div');
        header.className = 'category-card';
        header.innerHTML = `${category.icon}<br>${category.name}`;
        board.appendChild(header);
    });

    // Create value cards
    for (let i = 0; i < 4; i++) {
        categories.forEach((category, catIndex) => {
            const question = category.questions[i];
            const card = document.createElement('div');
            card.className = 'value-card';
            card.textContent = `$${question.value}`;
            card.onclick = () => showQuestion(catIndex, i);
            card.dataset.category = catIndex;
            card.dataset.index = i;
            board.appendChild(card);
        });
    }
}

// Show question modal
function showQuestion(categoryIndex, questionIndex) {
    const key = `${categoryIndex}-${questionIndex}`;
    
    // Check if already answered
    if (usedQuestions.has(key)) {
        return;
    }

    const category = categories[categoryIndex];
    const question = category.questions[questionIndex];

    document.getElementById('modal-category').textContent = category.name;
    document.getElementById('modal-value').textContent = `$${question.value}`;
    document.getElementById('question-text').textContent = question.question;

    // Create options
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index, question.correct, question.value, key);
        optionsContainer.appendChild(btn);
    });

    // Start timer
    timeLeft = 30;
    startTimer();

    // Show modal
    document.getElementById('question-modal').classList.add('show');

    // Store current question
    window.currentQuestion = { categoryIndex, questionIndex, question };
}

// Start countdown timer
function startTimer() {
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 10) {
            document.getElementById('timer').classList.add('danger');
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            // Auto-submit as incorrect
            const question = window.currentQuestion.question;
            checkAnswer(-1, question.correct, question.value, `${window.currentQuestion.categoryIndex}-${window.currentQuestion.questionIndex}`, true);
        }
    }, 1000);
}

function updateTimerDisplay() {
    document.getElementById('timer').textContent = `⏱️ Time: ${timeLeft}s`;
}

// Check answer
function checkAnswer(selected, correct, value, questionKey, timeout = false) {
    clearInterval(timer);

    const isCorrect = selected === correct;
    const options = document.querySelectorAll('.option-btn');

    // Disable all buttons
    options.forEach((btn, index) => {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';
        
        if (index === correct) {
            btn.classList.add('correct');
        } else if (index === selected && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    // Update score and stats
    if (isCorrect && !timeout) {
        score += value;
        correctAnswers++;
        currentStreak++;
        
        // Bonus for streaks
        if (currentStreak >= 3) {
            const bonus = Math.floor(value * 0.2);
            score += bonus;
            showStreakBonus(bonus);
        }
    } else {
        incorrectAnswers++;
        currentStreak = 0;
    }

    questionsAnswered++;
    usedQuestions.add(questionKey);

    // Mark card as used
    const cards = document.querySelectorAll('.value-card');
    cards.forEach(card => {
        if (card.dataset.category == window.currentQuestion.categoryIndex && 
            card.dataset.index == window.currentQuestion.questionIndex) {
            card.classList.add('used');
        }
    });

    updateStats();

    // Close modal after delay
    setTimeout(() => {
        document.getElementById('question-modal').classList.remove('show');
        document.getElementById('timer').classList.remove('danger');

        // Check if game is over
        if (questionsAnswered >= 16) {
            endGame();
        }
    }, 2000);
}

// Show streak bonus
function showStreakBonus(bonus) {
    const bonusDiv = document.createElement('div');
    bonusDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FFD700, #FFA500);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 2000;
        animation: fadeOut 2s;
    `;
    bonusDiv.textContent = `🔥 ${currentStreak}x Streak! +$${bonus}`;
    document.body.appendChild(bonusDiv);

    setTimeout(() => bonusDiv.remove(), 2000);
}

// Update stats display
function updateStats() {
    document.getElementById('score').textContent = `$${score}`;
    document.getElementById('correct').textContent = correctAnswers;
    document.getElementById('streak').textContent = currentStreak;
    document.getElementById('questions-left').textContent = 16 - questionsAnswered;
}

// End game
function endGame() {
    const accuracy = questionsAnswered > 0 
        ? Math.round((correctAnswers / questionsAnswered) * 100) 
        : 0;

    // Calculate XP based on performance
    const baseXP = 500;
    const accuracyBonus = Math.floor(baseXP * (accuracy / 100));
    const totalXP = baseXP + accuracyBonus;

    // Determine message
    let message = '';
    if (accuracy >= 90) {
        message = '🏆 Perfect! You\'re a SAT Master!';
    } else if (accuracy >= 75) {
        message = '🎉 Excellent Work! Keep it up!';
    } else if (accuracy >= 60) {
        message = '👍 Good Job! Room for improvement!';
    } else {
        message = '📚 Keep Practicing! You\'ll get there!';
    }

    // Update results screen
    document.getElementById('final-score').textContent = `$${score}`;
    document.getElementById('result-message').textContent = message;
    document.getElementById('final-correct').textContent = correctAnswers;
    document.getElementById('final-incorrect').textContent = incorrectAnswers;
    document.getElementById('final-accuracy').textContent = accuracy + '%';
    document.getElementById('final-xp').textContent = totalXP + ' XP';

    // Show results
    document.getElementById('game-board').style.display = 'none';
    document.getElementById('results-screen').classList.add('show');

    // Award XP
    if (typeof window.awardGameXP !== 'undefined') {
        window.awardGameXP(totalXP, 'SAT Jeopardy', accuracy >= 60);
    }
}

// Initialize game
document.addEventListener('DOMContentLoaded', () => {
    initializeBoard();
});
