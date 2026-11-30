
document.querySelectorAll(".slideshow").forEach((slideshow) => {
    const slides = slideshow.querySelectorAll(".slide");
    const previous = slideshow.querySelector(".prev-slide");
    const next = slideshow.querySelector(".next-slide");
    const counter = slideshow.querySelector(".slide-counter");

    if (!slides.length || !previous || !next || !counter) {
        return;
    }

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");
        counter.textContent = `${currentSlide + 1} / ${slides.length}`;
    }

    function startSlideshow() {
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4000);
    }

    function resetSlideshow() {
        clearInterval(slideInterval);
        startSlideshow();
    }

    previous.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        resetSlideshow();
    });

    next.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        resetSlideshow();
    });

    startSlideshow();
});