const trackBtn = document.getElementById("trackBtn");
const trackInput = document.getElementById("trackInput");
const statusSection = document.getElementById("statusSection");
const timeline = document.getElementById("timeline");
const themeToggle = document.getElementById("themeToggle");

trackBtn.addEventListener("click", () => {
    const code = trackInput.value.trim();
    if (!code) {
        alert("Veuillez entrer un numéro de suivi.");
        return;
    }

    statusSection.classList.remove("hidden");
    timeline.innerHTML = ""; // reset

    // mock status steps
    const steps = [
        "Reçu par le centre de tri",
        "En transit vers destination",
        "Arrivé au dépôt local",
        "Pris en charge par transporteur",
        "Livré au destinataire"
    ];

    // animate timeline
    steps.forEach((step, i) => {
        setTimeout(() => {
            const li = document.createElement("li");
            li.textContent = step;
            timeline.appendChild(li);
            // make visible
            setTimeout(() => li.classList.add("visible"), 10);
        }, i * 600);
    });
});

// theme toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark")
        ? "☀️ Thème clair"
        : "🌙 Thème sombre";
});