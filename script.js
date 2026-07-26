document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('.nav-links a, .hero-buttons a');
    
    for (const link of links) {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    }
});