// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Optional: log click on contact icons
document.querySelectorAll('.contact-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        console.log('Contact icon clicked: ' + icon.getAttribute('aria-label'));
    });
});

console.log('Agri-Mart portfolio loaded.');