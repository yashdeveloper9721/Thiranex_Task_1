const themeToggle = document.getElementById("themeToggle");

// Apply saved theme
function applyTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";

    document.body.classList.toggle(
        "dark-theme",
        savedTheme === "dark"
    );

    if (themeToggle) {
        themeToggle.textContent =
            savedTheme === "dark"
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    }
}

// Toggle theme
if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const isDark =
            document.body.classList.toggle("dark-theme");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        themeToggle.textContent =
            isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
}

// Run on every page
applyTheme();