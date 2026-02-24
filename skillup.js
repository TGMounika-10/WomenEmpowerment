// Smooth scroll animation effect
const cards = document.querySelectorAll('.card, .scheme-card');

window.addEventListener('scroll', () => {
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(cardTop < windowHeight - 50){
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});

// Initial style for animation
cards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "all 0.6s ease";
});