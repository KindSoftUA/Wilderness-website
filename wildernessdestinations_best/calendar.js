const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

let hoveredDate = null;
let selectedDates = [];
let hoveredDateElement = null;

document.getElementById('month1-days').addEventListener('mouseover', onDayHover);
document.getElementById('month2-days').addEventListener('mouseover', onDayHover);
document.getElementById('month1-days').addEventListener('mouseout', onDayHoverOut);
document.getElementById('month2-days').addEventListener('mouseout', onDayHoverOut);

let currentDate = new Date();

function renderCalendar(date, monthOffset, titleId, daysId) {
  const targetDate = new Date(date.getFullYear(), date.getMonth() + monthOffset, 1);
  const year = targetDate.getFullYear();
  const shortYear = year.toString().slice(-2); // 👉 "2025" → "25"
  const month = targetDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const title = document.getElementById(titleId);
  const daysContainer = document.getElementById(daysId);

  title.textContent = `${monthNames[month]} ${shortYear}`;
  daysContainer.innerHTML = "";

  // Add empty spans for days before the 1st
  for (let i = 0; i < firstDayIndex; i++) {
    daysContainer.innerHTML += `<span></span>`;
  }

  // Add the actual days
  for (let i = 1; i <= totalDays; i++) {
    const thisDate = new Date(year, month, i);
    const isPast = thisDate < new Date(new Date().setHours(0, 0, 0, 0)); // compare to today (midnight)

    daysContainer.innerHTML += `<div class="parent"><span class="${isPast ? "past-day" : ""}">${i}</span></div>`;
  }
}

function renderBothCalendars() {
  renderCalendar(currentDate, 0, "month1-title", "month1-days");
  renderCalendar(currentDate, 1, "month2-title", "month2-days");
}

// Optional: you can enable navigation too
function nextMonth() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderBothCalendars();
}

function prevMonth() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderBothCalendars();
}

renderBothCalendars();


const button_next5 = document.getElementById("next5");

let selectedDate = null;
// Add click listeners to both day containers
document.getElementById("month1-days").addEventListener("click", onDayClick);
document.getElementById("month2-days").addEventListener("click", onDayClick);

// Modify your onDayClick function to handle range selection
function onDayClick(e) {
  if (e.target.tagName.toLowerCase() !== "span" || e.target.textContent.trim() === "") {
    return;
  }

  const dayElement = e.target;
  const dayValue = parseInt(dayElement.textContent);
  const container = e.currentTarget;
  const monthTitle = container.parentElement.querySelector('.month-title').textContent;

  // Get the month and year from the title (e.g., "Jul 25")
  const [monthName, yearShort] = monthTitle.split(' ');
  const monthIndex = monthNames.indexOf(monthName);
  const year = 2000 + parseInt(yearShort); // Adjust based on your actual year handling

  const date = new Date(year, monthIndex, dayValue);

  if (dayElement.classList.contains("selected-day")) {
    // Deselect if clicked again
    dayElement.classList.remove("selected-day");
    selectedDates = selectedDates.filter(d => d.getTime() !== date.getTime());
  } else {
    if (selectedDates.length < 2) {
      // Add new selection
      dayElement.classList.add("selected-day");
      selectedDates.push(date);

      // Sort dates chronologically
      selectedDates.sort((a, b) => a - b);

      // Add border when exactly 1 date is selected
      if (selectedDates.length === 1) {
        dayElement.style.border = "2px solid rgb(190, 220, 255)";
        dayElement.style.fontWeight = "800";
      } else {
        // Remove border when second date is selected
        document.querySelectorAll('.selected-day').forEach(el => {
          el.style.border = "none";
          el.style.fontWeight = "400";
        });
      }
    } else {
      // Reset all selections when clicking a third date
      const containers = [
        document.getElementById('month1-days'),
        document.getElementById('month2-days')
      ];

      // Remove all selections and borders
      containers.forEach(cont => {
        cont.querySelectorAll('.selected-day').forEach(el => {
          el.classList.remove("selected-day");
          el.style.border = "none";
          el.style.fontWeight = "400";
        });
      });

      // Start fresh with the new selection and border
      dayElement.classList.add("selected-day");
      dayElement.style.border = "2px solid rgb(190, 220, 255)";
      dayElement.style.fontWeight = "800";
      selectedDates = [date];
    }
  }

  updateButtonState();
  highlightDateRange();
}

// Add hover event listeners
document.getElementById("month1-days").addEventListener("mouseover", onDayHover);
document.getElementById("month2-days").addEventListener("mouseover", onDayHover);
document.getElementById("month1-days").addEventListener("mouseout", onDayHoverOut);
document.getElementById("month2-days").addEventListener("mouseout", onDayHoverOut);

