/* ---------------------------------------
   WEEK DATE RANGE
--------------------------------------- */
function updateWeekRange(date) {
    let current = new Date(date);

    let first = new Date(current);
    first.setDate(current.getDate() - current.getDay());

    let last = new Date(first);
    last.setDate(first.getDate() + 6);

    weekRange.textContent = `${formatDate(first)} – ${formatDate(last)}`;
}

function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });
}

const today = new Date();
updateWeekRange(today);

dateInput.addEventListener("change", () => {
    updateWeekRange(new Date(dateInput.value));
});


/* ---------------------------------------
   WELLNESS TIPS
--------------------------------------- */
const wellnessTips = {
    Happy: [
        "Share your happiness with someone today 😊",
        "Celebrate a small win 🎉",
        "Keep doing what brings you joy!"
    ],
    Neutral: [
        "Take a short walk 🚶",
        "Try something new ✨",
        "Pause and breathe 🌿"
    ],
    Stressed: [
        "Take a few deep breaths 🧘",
        "Do a quick stretch 💪",
        "Rest your eyes from screens 🌱"
    ],
    Tired: [
        "Take a short rest 😴",
        "Drink water 💧",
        "Be kind to your body ❤️"
    ]
};

function setWellnessTip(todayMood) {
    const tipElement = document.getElementById("wellnessTip");

    if (!wellnessTips[todayMood]) {
        tipElement.textContent = "Listen to your body today 💛";
        return;
    }

    const tips = wellnessTips[todayMood];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    tipElement.textContent = randomTip;
}

const todayMood = localStorage.getItem("todayMood") || "Neutral";
setWellnessTip(todayMood);


/* ---------------------------------------
   DROPDOWN TOGGLE
--------------------------------------- */
const menuIcon = document.getElementById("menuIcon");
const dropdown = document.getElementById("dropdownMenu");

menuIcon.addEventListener("click", () => {
    dropdown.style.display =
        dropdown.style.display === "flex" ? "none" : "flex";
});
