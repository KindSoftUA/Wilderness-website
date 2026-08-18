const regionToLocations = {
  "📍 Okavango Delta, Botswana": [
    "⛺ Jao",
    "⛺ Chitabe",
    "⛺ Chitabe Lediba",
    "⛺ Tubu Tree",
    "⛺ Vumbura Plains",
    "⛺ Little Vumbura",
    "⛺ Qorokwe",
    "⛺ Little Tubu",
    "⛺ Pelo",
    "⛺ Jacana",
    "⛺ Kwetsani",
    "⛺ Mombo",
    "⛺ Little Mombo"
  ],
  "📍 Linyanti, Botswana": [
    "⛺ Savuti",
    "⛺ DumaTau Camp",
    "⛺ Little DumaTau",
    "⛺ King's Pool Camp",
    "⛺ Linyanti Tented Camp"
  ],
  "📍 Mababe, Botswana": [
    "⛺ Mokete"
  ],
  "📍 Sossusvlei, Namibia": [
    "⛺ Little Kulala",
    "⛺ Kulala Desert Lodge"
  ],
  "📍 Damaraland, Namibia": [
    "⛺ Desert Rhino Camp",
    "⛺ Damaraland Camp",
    "⛺ Doro Nawas"
  ],
  "📍 Kunene, Namibia": [
    "⛺ Hoanib Skeleton Coast Camp",
    "⛺ Serra Cafema"
  ],
  "📍 Volcanoes, Rwanda": [
    "⛺ Bisate",
    "⛺ Sabyinyo",
    "⛺ Bisate Reserve"
  ],
  "📍 Akagera, Rwanda": [
    "⛺ Magashi",
    "⛺ Magashi Peninsula"
  ],
  "📍 Serengeti, Tanzania": [
    "⛺ Usawa Serengeti",
  ],
  "📍 The Cape Winelands, South Africa": [
    "⛺ Wilderness Touring",
  ],
  "📍 Cape Peninsula, South Africa": [
    "⛺ Wilderness Touring",
  ],
  "📍 Culture & food, South Africa": [
    "⛺ Wilderness Touring",
  ],
  "📍 Kafue, Zambia": [
    "⛺ Shumba",
    "⛺ Busanga Bush Camp"
  ],
  "📍 Mosi-oa-Tunya, Zambia": [
    "⛺ Toka Leya"
  ],
  "📍 Hwange, Zimbabwe": [
    "⛺ Linkwasha",
    "⛺ Little Makalolo",
    "⛺ Davison's"
  ],
  "📍 Mana Pools, Zimbabwe": [
    "⛺ Ruckomechi",
    "⛺ Little Ruckomechi",
    "⛺ Chikwenya"
  ],
  "📍 Masai Mara, Kenya": [
    "⛺ Wilderness Mara"
  ]
};

/*
PAGE 2 BUTTONS
*/
const selectedRegions = [];

const optionsGrid = document.getElementById('step1-options');

// Example usage:
function renderOption(name) {
  const isRegion = name.startsWith("📍");
  const svgType = isRegion ? "pin" : "camp"; // Use these to render correct SVG
  const displayName = name.replace(/^(📍|⛺)\s*/, ""); // Remove icon prefix

  return { svgType, displayName };
}



function populateDropdownMenu() {
  const dropdown = document.querySelector('.dropdown-menu');
  dropdown.innerHTML = ""; // Clear existing items

  Object.entries(regionToLocations).forEach(([region, locations]) => {
    // Extract clean names
    const cleanRegion = region
      .replace(/^📍\s*/, '')
      .replace(/,\s*.+$/, '');

    const country = region.split(', ')[1] || 'Botswana';

    if (selectedRegions.includes(country) == false)
      return;

    // 1. Add the REGION itself as a selectable option
    const regionItem = document.createElement("li");
    regionItem.setAttribute("role", "option");
    regionItem.setAttribute("data-value", cleanRegion);
    regionItem.setAttribute("data-type", "region"); // Add type attribute
    regionItem.innerHTML = `
      <div class="option-icon">${getSvgIcon("pin")}</div>
      <div class="option-text">
        <h6>${cleanRegion}</h6>
        <p>${country}</p>
      </div>
    `;
    dropdown.appendChild(regionItem);

    // 2. Add all CAMPS under this region
    locations.forEach(location => {
      const cleanLocation = location.replace(/^⛺\s*/, '');
      const campItem = document.createElement("li");
      campItem.setAttribute("role", "option");
      campItem.setAttribute("data-value", cleanLocation);
      campItem.setAttribute("data-type", "camp"); // Add type attribute
      campItem.innerHTML = `
        <div class="option-icon">${getSvgIcon("camp")}</div>
        <div class="option-text">
          <h6>${cleanLocation}</h6>
          <p>${cleanRegion}, ${country}</p>
        </div>
      `;
      dropdown.appendChild(campItem);
    });
  });
}

