// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Theme toggle button
const toggleBtn = document.querySelector(".theme-toggle");

function updateIcon() {
    if (toggleBtn) {
        const isLight =
            document.body.classList.contains("light-mode");

        toggleBtn.textContent = isLight ? "☀" : "☾";
    }
}

updateIcon();

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const isLight =
            document.body.classList.contains("light-mode");

        localStorage.setItem(
            "theme",
            isLight ? "light" : "dark"
        );

        updateIcon();
    });
}

const moodImages = [
    "gallery/mood1.jpeg",
    "gallery/mood2.jpeg",
    "gallery/mood3.jpeg",
    "gallery/mood4.jpeg"
];

const moodImage = document.querySelector("#mood-image");
const counter = document.querySelector("#slide-counter");
const prevBtn = document.querySelector("#prev-slide");
const nextBtn = document.querySelector("#next-slide");

let currentSlide = 0;

function showSlide(index) {
    currentSlide =
        (index + moodImages.length) % moodImages.length;

    moodImage.src = moodImages[currentSlide];

    counter.textContent =
        String(currentSlide + 1).padStart(2, "0") +
        " / " +
        String(moodImages.length).padStart(2, "0");
}

if (moodImage && counter && prevBtn && nextBtn) {

    showSlide(0);

    prevBtn.addEventListener("click", () => {
        showSlide(currentSlide - 1);
    });

    nextBtn.addEventListener("click", () => {
        showSlide(currentSlide + 1);
    });

    // Automatically change image every 6 seconds
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);
}

function renderCalendar() {

    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth();
    const date = today.getDate();

    const firstDay = new Date(year, month, 1).getDay();

    const totalDays = new Date(year, month + 1, 0).getDate();

    const months = [
        "january", "february", "march",
        "april", "may", "june",
        "july", "august", "september",
        "october", "november", "december"
    ];

    const days = [
        "su", "mo", "tu", "we", "th", "fr", "sa"
    ];

    document.getElementById("calendar-month").textContent =
        `${months[month]} ${year}`;

    const grid = document.getElementById("calendar-grid");

    grid.innerHTML = "";

    // Weekday labels
    days.forEach(day => {
        grid.innerHTML += `<span class="calendar-day">${day}</span>`;
    });

    // Empty spaces before the first date
    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<span></span>`;
    }

    // Dates
    for (let i = 1; i <= totalDays; i++) {

        const className = i === date ? "today" : "";

        grid.innerHTML += `
            <span class="${className}">${i}</span>
        `;
    }
}

if (document.getElementById("calendar-grid")) {
    renderCalendar();
    setInterval(renderCalendar, 60000);
}