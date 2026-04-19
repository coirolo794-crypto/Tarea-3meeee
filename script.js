// JavaScript para efecto de fade en scroll
window.addEventListener('scroll', () => {
    const slides = document.querySelectorAll('.slide');
    const windowHeight = window.innerHeight;

    slides.forEach((slide) => {
        const content = slide.querySelector('.content');
        if (content) {
            const slideRect = slide.getBoundingClientRect();
            const slideCenter = slideRect.top + slideRect.height / 2;
            const viewportCenter = windowHeight / 2;
            const distance = Math.abs(slideCenter - viewportCenter);
            const maxDistance = windowHeight;
            const opacity = Math.max(0, 1 - distance / maxDistance);

            content.style.opacity = opacity;
        }
    });
});