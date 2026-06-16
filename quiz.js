const DATA = {
  mult: {
    tricks: {
      1: "Todo número × 1 es el mismo número. El 1 no cambia nada.",
      2: "Multiplicar por 2 es sumar el número dos veces (el doble). Ej: 2×7 = 7+7 = 14.",
      3: "Suma el número tres veces. Los dígitos del resultado siempre suman múltiplo de 3. Ej: 3×7=21 → 2+1=3.",
      4: "Doble del doble. Ej: 4×8 → dobla 8=16, dobla 16=32.",
      5: "El resultado siempre termina en 0 o 5. Número par → termina en 0. Número impar → termina en 5.",
      6: "Si ya sabes 5×N, solo súmale N una vez más. Ej: 6×7 → 5×7=35, +7=42.",
      7: "Truco 5,6,7,8: 56=7×8. Para los demás suma de 7 en 7: 7,14,21,28,35,42,49,56,63,70.",
      8: "Doble, doble, doble. Ej: 8×6 → 6×2=12 → 12×2=24 → 24×2=48.",
      9: "Los dígitos del resultado siempre suman 9. También: 9×N = 10×N − N. Ej: 9×7 = 70−7 = 63.",
      10: "Solo agrega un cero a la derecha del número. Ej: 10×7 = 70."
    },
    label: t => `Tabla del ${t}`
  },
  div: {
    tricks: {
      1: "Cualquier número ÷ 1 es el mismo número. Dividir en 1 grupo = todo junto.",
      2: "Dividir entre 2 es sacar la mitad exacta. Verifica: resultado × 2 = número original.",
      3: "Si los dígitos del número suman múltiplo de 3, es divisible. Ej: 27 → 2+7=9. Verifica: resultado × 3.",
      4: "Divide entre 2, y luego divide entre 2 otra vez. Ej: 36÷4 → 36÷2=18 → 18÷2=9.",
      5: "Solo terminan en 0 o 5. Cuenta cuántas veces cabe el 5. Verifica: resultado × 5.",
      6: "Divide entre 2 y luego entre 3 (o al revés). Ej: 48÷6 → 48÷2=24 → 24÷3=8.",
      7: "Usa la tabla del 7: 7,14,21,28,35,42,49,56,63,70. Busca el número ahí y mira en qué posición está.",
      8: "Divide entre 2 tres veces seguidas. Ej: 64÷8 → ÷2=32 → ÷2=16 → ÷2=8.",
      9: "Si los dígitos suman 9, es divisible entre 9. Verifica: resultado × 9. Ej: 81 → 8+1=9 ✓.",
      10: "Solo quita el cero del final. Ej: 70÷10=7. Verifica: resultado × 10."
    },
    label: t => `División ÷ ${t}`
  }
};

let mode = 'mult';
let currentTable = null;
let questions = [];
let current = 0;
let score = 0;
let mistakes = [];
let answered = false;
let doneTables = { mult: new Set(), div: new Set() };

function setMode(m) {
  mode = m;
  document.getElementById('btn-mult').classList.toggle('active', m === 'mult');
  document.getElementById('btn-div').classList.toggle('active', m === 'div');
  currentTable = null;
  showTableSelector();
}

function showTableSelector() {
  document.getElementById('table-selector').style.display = 'block';
  document.getElementById('preview-area').style.display = 'none';
  document.getElementById('quiz-area').style.display = 'none';
  document.getElementById('results-area').style.display = 'none';
  const grid = document.getElementById('table-grid');
  grid.innerHTML = '';
  for (let t = 1; t <= 10; t++) {
    const btn = document.createElement('button');
    btn.className = 'tbl-btn' + (doneTables[mode].has(t) ? ' done' : '');
    btn.innerHTML = (mode === 'mult' ? `${t} ×` : `÷ ${t}`) + (doneTables[mode].has(t) ? ' <i class="ti ti-check" style="font-size:12px"></i>' : '');
    btn.onclick = () => showTablePreview(t);
    grid.appendChild(btn);
  }
}

function showTablePreview(table) {
  document.getElementById('table-selector').style.display = 'none';
  document.getElementById('quiz-area').style.display = 'none';
  document.getElementById('results-area').style.display = 'none';

  const rows = Array.from({ length: 10 }, (_, i) => {
    const n = i + 1;
    if (mode === 'mult') {
      return `<div class="prev-row">
        <span class="prev-op">${table} × ${n}</span>
        <span class="prev-eq">=</span>
        <span class="prev-res">${table * n}</span>
      </div>`;
    } else {
      return `<div class="prev-row">
        <span class="prev-op">${table * n} ÷ ${table}</span>
        <span class="prev-eq">=</span>
        <span class="prev-res">${n}</span>
      </div>`;
    }
  }).join('');

  const title = mode === 'mult' ? `Tabla del ${table}` : `División ÷ ${table}`;
  const trick = DATA[mode].tricks[table];

  const pa = document.getElementById('preview-area');
  pa.style.display = 'block';
  pa.innerHTML = `
    <div class="preview-card">
      <div class="preview-header">
        <button class="prev-back-btn" onclick="showTableSelector()">← Volver</button>
        <h2 class="preview-title">${title}</h2>
      </div>
      <div class="trick-box" style="margin-bottom:16px"><strong>Truco:</strong> ${trick}</div>
      <div class="prev-grid">${rows}</div>
      <button class="start-quiz-btn" onclick="startQuiz(${table})">¡Empezar quiz! →</button>
    </div>
  `;
}

