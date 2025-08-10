let display = document.getElementById('display');
let historyList = document.getElementById('historyList');
let currentExpression = "";

function appendValue(value) {
  currentExpression += value;
  display.value = currentExpression;
}

function clearDisplay() {
  currentExpression = "";
  display.value = "";
}

function deleteLast() {
  currentExpression = currentExpression.slice(0, -1);
  display.value = currentExpression;
}

function calculate() {
  try {
    const result = eval(currentExpression);
    addToHistory(`${currentExpression} = ${result}`);
    display.value = result;
    currentExpression = result.toString();
  } catch {
    display.value = "Error";
    currentExpression = "";
  }
}

function addToHistory(entry) {
  const li = document.createElement('li');
  li.textContent = entry;
  historyList.prepend(li);
}
document.getElementById('clearHistoryBtn').addEventListener('click', clearHistory);
66666
function clearHistory() {
  historyList.innerHTML = "";
}


// Theme Toggle
document.getElementById('themeToggle').addEventListener('click', () => {
  const body = document.body;
  body.classList.toggle('dark-mode');
  body.classList.toggle('light-mode');

  // Toggle icon
  const icon = document.getElementById('themeToggle');
  icon.textContent = body.classList.contains('dark-mode') ? "☀️" : "🌙";
});

// Keyboard support
document.addEventListener('keydown', function (e) {
  const key = e.key;
  if ((key >= '0' && key <= '9') || ['+', '-', '*', '/', '.'].includes(key)) {
    appendValue(key);
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});
