const steps = document.querySelectorAll('.step');
let currentStep = 0;

function showStep(index) {

  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  updateProgressBar(index);
  currentStep = index;

}

const allProgressLines = document.querySelectorAll('.progress-line');

const progressBarFill = document.querySelector('.progress-line');

function updateProgressBar(stepIndex) {
  if (stepIndex == 0) {
    const percent = ((stepIndex + 1) / (9)) * 100;

    allProgressLines.forEach((el, i) => {
      el.style.setProperty('width', percent + '%', 'important');

    });
  }
  else if (stepIndex == 9) {
    const percent = ((4) / (9)) * 100;

    allProgressLines.forEach((el, i) => {
      el.style.setProperty('width', percent + '%', 'important');

    });
  }
  else {
    const percent = ((stepIndex) / (9)) * 100;

    allProgressLines.forEach((el, i) => {
      el.style.setProperty('width', percent + '%', 'important');

    });
  }

}
function setupSingleSelect(stepIndex, inputId) {
  const step = steps[stepIndex];
  if (!step) return;
  const optionsContainer = step.querySelector('.options');
  if (!optionsContainer) return;

  const input = document.getElementById(inputId);
  const buttons = optionsContainer.querySelectorAll('.option-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');
      input.value = button.dataset.value;
      validateStep(stepIndex);
    });
  });
}

/*

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
let currentYear = new Date().getFullYear();
const yearDisplay = document.getElementById('yearDisplay');
const monthOptions = document.getElementById('monthOptions');
const travelMonthInput = document.getElementById('travel_month');
const next4Btn = document.getElementById('next4');

function renderMonthOptions(year) {
  monthOptions.innerHTML = '';
  const anyMonthBtn = document.createElement('div');
  anyMonthBtn.className = 'option-btn';
  anyMonthBtn.textContent = 'Any Month';
  anyMonthBtn.dataset.value = `Any Month ${year}`;
  monthOptions.appendChild(anyMonthBtn);

  anyMonthBtn.addEventListener('click', () => {
    clearSelectedMonths();
    anyMonthBtn.classList.add('selected');
    travelMonthInput.value = anyMonthBtn.dataset.value;
    next4Btn.disabled = false;
  });

  monthNames.forEach(m => {
    const btn = document.createElement('div');
    btn.className = 'option-btn';
    btn.textContent = `${m} ${year}`;
    btn.dataset.value = `${m} ${year}`;
    monthOptions.appendChild(btn);

    btn.addEventListener('click', () => {
      clearSelectedMonths();
      btn.classList.add('selected');
      travelMonthInput.value = btn.dataset.value;
      next4Btn.disabled = false;
    });
  });
}

function clearSelectedMonths() {
  const buttons = monthOptions.querySelectorAll('.option-btn');
  buttons.forEach(btn => btn.classList.remove('selected'));
}

document.getElementById('prevYear').addEventListener('click', () => {
  currentYear--;
  yearDisplay.textContent = currentYear;
  renderMonthOptions(currentYear);
  travelMonthInput.value = '';
  next4Btn.disabled = true;
});

document.getElementById('nextYear').addEventListener('click', () => {
  currentYear++;
  yearDisplay.textContent = currentYear;
  renderMonthOptions(currentYear);
  travelMonthInput.value = '';
  next4Btn.disabled = true;
});

yearDisplay.textContent = currentYear;
renderMonthOptions(currentYear);

next4Btn.addEventListener('click', () => {
  showStep(4);
});
*/

function validateStep(stepIndex) {
  const step = steps[stepIndex];
  const nextBtn = step.querySelector('button[type="button"]:not(.back-btn):not(.skip-btn)');
  if (!nextBtn) return;
  let valid = false;
  switch (stepIndex) {
    case 0:
      valid = document.getElementById('travel_destination').value.trim() !== '';
      break;
    case 1:
      valid = true;
      break;
    case 2:
      valid = document.getElementById('travel_time_option').value.trim() !== '';
      break;
    case 3:
      valid = document.getElementById('travel_month').value.trim() !== '';
      break;
    case 4:
      valid = document.getElementById('travel_with').value.trim() !== '';
      break;
    case 5:
      valid = document.getElementById('travel_budget').value.trim() !== '';
      break;
    case 6:
      valid = document.getElementById('referred').value.trim() !== '';
      break;
    default:
      valid = true;
  }
  nextBtn.disabled = !valid;
}

