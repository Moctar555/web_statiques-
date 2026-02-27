// ==================================================
// ADMISSION.JS - VERSION SIMPLIFIÉE ET EFFICACE
// ==================================================

(function () {
    'use strict';

    // ===== 1. DATE EN DIRECT =====
    function updateDate() {
        const dateElement = document.getElementById('dateFooter');
        if (dateElement) {
            const now = new Date();
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            dateElement.textContent = now.toLocaleDateString('fr-FR', options);
        }
    }

    updateDate();
    setInterval(updateDate, 60000); // Mise à jour toutes les minutes

    // ===== 2. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'admission.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
            }
        });
    }

    // ===== 3. ANIMATION DOUCE AU SCROLL =====
    function setupScrollAnimation() {
        const cards = document.querySelectorAll('.card');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            observer.observe(card);
        });
    }

    // ===== 4. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Admission chargée');

        setActiveMenuItem();
        setupScrollAnimation();

        // Petite animation au survol des cartes
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-8px)';
            });

            card.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0)';
            });
        });
    });

})();