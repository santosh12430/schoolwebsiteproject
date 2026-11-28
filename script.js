

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            mainNav.classList.remove("open");
        });
    });
}


// 2. IMAGE SLIDER

const slides = [
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=85",

    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85",

    "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=85"
];

let currentSlide = 0;

const hero = document.querySelector(".hero");

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    hero.style.backgroundImage =
        `linear-gradient(rgba(10,25,50,0.65), rgba(10,25,50,0.65)), url("${slides[currentSlide]}")`;
}


// Previous and Next buttons
const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");

if (nextButton && prevButton) {
    nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1);
    });

    prevButton.addEventListener("click", function () {
        showSlide(currentSlide - 1);
    });
}


// Automatic image changing
if (hero) {
    setInterval(function () {
        showSlide(currentSlide + 1);
    }, 5000);
}


// 3. ADMISSION ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name.length < 2 || email === "" || message === "") {
            alert("Please fill in all required fields correctly.");
            return;
        }

        alert(
            "Thank you, " + name +
            "! Your enquiry form has been validated successfully."
        );

        enquiryForm.reset();
    });
}


// 4. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// 5. DYNAMIC COPYRIGHT YEAR

const footer = document.querySelector("footer");

if (footer) {
    const year = new Date().getFullYear();

    footer.innerHTML = footer.innerHTML.replace(
        "© 2026",
        "© " + year
    );
}

