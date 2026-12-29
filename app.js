console.assert(subjects.length === 16 && subjects.every(s => s.topics.length === 2 &&
  s.topics.every(t => t.questions.length === 10)), "Confira os conteúdos de todas as matérias.");

const $ = id => document.getElementById(id);
const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().trim().replace(/\s+/g, " ").replace(/(\d),(\d)/g, "$1.$2");
const normalizeAnswer = text => normalize(text.replace(/à/gi, "a-grave"));
const fundamental = ["Português", "Matemática", "História", "Geografia", "Ciências", "Inglês", "Artes", "Educação Física", "Redação"];
const medio = ["Português", "Matemática", "História", "Geografia", "Biologia", "Física", "Química", "Inglês", "Literatura", "Redação", "Espanhol", "Filosofia", "Sociologia", "Artes", "Educação Física"];
const grades = ["f6", "f7", "f8", "f9", "m1", "m2", "m3"];
const categories = [
  { name: "Linguagens", icon: "✎", description: "Ler, criar e se expressar", names: ["Português", "Inglês", "Espanhol", "Literatura", "Redação", "Artes", "Educação Física"] },
  { name: "Ciências da Natureza", icon: "✳", description: "Investigar a vida e o mundo", names: ["Ciências", "Biologia", "Física", "Química"] },
  { name: "Matemática", icon: "✦", description: "Descobrir padrões e soluções", names: ["Matemática"] },
  { name: "Ciências Humanas", icon: "◎", description: "Entender pessoas e lugares", names: ["História", "Geografia", "Filosofia", "Sociologia"] }
];
console.assert(categories.flatMap(category => category.names).length === subjects.length &&
  new Set(categories.flatMap(category => category.names)).size === subjects.length &&
  categories.every(category => category.names.every(name => subjects.some(s => s.name === name))),
  "Confira a organização das matérias por categoria.");
let grade = "f6", goal = null, topicGrade = "f6", topicIndex = 0;
let subjectIndex = 0, selectedTopic = null, day = 0, round = 0, questionIndex = 0, score = 0, questions = [];
// shortcut: progresso só neste navegador, migrar para contas quando houver autenticação.
let completed = [], last = null;
try {
  const savedGrade = JSON.parse(localStorage.getItem("broto-grade") || "null");
  if (grades.includes(savedGrade)) grade = savedGrade;
  const saved = JSON.parse(localStorage.getItem("broto-completed") || "[]");
  if (Array.isArray(saved)) completed = saved;
  last = JSON.parse(localStorage.getItem("broto-last") || "null");
  const lastIndex = subjects.findIndex(s => s.name === last?.subject);
  if (!grades.includes(last?.topicGrade) || lastIndex < 0 ||
    !Number.isInteger(last.topicIndex) || last.topicIndex < 0 ||
    last.topicIndex >= topicsFor(lastIndex, last.topicGrade).length ||
    ![6, 7, 8, 9, 10].includes(last.goal) ||
    !Number.isInteger(last.day) || last.day < 0 ||
    last.day >= (last.goal >= 9 ? 5 : last.goal === 8 ? 4 : 3)) last = null;
} catch { /* O estudo continua mesmo sem armazenamento local. */ }

function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Armazenamento pode estar indisponível. */ }
}

function show(id) {
  for (const screen of ["home", "courses", "choose", "topics", "lesson", "study"]) $(screen).hidden = screen !== id;
  window.scrollTo(0, 0);
  if (id === "choose") renderContinue();
  const heading = { courses: "courses-title", choose: "choose-title", topics: "topics-title", lesson: "lesson-title", study: "study-title" }[id];
  if (heading) $(heading).focus();
}

