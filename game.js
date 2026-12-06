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
  { category: 'RETO · LA PALABRA', text: '¿En qué isla recibió Juan la visión que escribió en Apocalipsis?', options: [['Patmos', 3], ['Creta', 1], ['Chipre', 0]] },
  { category: 'FÁCIL · LA PALABRA', text: '¿Quién fue el primer hombre creado por Dios?', options: [['Adán', 3], ['Abel', 1], ['Moisés', 0]] },
  { category: 'FÁCIL · LA PALABRA', text: '¿Cómo se llamaba la madre de Jesús?', options: [['María', 3], ['Marta', 1], ['Rut', 0]] },
  { category: 'LA PALABRA', text: '¿Cuántos capítulos tiene el libro de Isaías?', options: [['66', 3], ['52', 1], ['40', 0]] },
  { category: 'IGLESIA EL SHADDAI', text: '¿Cuáles fueron los tres talleres que se dieron?', options: [['La fe, ansiedad y adicciones', 1], ['El perdón, el temor y la ansiedad, adicciones', 3], ['Ambiciones, perdón de Dios y amor sin ansiedad', 0]] },
  { category: 'IGLESIA EL SHADDAI', text: '¿Entendiste la obra de teatro de los miembros de El Shaddai? ¿De qué trató?', options: [['Sobre la violencia doméstica', 0], ['Cómo nos ataca el pecado y volver al amor de Jesús', 3], ['Sobre el poder de Dios para resolver nuestros problemas', 1]] },
  { category: 'IGLESIA EL SHADDAI', text: '¿Dios habló a tu vida?', options: [['Sí', 3], ['No', 0], ['Un poco sí', 1]] },
  { category: 'IGLESIA EL SHADDAI', text: '¿Volverás a ir a eventos de Iglesia El Shaddai?', options: [['Siempre', 3], ['Nunca', 0], ['Tal vez', 1]] },
  { category: 'LA PALABRA', text: '¿Cuál de estos son atributos de Dios?', options: [['Amor, santo y todopoderoso', 3], ['Bueno, cambiante y omnipresente', 1], ['Increíble, poderoso y milagroso', 0]] }
];

const screens = {
  welcome: document.querySelector('#welcome'),
  quiz: document.querySelector('#quiz'),
  results: document.querySelector('#results')
};
const startButton = document.querySelector('#start-button');
const answers = document.querySelector('#answers');
const feedback = document.querySelector('#answer-feedback');
const registrationForm = document.querySelector('#registration-form');
let questionIndex = 0;
let totalScore = 0;
let locked = false;
let selectedAnswerPoints = null;
let timerId = null;
let advanceTimeoutId = null;
let timeLeft = 15;

function clearQuestionTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  if (advanceTimeoutId !== null) {
    clearTimeout(advanceTimeoutId);
    advanceTimeoutId = null;
  }
}

function advanceQuestion() {
  clearQuestionTimer();
  questionIndex += 1;
  if (questionIndex >= questions.length) showResults();
  else renderQuestion();
}

function startQuestionTimer() {
  clearQuestionTimer();
  timeLeft = 15;
  const timerSeconds = document.querySelector('#timer-seconds');
  const timer = document.querySelector('#question-timer');
  timerSeconds.textContent = String(timeLeft);
  timer.classList.remove('timer-warning');

  timerId = setInterval(() => {
    if (locked) return;
    timeLeft -= 1;
    timerSeconds.textContent = String(Math.max(timeLeft, 0));

    if (timeLeft <= 5) timer.classList.add('timer-warning');

    if (timeLeft <= 0) {
      clearQuestionTimer();
      locked = true;
      document.querySelectorAll('.answer-button').forEach((button) => { button.disabled = true; });
      const message = document.createElement('span');
      message.textContent = 'Tiempo agotado';
      feedback.replaceChildren(message);
      feedback.hidden = false;

      advanceTimeoutId = setTimeout(() => {
        advanceTimeoutId = null;
        advanceQuestion();
      }, 1200);
    }
  }, 1000);
}

