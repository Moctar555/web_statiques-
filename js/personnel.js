// ==================================================
// PERSONNEL.JS - PAGES ENSEIGNANTS & ATOS
// Recherche, filtres, animations, dates, effets waouh
// ==================================================

(function () {
    'use strict';

    // ===== 1. ÉLÉMENTS DOM =====
    const searchInput = document.getElementById('searchInput');
    const searchAtos = document.getElementById('searchAtos');
    const teacherCards = document.querySelectorAll('.teacher-card');
    const atosCards = document.querySelectorAll('.atos-card');
    const teachersList = document.getElementById('teachersList');
    const noResults = document.getElementById('noResults');

    // Éléments du footer
    const currentDateDisplay = document.getElementById('currentDateDisplay');
    const footerDateCompact = document.getElementById('footerDateCompact');
    const academicYearSpan = document.getElementById('academicYear');
    const currentYearSpan = document.getElementById('currentYear');
    const dateFooter = document.getElementById('dateFooter');
    const yearFooter = document.getElementById('yearFooter');

    // ===== 2. DATES EN DIRECT =====
    function updateDates() {
        const now = new Date();

        // Options de formatage
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };

        const optionsCompact = {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        };

        const dateStr = now.toLocaleDateString('fr-FR', options);
        const dateCompact = now.toLocaleDateString('fr-FR', optionsCompact);

        // Mise à jour des différents éléments de date
        if (currentDateDisplay) {
            currentDateDisplay.textContent = dateStr;
        }

        if (footerDateCompact) {
            footerDateCompact.textContent = dateStr;
        }

        if (dateFooter) {
            dateFooter.textContent = dateStr;
        }

        // Année académique (septembre à juin)
        const month = now.getMonth();
        const year = now.getFullYear();
        const startYear = month >= 8 ? year : year - 1;
        const endYear = startYear + 1;

        if (academicYearSpan) {
            academicYearSpan.textContent = `${startYear}-${endYear}`;
        }

        // Année pour le copyright
        if (currentYearSpan) {
            currentYearSpan.textContent = year;
        }

        if (yearFooter) {
            yearFooter.textContent = year;
        }
    }

    updateDates();
    setInterval(updateDates, 60000); // Mise à jour toutes les minutes

    // ===== 3. RECHERCHE ENSEIGNANTS =====
    function filterTeachers(searchTerm) {
        if (!teacherCards.length) return;

        searchTerm = searchTerm.toLowerCase().trim();
        let visibleCount = 0;

        teacherCards.forEach(card => {
            const name = card.dataset.name?.toLowerCase() || '';
            const modules = card.dataset.modules?.toLowerCase() || '';
            const specialty = card.dataset.specialty?.toLowerCase() || '';
            const func = card.dataset.function?.toLowerCase() || '';

            const matches = searchTerm === '' ||
                name.includes(searchTerm) ||
                modules.includes(searchTerm) ||
                specialty.includes(searchTerm) ||
                func.includes(searchTerm);

            if (matches) {
                card.style.display = '';
                visibleCount++;

                // Animation de réapparition
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.transition = 'all 0.5s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.display = 'none';
            }
        });

        // Message si aucun résultat
        if (noResults) {
            if (visibleCount === 0) {
                noResults.classList.remove('d-none');
            } else {
                noResults.classList.add('d-none');
            }
        }

        // Confettis si des résultats sont trouvés
        if (visibleCount > 0 && searchTerm !== '' && typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    // ===== 4. RECHERCHE ATOS =====
    function filterAtos(searchTerm) {
        if (!atosCards.length) return;

        searchTerm = searchTerm.toLowerCase().trim();
        let visibleCount = 0;

        atosCards.forEach(card => {
            const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const func = card.querySelector('.badge')?.textContent.toLowerCase() || '';
            const email = card.textContent.toLowerCase() || '';

            const matches = searchTerm === '' ||
                name.includes(searchTerm) ||
                func.includes(searchTerm) ||
                email.includes(searchTerm);

            if (matches) {
                card.style.display = '';
                visibleCount++;

                // Animation de réapparition
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.transition = 'all 0.5s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.display = 'none';
            }
        });

        // Message si aucun résultat
        const noResultsAtos = document.getElementById('noResults');
        if (noResultsAtos) {
            if (visibleCount === 0) {
                noResultsAtos.classList.remove('d-none');
            } else {
                noResultsAtos.classList.add('d-none');
            }
        }

        // Confettis si des résultats sont trouvés
        if (visibleCount > 0 && searchTerm !== '' && typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    // ===== 5. GÉNÉRATION DE LA LISTE ALPHABÉTIQUE =====
    function generateTeachersList() {
        if (!teachersList || !teacherCards.length) return;

        const teachers = [];
        teacherCards.forEach(card => {
            const nameElement = card.querySelector('h3.h6');
            if (nameElement) {
                teachers.push({
                    name: nameElement.textContent,
                    card: card
                });
            }
        });

        // Tri alphabétique
        teachers.sort((a, b) => a.name.localeCompare(b.name));

        // Génération HTML
        let html = '';
        teachers.forEach(teacher => {
            html += `
                <a href="#" class="list-group-item list-group-item-action teacher-link" data-name="${teacher.name}">
                    <i class="bi bi-person-circle me-2" style="color: var(--accent);"></i>
                    ${teacher.name}
                </a>
            `;
        });

        teachersList.innerHTML = html;

        // Ajout des événements de clic
        document.querySelectorAll('.teacher-link').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const name = this.dataset.name;

                // Rechercher et scroller vers la carte
                teacherCards.forEach(card => {
                    const cardName = card.querySelector('h3.h6')?.textContent;
                    if (cardName === name) {
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });

                        // Animation de surbrillance
                        card.style.transition = 'all 0.3s ease';
                        card.style.boxShadow = 'var(--shadow-xl), var(--shadow-gold)';
                        setTimeout(() => {
                            card.style.boxShadow = '';
                        }, 1000);
                    }
                });
            });
        });
    }

    // ===== 6. BOUTONS DÉTAILS =====
    function setupDetailsButtons() {
        const detailButtons = document.querySelectorAll('.btn-details');

        detailButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                const card = this.closest('.teacher-card, .atos-card');
                if (!card) return;

                const name = card.querySelector('h3')?.textContent || 'Enseignant';
                const specialty = card.querySelector('p strong')?.nextSibling?.textContent || 'Non spécifié';
                const modules = card.querySelector('.modules')?.textContent || 'Non spécifié';
                const func = card.querySelector('p.mb-1')?.textContent || 'Non spécifié';
                const email = card.querySelector('a[href^="mailto:"]')?.href || '#';

                // Créer une modale simple
                const modalHtml = `
                    <div class="modal fade" id="teacherModal" tabindex="-1">
                        <div class="modal-dialog modal-dialog-centered">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">${name}</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                </div>
                                <div class="modal-body">
                                    <p><strong>Spécialité :</strong> ${specialty}</p>
                                    <p><strong>Modules :</strong> ${modules}</p>
                                    <p><strong>Fonction :</strong> ${func}</p>
                                    <p><strong>Email :</strong> <a href="${email}">${email.replace('mailto:', '')}</a></p>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                // Supprimer l'ancienne modale si elle existe
                const oldModal = document.getElementById('teacherModal');
                if (oldModal) oldModal.remove();

                // Ajouter la nouvelle modale
                document.body.insertAdjacentHTML('beforeend', modalHtml);

                // Afficher la modale
                const modal = new bootstrap.Modal(document.getElementById('teacherModal'));
                modal.show();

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
        });
    }

    // ===== 7. MENU ACTIF =====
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

        // Items du dropdown Personnel
        dropdownItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href && href.includes(currentPage)) {
                item.classList.add('active');
            }
        });
    }

    // ===== 8. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Personnel IFOAD - Version Premium');

        setActiveMenuItem();
        generateTeachersList();
        setupDetailsButtons();

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }

        // Ajouter des attributs data-label pour le responsive
        document.querySelectorAll('.table-officielle td').forEach((td, index) => {
            const ths = document.querySelectorAll('.table-officielle thead th');
            if (ths[index]) {
                td.setAttribute('data-label', ths[index].textContent);
            }
        });
    });

    // ===== 9. EVENT LISTENERS =====
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function (e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                filterTeachers(e.target.value);
            }, 300);
        });
    }

    if (searchAtos) {
        let searchTimeout;
        searchAtos.addEventListener('input', function (e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                filterAtos(e.target.value);
            }, 300);
        });
    }

    // ===== 10. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.teacher-card, .atos-card, .card, .d-flex.justify-content-between');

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