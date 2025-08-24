document.addEventListener('DOMContentLoaded', () => {
    const circleData = [
        { id: 'security-score-bar', value: 94 },
        { id: 'threats-blocked-bar', value: 70 },
        { id: 'system-health-bar', value: 98 },
        { id: 'ai-efficiency-bar', value: 87 },
    ];

    circleData.forEach(data => {
        const circle = document.getElementById(data.id);
        if (circle) {
            const radius = circle.r.baseVal.value;
            const circumference = 2 * Math.PI * radius;
            circle.style.strokeDasharray = `${circumference}`;
            const offset = circumference - (data.value / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        }
    });

    // Toggle glowing effect on click
    const cards = document.querySelectorAll('.card-glow');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove glow from all other cards
            cards.forEach(c => c.classList.remove('active'));
            // Add glow to the clicked card
            card.classList.add('active');
        });
    });

    function toggleGlow(card) {
        // Remove glow from all other cards
        const allCards = document.querySelectorAll('.card-glow');
        allCards.forEach(c => {
            if (c !== card) {
                c.classList.remove('active');
            }
        });
        // Toggle glow on the clicked card
        card.classList.toggle('active');
    }
});