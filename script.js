
// =====================================
// BOSITJON'S GAMINGZONE
// COMPLETE JAVASCRIPT
// =====================================


// =====================================
// 1. LOADING SCREEN
// =====================================

function hideLoader() {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.classList.add("hide");
    }
}

window.addEventListener("load", hideLoader);

setTimeout(hideLoader, 2500);


// =====================================
// 2. REGISTER SYSTEM
// =====================================

const savedUser = localStorage.getItem("gamingUser");

if (savedUser) {
    try {
        const user = JSON.parse(savedUser);

        const welcome = document.getElementById("userWelcome");

        if (welcome) {
            welcome.textContent =
                "👋 " + user.firstName + " " + user.lastName;

            welcome.style.color = "#38bdf8";
            welcome.style.fontWeight = "bold";
            welcome.style.fontSize = "12px";
        }
    } catch (error) {
        console.error("User data error:", error);
    }
}


// =====================================
// 3. REGISTER NOTIFICATION
// =====================================

if (localStorage.getItem("registered") === "true") {

    localStorage.removeItem("registered");

    setTimeout(() => {

        showNotification(
            "⚡ Welcome to Bositjon's GamingZone!"
        );

    }, 1000);
}


// =====================================
// 4. NOTIFICATION FUNCTION
// =====================================

function showNotification(message) {

    const notification =
        document.getElementById("notification");

    if (!notification) return;

    notification.textContent = message;

    notification.classList.add("show");

    setTimeout(() => {
        notification.classList.remove("show");
    }, 4000);
}


// =====================================
// 5. THEME SWITCH
// =====================================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    const savedTheme = localStorage.getItem("gamingTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeBtn.textContent = "🌙";
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const isLight =
            document.body.classList.contains("light-mode");

        themeBtn.textContent = isLight ? "🌙" : "☀️";

        localStorage.setItem(
            "gamingTheme",
            isLight ? "light" : "dark"
        );

    });
}


// =====================================
// 6. LOGIN MODAL
// =====================================

const loginBtn = document.getElementById("loginBtn");
const authModal = document.getElementById("authModal");
const closeModal = document.getElementById("closeModal");

if (loginBtn && authModal) {

    loginBtn.addEventListener("click", () => {

        authModal.classList.add("active");

    });

}

if (closeModal && authModal) {

    closeModal.addEventListener("click", () => {

        authModal.classList.remove("active");

    });

}

if (authModal) {

    authModal.addEventListener("click", (event) => {

        if (event.target === authModal) {
            authModal.classList.remove("active");
        }

    });

}


// =====================================
// 7. LOGIN / REGISTER SWITCH
// =====================================

let isRegister = false;

const switchAuth = document.getElementById("switchAuth");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const submitBtn = document.getElementById("submitBtn");
const switchLabel = document.getElementById("switchLabel");
const authForm = document.getElementById("authForm");
const authMessage = document.getElementById("authMessage");

if (switchAuth) {

    switchAuth.addEventListener("click", () => {

        isRegister = !isRegister;

        if (isRegister) {

            authTitle.textContent = "CREATE ACCOUNT";
            authSubtitle.textContent = "Join GamingZone";
            submitBtn.textContent = "REGISTER";
            switchLabel.textContent = "Already have an account?";
            switchAuth.textContent = "LOGIN";

        } else {

            authTitle.textContent = "WELCOME BACK";
            authSubtitle.textContent = "Login to GamingZone";
            submitBtn.textContent = "LOGIN";
            switchLabel.textContent = "Don't have an account?";
            switchAuth.textContent = "REGISTER";

        }

        authMessage.textContent = "";

    });

}


// =====================================
// 8. LOGIN FORM
// =====================================

if (authForm) {

    authForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value;

        if (!username || !password) return;

        if (isRegister) {

            showNotification(
                "Please use the main Register page to create your account."
            );

            return;

        }

        const userData = localStorage.getItem("gamingUser");

        if (!userData) {

            authMessage.textContent =
                "Account not found! Please register first.";

            return;

        }

        const user = JSON.parse(userData);

        if (username === user.username) {

            authMessage.textContent =
                "Welcome " + user.firstName + "!";

            showNotification(
                "⚡ Login successful! Welcome back!"
            );

            authModal.classList.remove("active");

        } else {

            authMessage.textContent =
                "Incorrect username!";

        }

    });

}


// =====================================
// 9. START NOW BUTTON
// =====================================

const startBtn = document.getElementById("startBtn");

if (startBtn) {

    startBtn.addEventListener("click", () => {

        document.getElementById("games")
            ?.scrollIntoView({
                behavior: "smooth"
            });

    });

}


// =====================================
// 10. GAME EXPLORE BUTTONS
// =====================================

const gameButtons =
    document.querySelectorAll(".game-btn");

gameButtons.forEach(button => {

    button.addEventListener("click", () => {

        const game = button.dataset.game;

        showNotification(
            "🎮 You selected: " + game
        );

    });

});


// =====================================
// 11. MUSIC PLAYER
// =====================================

const audio = document.getElementById("audio");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");
const musicStatus = document.getElementById("musicStatus");

if (audio && musicBtn) {

    musicBtn.addEventListener("click", async () => {

        if (audio.paused) {

            try {

                await audio.play();

                musicBtn.textContent = "❚❚";

                if (musicLabel) {
                    musicLabel.textContent = "PAUSE";
                }

                if (musicStatus) {
                    musicStatus.textContent = "Now playing";
                }

            } catch (error) {

                if (musicStatus) {
                    musicStatus.textContent = "Music unavailable";
                }

                showNotification(
                    "Music file not found or cannot be played!"
                );

            }

        } else {

            audio.pause();

            musicBtn.textContent = "▶";

            if (musicLabel) {
                musicLabel.textContent = "PLAY";
            }

            if (musicStatus) {
                musicStatus.textContent = "Paused";
            }

        }

    });

    audio.addEventListener("ended", () => {

        musicBtn.textContent = "▶";

        if (musicLabel) {
            musicLabel.textContent = "PLAY";
        }

    });

}


// =====================================
// 12. SCROLL REVEAL ANIMATION
// =====================================

const revealElements =
    document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// =====================================
// 13. PAGE READY
// =====================================

console.log(
    "⚡ Bositjon's GamingZone successfully loaded!"
);
