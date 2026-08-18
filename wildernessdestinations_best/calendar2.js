// Initialize with current year
let currentDisplayedYear = new Date().getFullYear();

// DOM elements
const monthTitleElement = document.getElementById('calendar2-month-title');
const arrowLeft = document.getElementById('c2-arrow-left');
const arrowRight = document.getElementById('c2-arrow-right');
const anyMonthBtn = document.getElementById('c2-any-month');
const button_next9 = document.getElementById("next9");

// Initialize the calendar
function initCalendar() {
    // Set initial year display
    updateYearDisplay();

    // Populate available months for current year
    populateAvailableMonths(currentDisplayedYear);

    // Set up event listeners
    arrowLeft.onclick = prevYear;
    arrowRight.onclick = nextYear;
    anyMonthBtn.onclick = handleAnyMonthClick;

    // Event delegation for month buttons
    document.querySelector('.c2-grid').addEventListener('click', function (e) {
        if (e.target.classList.contains('option-btn') && e.target !== anyMonthBtn) {
            handleMonthSelection(e.target);
        }
        button_next9.classList.add("override-bg");
    });
}

// Update the year display
function updateYearDisplay() {
    monthTitleElement.textContent = currentDisplayedYear;
}

// Previous year navigation
function prevYear() {
    currentDisplayedYear--;
    updateYearDisplay();
    populateAvailableMonths(currentDisplayedYear);
}

// Next year navigation
function nextYear() {
    currentDisplayedYear++;
    updateYearDisplay();
    populateAvailableMonths(currentDisplayedYear);
}

// Handle "ANY MONTH" selection
function handleAnyMonthClick() {

    if (anyMonthBtn.classList.contains('active')) {
        // Clear any existing selections
        clearMonthSelections();

        button_next9.classList.remove("override-bg");
    }
    else {
        // Clear any existing selections
        clearMonthSelections();

        // Highlight "ANY MONTH" button
        anyMonthBtn.classList.add('active');

        // Your logic for when "ANY MONTH" is selected
        console.log("ANY MONTH selected for year:", currentDisplayedYear);

        button_next9.classList.add("override-bg");
    }
}

// Handle specific month selection
function handleMonthSelection(monthElement) {
    if (monthElement.classList.contains('active')) {
        // Clear any existing selections
        clearMonthSelections();

        button_next9.classList.remove("override-bg");
    }
    else {
        // Clear any existing selections
        clearMonthSelections();

        // Highlight selected month
        monthElement.classList.add('active');
        button_next9.classList.add("override-bg");

        // Get selected month info
        const monthIndex = monthElement.dataset.month - 1; // Convert back to 0-11
        const monthName = monthElement.textContent;
    }

    // Your logic for when a specific month is selected
    console.log(`Selected: ${monthName} ${currentDisplayedYear}`);
}

// Clear all month selections (including "ANY MONTH")
function clearMonthSelections() {
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('active');
    });
}

// Your existing function (with small improvement)
function populateAvailableMonths(year) {
    const grid = document.querySelector('.c2-grid');
    if (!grid) return;

    // Clear existing month buttons (but keep "ANY MONTH")
    const existingMonths = Array.from(grid.children).filter(
        child => child !== anyMonthBtn
    );
    existingMonths.forEach(month => month.remove());

    // Get current date info
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    // Month names
    const monthNames = [
        'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
        'JUL', 'AUG', 'SEPT', 'OCT', 'NOV', 'DEC'
    ];

    // Determine which months to show
    for (let month = 0; month < 12; month++) {
        // Skip past months if it's the current year
        if (year === currentYear && month < currentMonth) {
            continue;
        }

        // Create button element
        const monthBtn = document.createElement('div');
        monthBtn.className = 'option-btn';
        monthBtn.textContent = monthNames[month] + " " + year;

        // Add data attributes
        monthBtn.dataset.year = year;
        monthBtn.dataset.month = month + 1; // Using 1-12 for month

        // Append to grid (after "ANY MONTH" button)
        grid.appendChild(monthBtn);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initCalendar);