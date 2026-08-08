/*=========================================
GOOD NEWS MISSION CHURCH ISIOLO
script.js
=========================================*/

// =============================
// MOBILE NAVIGATION
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");

    menuBtn.innerHTML = navbar.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


// =============================
// STICKY HEADER
// =============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "#0B2E59";
        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.15)";

    } else {

        header.style.background = "rgba(11,46,89,.96)";
        header.style.boxShadow = "none";

    }

});

// =============================
// BACK TO TOP BUTTON
// =============================

const scrollTopBtn = document.getElementById("scroll-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTopBtn.style.display = "flex";

    } else {

        scrollTopBtn.style.display = "none";

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// =============================
// ACTIVE NAVIGATION LINK
// =============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
// =============================
// SCROLL REVEAL ANIMATION
// =============================

const revealElements = document.querySelectorAll(
".section, .service-card, .vision-card, .ministry-card, .sermon-card, .event-card, .leader-card, .gallery-grid img"
);

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < trigger) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// =============================
// CONTACT FORM TO WHATSAPP
// =============================

const contactForm = document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const phone = this.querySelector('input[type="tel"]').value.trim();
        const message = this.querySelector("textarea").value.trim();

        if(name === "" || email === "" || phone === "" || message === ""){

            alert("Please fill in all the fields.");
            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){

            alert("Please enter a valid email address.");
            return;

        }

        const whatsappMessage =
`*NEW CHURCH VISITOR CONTACT*

*Name:* ${name}

*Email:* ${email}

*Phone:* ${phone}

*Message:*
${message}`;

        const whatsappURL =
`https://wa.me/254722143232?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

        this.reset();

    });

}
// =============================
// GALLERY LIGHTBOX
// =============================

const galleryImages=document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.left="0";
overlay.style.top="0";
overlay.style.width="100%";
overlay.style.height="100%";
overlay.style.background="rgba(0,0,0,.9)";
overlay.style.display="flex";
overlay.style.justifyContent="center";
overlay.style.alignItems="center";
overlay.style.zIndex="9999";
overlay.style.cursor="pointer";

const img=document.createElement("img");

img.src=image.src;
img.style.maxWidth="90%";
img.style.maxHeight="90%";
img.style.borderRadius="12px";

overlay.appendChild(img);

document.body.appendChild(overlay);

overlay.addEventListener("click",()=>{

overlay.remove();

});

});

});

// =============================
// HERO BUTTON SMOOTH SCROLL
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// =============================
// PRELOADER (OPTIONAL)
// =============================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

// =============================
// COPYRIGHT YEAR
// =============================

const footerYear=document.querySelector(".footer-bottom p");

if(footerYear){

footerYear.innerHTML=`&copy; ${new Date().getFullYear()} Good News Mission Church Isiolo. All Rights Reserved.`;

}

// =============================
// CONSOLE MESSAGE
// =============================

console.log("Good News Mission Church Isiolo Website Loaded Successfully.");

// =============================
// WEBSITE LOADER
// =============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1200);

});