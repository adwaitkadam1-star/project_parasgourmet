// =========================================================
// Paras Gourmet Store - script.js
// One JS file for all pages. Each part first checks if the
// element exists on the current page before using it.
// =========================================================


// ---------- 1. Mobile menu (hamburger) ----------
const menuBtn = document.querySelector("#menuBtn");
const mainNav = document.querySelector("#mainNav");

if (menuBtn) {
    menuBtn.addEventListener("click", function () {
        mainNav.classList.toggle("open");
        menuBtn.classList.toggle("open");
    });
}


// ---------- 2. Header shadow + back to top button ----------
const header = document.querySelector(".site-header");
const toTopBtn = document.querySelector("#toTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    if (toTopBtn) {
        if (window.scrollY > 500) {
            toTopBtn.classList.add("show");
        } else {
            toTopBtn.classList.remove("show");
        }
    }

    revealOnScroll();
});

if (toTopBtn) {
    toTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


// ---------- 3. Fade-in sections when they come on screen ----------
const revealItems = document.querySelectorAll(".reveal");

function revealOnScroll() {
    for (let i = 0; i < revealItems.length; i++) {
        const top = revealItems[i].getBoundingClientRect().top;
        if (top < window.innerHeight - 80) {
            revealItems[i].classList.add("visible");
        }
    }
}
revealOnScroll(); // run once when page loads


// ---------- 4. Store open / closed status ----------
// Both stores are open 8:30 AM to 10:00 PM, all 7 days
const statusText = document.querySelector("#openStatus");
const statusDot = document.querySelector("#openDot");

if (statusText) {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const openTime = 8 * 60 + 30;   // 8:30 AM
    const closeTime = 22 * 60;      // 10:00 PM

    if (minutes >= openTime && minutes < closeTime) {
        statusText.textContent = "Open now · till 10 PM";
    } else {
        statusText.textContent = "Closed now · opens 8:30 AM";
        statusDot.classList.add("closed");
    }
}


// ---------- 5. Testimonial slider (home page) ----------
const slides = document.querySelectorAll(".slide");
const dotsBox = document.querySelector(".dots");
let current = 0;
let autoSlide;

if (slides.length > 0) {
    // create one dot for every slide
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        dot.addEventListener("click", function () {
            showSlide(i);
            restartTimer();
        });
        dotsBox.appendChild(dot);
    }

    document.querySelector("#prevBtn").addEventListener("click", function () {
        showSlide(current - 1);
        restartTimer();
    });

    document.querySelector("#nextBtn").addEventListener("click", function () {
        showSlide(current + 1);
        restartTimer();
    });

    showSlide(0);
    restartTimer();
}

function showSlide(n) {
    const dots = document.querySelectorAll(".dot");

    // go back to first / last slide at the ends
    if (n >= slides.length) n = 0;
    if (n < 0) n = slides.length - 1;

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        dots[i].classList.remove("active");
    }
    slides[n].classList.add("active");
    dots[n].classList.add("active");
    current = n;
}

function restartTimer() {
    clearInterval(autoSlide);
    autoSlide = setInterval(function () {
        showSlide(current + 1);
    }, 6000);
}


// ---------- 6. Product filter + search (products page) ----------
const filterBtns = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector(".no-results");
let activeFilter = "all";

for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
        // move the "active" style to the clicked button
        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove("active");
        }
        this.classList.add("active");
        activeFilter = this.dataset.filter;
        filterProducts();
    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    let shown = 0;

    for (let i = 0; i < productCards.length; i++) {
        const card = productCards[i];
        const category = card.dataset.category;
        const cardText = card.textContent.toLowerCase();

        const matchCategory = activeFilter === "all" || category === activeFilter;
        const matchSearch = cardText.includes(searchText);

        if (matchCategory && matchSearch) {
            card.classList.remove("hide");
            shown++;
        } else {
            card.classList.add("hide");
        }
    }

    // show a message when nothing matches
    noResults.style.display = shown === 0 ? "block" : "none";
}


