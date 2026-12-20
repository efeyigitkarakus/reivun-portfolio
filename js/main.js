const languageSelect = document.getElementById("language-select");

languageSelect.addEventListener("change", () => {
    window.location.href = languageSelect.value;
});