const photoPools = {
  "História": [12, 13, 10, 2],
  "Português": [2, 9, 11, 13],
  "Biologia": [3, 5, 8, 6],
  "Matemática": [4, 12, 13, 2],
  "Ciências": [5, 3, 8, 7],
  "Geografia": [6, 10, 7, 13],
  "Física": [7, 4, 8, 3],
  "Química": [8, 3, 5, 7],
  "Inglês": [9, 2, 11, 13],
  "Literatura": [10, 9, 13, 2],
  "Redação": [11, 2, 9, 12],
  "Espanhol": [12, 9, 2, 13],
  "Filosofia": [13, 10, 9, 11],
  "Sociologia": [14, 6, 13, 2],
  "Artes": [15, 11, 13, 10],
  "Educação Física": [16, 14, 6, 5]
};
function photoStyle(element, index, topic, variant = 0) {
  const pool = photoPools[subjects[index].name];
  const path = topic?.photo || `photos/${pool[variant % pool.length]}.jpg`;
  element.style.setProperty("--photo", `url("${path}?v=2")`);
}

function topicsFor(index = subjectIndex, yearGrade = grade) {
  const name = subjects[index].name;
  const year = Number(yearGrade[1]);
  const group = yearGrade[0] === "f"
    ? (yearGrade === "f6" || yearGrade === "f7" ? curriculum67 : curriculum89)
    : (typeof curriculumMedio === "undefined" ? null : curriculumMedio);
  const extra = yearGrade[0] === "f" ? curriculumFundamentalExtra : curriculumMedioLinguagens;
  const humanas = yearGrade[0] === "m" ? curriculumMedioHumanas : null;
  const base = group?.[year]?.[name] || extra?.[year]?.[name] || humanas?.[year]?.[name];
  const additions = yearGrade[0] === "f"
    ? [curriculumTerceirosFundCore, curriculumTerceirosFundExtra]
    : [curriculumTerceirosMedioCore, curriculumTerceirosMedioExtra];
  const third = additions.map(map => map?.[year]?.[name]).find(Boolean);
  return base && third ? [...base, ...(Array.isArray(third) ? third : [third])] : base || subjects[index].topics;
}
console.assert(grades.every(g => (g[0] === "f" ? fundamental : medio)
  .every(name => topicsFor(subjects.findIndex(s => s.name === name), g).length === 3)),
  "Faltam três temas específicos em alguma matéria ou série.");

const daysCount = () => goal >= 9 ? 5 : goal === 8 ? 4 : 3;
const finalDay = () => daysCount() - 1;
const gradeName = g => document.querySelector(`#grade option[value="${g}"]`).textContent;
const dailyFacts = step => (daysCount() === 3 ? [[0, 1], [2, 3, 4]] :
  daysCount() === 4 ? [[0, 1], [2, 3], [4]] : [[0, 1], [2], [3], [4]])[step];
function progressKey(step = day) { return `${topicGrade}:${subjects[subjectIndex].name}:${topicIndex}:${step}:${goal}`; }
function isDone(step) {
  return completed.includes(progressKey(step)) ||
    (step === 0 && topicIndex < 2 &&
      completed.includes(`${topicGrade}:${subjects[subjectIndex].name}:${topicIndex}:${goal}`));
}

function renderSubjects() {
  const closed = new Set([...$("subjects").querySelectorAll(".subject-group:not([open])")].map(group => group.dataset.category));
  $("subjects").replaceChildren();
  categories.forEach(category => {
    const group = document.createElement("details");
    group.className = "subject-group";
    group.dataset.category = category.name;
    group.open = !closed.has(category.name);
    const heading = document.createElement("summary");
    heading.innerHTML = `<span class="category-icon" aria-hidden="true">${category.icon}</span>
      <span class="category-copy"><h3>${category.name}</h3><small>${category.description} · ${category.names.length} ${category.names.length === 1 ? "matéria" : "matérias"}</small></span>
      <span class="category-toggle" aria-hidden="true">⌄</span>`;
    const grid = document.createElement("div");
    grid.className = "subject-grid";
    category.names.forEach(name => {
      const index = subjects.findIndex(subject => subject.name === name);
      const subject = subjects[index];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "subject";
      button.style.setProperty("--i", index);
      photoStyle(button, index, topicsFor(index)[0], grades.indexOf(grade) * 3);
      button.innerHTML = `<span class="subject-icon" aria-hidden="true">${subject.icon}</span>
        <span class="subject-copy"><small>Explorar os temas</small><span class="subject-title">${subject.name}</span></span>
        <span class="subject-arrow" aria-hidden="true">↗</span>`;
      button.addEventListener("click", () => openSubject(index));
      grid.append(button);
    });
    group.append(heading, grid);
    $("subjects").append(group);
  });
}

