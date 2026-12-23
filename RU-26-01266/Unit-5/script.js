// Accessibility Controls for Abhik Sarangi's Portfolio
const htmlRoot = document.documentElement;
const increaseBtn = document.getElementById("increaseFont");
const decreaseBtn = document.getElementById("decreaseFont");
const contrastBtn = document.getElementById("contrastToggle");

let currentFontSize = 16; // Default 16px

// Increase text size (up to 20px)
increaseBtn.addEventListener("click", function () {
    if (currentFontSize < 20) {
        currentFontSize += 1;
        htmlRoot.style.fontSize = currentFontSize + "px";
    }
});

// Decrease text size (down to 14px)
decreaseBtn.addEventListener("click", function () {
    if (currentFontSize > 14) {
        currentFontSize -= 1;
        htmlRoot.style.fontSize = currentFontSize + "px";
    }
});

// Toggle High-Contrast Dark Mode with ARIA state update
contrastBtn.addEventListener("click", function () {
    const isHighContrast = document.body.classList.toggle("high-contrast");
    contrastBtn.setAttribute("aria-pressed", isHighContrast);
});