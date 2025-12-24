// js/data.js
// Encargado de cargar y manejar las preguntas del juego

export let questions = []; // Aquí se cargarán las preguntas

// Función para cargar el JSON de preguntas
export async function loadQuestions() {
    try {
        const response = await fetch('./data/questions.json');
        const data = await response.json();
        questions = data;
        console.log('Preguntas cargadas:', questions.length);
    } catch (error) {
        console.error('Error cargando las preguntas:', error);
        questions = [];
    }
}

// Función para obtener preguntas aleatorias sin repetir
let usedIndexes = new Set();

export function getRandomQuestion() {
    if (!questions.length) return null;

    if (usedIndexes.size >= questions.length) {
        usedIndexes.clear(); // Reinicia si se acaban las preguntas
    }

    let index;
    do {
        index = Math.floor(Math.random() * questions.length);
    } while (usedIndexes.has(index));

    usedIndexes.add(index);
    return questions[index];
}