const inputOrganizationDiv = document.getElementById('input-organization');
let label = "Family";

document.getElementById('next0').addEventListener('click', () => showStep(1));
document.getElementById('next100').addEventListener('click', () => showStep(3));
document.getElementById('next101').addEventListener('click', () => showStep(3));
document.getElementById('next102').addEventListener('click', () => showStep(3));
document.getElementById('next1').addEventListener('click', () => showStep(2));
document.getElementById('next2').addEventListener('click', () => showStep(3));
document.getElementById('next5').addEventListener('click', () => showStep(5));
document.getElementById('next3').addEventListener('click', () => {
  if (page4_selected == 1)
    showStep(4);
  else if (page4_selected == 2)
    showStep(9);
  else if (page4_selected == 3)
    showStep(5);
});
document.getElementById('next6').addEventListener('click', () => {
  inputOrganizationDiv.style.display = 'none';
  showStep(10);
});
document.getElementById('next9').addEventListener('click', () => showStep(5));


function initCounters(containerSelector = document) {
  if (label == "Couple" || label == "Solo") {
    const page11_options = page11_content_div.querySelectorAll(`.option-btn`);
    page11_options.forEach(btn => {
      btn.addEventListener("click", () => {
        page11_options.forEach(b => b.classList.remove("active")); // remove from all
        btn.classList.add("active"); // activate clicked one

        page11_next.classList.add('override-bg');
      });
    });
    return;
  }
  const counter_values = containerSelector.querySelectorAll(".value");
  const counter_buttons = containerSelector.querySelectorAll(".counter-btn");

  // Initialize buttons
  counter_buttons.forEach((button, index) => {
    const valueIndex = Math.floor(index / 2);
    const isMinus = index % 2 === 0;

    // Set initial opacity for minus buttons
    if (isMinus) {
      const currentValue = parseInt(counter_values[valueIndex].textContent);
      button.style.opacity = currentValue === 0 ? "0.5" : "1";
    }

    // Add click event
    button.addEventListener("click", () => {
      let currentValue = parseInt(counter_values[valueIndex].textContent);

      if (isMinus) {
        if (currentValue > 0) {
          currentValue -= 1;
        }
      } else {
        currentValue += 1;
      }

      // Update displayed value
      counter_values[valueIndex].textContent = currentValue.toString();

      // Update minus button opacity
      const minusButton = counter_buttons[valueIndex * 2];
      minusButton.style.opacity = currentValue === 0 ? "0.5" : "1";
    });
  });
}


function load_step_11() {

  if (label == "Couple" || label == "Solo") {
    showStep(7);
    return;
  }


  if (label == "Family" || label == "Friends" || label == "Trade" || label == "Media") {

    label = "Couple";

    console.log(`template-${label}`);

    const page11_template = document.getElementById(`template-${label}`);
    if (page11_template) {
      const clone = page11_template.content.cloneNode(true);
      page11_content_div.innerHTML = ""; // clear previous content
      page11_content_div.appendChild(clone);

      const inserted = document.querySelector(".counter-container");
      initCounters(inserted);

      const page11_options = page11_content_div.querySelectorAll(`.option-btn`);
      page11_options.forEach(btn => {
        btn.addEventListener("click", () => {
          page11_options.forEach(b => b.classList.remove("active")); // remove from all
          btn.classList.add("active"); // activate clicked one

          page11_next.classList.add('override-bg');
        });
      });

      showStep(10);
    }
  }
}

document.getElementById('next11').addEventListener('click', () => {
  load_step_11();
});
document.getElementById('next8').addEventListener('click', () => showStep(8));

