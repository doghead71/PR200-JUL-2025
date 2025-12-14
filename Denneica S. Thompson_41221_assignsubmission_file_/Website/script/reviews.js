document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.review-card');
    const leftBtn = document.querySelector('.carousel-btn.left');
    const rightBtn = document.querySelector('.carousel-btn.right');
    let current = 0;

    function showCard(idx) {
        cards.forEach((card, i) => {
            card.classList.toggle('active', i === idx);
        });
    }

    leftBtn.addEventListener('click', function() {
        current = (current - 1 + cards.length) % cards.length;
        showCard(current);
    });

    rightBtn.addEventListener('click', function() {
        current = (current + 1) % cards.length;
        showCard(current);
    });

    showCard(current);
});