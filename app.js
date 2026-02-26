// Smooth scroll to About Me section
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".btn-main");
    const aboutSection = document.querySelector(".section-title");

    if (btn && aboutSection) {
        btn.addEventListener("click", () => {
            aboutSection.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    }

    // Fade-in animation for elements on scroll
    const faders = document.querySelectorAll(
        ".section-title, .portfolio-card, .exp-list, .contact-title, .contact-list, .about-me-text, .intro-hi, .profile-image"
    );

    const appearOptions = {
        threshold: 0.2,
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in");
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach((el) => {
        appearOnScroll.observe(el);
    });

    // Hover animation on portfolio cards
    const cards = document.querySelectorAll(".portfolio-card");
    cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.classList.add("hovered");
        });
        card.addEventListener("mouseleave", () => {
            card.classList.remove("hovered");
        });
    });

    // Experience Image Slider
    let expIndex = 0;

    function slideExperience() {
        const track = document.querySelector(".exp-slide-track");
        const slides = document.querySelectorAll(".exp-slide-track img");

        if (!track || slides.length === 0) return;

        const slideWidth = document.querySelector(".exp-slider").offsetWidth;

        expIndex++;
        if (expIndex >= slides.length) expIndex = 0;

        track.style.transform = `translateX(-${expIndex * slideWidth}px)`;
    }

    setInterval(slideExperience, 3000);
});