
// NEXORA THEME SWITCH

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});

// SEARCH TOOLS

const searchInput = document.getElementById("searchInput");

const toolCards = document.querySelectorAll(".tool-card");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    toolCards.forEach(function (card) {

        const toolName = card.textContent.toLowerCase();

        if (toolName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// Dashboard Tools Counter
document.addEventListener("DOMContentLoaded", function () {

    const tools = document.querySelectorAll(".tool-card").length;

    const counter = document.getElementById("totalTools");

    if (counter) {
        counter.textContent = tools;
    }

});

// USER PROFILE
document.addEventListener("DOMContentLoaded", function () {

    const userName = sessionStorage.getItem("nexoraUser");
    const welcome = document.getElementById("welcomeUser");

    if (welcome) {
        welcome.textContent = userName
            ? "Welcome, " + userName + " 💜"
            : "Welcome to NEXORA!";
    }

});

// LOGOUT FUNCTION
function logout() {
    sessionStorage.removeItem("nexoraLoggedIn");
    sessionStorage.removeItem("nexoraUser");

    window.location.href = "pages/login.html";
}

document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("contactStatus").textContent =
        "Thank you! Your message was received in this demo.";

    this.reset();
});


function updateNavigation() {
    const isLoggedIn =
        sessionStorage.getItem("nexoraLoggedIn") === "true";

    const loginLink = document.getElementById("loginLink");
    const profileLink = document.getElementById("profileLink");
    const logoutLink = document.getElementById("logoutLink");

    if (loginLink) {
        loginLink.style.display = isLoggedIn ? "none" : "inline-block";
    }

    if (profileLink) {
        profileLink.style.display = isLoggedIn ? "inline-block" : "none";
    }

    if (logoutLink) {
        logoutLink.style.display = isLoggedIn ? "inline-block" : "none";
    }
}

function logoutUser(event) {
    event.preventDefault();

    sessionStorage.removeItem("nexoraLoggedIn");
    sessionStorage.removeItem("nexoraUser");
    sessionStorage.removeItem("nexoraEmail");

    window.location.href = "index.html";
}

updateNavigation();
