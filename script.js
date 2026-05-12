const revealItems = document.querySelectorAll('.card, .value-grid div, .checklist li, .dark-band, .quote-section, .final-cta');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [
          { opacity: 0, transform: 'translateY(18px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        {
          duration: 650,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'forwards'
        }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => {
  item.style.opacity = '0';
  observer.observe(item);
});
