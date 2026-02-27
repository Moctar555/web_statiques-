// ==================================================
// HISTORIQUE.JS - PAGE UJKZ
// ==================================================

(function () {
    'use strict';

    // ===== 1. AFFICHAGE DE LA DATE =====
    function updateDate() {
        const dateElement = document.getElementById('date');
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

    // ===== 2. GESTION DU MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');

                // Si c'est un dropdown-item, activer aussi le parent dropdown
                if (link.classList.contains('dropdown-item')) {
                    const parentDropdown = link.closest('.dropdown-menu');
                    if (parentDropdown) {
                        const dropdownToggle = parentDropdown.previousElementSibling;
                        if (dropdownToggle) {
                            dropdownToggle.classList.add('active');
                        }
                    }
                }
            }
        });
    }

    // ===== 3. ANIMATION AU SCROLL =====
    function setupScrollAnimation() {
        const sections = document.querySelectorAll('#ujkz h2, #ujkz h3, #ujkz p, #ujkz ul');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'all 0.5s ease';
            observer.observe(section);
        });
    }

    // ===== 4. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('📜 Page Historique UJKZ chargée');

        updateDate();
        setActiveMenuItem();
        setupScrollAnimation();

        // Mise à jour de la date toutes les minutes
        setInterval(updateDate, 60000);
    });

})();