// ---------- 7. Photo gallery lightbox (about page) ----------
const galleryImgs = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector("#lightbox");

if (lightbox) {
    const lightboxImg = lightbox.querySelector("img");

    for (let i = 0; i < galleryImgs.length; i++) {
        galleryImgs[i].addEventListener("click", function () {
            lightboxImg.src = this.src;
            lightboxImg.alt = this.alt;
            lightbox.classList.add("show");
        });
    }

    // close when clicking the X or the dark background
    lightbox.addEventListener("click", function (e) {
        if (e.target !== lightboxImg) {
            lightbox.classList.remove("show");
        }
    });

    // close with Escape key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            lightbox.classList.remove("show");
        }
    });
}


// ---------- 8. Map switcher (contact page) ----------
const mapBtns = document.querySelectorAll(".map-btn");
const mapFrame = document.querySelector("#storeMap");

for (let i = 0; i < mapBtns.length; i++) {
    mapBtns[i].addEventListener("click", function () {
        for (let j = 0; j < mapBtns.length; j++) {
            mapBtns[j].classList.add("btn-outline");
        }
        this.classList.remove("btn-outline");
        mapFrame.src = this.dataset.map;
    });
}


// ---------- 9. Highlight today's row in the hours table ----------
const hoursRows = document.querySelectorAll(".hours-table tbody tr");

if (hoursRows.length > 0) {
    // getDay(): 0 = Sunday, 1 = Monday ... our table starts on Monday
    let today = new Date().getDay() - 1;
    if (today < 0) today = 6;
    hoursRows[today].classList.add("today");
}


// ---------- 10. Enquiry form validation (contact page) ----------
const form = document.querySelector("#enquiryForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault(); // stop the page from reloading

        let isValid = true;

        const name = document.querySelector("#name");
        const phone = document.querySelector("#phone");
        const email = document.querySelector("#email");
        const store = document.querySelector("#store");
        const message = document.querySelector("#message");
        const type = document.querySelector("input[name='type']:checked");

        // clear old errors first
        const groups = form.querySelectorAll(".form-group");
        for (let i = 0; i < groups.length; i++) {
            groups[i].classList.remove("error");
        }

        if (name.value.trim().length < 2) {
            showError(name);
            isValid = false;
        }

        // Indian mobile number: 10 digits starting with 6, 7, 8 or 9
        const phonePattern = /^[6-9][0-9]{9}$/;
        if (!phonePattern.test(phone.value.trim())) {
            showError(phone);
            isValid = false;
        }

        // email is optional, but if typed it should look correct
        if (email.value.trim() !== "" && !email.value.includes("@")) {
            showError(email);
            isValid = false;
        }

        if (store.value === "") {
            showError(store);
            isValid = false;
        }

        if (message.value.trim().length < 10) {
            showError(message);
            isValid = false;
        }

        if (!isValid) return;

        // build a WhatsApp message with the form details
        const storeNumber = store.value === "Navrangpura" ? "919724126666" : "919824726666";
        const text =
            "Hello Paras Gourmet Store!\n" +
            "Name: " + name.value.trim() + "\n" +
            "Phone: " + phone.value.trim() + "\n" +
            "Store: " + store.value + "\n" +
            "Enquiry: " + type.value + "\n" +
            "Message: " + message.value.trim();

        const waLink = "https://wa.me/" + storeNumber + "?text=" + encodeURIComponent(text);

        document.querySelector("#successName").textContent = name.value.trim().split(" ")[0];
        document.querySelector("#waSend").href = waLink;
        document.querySelector(".form-success").classList.add("show");
        form.reset();
    });
}

function showError(input) {
    input.closest(".form-group").classList.add("error");
}


// ---------- 11. Footer year ----------
const yearSpan = document.querySelector("#year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