document.getElementById('back1').addEventListener('click', () => showStep(0));
document.getElementById('back3').addEventListener('click', () => showStep(1));
document.getElementById('back4').addEventListener('click', () => showStep(2));
document.getElementById('back5').addEventListener('click', () => showStep(3));
document.getElementById('back6').addEventListener('click', () => showStep(3));
document.getElementById('back10').addEventListener('click', () => showStep(3));
document.getElementById('back11').addEventListener('click', () => showStep(5));
document.getElementById('back8').addEventListener('click', () => {
  showStep(10);
});
document.getElementById('back9').addEventListener('click', () => showStep(7));
// Pana aici e facut bine

//document.getElementById('back2').addEventListener('click', () => showStep(0));
document.getElementById('skip7').addEventListener('click', () => {
  showStep(8);
});

setupSingleSelect(0, 'travel_destination');
setupSingleSelect(2, 'travel_time_option');
setupSingleSelect(4, 'travel_with');
setupSingleSelect(5, 'travel_budget');
setupSingleSelect(6, 'referred');


// CHANGE BUTTONS STYLE ON-CLICK
const page_index = 2;
const buttons = document.querySelectorAll(`.page${page_index} .option-btn`);

const button_other = document.getElementById("special_option_button");
const button_next = document.getElementById(`next${page_index - 1}`);
const button_next2 = document.getElementById(`next${page_index}`);
const icon_button_next = button_next.querySelector("img");

//IMPORTANT
const all_next_buttons = document.querySelectorAll(".button_next");
all_next_buttons.forEach((b, index) => {
  const icon = b.querySelector("img");
  icon.src = "./SVG Assets/arrow-right.png"
  icon.style.opacity = "0.5";

  b.addEventListener("click", () => {
    icon.src = "./SVG Assets/arrow-right.png"
    icon.style.opacity = "1";
  })
})

buttons.forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active")

    // Keep track of how many options are currently selected

    const anyActive = [...buttons].some(btn => btn.classList.contains('active'));

    if (anyActive) {
      // Update "Other" button style
      button_other.classList.add('hidden');
      button_other.classList.remove('visible');

      // Update "Next" button style
      button_next.classList.add('override-bg');
      button_next2.classList.add('override-bg');
      button_next.disabled = false;

      /*
      // Update "Next" button right-arrow icon color
      icon_button_next.src = "./SVG Assets/arrow-right.png"
      icon_button_next.style.transform = 'scale(1.9)';
      icon_button_next.style.opacity = "1";
      */

    } else {
      // Update "Other" button style
      button_other.classList.add('visible');
      button_other.classList.remove('hidden');

      // Update "Next" button style
      button_next.classList.remove('override-bg');
      button_next2.classList.remove('override-bg');
      button_next.disabled = true;

      /*
      // Update "Next" button right-arrow icon color
      icon_button_next.src = "./SVG Assets/arrow-right-full-opacity.png"
      icon_button_next.style.transform = 'scale(1)';
      icon_button_next.style.opacity = "0.5";
      */
    }
  })
})

const page4_options = document.querySelectorAll(`.page4 .option-btn`);
const page4_next = document.getElementById("next3");
let page4_selected = null;

function setActiveButton(targetButton) {
  // Remove the class from all buttons
  page4_options.forEach(btn => btn.classList.remove('page4_active'));

  // Add the class to the specific button
  targetButton.classList.add('page4_active');
}

page4_options.forEach(button => {
  button.addEventListener("click", (event) => {
    setActiveButton(button);

    page4_next.classList.add('override-bg');

    const index = event.target.getAttribute("data-index");

    page4_selected = index;
  })
})

const page6_options = document.querySelectorAll(`.page6 .option-btn`);
const page6_next = document.getElementById("next6");
const page11_content_div = document.getElementById("page11_content");
const page11_next = document.getElementById("next11");

