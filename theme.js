

const root              = document.documentElement;
const toggleTheme       = document.querySelector(".toggle-theme");

function changerTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    if(theme === "light") {
        toggleTheme.textContent = "Dark";
    } else {
        toggleTheme.textContent = "Light";
    }
}

toggleTheme.addEventListener("click", () => {
    const themeActuel       = root.getAttribute("data-theme");
    const prochainTheme     = (themeActuel === "light") ? "dark" : "light";

    changerTheme(prochainTheme);
});
changerTheme(localStorage.getItem("theme") || "dark");