function openSubject(index) {
  subjectIndex = index;
  goal = null;
  selectedTopic = null;
  $("topics-title").textContent = subjects[index].name;
  $("topics-intro").textContent = "Três temas por série disponível nesta matéria. As aulas ainda não cobrem toda a BNCC.";
  $("topic-search").value = "";
  $("goal-warning").hidden = true;
  $("goal-panel").classList.remove("attention");
  updateGoalButtons();
  $("topic-list").hidden = false;
  $("path").hidden = true;
  renderTopics();
  show("topics");
}

function warnGoal() {
  $("goal-warning").hidden = false;
  $("goal-panel").classList.remove("attention");
  void $("goal-panel").offsetWidth;
  $("goal-panel").classList.add("attention");
  $("goal-panel").scrollIntoView({ block: "center", behavior: "smooth" });
  $("goal-panel").querySelector("button").focus();
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audio.createOscillator(), volume = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(520, audio.currentTime);
    oscillator.frequency.linearRampToValueAtTime(760, audio.currentTime + .13);
    oscillator.frequency.linearRampToValueAtTime(490, audio.currentTime + .28);
    volume.gain.setValueAtTime(.035, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .3);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + .3);
    oscillator.onended = () => audio.close();
  } catch { /* O aviso visual continua funcionando sem áudio. */ }
}

function currentTopic() {
  return selectedTopic;
}
function companionTopic() {
  return topicsFor(subjectIndex, topicGrade)[(topicIndex + 1 + day % 2) % 3];
}

function renderTopics() {
  const term = normalize($("topic-search").value);
  const grid = $("topic-grid");
  grid.replaceChildren();
  for (const g of [grade, ...grades.filter(value => value !== grade)]) {
    const themes = topicsFor(subjectIndex, g);
    if (themes === subjects[subjectIndex].topics) continue;
    const matching = themes.map((topic, index) => ({ topic, index }))
      .filter(({ topic }) => normalize(topic.title + " " + gradeName(g)).includes(term));
    if (!matching.length) continue;
    const heading = document.createElement("h3");
    heading.className = "grade-heading";
    heading.textContent = gradeName(g) + (g === grade ? " · sua série" : "");
    grid.append(heading);
    matching.forEach(({ topic, index }) => {
      grid.append(topicButton(topic.title, gradeName(g), topic, () => {
        if (!goal) return warnGoal();
        topicGrade = g;
        topicIndex = index;
        selectedTopic = topic;
        renderPath();
      }, false, grades.indexOf(g) * 3 + index));
    });
  }
  $("no-topics").hidden = !!grid.querySelector(".topic");
}

function topicButton(title, label, photoTopic, action, exam = false, variant = 0) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `topic${exam ? " exam-card" : ""}`;
  const photo = document.createElement("span");
  photo.className = "topic-photo";
  if (exam) photo.textContent = "✎";
  else photoStyle(photo, subjectIndex, photoTopic, variant);
  photo.setAttribute("aria-hidden", "true");
  const copy = document.createElement("span"), small = document.createElement("small"), strong = document.createElement("strong");
  copy.className = "topic-copy";
  small.textContent = label;
  strong.textContent = title;
  copy.append(small, strong);
  button.append(photo, copy);
  button.addEventListener("click", action);
  return button;
}

