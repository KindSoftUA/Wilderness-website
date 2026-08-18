// SVG flags with 24:12 aspect ratio (2:1)
const svgFlags = {
    us: '<rect width="24" height="12" fill="#B22234"/><rect width="24" height="1.2" fill="#FFF"/><rect y="2.4" width="24" height="1.2" fill="#FFF"/><rect y="4.8" width="24" height="1.2" fill="#FFF"/><rect y="7.2" width="24" height="1.2" fill="#FFF"/><rect y="9.6" width="24" height="1.2" fill="#FFF"/><rect width="9.6" height="6" fill="#3C3B6E"/>',
    gb: '<rect width="24" height="12" fill="#012169"/><path fill="#FFF" d="M0 0l9.6 6L0 12zm24 0L14.4 6L24 12z"/><path fill="#C8102E" d="M0 0l5.76 3.6L0 7.2zm24 0l-5.76 3.6L24 7.2z"/><path fill="#FFF" d="M12 0v12M0 6h24"/><path fill="#C8102E" d="M0 6h24M12 0v12"/>',
    ca: '<rect width="24" height="12" fill="#FF0000"/><rect x="8.4" width="7.2" height="12" fill="#FFF"/><path d="M12 3.6l1.2 0.9 0.3-1.5-0.9 1.2L12 3.6zM12 7.2l-1.2-0.9-0.3 1.5 0.9-1.2L12 7.2zM9.6 5.4l1.5 0.3-0.9 1.2L9.6 5.4zM14.4 5.4l-1.5-0.3 0.9-1.2L14.4 5.4z" fill="#FF0000"/>',
    au: '<rect width="24" height="12" fill="#012169"/><path fill="#FFF" d="M2.4 0l9.6 9.6L0 2.4zm21.6 0L12 9.6L24 2.4z"/><path fill="#C8102E" d="M2.4 0l1.2 1.2L0 2.4zm21.6 0L21.6 1.2L24 2.4z"/><path fill="#FFF" d="M12 0v12M0 6h24"/><path fill="#C8102E" d="M0 6h24M12 0v12"/><circle cx="12" cy="6" r="2.4" fill="#012169"/><circle cx="12" cy="6" r="1.8" fill="#FFF"/>',
    fr: '<rect x="0" width="8" height="12" fill="#FFF"/><rect x="8" width="8" height="12" fill="#002654"/><rect x="16" width="8" height="12" fill="#CE1126"/>',
    de: '<rect width="24" height="4" fill="#000000"/><rect y="4" width="24" height="4" fill="#DD0000"/><rect y="8" width="24" height="4" fill="#FFCE00"/>',
    jp: '<rect width="24" height="12" fill="#FFF"/><circle cx="12" cy="6" r="3.6" fill="#BC002D"/>',
    br: '<rect width="24" height="12" fill="#009B3A"/><path d="M12 6L0 12V0z" fill="#FEDF00"/><circle cx="9" cy="6" r="3" fill="#002776"/><path d="M6.6 5.4L9 3l2.4 2.4L9 7.8z" fill="#FFF"/>',
    in: '<rect width="24" height="4" fill="#FF9933"/><rect y="4" width="24" height="4" fill="#FFFFFF"/><rect y="8" width="24" height="4" fill="#138808"/><circle cx="12" cy="6" r="1.2" fill="#000080"/>',
    ro: '<rect width="8" height="12" fill="#002B7F"/><rect x="8" width="8" height="12" fill="#FCD116"/><rect x="16" width="8" height="12" fill="#CE1126"/>'
};

// Create SVG element with proper aspect ratio handling
function createFlagSvg(countryCode) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 12');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); // Maintain aspect ratio

    if (svgFlags[countryCode]) {
        svg.innerHTML = svgFlags[countryCode];
    } else {
        // Default flag pattern
        svg.innerHTML = '<rect width="24" height="12" fill="#EEE"/>' +
            '<path d="M0 0L24 12M24 0L0 12" stroke="#999" stroke-width="1"/>';
    }

    return svg;
}

// Initialize phone input
document.addEventListener('DOMContentLoaded', function () {
    const phoneInput = document.getElementById("phone");

    // Initialize plugin
    const iti = window.intlTelInput(phoneInput, {
        preferredCountries: ['us', 'gb', 'ca', 'au', 'fr', 'de', 'jp', 'br', 'in'],
        separateDialCode: true,
        initialCountry: "auto",
        autoPlaceholder: "off",
        geoIpLookup: function (callback) {
            fetch('https://ipapi.co/json/')
                .then(res => res.json())
                .then(data => callback(data.country_code))
                .catch(() => callback('us'));
        },
        utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js"
    });

    // Create container for flag
    const flagContainer = document.createElement('div');
    flagContainer.className = 'iti__svg-flag';
    const selectedFlagElement = document.querySelector('.iti__selected-flag');

    if (selectedFlagElement) {
        selectedFlagElement.prepend(flagContainer);

        // Hide original flag
        const originalFlag = selectedFlagElement.querySelector('.iti__flag');
        if (originalFlag) originalFlag.style.display = 'none';
    }

    // Update flag function
    function updateFlag(countryCode) {
        if (!flagContainer) return;

        // Clear existing SVG
        while (flagContainer.firstChild) {
            flagContainer.removeChild(flagContainer.firstChild);
        }

        // Add new flag
        flagContainer.appendChild(createFlagSvg(countryCode));
    }

    // Initial flag update
    setTimeout(() => {
        const initialCountry = iti.getSelectedCountryData();
        if (initialCountry && initialCountry.iso2) {
            updateFlag(initialCountry.iso2.toLowerCase());
        }
    }, 300);

    // Update flag on country change
    phoneInput.addEventListener('countrychange', function () {
        const countryData = iti.getSelectedCountryData();
        if (countryData && countryData.iso2) {
            updateFlag(countryData.iso2.toLowerCase());
        }
    });
});