function makeQuestions(table) {
  const qs = [];
  for (let n = 1; n <= 10; n++) {
    const question = mode === 'mult' ? `${table} × ${n} = ?` : `${table * n} ÷ ${table} = ?`;
    const correct = mode === 'mult' ? table * n : n;
    const wrongBase = mode === 'mult'
      ? [correct - table, correct + table, correct - table * 2, correct + table * 2]
      : [correct - 2, correct - 1, correct + 1, correct + 2];
    const wrongs = wrongBase.filter(w => w > 0 && w !== correct);
    const pool = [correct, ...wrongs].slice(0, 4);
    while (pool.length < 4) pool.push(correct + pool.length * 3);
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 4);
    if (!shuffled.includes(correct)) shuffled[0] = correct;
    const finalShuffled = shuffled.sort(() => Math.random() - 0.5);
    const explanation = mode === 'mult'
      ? `${table} × ${n} = ${correct}. ${DATA.mult.tricks[table]}`
      : `${table * n} ÷ ${table} = ${n}. ${DATA.div.tricks[table]}`;
    qs.push({ question, correct, options: finalShuffled, explanation, label: question });
  }
  return qs;
}

function startQuiz(table) {
  currentTable = table;
  questions = makeQuestions(table);
  current = 0;
  score = 0;
  mistakes = [];
  document.getElementById('table-selector').style.display = 'none';
  document.getElementById('preview-area').style.display = 'none';
  document.getElementById('results-area').style.display = 'none';
  document.getElementById('quiz-area').style.display = 'block';
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = questions[current];
  const trick = DATA[mode].tricks[currentTable];
  const pct = (current / questions.length) * 100;
  const labels = ['A', 'B', 'C', 'D'];
  const optHtml = q.options.map((opt, i) =>
    `<button class="opt-btn" data-label="${labels[i]}" onclick="answer(this, ${opt}, ${q.correct})">${opt}</button>`
  ).join('');
  const tableLabel = DATA[mode].label(currentTable);
  document.getElementById('quiz-area').innerHTML = `
    <div class="quiz-card">
      <div class="quiz-topbar">
        <button class="prev-back-btn" onclick="showTableSelector()">← Salir</button>
        <span class="quiz-table-label">${tableLabel}</span>
      </div>
      <div class="trick-box"><strong>Truco:</strong> ${trick}</div>
      <div class="progress-bar-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      <div class="question-num">Pregunta ${current + 1} de ${questions.length}</div>
      <div class="question-text">${q.question}</div>
      <div class="options">${optHtml}</div>
      <div class="feedback" id="feedback"></div>
      <button class="next-btn" id="next-btn" onclick="nextQuestion()">
        ${current + 1 < questions.length ? 'Siguiente →' : 'Ver resultados →'}
      </button>
    </div>
  `;
}

function answer(btn, selected, correct) {
  if (answered) return;
  answered = true;
  const allBtns = document.querySelectorAll('.opt-btn');
  allBtns.forEach(b => {
    b.disabled = true;
    const val = parseInt(b.textContent.replace(/[^0-9]/g, ''));
    if (val === correct) b.classList.add('correct');
  });
  const fb = document.getElementById('feedback');
  const q = questions[current];
  if (selected === correct) {
    score++;
    btn.classList.add('correct');
    fb.className = 'feedback show correct';
    fb.innerHTML = `<strong>¡Correcto!</strong> ${q.explanation}`;
  } else {
    btn.classList.add('wrong');
    fb.className = 'feedback show wrong';
    fb.innerHTML = `<strong>No era esa.</strong> La respuesta correcta es <strong>${correct}</strong>. ${q.explanation}`;
    mistakes.push({ question: q.question, correct, explanation: q.explanation });
  }
  const nb = document.getElementById('next-btn');
  nb.classList.add('show');
}

function nextQuestion() {
  current++;
  if (current >= questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  doneTables[mode].add(currentTable);
  document.getElementById('quiz-area').style.display = 'none';
  const pct = Math.round((score / questions.length) * 100);
  const mistakesHtml = mistakes.length === 0
    ? `<div class="all-good">¡Perfecto! No tuviste ningún error en esta tabla.</div>`
    : `<div class="mistakes-title">En qué fallaste</div>` + mistakes.map(m =>
        `<div class="mistake-row">
          <div class="mistake-q">${m.question}</div>
          <div class="mistake-exp">La respuesta era <strong>${m.correct}</strong>. ${m.explanation}</div>
        </div>`
      ).join('');
  const ra = document.getElementById('results-area');
  ra.style.display = 'block';
  ra.innerHTML = `
    <div class="results">
      <div class="score-circle">
        <div class="score-num">${score}/${questions.length}</div>
        <div class="score-label">${pct}%</div>
      </div>
      <div class="results-title">${DATA[mode].label(currentTable)} — ${pct >= 80 ? '¡Muy bien!' : pct >= 50 ? 'Sigue practicando' : 'Vuelve a intentarlo'}</div>
      ${mistakesHtml}
      <button class="restart-btn" onclick="showTableSelector()">← Elegir otra tabla</button>
    </div>
  `;
}

showTableSelector();