function onDayHover(e) {
  if (e.target.tagName.toLowerCase() !== "span" || e.target.textContent.trim() === "" || selectedDates.length !== 1) {
    return;
  }

  const dayElement = e.target;
  const dayValue = parseInt(dayElement.textContent);
  const container = e.currentTarget;
  const monthTitle = container.parentElement.querySelector('.month-title').textContent;

  const [monthName, yearShort] = monthTitle.split(' ');
  const monthIndex = monthNames.indexOf(monthName);
  const year = 2000 + parseInt(yearShort);

  hoveredDate = new Date(year, monthIndex, dayValue);
  highlightDateRange();
}

function onDayHoverOut() {
  hoveredDate = null;
  highlightDateRange();
}

// Replace your existing highlightDateRange and highlightDaysBetween functions with these:

function highlightDateRange() {
  // Clear previous range highlights
  document.querySelectorAll('.day-in-range, .range-line').forEach(el => {
    el.classList.remove('day-in-range');
    if (el.classList.contains('range-line')) {
      el.remove();
    }
  });

  // If we have two selected dates, highlight the range between them
  if (selectedDates.length === 2) {
    const startDate = selectedDates[0];
    const endDate = selectedDates[1];
    highlightDaysBetween(startDate, endDate);
  }
  // If we have one selected date and are hovering over another, show preview
  else if (selectedDates.length === 1 && hoveredDate) {
    const startDate = selectedDates[0];
    const endDate = hoveredDate;
    highlightDaysBetween(startDate, endDate);
  }
}

let previous_start = null;
let previous_end = null;
let previous_elements_in_range = [];

function highlightDaysBetween(startDate, endDate) {
  // Ensure dates are in correct order
  const [start, end] = [startDate, endDate].sort((a, b) => a - b);

  // Get all day elements from both calendars
  const containers = [
    document.getElementById('month1-days'),
    document.getElementById('month2-days')
  ];

  let startElement = null;
  let endElement = null;
  let elementsInRange = [];

  // Find the start and end elements
  containers.forEach(container => {
    const monthTitle = container.parentElement.querySelector('.month-title').textContent;
    const [monthName, yearShort] = monthTitle.split(' ');
    const monthIndex = monthNames.indexOf(monthName);
    const year = 2000 + parseInt(yearShort);

    const days = container.querySelectorAll('span:not(:empty)');
    days.forEach(dayElement => {
      const dayValue = parseInt(dayElement.textContent);
      const currentDate = new Date(year, monthIndex, dayValue);

      if (currentDate.getTime() === start.getTime()) {
        startElement = dayElement;
      }
      if (currentDate.getTime() === end.getTime()) {
        endElement = dayElement;
      }
      if (currentDate > start && currentDate < end) {
        elementsInRange.push(dayElement);
      }
    });
  });

  // Apply styles if we found both start and end
  if (startElement && endElement) {
    // Highlight days in between
    elementsInRange.forEach(el => {
      el.classList.add('day-in-range');

      const parent = el.parentElement;
      parent.classList.add('highlight-parent');
    });

    // Remove style effect for the previous selection range
    if (previous_start)
      previous_start.classList.remove("start-date");
    if (previous_end)
      previous_end.classList.remove("end-date");
    // Remove style effect for all elements of the previous selection range
    if (previous_elements_in_range.length != 0) {
      previous_elements_in_range.forEach(el => {
        el.classList.remove('day-in-range');

        const parent = el.parentElement;
        parent.classList.remove('highlight-parent');
      })
    }

    // Add style effect for the new selection
    const start_parent = startElement.parentElement;
    start_parent.classList.add("start-date");
    const end_parent = endElement.parentElement;
    end_parent.classList.add("end-date");


    // Add style effect for all elements of the new selection range
    elementsInRange.forEach(el => {
      el.classList.add('day-in-range');

      const parent = el.parentElement;
      parent.classList.add('highlight-parent');
    })

    // Update range
    // (new range boundaries <- previous range boundaries)
    previous_start = startElement.parentElement;
    previous_end = endElement.parentElement;
    // (new range line <- previous range line)
    previous_elements_in_range = elementsInRange;

    // Create the connecting line
    createConnectingLine(startElement, endElement);
  }
}

function createConnectingLine(startEl, endEl) {
  // Get positions
  const startRect = startEl.getBoundingClientRect();
  const endRect = endEl.getBoundingClientRect();

  // Calculate line dimensions and position
  const lineLeft = Math.min(startRect.left, endRect.left) + startRect.width / 2;
  const lineWidth = Math.abs(endRect.left - startRect.left);
  const lineTop = startRect.top + startRect.height / 2;

  // Create line element
  /*
  const line = document.createElement('div');
  line.className = 'range-line';

  // Position the line
  line.style.position = 'absolute';
  line.style.left = `${lineLeft}px`;
  line.style.top = `${lineTop}px`;
  line.style.width = `${lineWidth}px`;
  line.style.height = '2px';
  line.style.backgroundColor = '#4a90e2';
  line.style.zIndex = '10';

  // Add to the calendar container
  document.querySelector('.calendar').appendChild(line);
  */


}

function updateButtonState() {
  if (selectedDates.length == 2) {
    button_next5.classList.add("override-bg");
  } else {
    button_next5.classList.remove("override-bg");
  }
}