page6_options.forEach(button => {
  button.addEventListener("click", (event) => {
    page6_next.classList.add('override-bg');

    label = event.target.getAttribute("data-value");
    console.log(`template-${label}`);

    const page11_template = document.getElementById(`template-${label}`);
    if (page11_template) {
      const clone = page11_template.content.cloneNode(true);
      page11_content_div.innerHTML = ""; // clear previous content
      page11_content_div.appendChild(clone);

      const inserted = document.querySelector(".counter-container");
      initCounters(inserted);

      const page11_options = page11_content_div.querySelectorAll(`.option-btn`);
      page11_options.forEach(btn => {
        btn.addEventListener("click", () => {
          page11_options.forEach(b => b.classList.remove("active")); // remove from all
          btn.classList.add("active"); // activate clicked one

          page11_next.classList.add('override-bg');
        });
      });
    }
  });
});


const page8_options = document.querySelectorAll(`.page8 .option-btn`);
const page8_next = document.getElementById("next8");
const input_special_2 = document.getElementById("input-organization2");

page8_options.forEach(button => {
  button.addEventListener("click", (event) => {

    // Deactivate all other option buttons
    page8_options.forEach((b, index) => b.classList.remove("active"));

    button.classList.add("active");

    if (button.innerHTML == "Yes")
      input_special_2.style.visibility = "visible";
    else
      input_special_2.style.visibility = "hidden";

    page8_next.classList.add('override-bg');


  });
});



const buttons_return_to_first = document.getElementsByClassName("back-btn");

Array.from(buttons_return_to_first).forEach(button => {
  button.addEventListener("click", (event) => {
    showStep(0);
  });
});


/*
Checkbox Logic
*/
const tradeAgentCheckbox = document.querySelector('input[name="trade_agent"]');
const mediaOpportunityCheckbox = document.querySelector('input[name="media_opportunity"]');
const page6_content = document.getElementById("page6_content");
const button_next6 = document.getElementById("next6");

function updateDisplay() {
  const isTradeAgentChecked = tradeAgentCheckbox.checked;
  const isMediaOpportunityChecked = mediaOpportunityCheckbox.checked;

  // XOR logic: true if exactly one is selected
  if (isTradeAgentChecked !== isMediaOpportunityChecked) {
    inputOrganizationDiv.style.display = 'block';
    page6_content.classList.add("moved_up");

    page6_next.classList.add('override-bg');

    label = isTradeAgentChecked ? "Trade" : "Media";
    console.log(`template-${label}`);

    // Display correct template
    const page11_template = document.getElementById(`template-${label}`);
    if (page11_template) {
      const clone = page11_template.content.cloneNode(true);
      page11_content_div.innerHTML = ""; // clear previous content
      page11_content_div.appendChild(clone);

      const inserted = document.querySelector(".counter-container");
      initCounters(inserted);

      const page11_options = page11_content_div.querySelectorAll(`.option-btn`);
      page11_options.forEach(btn => {
        btn.addEventListener("click", () => {
          page11_options.forEach(b => b.classList.remove("active")); // remove from all
          btn.classList.add("active"); // activate clicked one

          page11_next.classList.add('override-bg');
        });
      });
    }
  } else {
    inputOrganizationDiv.style.display = 'none';
    page6_content.classList.remove("moved_up");
  }

  if (isTradeAgentChecked || isMediaOpportunityChecked) {
    button_next6.classList.add("override-bg");

    // Make page11 buttons look disabled after checkbox is activated
    const page6_options = document.querySelectorAll(`.page6 .option-btn`);
    page6_options.forEach(btn => {
      console.log("Yes");
      btn.style.opacity = "0.5";
    });
  }
}

// Make them act like XOR — deselect the other when one is clicked
tradeAgentCheckbox.addEventListener('change', () => {
  if (tradeAgentCheckbox.checked) {
    mediaOpportunityCheckbox.checked = false;
  }
  updateDisplay();
});

mediaOpportunityCheckbox.addEventListener('change', () => {
  if (mediaOpportunityCheckbox.checked) {
    tradeAgentCheckbox.checked = false;
  }
  updateDisplay();
});

// Initial check
updateDisplay();