function showScreen(name) {
  if (name !== 'quiz') clearQuestionTimer();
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
  selectedAnswerPoints = null;
  startQuestionTimer();

  question.options.forEach(([label, points], index) => {
    const button = document.createElement('button');
    button.className = 'answer-button';
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span class="answer-label"></span>`;
    button.querySelector('.answer-label').textContent = label;
    button.addEventListener('click', () => chooseAnswer(button, points));
    answers.append(button);
  });
}

function chooseAnswer(selected, points) {
  if (locked) return;

  if (selectedAnswerPoints !== null) totalScore -= selectedAnswerPoints;
  selectedAnswerPoints = points;
  totalScore += points;

  document.querySelectorAll('.answer-button').forEach((button) => {
    const isSelected = button === selected;
    button.classList.toggle('selected-high', isSelected && points === 3);
    button.classList.toggle('selected-mid', isSelected && points === 1);
    button.classList.toggle('selected-low', isSelected && points === 0);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  const message = document.createElement('span');
  message.textContent = 'Respuesta seleccionada. Puedes cambiarla antes de continuar.';
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = questionIndex === questions.length - 1 ? 'Ver resultado →' : 'Siguiente →';
  next.addEventListener('click', advanceQuestion);
  feedback.replaceChildren(message, next);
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
  document.querySelector('#result-message').textContent = message;
  showScreen('results');
}

startButton.addEventListener('click', startGame);

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!registrationForm.reportValidity()) return;

  const data = new FormData(registrationForm);
  const participant = data.get('name').trim();
  const church = data.get('church').trim();

  if (!participant || !church) {
    const status = document.querySelector('#registration-status');
    status.textContent = 'Por favor, completa ambos campos.';
    status.hidden = false;
    status.classList.add('is-error');
    return;
  }

  const status = document.querySelector('#registration-status');
  status.textContent = `¡Gracias, ${participant}! Tu participación fue registrada.`;
  status.hidden = false;
  status.classList.remove('is-error');
  status.classList.add('is-success');

  const maxScore = questions.length * 3;
  const ratio = totalScore / maxScore;
  let scoreMessage;
  let verse;

  if (totalScore === maxScore) {
    scoreMessage = 'Dios te ama y tiene un propósito especial para ti.';
    verse = '“Mas el que persiste en la ley perfecta, de la libertad, y persevera en ella... éste será bienaventurado en lo que hace.”<span> — Santiago 1:25</span>';
  } else if (ratio >= .8) {
    scoreMessage = '¡Excelente! Tu conocimiento bíblico refleja una fe viva y un corazón dispuesto a seguir creciendo.';
    verse = '“Mas el que persiste en la ley perfecta, de la libertad, y persevera en ella... éste será bienaventurado en lo que hace.”<span> — Santiago 1:25</span>';
  } else if (ratio >= .5) {
    scoreMessage = '¡Muy bien! Vas por buen camino; sigue leyendo la Palabra y alimentando tu fe cada día.';
    verse = '“Así que la fe es por el oír, y el oír, por la palabra de Dios.”<span> — Romanos 10:17</span>';
  } else {
    scoreMessage = 'Gracias por participar. Cada respuesta es una nueva oportunidad para conocer más a Dios y crecer en su amor.';
    verse = '“Creced en la gracia y el conocimiento de nuestro Señor y Salvador Jesucristo.”<span> — 2 Pedro 3:18</span>';
  }

  const finalResult = document.querySelector('#final-result');
  document.querySelector('#final-result-score').textContent = String(totalScore);
  document.querySelector('#final-result-max').textContent = String(maxScore);
  document.querySelector('#final-result-message').textContent = scoreMessage;
  document.querySelector('#final-result-verse').innerHTML = verse;
  finalResult.hidden = false;

  const submitButton = registrationForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Registrado ✓';
  registrationForm.querySelectorAll('input').forEach((input) => { input.disabled = true; });

  try {
    localStorage.setItem('fire-bones-registration', JSON.stringify({
      name: participant,
      church,
      registeredAt: new Date().toISOString()
    }));
  } catch (_) {
    // El registro sigue confirmado en pantalla si el almacenamiento no está disponible.
  }
});