function renderPath() {
  $("topic-list").hidden = true;
  $("path").hidden = false;
  $("path-title").textContent = `${selectedTopic.title} · ${gradeName(topicGrade)}`;
  $("path-note").textContent = `${daysCount()} dias: ${finalDay()} de aprendizado e o último de revisão final. Cada dia tem 10 perguntas deste tema e de uma conexão explicada na aula. Meta ${goal}.`;
  const grid = $("path-grid");
  grid.replaceChildren();
  for (let step = 0; step < daysCount(); step++) {
    const exam = step === finalDay();
    const label = `Dia ${step + 1} · ${exam ? "Revisão final" : step === 0 ? "Comece por aqui" : "Nova ideia"}` +
      (isDone(step) ? " · Feito ✓" : "");
    const card = topicButton(exam ? "Revisão final" : `${selectedTopic.title} · parte ${step + 1}`,
      label, selectedTopic, () => openDay(step), exam, grades.indexOf(topicGrade) * 3 + topicIndex);
    if (isDone(step)) card.classList.add("done-card");
    grid.append(card);
  }
  $("path-title").focus();
}

function openDay(step, resume = false) {
  const progress = resume ? last : null;
  day = step;
  round = resume && Number.isInteger(progress?.round) && progress.round >= 0 ? progress.round : 0;
  last = { topicGrade, topicIndex, subject: subjects[subjectIndex].name, day, goal, round };
  save("broto-last", last);
  if (day === finalDay()) startQuiz();
  else {
    renderLesson();
    show("lesson");
  }
  if (progress?.goal === goal && Number.isInteger(progress.quizIndex) &&
    progress.quizIndex > 0) {
    if (day !== finalDay()) startQuiz();
    questionIndex = Math.min(progress.quizIndex, questions.length - 1);
    score = Math.max(0, Math.min(Number(progress.score) || 0, questions.length));
    renderQuestion();
    last = { ...last, goal, quizIndex: questionIndex, score };
    save("broto-last", last);
  }
}

function renderLesson() {
  const subject = subjects[subjectIndex];
  const topic = currentTopic(), companion = companionTopic();
  photoStyle($("lesson-photo"), subjectIndex, topic, grades.indexOf(topicGrade) * 3 + topicIndex);
  $("lesson-photo").setAttribute("aria-label", `Imagem de ${subject.name}`);
  $("lesson-tag").textContent = `${gradeName(topicGrade)} · ${subject.name} · Dia ${day + 1} de ${daysCount()} · Nota alvo ${goal}`;
  $("lesson-title").textContent = `${topic.title} · parte ${day + 1}`;
  $("lesson-body").replaceChildren();
  const indices = dailyFacts(day);
  const paragraphs = day === 0 ? [topic.intro, topic.body] : day === 1 ? [topic.body] :
    [`Agora, aprofunde este ponto de ${topic.title.toLowerCase()}: ${indices.map(i => topic.facts[i][0]).join(" ")}`,
      `Para conferir se entendeu, pense nesta pergunta: ${topic.facts[indices[0]][1]} A resposta é ${topic.facts[indices[0]][2]}.`];
  for (const paragraph of paragraphs) {
    const p = document.createElement("p");
    p.textContent = paragraph;
    $("lesson-body").append(p);
  }
  const connection = document.createElement("h3");
  connection.textContent = `Conexão com ${companion.title}`;
  $("lesson-body").append(connection);
  for (const paragraph of [companion.intro, companion.body]) {
    const p = document.createElement("p");
    p.textContent = paragraph;
    $("lesson-body").append(p);
  }
  $("lesson-points").replaceChildren();
  for (const [fact] of [...topic.facts, ...companion.facts]) {
    const item = document.createElement("li");
    item.textContent = fact;
    $("lesson-points").append(item);
  }
  $("begin-questions").firstChild.textContent = `Praticar: ${practiceQuestions().length} perguntas `;
}

function practiceQuestions() {
  const topics = [currentTopic(), companionTopic()];
  return Array.from({ length: 5 }, (_, i) => topics.map((topic, position) => {
    const written = goal > 7 && (i + position + day) % 2 === round % 2;
    if (written) return topic.questions[i + 5];
    if (goal > 7 || round % 2 === 0) return topic.questions[i];
    return { text: `Escolha a resposta para: “${topic.questions[i + 5].text}”`,
      options: topic.facts[i].slice(2, 5) };
  })).flat();
}

