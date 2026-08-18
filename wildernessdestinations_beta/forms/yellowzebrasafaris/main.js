const steps = document.querySelectorAll('.quiz-step');
let currentStep = 0;

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  currentStep = index;
}

function setupSingleSelect(containerId, callback) {
  const container = document.getElementById(containerId);
  const buttons = container.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      callback(btn.dataset.value);
      updateContinueBtn(containerId, true);
    });
  });
}

const progressBarFill = document.getElementById('progressBarFill');
const totalSteps = steps.length;

function updateProgressBar(stepIndex) {
  const percent = ((stepIndex) / (totalSteps - 1)) * 100;
  progressBarFill.style.width = percent + '%';
}

function updateContinueBtn(containerId, enabled) {
  const stepIndex = {
    destinationBtns: 0,
    safariTypeBtns: 1,
    monthsContainer: 2,
    travellingWithBtns: 3,
    budgetBtns: 4
  }[containerId];

  if (stepIndex !== undefined) {
    const btn = document.querySelector(`#step${stepIndex + 1} .continue-btn`);
    btn.disabled = !enabled;
    if (enabled) btn.classList.add('enabled');
    else btn.classList.remove('enabled');
  }
}

// Шаг 1 - направление
let step1Choice = null;
setupSingleSelect('destinationBtns', value => {
  step1Choice = value;
});
document.getElementById('next1').addEventListener('click', () => showStep(1));

// Шаг 2 - тип сафари
let step2Choice = null;
setupSingleSelect('safariTypeBtns', value => {
  step2Choice = value;
});
document.getElementById('back2').addEventListener('click', () => showStep(0));
document.getElementById('next2').addEventListener('click', () => showStep(2));

// Шаг 3 - даты поездки
const ideaBtn = document.getElementById('ideaBtn');
const exactDatesBtn = document.getElementById('exactDatesBtn');
const prevYearBtn = document.getElementById('prevYearBtn');
const nextYearBtn = document.getElementById('nextYearBtn');
const currentYearEl = document.getElementById('currentYear');
const monthsContainer = document.getElementById('monthsContainer');
const step3ContinueBtn = document.getElementById('next3');
let selectedYear = 2025;
let selectedMonth = null;
let step3Mode = 'idea';

function renderMonths() {
  monthsContainer.innerHTML = '';
  const anyMonthBtn = document.createElement('button');
  anyMonthBtn.textContent = 'Any month';
  anyMonthBtn.dataset.value = `Any month ${selectedYear}`;
  anyMonthBtn.addEventListener('click', () => selectMonth(anyMonthBtn));
  monthsContainer.appendChild(anyMonthBtn);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  monthNames.forEach(m => {
    const btn = document.createElement('button');
    btn.textContent = m;
    btn.dataset.value = `${m} ${selectedYear}`;
    btn.addEventListener('click', () => selectMonth(btn));
    monthsContainer.appendChild(btn);
  });
  selectedMonth = null;
  updateContinueBtn('monthsContainer', false);
}

function selectMonth(button) {
  Array.from(monthsContainer.children).forEach(b => b.classList.remove('selected'));
  button.classList.add('selected');
  selectedMonth = button.dataset.value;
  updateContinueBtn('monthsContainer', true);
}

ideaBtn.addEventListener('click', () => {
  step3Mode = 'idea';
  ideaBtn.classList.add('selected');
  exactDatesBtn.classList.remove('selected');
  renderMonths();
});
exactDatesBtn.addEventListener('click', () => {
  step3Mode = 'exact';
  exactDatesBtn.classList.add('selected');
  ideaBtn.classList.remove('selected');
  renderMonths();
});
prevYearBtn.addEventListener('click', () => {
  selectedYear--;
  currentYearEl.textContent = selectedYear;
  renderMonths();
});
nextYearBtn.addEventListener('click', () => {
  selectedYear++;
  currentYearEl.textContent = selectedYear;
  renderMonths();
});
document.getElementById('back3').addEventListener('click', () => showStep(1));
document.getElementById('next3').addEventListener('click', () => showStep(3));
renderMonths();

// Шаг 4 - кто едет
let step4Choice = null;
const travellingWithBtns = document.getElementById('travellingWithBtns').querySelectorAll('button');
const travelersCountDiv = document.getElementById('travelersCount');
const numAdultsSelect = document.getElementById('numAdults');
const numChildrenSelect = document.getElementById('numChildren');
const childrenAgesContainer = document.getElementById('childrenAgesContainer');

travellingWithBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    travellingWithBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    step4Choice = btn.dataset.value;
    if(step4Choice === 'Family' || step4Choice === 'Group of friends') {
      travelersCountDiv.style.display = 'flex';
    } else {
      travelersCountDiv.style.display = 'none';
      childrenAgesContainer.innerHTML = '';
      numAdultsSelect.value = '1';
      numChildrenSelect.value = '0';
    }
    validateStep4();
  });
});

function createChildAgeSelect() {
  const select = document.createElement('select');
  const optEmpty = document.createElement('option');
  optEmpty.value = '';
  optEmpty.textContent = 'Age';
  select.appendChild(optEmpty);
  for(let i=0; i<=17; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = i;
    select.appendChild(opt);
  }
  select.addEventListener('change', validateStep4);
  return select;
}

function updateChildrenAgeSelectors() {
  childrenAgesContainer.innerHTML = '';
  const numChildren = +numChildrenSelect.value;
  for(let i=0; i<numChildren; i++) {
    childrenAgesContainer.appendChild(createChildAgeSelect());
  }
  validateStep4();
}

numAdultsSelect.addEventListener('change', validateStep4);
numChildrenSelect.addEventListener('change', () => {
  updateChildrenAgeSelectors();
});

function validateStep4() {
  let valid = step4Choice !== null;
  valid = valid && (travelersCountDiv.style.display === 'none' || (numAdultsSelect.value && numChildrenSelect.value !== null));
  if (travelersCountDiv.style.display === 'flex') {
    const ageSelectors = childrenAgesContainer.querySelectorAll('select');
    for(const sel of ageSelectors) {
      if(sel.value === '') {
        valid = false;
        break;
      }
    }
  }
  const btn = document.getElementById('next4');
  btn.disabled = !valid;
  if(valid) btn.classList.add('enabled');
  else btn.classList.remove('enabled');
}

document.getElementById('back4').addEventListener('click', () => showStep(2));
document.getElementById('next4').addEventListener('click', () => showStep(4));
updateChildrenAgeSelectors();
validateStep4();

// Шаг 5 - бюджет
let step5Choice = null;
setupSingleSelect('budgetBtns', value => {
  step5Choice = value;
});
document.getElementById('back5').addEventListener('click', () => showStep(3));
document.getElementById('next5').addEventListener('click', () => showStep(5));

// Шаг 6 - финальная форма
const finalForm = document.getElementById('finalForm');
const submitBtn = document.getElementById('submitBtn');
function validateFinalForm() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const country = document.getElementById('country').value;
  const hearAbout = document.getElementById('hearAbout').value;
  const isValid = firstName && lastName && email && country && hearAbout && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  submitBtn.disabled = !isValid;
  if(isValid) submitBtn.classList.add('enabled');
  else submitBtn.classList.remove('enabled');
}
finalForm.addEventListener('input', validateFinalForm);
validateFinalForm();

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  currentStep = index;
  updateProgressBar(index);
}







