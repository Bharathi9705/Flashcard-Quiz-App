const defaultCards = [
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language"
  },
  {
    question: "Which language is used to style a web page?",
    answer: "CSS"
  },
  {
    question: "Which JavaScript method adds an item to the end of an array?",
    answer: "push()"
  }
];

let cards = loadCards();
let currentIndex = 0;
let showingAnswer = false;
let editingIndex = null;

const cardNumber = document.getElementById("cardNumber");
const cardTotal = document.getElementById("cardTotal");
const cardSide = document.getElementById("cardSide");
const cardText = document.getElementById("cardText");
const flashcard = document.getElementById("flashcard");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const showAnswerBtn = document.getElementById("showAnswerBtn");
const deleteBtn = document.getElementById("deleteBtn");
const cardForm = document.getElementById("cardForm");
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const saveBtn = document.getElementById("saveBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const deckList = document.getElementById("deckList");

function loadCards() {
  const savedCards = localStorage.getItem("flashcardQuizCards");

  if (!savedCards) {
    return [...defaultCards];
  }

  try {
    const parsedCards = JSON.parse(savedCards);
    return Array.isArray(parsedCards) && parsedCards.length > 0 ? parsedCards : [...defaultCards];
  } catch {
    return [...defaultCards];
  }
}

function saveCards() {
  localStorage.setItem("flashcardQuizCards", JSON.stringify(cards));
}

function renderCard() {
  const hasCards = cards.length > 0;
  previousBtn.disabled = !hasCards;
  nextBtn.disabled = !hasCards;
  showAnswerBtn.disabled = !hasCards;
  deleteBtn.disabled = !hasCards;
  flashcard.disabled = !hasCards;

  if (!hasCards) {
    cardNumber.textContent = "0";
    cardTotal.textContent = "0";
    cardSide.textContent = "No Card";
    cardText.textContent = "Add a flashcard to start studying.";
    showAnswerBtn.textContent = "Show Answer";
    renderDeckList();
    return;
  }

  const currentCard = cards[currentIndex];
  cardNumber.textContent = String(currentIndex + 1);
  cardTotal.textContent = String(cards.length);
  cardSide.textContent = showingAnswer ? "Answer" : "Question";
  cardText.textContent = showingAnswer ? currentCard.answer : currentCard.question;
  showAnswerBtn.textContent = showingAnswer ? "Show Question" : "Show Answer";

  renderDeckList();
}

function renderDeckList() {
  deckList.innerHTML = "";

  if (cards.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent = "No flashcards yet.";
    deckList.appendChild(emptyItem);
    return;
  }

  cards.forEach((card, index) => {
    const item = document.createElement("li");
    item.className = `deck-item${index === currentIndex ? " active" : ""}`;

    const summary = document.createElement("div");
    const title = document.createElement("p");
    const answer = document.createElement("p");

    title.className = "deck-title";
    answer.className = "deck-answer";
    title.textContent = card.question;
    answer.textContent = card.answer;

    summary.append(title, answer);

    const buttons = document.createElement("div");
    buttons.className = "deck-buttons";

    const openBtn = document.createElement("button");
    openBtn.className = "small-btn";
    openBtn.type = "button";
    openBtn.textContent = "Open";
    openBtn.addEventListener("click", () => {
      currentIndex = index;
      showingAnswer = false;
      renderCard();
    });

    const editBtn = document.createElement("button");
    editBtn.className = "small-btn";
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEditing(index));

    buttons.append(openBtn, editBtn);
    item.append(summary, buttons);
    deckList.appendChild(item);
  });
}

function goToCard(index) {
  if (cards.length === 0) {
    return;
  }

  currentIndex = (index + cards.length) % cards.length;
  showingAnswer = false;
  renderCard();
}

function startEditing(index) {
  editingIndex = index;
  questionInput.value = cards[index].question;
  answerInput.value = cards[index].answer;
  saveBtn.textContent = "Update Card";
  cancelEditBtn.hidden = false;
  questionInput.focus();
}

function resetForm() {
  editingIndex = null;
  cardForm.reset();
  saveBtn.textContent = "Add Card";
  cancelEditBtn.hidden = true;
}

flashcard.addEventListener("click", () => {
  if (cards.length > 0) {
    showingAnswer = !showingAnswer;
    renderCard();
  }
});

showAnswerBtn.addEventListener("click", () => {
  showingAnswer = !showingAnswer;
  renderCard();
});

previousBtn.addEventListener("click", () => goToCard(currentIndex - 1));
nextBtn.addEventListener("click", () => goToCard(currentIndex + 1));

deleteBtn.addEventListener("click", () => {
  if (cards.length === 0) {
    return;
  }

  const confirmed = confirm("Delete this flashcard?");
  if (!confirmed) {
    return;
  }

  cards.splice(currentIndex, 1);
  currentIndex = Math.min(currentIndex, cards.length - 1);
  showingAnswer = false;
  resetForm();
  saveCards();
  renderCard();
});

cancelEditBtn.addEventListener("click", resetForm);

cardForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) {
    return;
  }

  if (editingIndex === null) {
    cards.push({ question, answer });
    currentIndex = cards.length - 1;
  } else {
    cards[editingIndex] = { question, answer };
    currentIndex = editingIndex;
  }

  showingAnswer = false;
  resetForm();
  saveCards();
  renderCard();
});

renderCard();
