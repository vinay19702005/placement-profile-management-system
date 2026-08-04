document.addEventListener("DOMContentLoaded", () => {

    const themeBtn = document.getElementById("themeBtn");
    const getStarted = document.getElementById("getStarted");

    // Dark Mode Toggle
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeBtn.textContent = "☀️";
        } else {
            themeBtn.textContent = "🌙";
        }
    });

    // Welcome Button
    getStarted.addEventListener("click", () => {
        alert("Welcome to Placement Profile Management System!");
    });

    // Animate Dashboard Cards
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(() => {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 150);
    });

    // Apply Buttons
    const applyButtons = document.querySelectorAll("td button");

    applyButtons.forEach(button => {
        button.addEventListener("click", function () {
            this.textContent = "Applied";
            this.style.background = "#2563eb";
            this.disabled = true;
        });
    });

    // Simulated Profile Completion
    let profileCompletion = 85;

    console.log(`Profile Completion: ${profileCompletion}%`);

    if (profileCompletion >= 80) {
        console.log("Eligible for most placement drives.");
    } else {
        console.log("Complete your profile to improve eligibility.");
    }

    // Current Date & Time
    function updateTime() {
        const now = new Date();
        console.log("Last Login:", now.toLocaleString());
    }

    updateTime();

});
