const questions = [
  { category: 'LA PALABRA', text: '¿En qué parte de la Biblia aparece la frase «fuego en mis huesos»?', options: [['Jeremías 20:9', 3], ['Isaías 34:5', 1], ['Romanos 5:8', 0]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿Cómo se llama el pastor que predicó los 2 días?', options: [['Alejandro Raso', 1], ['Chuy Olivares', 0], ['Gerardo Barrones', 3]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿Asistirás el próximo año?', options: [['No', 0], ['Sí', 1], ['Siempre, todos los años', 3]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿Cuántas participaciones hubo en el show de talentos?', options: [['6', 3], ['5', 1], ['7', 0]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿De qué tema se habló el primer día de conferencias (viernes)?', options: [['Cansancio espiritual', 3], ['Volver a Cristo', 1], ['Otro tema', 0]] },
  { category: 'LA PALABRA', text: '¿En qué ciudad nació Jesús?', options: [['Belén', 3], ['Jericó', 0], ['Israel', 1]] },
  { category: 'LA PALABRA', text: '¿Qué decidió dejar de hacer Jeremías debido a su sufrimiento?', options: [['Dejar de sentir la presencia de Dios', 1], ['Dejar de hablar en el nombre de Dios', 3], ['Abandonar a Dios', 0]] },
  { category: 'LA PALABRA', text: '¿Qué hombre fue obligado a llevar la cruz de Jesús?', options: [['Simón de Cirene', 3], ['Simón de Antioquía', 1], ['Nadie fue obligado', 0]] },
  { category: 'LA PALABRA', text: '¿Qué apóstol caminó sobre el agua?', options: [['Nadie, solo Jesús caminó sobre el agua', 0], ['Juan', 1], ['Pedro', 3]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿Qué te gustó más de las conferencias?', options: [['La comida (elotes, hamburguesas, etc.)', 0], ['La predicación', 3], ['Las chicas / los chicos', 1]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿Qué te gustó más de las conferencias?', options: [['Las alabanzas y adoración', 3], ['La atención de los anfitriones', 1], ['La salida', 0]] },
  { category: 'NUESTRAS CONFERENCIAS', text: '¿Qué te gustó más de las conferencias?', options: [['Los rompehielos', 1], ['Los talleres', 3], ['El ambiente', 0]] },
  { category: 'FÁCIL · LA PALABRA', text: '¿Quién construyó un arca por mandato de Dios?', options: [['Moisés', 0], ['Noé', 3], ['David', 1]] },
  { category: 'FÁCIL · LA PALABRA', text: '¿Cuántos discípulos escogió Jesús?', options: [['12', 3], ['10', 1], ['7', 0]] },
  { category: 'FÁCIL · LA PALABRA', text: '¿Qué alimento multiplicó Jesús para alimentar a la multitud?', options: [['Uvas y queso', 0], ['Trigo y agua', 1], ['Panes y peces', 3]] },
  { category: 'RETO · LA PALABRA', text: '¿Qué profeta fue tragado por un gran pez?', options: [['Elías', 1], ['Jonás', 3], ['Isaías', 0]] },
  { category: 'RETO · LA PALABRA', text: '¿En qué isla recibió Juan la visión que escribió en Apocalipsis?', options: [['Patmos', 3], ['Creta', 1], ['Chipre', 0]] }
];

const screens = {
  welcome: document.querySelector('#welcome'),
  quiz: document.querySelector('#quiz'),
  results: document.querySelector('#results')
};
const startButton = document.querySelector('#start-button');
const restartButton = document.querySelector('#restart-button');
const answers = document.querySelector('#answers');
const feedback = document.querySelector('#answer-feedback');
let questionIndex = 0;
let totalScore = 0;
let locked = false;

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    const active = key === name;
    screen.hidden = !active;
    screen.classList.toggle('active', active);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startGame() {
  questionIndex = 0;
  totalScore = 0;
  locked = false;
  document.querySelector('#live-score').textContent = '0';
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const question = questions[questionIndex];
  const current = questionIndex + 1;
  const percent = Math.round((current / questions.length) * 100);
  document.querySelector('#question-count').innerHTML = `PREGUNTA ${String(current).padStart(2, '0')} <i>/ ${questions.length}</i>`;
  document.querySelector('#question-number').textContent = String(current).padStart(2, '0');
  document.querySelector('#question-category').textContent = question.category;
  document.querySelector('#question-text').textContent = question.text;
  document.querySelector('#progress-percent').textContent = `${percent}%`;
  document.querySelector('#progress-fill').style.width = `${percent}%`;
  answers.replaceChildren();
  feedback.hidden = true;
  feedback.replaceChildren();
  locked = false;

  question.options.forEach(([label, points], index) => {
    const button = document.createElement('button');
    button.className = 'answer-button';
    button.type = 'button';
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span class="answer-label"></span><span class="answer-points">${points} ${points === 1 ? 'PUNTO' : 'PUNTOS'}</span>`;
    button.querySelector('.answer-label').textContent = label;
    button.addEventListener('click', () => chooseAnswer(button, points));
    answers.append(button);
  });
}

function chooseAnswer(selected, points) {
  if (locked) return;
  locked = true;
  totalScore += points;
  document.querySelector('#live-score').textContent = String(totalScore);
  document.querySelectorAll('.answer-button').forEach(button => { button.disabled = true; });
  selected.classList.add(points === 3 ? 'selected-high' : points === 1 ? 'selected-mid' : 'selected-low');

  const message = document.createElement('span');
  message.textContent = points === 3 ? '¡Excelente! +3 puntos' : points === 1 ? '¡Bien! +1 punto' : '¡Gracias por responder! +0 puntos';
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = questionIndex === questions.length - 1 ? 'Ver resultado →' : 'Siguiente →';
  next.addEventListener('click', () => {
    questionIndex += 1;
    if (questionIndex >= questions.length) showResults();
    else renderQuestion();
  });
  feedback.append(message, next);
  feedback.hidden = false;
}

function showResults() {
  const maxScore = questions.length * 3;
  const ratio = totalScore / maxScore;
  const message = ratio >= .8
    ? '¡Qué hermoso recorrido! Tu corazón está lleno de entusiasmo y amor por la Palabra.'
    : ratio >= .5
      ? '¡Buen trabajo! Cada respuesta es una oportunidad para seguir creciendo en la fe.'
      : 'Gracias por jugar. Sigue acercándote a la Palabra: la llama de la fe crece cada día.';
  document.querySelector('#final-score').textContent = String(totalScore);
  document.querySelector('#max-score').textContent = String(maxScore);
  document.querySelector('#result-message').textContent = message;
  document.querySelector('#result-meter-fill').style.width = `${Math.round(ratio * 100)}%`;
  showScreen('results');
}

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);
