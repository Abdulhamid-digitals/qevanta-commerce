
// =====================================
// QEVANTA COMMERCE - SCROLL ANIMATIONS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
    ".reveal, .section-heading, .service-card, .founder-image, .founder-content, .project-card, .cta-container"
);

    // If there is nothing to animate, stop.
    if (!revealElements.length) return;

    // Respect reduced-motion accessibility settings.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // If IntersectionObserver is unavailable, show everything.
    if (!("IntersectionObserver" in window)) {
        return;
    }

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0,
            rootMargin: "0px 0px 100px 0px"
        }
    );

    // Only hide elements after the observer is ready.
    document.documentElement.classList.add("js-reveal");

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

});
