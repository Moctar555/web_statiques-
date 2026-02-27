// ==================================================
// PROGRAMME.JS - PAGES PROGRAMME (L1, L2, L3, M1, M2)
// Recherche, filtres, animations, dates, effets waouh
// ==================================================

(function () {
    'use strict';

    // ===== 1. ÉLÉMENTS DOM =====
    const searchInput = document.getElementById('searchUE');
    const currentDateSpan = document.getElementById('current-date');
    const currentYearSpan = document.getElementById('current-year');

    // Éléments spécifiques à L3
    const btnReseaux = document.getElementById('btn-reseaux');
    const btnGenieLogiciel = document.getElementById('btn-genielogiciel');
    const specialiteReseaux = document.getElementById('specialite-reseaux');
    const specialiteGenieLogiciel = document.getElementById('specialite-genielogiciel');

    // ===== 2. DATES EN DIRECT =====
    function updateDates() {
        const now = new Date();

        // Date complète
        if (currentDateSpan) {
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            currentDateSpan.textContent = now.toLocaleDateString('fr-FR', options);
        }

        // Année pour le copyright
        if (currentYearSpan) {
            currentYearSpan.textContent = now.getFullYear();
        }
    }

    updateDates();
    setInterval(updateDates, 60000); // Mise à jour toutes les minutes

    // ===== 3. RECHERCHE DANS LES TABLEAUX =====
    function filterTables(searchTerm) {
        if (!searchTerm) {
            // Réinitialiser l'affichage
            document.querySelectorAll('.table tbody tr').forEach(row => {
                row.style.display = '';
            });
            return;
        }

        searchTerm = searchTerm.toLowerCase().trim();
        let hasResults = false;

        document.querySelectorAll('.table tbody tr').forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.style.display = '';
                hasResults = true;

                // Animation de surbrillance
                row.style.transition = 'all 0.3s ease';
                row.style.backgroundColor = 'rgba(255, 215, 0, 0.2)';
                setTimeout(() => {
                    row.style.backgroundColor = '';
                }, 1000);
            } else {
                row.style.display = 'none';
            }
        });

        // Message si aucun résultat
        let noResultsMsg = document.getElementById('noSearchResults');
        if (!hasResults) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'noSearchResults';
                noResultsMsg.className = 'alert alert-warning mt-3';
                noResultsMsg.innerHTML = '<i class="bi bi-info-circle me-2"></i>Aucune UE ne correspond à votre recherche.';

                const container = document.querySelector('main .container');
                if (container) {
                    container.appendChild(noResultsMsg);
                }
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }

        // Confettis si des résultats sont trouvés
        if (hasResults && typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    // ===== 4. GESTION DES SPÉCIALITÉS (L3) =====
    function initSpecialites() {
        if (!btnReseaux || !btnGenieLogiciel || !specialiteReseaux || !specialiteGenieLogiciel) return;

        btnReseaux.addEventListener('click', function () {
            // Gestion classes actives
            btnReseaux.classList.add('active');
            btnGenieLogiciel.classList.remove('active');

            // Affichage des sections
            specialiteReseaux.style.display = 'block';
            specialiteGenieLogiciel.style.display = 'none';

            // Animation
            specialiteReseaux.style.opacity = '0';
            specialiteReseaux.style.transform = 'translateY(20px)';
            setTimeout(() => {
                specialiteReseaux.style.transition = 'all 0.5s ease';
                specialiteReseaux.style.opacity = '1';
                specialiteReseaux.style.transform = 'translateY(0)';
            }, 50);

            // Confettis
            if (typeof confetti !== 'undefined') {
                confetti({
                    particleCount: 20,
                    spread: 30,
                    origin: { y: 0.6 },
                    colors: ['#0B2F4D', '#2E8B57', '#FFD700']
                });
            }
        });

        btnGenieLogiciel.addEventListener('click', function () {
            btnGenieLogiciel.classList.add('active');
            btnReseaux.classList.remove('active');

            specialiteGenieLogiciel.style.display = 'block';
            specialiteReseaux.style.display = 'none';

            specialiteGenieLogiciel.style.opacity = '0';
            specialiteGenieLogiciel.style.transform = 'translateY(20px)';
            setTimeout(() => {
                specialiteGenieLogiciel.style.transition = 'all 0.5s ease';
                specialiteGenieLogiciel.style.opacity = '1';
                specialiteGenieLogiciel.style.transform = 'translateY(0)';
            }, 50);

            if (typeof confetti !== 'undefined') {
                confetti({
                    particleCount: 20,
                    spread: 30,
                    origin: { y: 0.6 },
                    colors: ['#0B2F4D', '#2E8B57', '#FFD700']
                });
            }
        });
    }

    // ===== 5. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-link');
        const dropdownItems = document.querySelectorAll('.dropdown-item');

        // Navigation principale
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
                link.classList.add('fw-bold');
            }
        });

        // Items du dropdown Programme
        dropdownItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href && href.includes(currentPage)) {
                item.classList.add('active');
            }
        });
    }

    // ===== 6. COMPTEUR DE CRÉDITS =====
    function calculateTotalCredits() {
        const semesterCards = document.querySelectorAll('.semester-card');

        semesterCards.forEach(card => {
            const creditCells = card.querySelectorAll('td:nth-child(6)'); // Colonne des crédits
            let total = 0;

            creditCells.forEach(cell => {
                const credit = parseInt(cell.textContent);
                if (!isNaN(credit)) {
                    total += credit;
                }
            });

            // Mettre à jour l'affichage du total
            const totalDisplay = card.querySelector('.small-muted');
            if (totalDisplay && !totalDisplay.textContent.includes('Total calculé')) {
                totalDisplay.textContent += ` (Total calculé: ${total} crédits)`;
            }
        });
    }

    // ===== 7. ANIMATION DES LIGNES DU TABLEAU =====
    function animateTableRows() {
        const rows = document.querySelectorAll('.table tbody tr');

        rows.forEach((row, index) => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-20px)';

            setTimeout(() => {
                row.style.transition = 'all 0.3s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateX(0)';
            }, 50 * index);
        });
    }

    // ===== 8. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Programme IFOAD - Version Premium');

        setActiveMenuItem();
        initSpecialites();
        animateTableRows();
        calculateTotalCredits();

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }

        // Ajouter des tooltips pour les crédits
        const creditCells = document.querySelectorAll('td:nth-child(6)');
        creditCells.forEach(cell => {
            const credit = cell.textContent;
            if (credit && !isNaN(parseInt(credit))) {
                cell.setAttribute('data-bs-toggle', 'tooltip');
                cell.setAttribute('data-bs-placement', 'top');
                cell.setAttribute('title', `${credit} crédit(s) ECTS`);
            }
        });

        // Activer les tooltips Bootstrap
        if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
            const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
            tooltips.forEach(el => new bootstrap.Tooltip(el));
        }
    });

    // ===== 9. EVENT LISTENERS =====
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function (e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                filterTables(e.target.value);
            }, 300); // Délai pour éviter trop de calculs
        });
    }

    // ===== 10. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.semester-card, .alert, .btn-group, .border-start');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            observer.observe(element);
        });
    }

    setupScrollAnimation();

})();