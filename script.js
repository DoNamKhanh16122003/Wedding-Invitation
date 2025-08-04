(function() {
    const card = document.getElementById('weddingCard');
    const sealBtn = document.getElementById('sealBtn');
    const cardInner = document.getElementById('cardInner');

    let isOpen = false;

    function toggleCard() {
        isOpen = !isOpen;
        if (isOpen) {
            card.classList.add('open');
            sealBtn.setAttribute('aria-expanded', 'true');
            cardInner.setAttribute('aria-hidden', 'false');
            cardInner.focus();
        } else {
            card.classList.remove('open');
            sealBtn.setAttribute('aria-expanded', 'false');
            cardInner.setAttribute('aria-hidden', 'true');
            sealBtn.focus();
        }
    }

    sealBtn.addEventListener('click', toggleCard);

    // Accessibility: allow enter/space key toggle on the seal button
    sealBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleCard();
        }
    });

    // Allow clicking on inner card to close and return to front
    cardInner.addEventListener('click', function() {
        if (isOpen) {
            toggleCard();
        }
    });

    // Accessibility: allow enter/space key toggle on the inner card
    cardInner.addEventListener('keydown', function(e) {
        if ((e.key === 'Enter' || e.key === ' ') && isOpen) {
            e.preventDefault();
            toggleCard();
        }
    });
})();