const steps = document.querySelectorAll('.step');
const progressBarFill = document.querySelector('.progress-bar-fill');
let currentStep = 0;

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  updateProgressBar(index);
  currentStep = index;
}

function updateProgressBar(stepIndex) {
  const percent = ((stepIndex) / (steps.length - 1)) * 100;
  progressBarFill.style.width = percent + '%';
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
      buttons.forEach(b => b.classList.remove('selected'));
      button.classList.add('selected');
      input.value = button.dataset.value;
      validateStep(stepIndex);
    });
  });
}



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
   //travelMonthInput.value);
  // showStep(4); // if defined in your flow
});




function validateStep(stepIndex) {
  const step = steps[stepIndex];
  const nextBtn = step.querySelector('button[type="button"]:not(.back-btn):not(.skip-btn)');
  if (!nextBtn) return;
  let valid = false;
  switch(stepIndex) {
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

document.getElementById('next1').addEventListener('click', () => showStep(1));
document.getElementById('back2').addEventListener('click', () => showStep(0));
document.getElementById('next2').addEventListener('click', () => showStep(2));
document.getElementById('back3').addEventListener('click', () => showStep(1));
document.getElementById('next3').addEventListener('click', () => showStep(3));
document.getElementById('back4').addEventListener('click', () => showStep(2));
document.getElementById('next4').addEventListener('click', () => showStep(4));
document.getElementById('back5').addEventListener('click', () => showStep(3));
document.getElementById('next5').addEventListener('click', () => showStep(5));
document.getElementById('back6').addEventListener('click', () => showStep(4));
document.getElementById('next6').addEventListener('click', () => showStep(6));
document.getElementById('back7').addEventListener('click', () => showStep(5));

document.getElementById('next7').addEventListener('click', () => showStep(7));
document.getElementById('skip7').addEventListener('click', () => {
  document.getElementById('referred').value = '';
  showStep(7);
});

setupSingleSelect(0, 'travel_destination');
setupSingleSelect(2, 'travel_time_option');
setupSingleSelect(4, 'travel_with');
setupSingleSelect(5, 'travel_budget');
setupSingleSelect(6, 'referred');



const countryRegions = {
  "Botswana": {
    "Okavango Delta": [
      "Okavango Delta, Botswana",
      "Jao -  Botswana",
      "Chitabe -  Botswana",
      "Chitabe Lediba -  Botswana",
      "Tubu Tree -  Botswana",
      "Vumbura Plains -  Botswana",
      "Little Vumbura -  Botswana",
      "Qorokwe -  Botswana",
      "Little Tubu -  Botswana",
      "Pelo -  Botswana",
      "Jacana -  Botswana",
      "Kwetsani -  Botswana",
      "Mombo - Okavango Delta",
      "Little Mombo - Okavango Delta"
    ],
    "Linyanti": [
      "Linyanti - General region",
      "Savuti - Linyanti",
      "DumaTau Camp - Linyanti",
      "Little DumaTau - Linyanti",
      "King's Pool Camp - Linyanti",
      "Linyanti Tented Camp - Linyanti, Botswana",
      "Linyanti - Linyanti, Botswana"
    ],
    "Mababe": [
      "Mababe - Botswana",
      "Mokete - Mababe, Botswana"
    ]
  },
  "Namibia": {
    "Other Namibia Options": [
      "Sossusvlei",
      "Damaraland",
      "Desert Rhino Camp",
      "Damaraland Camp",
      "Doro Nawas",
      "Kunene",
      "Hoanib Skeleton Coast Camp",
      "Serra Cafema"
    ]
  },
  "Rwanda": {
    "Volcanoes National Park": [
      "Volcanoes - Rwanda",
      "Bisate - Volcanoes, Rwanda",
      "Sabyinyo - Volcanoes, Rwanda",
      "Bisate Reserve - Volcanoes, Rwanda"
    ],
    "Akagera": [
      "Akagera - Rwanda",
      "Magashi - Akagera, Rwanda",
      "Magashi Peninsula - Akagera, Rwanda"
    ]
  },
  "Tanzania": {
    "Serengeti": [
      "Serengeti, Tanzania",
      "Usawa Serengeti, Tanzania"
    ]
  },
  "South Africa": {
    "General": [
      "The Cape Winelands, South Africa",
      "Cape Peninsula, South Africa",
      "South Africa"
    ]
  },
  "Zambia": {
    "General": [
      "Toka Leya, Mosi-oa-Tunya, Zambia"
    ]
  },
  "Zimbabwe": {
    "Hwange": [
      "Hwange, Zimbabwe",
      "Linkwasha, Hwange, Zimbabwe",
      "Little Makalolo, Hwange, Zimbabwe",
      "Davison's, Hwange, Zimbabwe"
    ],
    "Mana Pools": [
      "Mana Pools, Zimbabwe",
      "Ruckomechi, Mana Pools, Zimbabwe",
      "Little Ruckomechi, Mana Pools, Zimbabwe",
      "Chikwenya, Mana Pools, Zimbabwe"
    ]
  }
}

const travelDestinationInput = document.getElementById('travel_destination');
const regionSelect = document.getElementById('region_camp');

document.querySelectorAll('.option-btn').forEach(option => {
  option.addEventListener('click', function() {
    // Toggle active class
    option.classList.toggle('active');

    const selectedCountries = Array.from(document.querySelectorAll('.option-btn.active'))
                                  .map(el => el.getAttribute('data-value'));

    travelDestinationInput.value = selectedCountries.join(', ');

    document.getElementById('next1').disabled = selectedCountries.length === 0;

    // Load dropdown with all selected countries' regions and places

    // For simplicity, only handle first selected country for loading dropdown
    if (selectedCountries.length > 0) {

      loadRegionsForCountry(selectedCountries);
    } else {
      // If multiple or none selected, clear dropdown and disable
      regionSelect.innerHTML = '';
      regionSelect.disabled = true;
    }
  });
});

function loadRegionsForCountry(selectedCountries) {
  regionSelect.innerHTML = ''; // Clear previous options
  selectedCountries.forEach(country => {
    const regions = countryRegions[country];
 
    if (!regions) {
      regionSelect.disabled = true;
      const option = document.createElement('option');
      option.textContent = 'No regions found';
      option.value = '';
      regionSelect.appendChild(option);
      return;
    }
    
  regionSelect.disabled = false;

  // For each region create optgroup, for each place create option
  Object.entries(regions).forEach(([regionName, places]) => {
   
    const optgroup = document.createElement('optgroup');
      // Add 📍 icon to the region label
      optgroup.label = `📍 ${regionName}`;

    places.forEach(place => {
     const option = document.createElement('option');
      option.value = place;
      option.textContent = ` ▶ ${place}`; // You can change this to just `place`
      optgroup.appendChild(option);
  
    });

    regionSelect.appendChild(optgroup);
  });
});
}


function loadRegionsForCountries1(countries) {
  
  // Clear previous options
  regionSelect.innerHTML = '';

  if (!countries.length) {
    // If none selected, disable region select or clear it
    const option = document.createElement("option");
    option.value = '';
    option.textContent = 'Select a country first';
    regionSelect.appendChild(option);
    regionSelect.disabled = true;
    return;
  }
  
  regionSelect.disabled = false;

  // Loop through each selected country
  countries.forEach(country => {
  const regions = countryRegions[country];
  debugger;
  if (!regions) return; // Skip if no regions for the country

  // Create an optgroup for this country
  const countryOptGroup = document.createElement('optgroup');
  // Add 📍 icon to the region label
  optgroup.label = `📍 ${country} - ${regionName}`;

  // Iterate over regions and their places
  Object.entries(regions).forEach(([regionName, places]) => {
    places.forEach(place => {
      const option = document.createElement('option');
      option.value = place;
      option.textContent = `${regionName} ▶ ${place}`; // You can change this to just `place`
      countryOptGroup.appendChild(option);
     
    });
  });

  // Add the optgroup to the select box
  regionSelect.appendChild(countryOptGroup);
});
}

 
