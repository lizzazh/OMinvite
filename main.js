document.addEventListener('DOMContentLoaded', () => {
    // ======== COUNTDOWN TIMER ========
    // Змінюємо дату на ту, яка вам потрібна (Формат: Рік, Місяць (0-11), День, Година, Хвилина)
    // 08 серпня 2026 (Місяць: 7, бо починається з 0)
    const weddingDate = new Date(2026, 7, 8, 15, 30, 0).getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            document.getElementById('countdown').innerHTML = "<div class='time-block' style='width:auto; padding:20px;'><span style='font-size:1.5rem;'>Цей день настав!</span></div>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ======== SCROLL ANIMATION ========
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // ======== FORM SUBMISSION ========
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpSuccess = document.getElementById('rsvp-success');
    const drinksGroup = document.getElementById('drinks-group');
    const attendingRadios = document.querySelectorAll('input[name="attending"]');

    // Toggle drinks visibility based on attendance
    attendingRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'yes') {
                drinksGroup.style.display = 'block';
            } else {
                drinksGroup.style.display = 'none';
            }
        });
    });

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // В реальному проекті тут буде відправка на сервер (fetch) або Telegram бота
            // Для демо-версії показуємо повідомлення про успіх
            
            rsvpForm.style.display = 'none';
            rsvpSuccess.style.display = 'block';
            
            // Прокрутка до повідомлення про успіх
            rsvpSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
});
