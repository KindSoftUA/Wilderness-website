



 document.addEventListener('DOMContentLoaded', function() {
      // Текущий шаг
      let currentStep = 1;
      const totalSteps = 7;

      // ------------- ШАГ 1: Управление добавлением направлений -------------
      const destinationInput = document.getElementById('destinationInput');
      const addDestinationBtn = document.getElementById('addDestinationBtn');
      const tagsContainer = document.getElementById('tagsContainer');
      const next1 = document.getElementById('next1');
      const step1Error = document.getElementById('step1Error');
      let destinations = [];

      function renderTags() {
        tagsContainer.innerHTML = '';
        destinations.forEach((dest, idx) => {
          const tag = document.createElement('div');
          tag.className = 'tag';
          tag.textContent = dest;
          const removeBtn = document.createElement('span');
          removeBtn.className = 'remove-tag';
          removeBtn.textContent = '×';
          removeBtn.addEventListener('click', () => {
            destinations.splice(idx, 1);
            renderTags();
            validateStep1();
          });
          tag.appendChild(removeBtn);
          tagsContainer.appendChild(tag);
        });
      }

      function validateStep1() {
        if (destinations.length > 0) {
          next1.disabled = false;
          step1Error.classList.remove('active');
        } else {
          next1.disabled = true;
        }
      }

      addDestinationBtn.addEventListener('click', () => {
        const value = destinationInput.value.trim();
        if (value && !destinations.includes(value)) {
          destinations.push(value);
          destinationInput.value = '';
          renderTags();
        }
        validateStep1();
      });
      destinationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addDestinationBtn.click();
        }
      });

      // ------------- ШАГ 2: Выбор месяцев и навигация по годам -------------
      const monthsGrid = document.getElementById('monthsGrid');
      const prevYearBtn = document.getElementById('prevYear');
      const nextYearBtn = document.getElementById('nextYear');
      const currentYearDisplay = document.getElementById('currentYear');
      const next2 = document.getElementById('next2');
      const prev2 = document.getElementById('prev2');
      const step2Error = document.getElementById('step2Error');
      let selectedMonths = new Set();
      let displayedYear = new Date().getFullYear();

      const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

      function renderMonths(year) {
        monthsGrid.innerHTML = '';
        for (let i = 0; i < 12; i++) {
          const label = document.createElement('label');
          label.className = 'month-card';
          label.dataset.month = i;
          label.dataset.year = year;
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.name = 'travelMonths';
          checkbox.value = `${year}-${(i+1).toString().padStart(2,'0')}`;
          label.appendChild(checkbox);
          const span = document.createElement('span');
          span.textContent = monthNames[i];
          label.appendChild(span);

          label.addEventListener('click', () => {
            const val = checkbox.value;
            if (checkbox.checked) {
              checkbox.checked = false;
              selectedMonths.delete(val);
              label.classList.remove('selected');
            } else {
              checkbox.checked = true;
              selectedMonths.add(val);
              label.classList.add('selected');
            }
            validateStep2();
          });

          monthsGrid.appendChild(label);
        }
      }

      function validateStep2() {
        if (selectedMonths.size > 0) {
          next2.disabled = false;
          step2Error.classList.remove('active');
        } else {
          next2.disabled = true;
        }
      }

      prevYearBtn.addEventListener('click', () => {
        displayedYear--;
        currentYearDisplay.textContent = displayedYear;
        selectedMonths.clear();
        renderMonths(displayedYear);
        validateStep2();
      });
      nextYearBtn.addEventListener('click', () => {
        displayedYear++;
        currentYearDisplay.textContent = displayedYear;
        selectedMonths.clear();
        renderMonths(displayedYear);
        validateStep2();
      });

      // ------------- ШАГ 3: Выбор типа путешественников -------------
      const travelerTypeLabels = document.querySelectorAll('#travelerTypeList label');
      const next3 = document.getElementById('next3');
      const prev3 = document.getElementById('prev3');
      const step3Error = document.getElementById('step3Error');
      let selectedTravelerType = null;

      travelerTypeLabels.forEach(label => {
        label.addEventListener('click', () => {
          travelerTypeLabels.forEach(l => l.classList.remove('selected'));
          label.classList.add('selected');
          selectedTravelerType = label.dataset.value;
          document.querySelector('input[name="travelerType"][value="'+selectedTravelerType+'"]').checked = true;
          validateStep3();
        });
      });

      function validateStep3() {
        if (selectedTravelerType) {
          next3.disabled = false;
          step3Error.classList.remove('active');
        } else {
          next3.disabled = true;
        }
      }

      // ------------- ШАГ 4: Указание численности -------------
      const totalTravelers = document.getElementById('totalTravelers');
      const under18 = document.getElementById('under18');
      const next4 = document.getElementById('next4');
      const prev4 = document.getElementById('prev4');
      const step4Error = document.getElementById('step4Error');

      function validateStep4() {
        if (totalTravelers.value && under18.value !== '') {
          next4.disabled = false;
          step4Error.classList.remove('active');
        } else {
          next4.disabled = true;
        }
      }
      totalTravelers.addEventListener('change', validateStep4);
      under18.addEventListener('change', validateStep4);

      // ------------- ШАГ 5: Выбор «привлекательных» опций (максимум 3) -------------
      const appealingOptions = [
        "Eating lunch with a local family",
        "Enjoying a behind-the-scenes museum tour",
        "Dining at the chef's table of the best restaurant in town",
        "Taking a scenic flight to a private sunset picnic",
        "Hiking with your private guide to a well-earned view",
        "Sampling the fruits of the local vineyard",
        "Snorkelling with sea-turtles",
        "Winding down with an indulgent spa treatment",
        "Giving back to the local community"
      ];
      const appealingList = document.getElementById('appealingList');
      const next5 = document.getElementById('next5');
      const prev5 = document.getElementById('prev5');
      const step5Error = document.getElementById('step5Error');
      let selectedAppealing = new Set();

      // Заполняем опции
      appealingOptions.forEach((text, idx) => {
        const label = document.createElement('label');
        label.className = 'option';
        label.dataset.value = text;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'appealingOptions';
        checkbox.value = text;
        label.appendChild(checkbox);
        const span = document.createElement('span');
        span.textContent = text;
        label.appendChild(span);

        label.addEventListener('click', () => {
          const val = checkbox.value;
          if (checkbox.checked) {
            // Снимаем выбор
            checkbox.checked = false;
            selectedAppealing.delete(val);
            label.classList.remove('selected');
          } else {
            // Добавляем выбор
            if (selectedAppealing.size >= 3) {
              // Если уже выбрано 3, делаем метку disabled
              // (чтобы пользователь понял - больше нельзя)
              return;
            }
            checkbox.checked = true;
            selectedAppealing.add(val);
            label.classList.add('selected');
          }
          updateAppealingState();
          validateStep5();
        });

        appealingList.appendChild(label);
      });

      function updateAppealingState() {
        // Если выбрано 3, блокируем остальные
        document.querySelectorAll('#appealingList .option').forEach(label => {
          const checkbox = label.querySelector('input[type="checkbox"]');
          if (!checkbox.checked && selectedAppealing.size >= 3) {
            label.classList.add('disabled');
          } else {
            label.classList.remove('disabled');
          }
        });
      }

      function validateStep5() {
        if (selectedAppealing.size >= 1 && selectedAppealing.size <= 3) {
          next5.disabled = false;
          step5Error.classList.remove('active');
        } else {
          next5.disabled = true;
        }
      }

      // ------------- ШАГ 6: Бюджет -------------
      const budgetRange = document.getElementById('budgetRange');
      const budgetDisplay = document.getElementById('budgetDisplay');
      const currencySelect = document.getElementById('currency');
      const currencyDisplay = document.getElementById('currencyDisplay');
      const next6 = document.getElementById('next6');
      const prev6 = document.getElementById('prev6');
      const step6Error = document.getElementById('step6Error');

      // Обновляем отображение значения бюджета
      function updateBudgetDisplay() {
        // Форматируем с пробелами
        const val = parseInt(budgetRange.value, 10).toLocaleString('ru-RU');
        budgetDisplay.textContent = val;
        currencyDisplay.textContent = currencySelect.value;
      }
      budgetRange.addEventListener('input', updateBudgetDisplay);
      currencySelect.addEventListener('change', updateBudgetDisplay);

      function validateStep6() {
        if (budgetRange.value) {
          next6.disabled = false;
          step6Error.classList.remove('active');
        } else {
          next6.disabled = true;
        }
      }

      // ------------- ШАГ 7: Контакты -------------
      const firstName = document.getElementById('firstName');
      const lastName = document.getElementById('lastName');
      const phone = document.getElementById('phone');
      const email = document.getElementById('email');
      const consentRadios = document.querySelectorAll('input[name="consent"]');
      const submitBtn = document.getElementById('submitBtn');
      const step7Error = document.getElementById('step7Error');

      function validateStep7() {
        const isNameOk = firstName.value.trim() !== '' && lastName.value.trim() !== '';
        const isContactOk = phone.value.trim() !== '' || email.value.trim() !== '';
        const isConsentOk = Array.from(consentRadios).some(r => r.checked);
        if (isNameOk && isContactOk && isConsentOk) {
          submitBtn.disabled = false;
          step7Error.classList.remove('active');
        } else {
          submitBtn.disabled = true;
        }
      }
      [firstName, lastName, phone, email].forEach(el => {
        el.addEventListener('input', validateStep7);
      });
      consentRadios.forEach(radio => {
        radio.addEventListener('change', validateStep7);
      });

      // Изначальная инициализация
      renderMonths(displayedYear);
      updateBudgetDisplay();
      validateStep1();
      validateStep2();
      validateStep3();
      validateStep4();
      validateStep5();
      validateStep6();
      validateStep7();

      // ------------- ФУНКЦИИ ПЕРЕХОДА МЕЖДУ ШАГАМИ -------------
      function showStep(n) {
        // Скрыть все шаги
        for (let i = 1; i <= totalSteps; i++) {
          document.getElementById('step' + i).classList.remove('active');
        }
        // Показать нужный
        document.getElementById('step' + n).classList.add('active');
      }

      // Кнопки Next
      next1.addEventListener('click', () => {
        if (destinations.length === 0) {
          step1Error.classList.add('active');
        } else {
          showStep(2);
          currentStep = 2;
        }
      });
      next2.addEventListener('click', () => {
        if (selectedMonths.size === 0) {
          step2Error.classList.add('active');
        } else {
          showStep(3);
          currentStep = 3;
        }
      });
      next3.addEventListener('click', () => {
        if (!selectedTravelerType) {
          step3Error.classList.add('active');
        } else {
          showStep(4);
          currentStep = 4;
        }
      });
      next4.addEventListener('click', () => {
        if (!totalTravelers.value || under18.value === '') {
          step4Error.classList.add('active');
        } else {
          showStep(5);
          currentStep = 5;
        }
      });
      next5.addEventListener('click', () => {
        if (selectedAppealing.size < 1) {
          step5Error.classList.add('active');
        } else {
          showStep(6);
          currentStep = 6;
        }
      });
      next6.addEventListener('click', () => {
        if (!budgetRange.value) {
          step6Error.classList.add('active');
        } else {
          showStep(7);
          currentStep = 7;
        }
      });

      // Кнопки Previous
      prev2.addEventListener('click', () => { showStep(1); currentStep = 1; });
      prev3.addEventListener('click', () => { showStep(2); currentStep = 2; });
      prev4.addEventListener('click', () => { showStep(3); currentStep = 3; });
      prev5.addEventListener('click', () => { showStep(4); currentStep = 4; });
      prev6.addEventListener('click', () => { showStep(5); currentStep = 5; });
      prev7.addEventListener('click', () => { showStep(6); currentStep = 6; });

      // ------------- ПОДГОТОВКА ДАННЫХ ПРИ ОТПРАВКЕ ФОРМЫ -------------
      document.getElementById('travelQuizForm').addEventListener('submit', function(e) {
        // Перед отправкой формы мы должны «склеить» списки в скрытые поля, чтобы PHP получил их в POST.
        // 1) Направления (destinations)
        const hiddenDest = document.createElement('input');
        hiddenDest.type = 'hidden';
        hiddenDest.name = 'destinations';
        hiddenDest.value = Array.from(destinations).join('|'); // разделяем вертикальной чертой
        this.appendChild(hiddenDest);

        // 2) Месяцы поездки (selectedMonths)
        const hiddenMonths = document.createElement('input');
        hiddenMonths.type = 'hidden';
        hiddenMonths.name = 'travelMonths';
        hiddenMonths.value = Array.from(selectedMonths).join('|');
        this.appendChild(hiddenMonths);

        // 3) Тип путешественников (selectedTravelerType) уже хранится в input[name="travelerType"]

        // 4) Численность: totalTravelers, under18 – уже находятся в полях

        // 5) Впечатления (selectedAppealing)
        const hiddenAppealing = document.createElement('input');
        hiddenAppealing.type = 'hidden';
        hiddenAppealing.name = 'appealingOptionsUsed';
        hiddenAppealing.value = Array.from(selectedAppealing).join('|');
        this.appendChild(hiddenAppealing);

        // 6) Бюджет и валюта – уже в полях budgetRange и currency

        // 7) Контакты – уже в полях firstName, lastName, phone, email, consent

        // Возвращаемся, разрешаем отправку
      });
    });
    
    
    
    const input = document.getElementById('destinationInput');
const suggestions = document.getElementById('suggestions');
let debounceTimer;

input.addEventListener('input', () => {
  const query = input.value.trim();

  clearTimeout(debounceTimer);

  if (query.length < 2) {
    suggestions.style.display = 'none';
    suggestions.innerHTML = '';
    return;
  }

  debounceTimer = setTimeout(() => {
    // Call REST Countries API with name matching
    fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('No countries found');
        }
        return res.json();
      })
      .then(data => {
        suggestions.innerHTML = '';

        data.forEach(country => {
          const div = document.createElement('div');
          div.textContent = country.name.common; // Country name
          div.style.padding = '5px';
          div.style.cursor = 'pointer';

          div.addEventListener('click', () => {
            input.value = country.name.common;
            suggestions.style.display = 'none';
          });

          suggestions.appendChild(div);
        });

        suggestions.style.display = data.length ? 'block' : 'none';
      })
      .catch(() => {
        suggestions.style.display = 'none';
        suggestions.innerHTML = '';
      });
  }, 300); // debounce 300ms
});

document.addEventListener('click', e => {
  if (!suggestions.contains(e.target) && e.target !== input) {
    suggestions.style.display = 'none';
  }
});