function startQuiz() {
  // shortcut: nova tentativa troca o formato dos mesmos dez fatos; ampliar o banco autoral para tentativas ilimitadas inéditas.
  questions = practiceQuestions();
  last = { topicGrade, topicIndex, subject: subjects[subjectIndex].name, day, goal, round };
  save("broto-last", last);
  questionIndex = score = 0;
  $("study").classList.toggle("exam-mode", day === finalDay());
  $("study-back").dataset.back = day === finalDay() ? "topics" : "lesson";
  $("study-back").textContent = day === finalDay() ? "← Voltar à trilha" : "← Voltar à explicação";
  renderQuestion();
  show("study");
}

function finishAnswer(correct, answer) {
  if (correct) score++;
  $("feedback").textContent = correct ? "Muito bem! Você acertou ✨" : `Quase! A resposta é ${answer}.`;
  $("feedback").className = `feedback ${correct ? "good" : "try"}`;
  $("next").firstChild.textContent = questionIndex === questions.length - 1 ? "Ver resultado " : day === finalDay() ? "Virar folha " : "Próxima pergunta ";
  $("next").hidden = false;
  $("progress").style.width = `${(questionIndex + 1) / questions.length * 100}%`;
}

function renderQuestion() {
  const question = questions[questionIndex];
  $("study").setAttribute("aria-labelledby", "study-title");
  $("question-view").hidden = false;
  $("result-view").hidden = true;
  $("reminder").hidden = true;
  $("study-title").hidden = false;
  $("answers").hidden = false;
  $("feedback").hidden = false;
  $("study-label").textContent = day === finalDay() ? `✳ Revisão final · ${selectedTopic.title}` : `✳ Dia ${day + 1} · ${selectedTopic.title}`;
  $("study-title").textContent = question.text;
  $("step").textContent = `Questão ${questionIndex + 1} de ${questions.length}`;
  $("progress").style.width = `${questionIndex / questions.length * 100}%`;
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("next").hidden = true;
  $("answers").replaceChildren();
  $("written-form").hidden = !!question.options;
  if (question.options) {
    const options = [question.options[1], question.options[2]];
    const correctPosition = questionIndex % 3;
    options.splice(correctPosition, 0, question.options[0]);
    options.forEach((option, choice) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer";
      button.textContent = option;
      button.addEventListener("click", () => {
        for (const answer of $("answers").children) answer.disabled = true;
        button.classList.add(choice === correctPosition ? "correct" : "incorrect");
        $("answers").children[correctPosition].classList.add("correct");
        finishAnswer(choice === correctPosition, question.options[0]);
      });
      $("answers").append(button);
    });
  } else {
    $("written-answer").value = "";
    $("written-answer").disabled = false;
    $("written-form").querySelector("button").disabled = false;
  }
}

function renderContinue() {
  const index = subjects.findIndex(s => s.name === last?.subject);
  $("continue").hidden = !last || index < 0;
  if (!$("continue").hidden) $("continue-text").textContent =
    `${last.subject} · ${gradeName(last.topicGrade)} · Dia ${last.day + 1}`;
}

$("grade").value = grade;
function updateGoalButtons() {
  document.querySelectorAll("[data-goal]").forEach(b =>
    b.setAttribute("aria-pressed", String(Number(b.dataset.goal) === goal)));
}
document.querySelectorAll("[data-goal]").forEach(button => {
  button.addEventListener("click", () => {
    goal = Number(button.dataset.goal);
    $("goal-warning").hidden = true;
    $("goal-panel").classList.remove("attention");
    updateGoalButtons();
    if (selectedTopic) renderPath();
  });
});
$("grade").addEventListener("change", () => {
  grade = $("grade").value;
  save("broto-grade", grade);
  renderSubjects();
  renderContinue();
});
renderSubjects();
$("start").addEventListener("click", () => show("choose"));
$("courses-start").addEventListener("click", () => show("courses"));
document.querySelectorAll(".mascot-speech, .mascot-guide").forEach(button =>
  button.addEventListener("click", () => {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const phrase = new SpeechSynthesisUtterance("Vamos aprender!");
    phrase.lang = "pt-BR";
    phrase.pitch = 1.2;
    speechSynthesis.cancel();
    speechSynthesis.speak(phrase);
  }));
