// Normal calculator
function appendValue(val) {
  document.getElementById('display').value += val;
}
function clearDisplay() {
  document.getElementById('display').value = '';
}
function calculate() {
  const display = document.getElementById('display');
  try {
    const result = eval(display.value);
    display.value = result;
    addToHistory(display.value);
  } catch {
    display.value = 'Error';
  }
}
function backspace() {
  const display = document.getElementById('display');
  display.value = display.value.slice(0, -1);
}

// History
function addToHistory(entry) {
  const historyList = document.getElementById('historyList');
  const li = document.createElement('li');
  li.textContent = entry;
  historyList.prepend(li);
}
function toggleHistory() {
  document.querySelector('.history').classList.toggle('hidden');
}
function clearHistory() {
  document.getElementById('historyList').innerHTML = '';
}

// Theme
function changeTheme(theme) {
  document.body.className = theme;
}

// Mode switching
function switchMode(mode) {
  document.getElementById('calcMode').classList.add('hidden');
  document.getElementById('bmiMode').classList.add('hidden');
  document.getElementById('convertMode').classList.add('hidden');
  document.getElementById('sciMode').classList.add('hidden');
  document.getElementById('ageMode').classList.add('hidden');
  document.getElementById(mode + 'Mode').classList.remove('hidden');
}

// BMI
function calculateBMI() {
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const resultEl = document.getElementById('bmiResult');
  if (!height || !weight) {
    resultEl.textContent = "Please enter valid values!";
    return;
  }
  const bmi = (weight / ((height/100) ** 2)).toFixed(2);
  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";
  resultEl.textContent