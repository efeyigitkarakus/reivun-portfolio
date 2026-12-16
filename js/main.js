const languageSelect = document.getElementById("language-select");

languageSelect.addEventListener("change", () => {
    // Değer, mevcut sayfaya göre göreli bir adres: hangi klasörde olursan ol doğru sayfaya gider.
    window.location.href = languageSelect.value;
});
