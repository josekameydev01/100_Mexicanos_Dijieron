// ui.js
// --------------------------
// Referencias a elementos del DOM
const questionTextEl = document.getElementById('question-text');
const answersBoard = document.getElementById('answers-board');
const scoreA = document.getElementById('score-a');
const scoreB = document.getElementById('score-b');
const strikeEls = document.querySelectorAll('.strike');
const roundInfo = document.getElementById('round-info');
const answerInput = document.getElementById('answer-input');

const submitBtn = document.getElementById('submit-answer');
const startBtn = document.getElementById('start-game');
const resetBtn = document.getElementById('reset-game');
const showAnswersBtn = document.getElementById('show-answers');

let hideTimeout;

// Mensaje temporal en pantalla
const messageEl = document.createElement('div');
messageEl.style.position = 'absolute';
messageEl.style.top = '50%';
messageEl.style.left = '50%';
messageEl.style.transform = 'translate(-50%, -50%)';
messageEl.style.background = 'rgba(0,0,0,0.8)';
messageEl.style.color = 'gold';
messageEl.style.padding = '20px 40px';
messageEl.style.fontSize = '2em';
messageEl.style.borderRadius = '15px';
messageEl.style.textAlign = 'center';
messageEl.style.display = 'none';
document.body.appendChild(messageEl);

export function showTemporaryMessage(msg, duration = 3000) {
    messageEl.textContent = msg;
    messageEl.style.display = 'block';
    setTimeout(() => {
        messageEl.style.display = 'none';
    }, duration);
}

// --------------------------
// Eventos de botones

// Iniciar juego
startBtn.addEventListener('click', async () => {
    const { loadQuestions } = await import('./data.js');
    await loadQuestions();
    const { startGame } = await import('./game.js');
    startGame();
});

// Reiniciar juego
resetBtn.addEventListener('click', async () => {
    const { startGame } = await import('./game.js');
    startGame();
});

// Responder pregunta
submitBtn.addEventListener('click', async () => {
    const value = answerInput.value.trim();
    if (!value) return;

    const { answerQuestion } = await import('./game.js');
    answerQuestion(value);

    answerInput.value = '';
});

// Mostrar respuestas
showAnswersBtn.addEventListener('click', async () => {
    const { gameState, revealAnswers } = await import('./game.js');
    if (gameState.currentQuestion) revealAnswers(gameState.currentQuestion, false);
});

// --------------------------
// Funciones de UI
export function updateUI() {
    import('./game.js').then(({ gameState }) => {
        roundInfo.textContent = `Ronda ${gameState.round} (x${gameState.multiplier}) - Turno Equipo ${gameState.currentTeam}`;
        updateScores(gameState.scores);
        showTaches(gameState.taches);
    });
}

export function showQuestion(question) {
    questionTextEl.textContent = question.question;
    answersBoard.innerHTML = '';
}

export function updateScores(scores) {
    scoreA.textContent = scores.A;
    scoreB.textContent = scores.B;
}

export function showTaches(taches) {
    strikeEls.forEach((el, i) => {
        el.style.visibility = i < taches ? 'visible' : 'hidden';
    });
}

export function revealAnswers(question, autoNext = true) {
    answersBoard.innerHTML = '';
    question.answers.forEach(a => {
        const div = document.createElement('div');
        div.classList.add('answer', 'revealed');
        div.textContent = `${a.text} - ${a.points} pts`;
        answersBoard.appendChild(div);
    });

    if (hideTimeout) clearTimeout(hideTimeout);

    if (autoNext) {
        hideTimeout = setTimeout(async () => {
            answersBoard.innerHTML = '';
            const { nextRound } = await import('./game.js');
            nextRound();
        }, 5000);
    } else {
        hideTimeout = setTimeout(() => {
            answersBoard.innerHTML = '';
        }, 5000);
    }
}

// Finalizar juego
export function endGame(scores) {
    alert(`¡Juego terminado!\nEquipo A: ${scores.A}\nEquipo B: ${scores.B}`);
}
