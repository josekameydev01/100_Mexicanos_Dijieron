import { updateUI, showQuestion, revealAnswers, showTaches, updateScores, endGame, showTemporaryMessage } from './ui.js';
import { getRandomQuestion } from './data.js';

export const gameState = {
    round: 1,
    maxRounds: 5,
    scores: { A: 0, B: 0 },
    taches: 0,
    currentTeam: 'A', // Siempre empieza A
    currentQuestion: null,
    multiplier: 1
};

// Normalizar strings para comparar respuestas
function normalizeString(str) {
    return str
        .normalize('NFD') // separa acentos
        .replace(/[\u0300-\u036f]/g, '') // quita acentos
        .trim()
        .toLowerCase();
}

// Iniciar juego
export async function startGame() {
    await import('./data.js').then(({ loadQuestions }) => loadQuestions());
    gameState.round = 1;
    gameState.scores = { A: 0, B: 0 };
    gameState.taches = 0;
    gameState.currentTeam = 'A';
    startRound();
}

// Iniciar ronda (siguiente pregunta)
export function startRound() {
    gameState.taches = 0; // Reinicia taches
    gameState.currentQuestion = getRandomQuestion();
    if (!gameState.currentQuestion) return;

    gameState.multiplier = gameState.round === 3 ? 2 : gameState.round === 5 ? 3 : 1;

    showQuestion(gameState.currentQuestion); // Mostrar pregunta
    updateUI(); // Actualizar puntajes, taches, turno
}

// Responder pregunta
export function answerQuestion(inputText) {
    const q = gameState.currentQuestion;
    if (!q) return;

    const userAnswer = normalizeString(inputText);

    console.log('🧑 Usuario:', inputText);
    console.log('🧑 Normalizado:', userAnswer);

    const correct = q.answers.find(a =>
        normalizeString(a.text) === userAnswer
    );

    console.log('🎯 Coincidencia:', correct);

    if (correct) {
        gameState.scores[gameState.currentTeam] +=
            correct.points * gameState.multiplier;

        revealAnswers(q, true);
    } else {
        gameState.taches++;
        showTaches(gameState.taches);
        revealAnswers(q, false);
    }

    updateScores(gameState.scores);
}



// Pasar a la siguiente ronda
export function nextRound() {
    if (gameState.round >= gameState.maxRounds) {
        endGame(gameState.scores);
        return;
    }
    gameState.round++;
    startRound();
}