// Keep the same getSvgIcon() helper from previous example

// Helper function to generate SVG icons
function getSvgIcon(type) {
  if (type === "pin") {
    return `
      <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
        <path d="M7 0C3.13 0 0 3.13 0 7C0 8.74 0.5 10.37 1.41 11.84C2.36 13.38 3.61 14.7 4.57 16.24C5.04 16.99 5.38 17.69 5.74 18.5C6 19.05 6.21 20 7 20C7.79 20 8 19.05 8.25 18.5C8.62 17.69 8.95 16.99 9.42 16.24C10.38 14.71 11.63 13.39 12.58 11.84C13.5 10.37 14 8.74 14 7C14 3.13 10.87 0 7 0ZM7 9.75C5.62 9.75 4.5 8.63 4.5 7.25C4.5 5.87 5.62 4.75 7 4.75C8.38 4.75 9.5 5.87 9.5 7.25C9.5 8.63 8.38 9.75 7 9.75Z" fill="currentColor"/>
      </svg>`;
  } else { // camp
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M19.4327 17.75L12.7521 7.08L14.2731 4.65L13.1751 4L12 5.87813L10.8236 4L9.72557 4.65L11.2466 7.08L4.56729 17.75H3V19H21V17.75H19.4327ZM12 8.28125L17.9271 17.75H12.6429V12.75H11.3571V17.75H6.07286L12 8.28125Z" fill="currentColor"/>
      </svg>`;
  }
}

optionsGrid.addEventListener('click', (event) => {
  let target = event.target;
  while (target && !target.classList.contains('option-btn')) {
    target = target.parentElement;
  }

  if (target && target.classList.contains('option-btn')) {
    const value = target.getAttribute('data-value');
    if (!value) return;

    const index = selectedRegions.indexOf(value);
    if (index === -1) {
      // Not selected yet — add it
      selectedRegions.push(value);
      target.classList.add('active'); // Optional: visually mark as selected
    } else {
      // Already selected — remove it
      selectedRegions.splice(index, 1);
      target.classList.remove('active'); // Optional: remove visual mark
    }
    console.log('Selected regions:', selectedRegions);
  }
  populateDropdownMenu();
});

populateDropdownMenu();


document.addEventListener('DOMContentLoaded', function () {
  const dropdowns = document.querySelectorAll('.custom-dropdown');

  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');
    const options = dropdown.querySelectorAll('.dropdown-menu li');
    const hiddenSelect = dropdown.querySelector('.hidden-select');
    const selectedOption = dropdown.querySelector('.selected-option');

    const input = document.getElementById("dropdown-input");
    const dropdown_arrow_icon = document.getElementById("dropdown-icon");

    // Toggle dropdown
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      dropdown.classList.toggle('open');
      input.classList.toggle('invisible');
      dropdown_arrow_icon.classList.toggle('invisible');
    });

    // Select option
    options.forEach(option => {
      option.addEventListener('click', () => {
        const value = option.getAttribute('data-value');
        const text = option.textContent;

        // Update UI
        selectedOption.textContent = text;
        if (value === "") {
          selectedOption.style.color = '#999';
          selectedOption.style.fontStyle = 'italic';
        } else {
          selectedOption.style.color = '';
          selectedOption.style.fontStyle = '';
        }

        // Update hidden select
        hiddenSelect.value = value;

        // Close dropdown
        dropdown.classList.remove('open');
        input.classList.toggle('invisible');
        dropdown_arrow_icon.classList.toggle('invisible');

        // Trigger change event
        hiddenSelect.dispatchEvent(new Event('change'));
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        input.classList.add('invisible');
        dropdown_arrow_icon.classList.add('invisible');
      }
    });
  });
});