$("continue").addEventListener("click", () => {
  if (!last) return;
  const index = subjects.findIndex(s => s.name === last.subject);
  openSubject(index);
  topicGrade = last.topicGrade;
  topicIndex = last.topicIndex;
  selectedTopic = topicsFor(index, topicGrade)[topicIndex];
  goal = last.goal;
  updateGoalButtons();
  renderPath();
  openDay(last.day, true);
});
$("topic-back").addEventListener("click", () => {
  selectedTopic = null;
  $("path").hidden = true;
  $("topic-list").hidden = false;
  $("topic-search").focus();
});
document.querySelectorAll("[data-back]").forEach(button =>
  button.addEventListener("click", () => {
    if (button.dataset.back === "topics") selectedTopic ? renderPath() : renderTopics();
    show(button.dataset.back);
  }));
$("choose-lesson").addEventListener("click", () => {
  renderPath();
  show("topics");
});
$("topic-search").addEventListener("input", renderTopics);
$("begin-questions").addEventListener("click", startQuiz);
function checkWritten() {
  if ($("written-answer").disabled || !$("written-answer").value.trim()) return;
  const answer = questions[questionIndex].answer;
  const correct = normalizeAnswer($("written-answer").value) === normalizeAnswer(answer);
  $("written-answer").disabled = true;
  $("written-form").querySelector("button").disabled = true;
  finishAnswer(correct, answer);
}
$("written-form").querySelector("button").addEventListener("click", checkWritten);
$("written-answer").addEventListener("keydown", event => {
  if (event.key === "Enter") checkWritten();
});
function advance() {
    if (++questionIndex < questions.length) {
      last = { topicGrade, topicIndex, subject: subjects[subjectIndex].name, day, goal, round, quizIndex: questionIndex, score };
      save("broto-last", last);
      renderQuestion();
      $("study-title").focus();
    } else {
      $("question-view").hidden = true;
      $("result-view").hidden = false;
      $("study").setAttribute("aria-labelledby", "result-title");
      $("step").textContent = day === finalDay() ? "Revisão entregue!" : "Aula concluída";
      $("result-text").textContent = `Muito bem! Você conseguiu concluir ${day === finalDay() ? "a revisão final" : `o dia ${day + 1}`} e acertou ${score} de ${questions.length} questões. Continue no seu ritmo!`;
      const key = progressKey();
      if (!completed.includes(key)) completed.push(key);
      save("broto-completed", completed);
      last = day === finalDay() ? null : { topicGrade, topicIndex, subject: subjects[subjectIndex].name, day: day + 1, goal };
      save("broto-last", last);
      $("result-title").focus();
    }
    $("next").disabled = false;
    $("study").querySelector(".quiz-card").classList.remove("turning");
}
function turnPage() {
  if (day === finalDay() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("next").disabled = true;
    $("study").querySelector(".quiz-card").classList.add("turning");
    setTimeout(advance, 550);
  } else advance();
}
$("next").addEventListener("click", () => {
  if (questionIndex === 4) {
    $("study-title").hidden = $("answers").hidden = $("written-form").hidden = $("feedback").hidden = $("next").hidden = true;
    $("reminder-points").replaceChildren();
    for (const [fact] of selectedTopic.facts.slice(0, 3)) {
      const item = document.createElement("li");
      item.textContent = fact;
      $("reminder-points").append(item);
    }
    $("reminder").hidden = false;
    $("reminder-next").focus();
  } else turnPage();
});
$("reminder-next").addEventListener("click", turnPage);
$("retry").addEventListener("click", () => { round++; startQuiz(); });
