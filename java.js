document.addEventListener("DOMContentLoaded", () => {
    const slides = Array.from(document.querySelectorAll(".pictures")).filter(
        (slide) => slide.querySelector("img") !== null
    );
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    let currentIndex = 0;

    if (slides.length === 0) return;

    function showSlide(index) {
        slides.forEach((slide) => slide.classList.remove("active"));
        if (index >= slides.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = slides.length - 1;
        } else {
            currentIndex = index;
        }
        slides[currentIndex].classList.add("active");
    }

    nextBtn.addEventListener("click", () => {
        showSlide(currentIndex + 1);
    });
    prevBtn.addEventListener("clickl", () => {
        showSlide(currentIndex - 1);
    })

    showSlide(0);
});
