// ==================================================
// ACTUALITES.JS - PAGE ACTUALITÉS IFOAD
// Animations et effets "WAOUH"
// ==================================================

(function () {
    'use strict';

    // ===== 1. DATE EN DIRECT =====
    function updateDate() {
        const dateElement = document.getElementById('footerDate');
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

        // Année pour le footer
        const yearElement = document.getElementById('footerYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    updateDate();
    setInterval(updateDate, 60000); // Mise à jour toutes les minutes

    // ===== 2. GESTION DU CALENDRIER =====
    const currentDate = new Date();
    const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
        'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

    let currentMonth = 8; // Septembre (0-indexed)
    let currentYear = 2025;

    const monthDisplay = document.getElementById('currentMonth');
    const calendarGrid = document.getElementById('calendarGrid');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const viewCalendarBtn = document.getElementById('viewCalendar');
    const viewTableBtn = document.getElementById('viewTable');
    const calendarView = document.getElementById('calendarView');
    const tableView = document.getElementById('tableView');

    // Données des événements pour 2025-2026
    const events = [
        { date: '2025-09-15', title: 'Rentrée L1', type: 'evenement', level: 'L1' },
        { date: '2025-09-16', title: 'Début cours L1', type: 'cours', level: 'L1' },
        { date: '2025-09-22', title: 'Rentrée Master', type: 'evenement', level: 'M' },
        { date: '2025-09-23', title: 'Début cours Master', type: 'cours', level: 'M' },
        { date: '2025-09-25', title: 'Forum des stages', type: 'evenement', level: 'Tous' },
        { date: '2025-12-20', title: 'Vacances Noël', type: 'evenement', level: 'Tous' },
        { date: '2026-01-04', title: 'Reprise cours', type: 'cours', level: 'Tous' },
        { date: '2026-01-12', title: 'Début examens S1', type: 'examen', level: 'Tous' },
        { date: '2026-01-23', title: 'Fin examens S1', type: 'examen', level: 'Tous' },
        { date: '2026-04-27', title: 'Vacances printemps', type: 'evenement', level: 'Tous' },
        { date: '2026-05-03', title: 'Reprise cours', type: 'cours', level: 'Tous' },
        { date: '2026-06-15', title: 'Début examens S2', type: 'examen', level: 'Tous' },
        { date: '2026-06-26', title: 'Fin examens S2', type: 'examen', level: 'Tous' }
    ];

    function updateMonthDisplay() {
        if (monthDisplay) {
            monthDisplay.textContent = `${months[currentMonth]} ${currentYear}`;
        }
    }

    function renderCalendar() {
        if (!calendarGrid) return;

        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

        // Ajuster pour lundi comme premier jour (0 = dimanche en JS)
        const startOffset = firstDay === 0 ? 6 : firstDay - 1;

        let html = '';

        // En-têtes des jours
        const dayNames = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
        dayNames.forEach(day => {
            html += `<div class="calendar-day-header text-center fw-bold py-2">${day}</div>`;
        });

        // Cases vides avant le 1er du mois
        for (let i = 0; i < startOffset; i++) {
            html += `<div class="calendar-day empty"></div>`;
        }

        // Jours du mois
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const dayEvents = events.filter(e => e.date === dateStr);
            const hasEvent = dayEvents.length > 0;

            html += `
                <div class="calendar-day ${hasEvent ? 'has-event' : ''}" data-date="${dateStr}">
                    <div class="day-number">${d}</div>
                    ${hasEvent ? `<div class="event-title">${dayEvents[0].title}</div>` : ''}
                    ${hasEvent ? '<div class="event-indicator"></div>' : ''}
                </div>
            `;
        }

        calendarGrid.innerHTML = html;

        // Ajouter événements au clic
        document.querySelectorAll('.calendar-day.has-event').forEach(day => {
            day.addEventListener('click', function () {
                const date = this.dataset.date;
                const event = events.find(e => e.date === date);
                if (event) {
                    alert(`📅 ${event.title}\nDate: ${date}\nNiveau: ${event.level}`);
                }
            });
        });
    }

    // Initialisation
    updateMonthDisplay();
    renderCalendar();

    // Navigation mois
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            updateMonthDisplay();
            renderCalendar();
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            updateMonthDisplay();
            renderCalendar();
        });
    }

    // Bascule vue calendrier/tableau
    if (viewCalendarBtn && viewTableBtn && calendarView && tableView) {
        viewCalendarBtn.addEventListener('click', () => {
            calendarView.classList.remove('visually-hidden');
            tableView.classList.add('visually-hidden');
            viewCalendarBtn.classList.add('btn-primary');
            viewCalendarBtn.classList.remove('btn-outline-secondary');
            viewTableBtn.classList.remove('btn-primary');
            viewTableBtn.classList.add('btn-outline-secondary');
        });

        viewTableBtn.addEventListener('click', () => {
            tableView.classList.remove('visually-hidden');
            calendarView.classList.add('visually-hidden');
            viewTableBtn.classList.add('btn-primary');
            viewTableBtn.classList.remove('btn-outline-secondary');
            viewCalendarBtn.classList.remove('btn-primary');
            viewCalendarBtn.classList.add('btn-outline-secondary');
        });
    }

    // ===== 3. FILTRES DES ACTUALITÉS =====
    const newsLevelFilter = document.getElementById('newsLevelFilter');
    const newsTypeFilter = document.getElementById('newsTypeFilter');
    const newsCards = document.querySelectorAll('.news-card');

    function filterNews() {
        const level = newsLevelFilter?.value || 'all';
        const type = newsTypeFilter?.value || 'all';

        newsCards.forEach(card => {
            const cardLevel = card.dataset.level || 'all';
            const cardType = card.classList.contains('alerte') ? 'alerte' :
                card.classList.contains('annonce') ? 'annonce' : 'article';

            let levelMatch = level === 'all' || cardLevel.includes(level);
            let typeMatch = type === 'all' || cardType === type;

            if (levelMatch && typeMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Ajouter les niveaux aux cartes
    newsCards.forEach(card => {
        const badge = card.querySelector('.badge.bg-light.text-dark');
        if (badge) {
            card.dataset.level = badge.textContent.trim();
        }
    });

    if (newsLevelFilter) {
        newsLevelFilter.addEventListener('change', filterNews);
    }

    if (newsTypeFilter) {
        newsTypeFilter.addEventListener('change', filterNews);
    }

    // ===== 4. RECHERCHE GLOBALE =====
    const searchInput = document.getElementById('globalSearch');

    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();

            // Chercher dans les actualités
            newsCards.forEach(card => {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                const text = card.querySelector('p')?.textContent.toLowerCase() || '';

                if (title.includes(searchTerm) || text.includes(searchTerm)) {
                    card.style.display = 'block';
                } else if (searchTerm.length > 0) {
                    card.style.display = 'none';
                } else {
                    card.style.display = 'block';
                }
            });

            // Chercher dans le tableau
            const tableRows = document.querySelectorAll('#eventsTable tbody tr');
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm) || searchTerm.length === 0) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // ===== 5. CHARGER PLUS D'ACTUALITÉS =====
    const loadMoreBtn = document.getElementById('loadMoreNews');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            // Simuler le chargement
            this.innerHTML = '<i class="bi bi-arrow-repeat me-2 spin"></i> Chargement...';
            this.disabled = true;

            setTimeout(() => {
                // Ajouter une nouvelle actualité
                const newsFeed = document.getElementById('newsFeed');
                if (newsFeed) {
                    const newNews = document.createElement('div');
                    newNews.className = 'news-card annonce';
                    newNews.innerHTML = `
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <span class="badge bg-primary">ANNONCE</span>
                            <small class="text-muted">${new Date().toLocaleDateString('fr-FR')}</small>
                        </div>
                        <h3 class="h6 fw-bold mb-2">📢 Nouvelle actualité chargée</h3>
                        <p class="small mb-2">Cette actualité a été chargée dynamiquement. Cliquez pour plus d'informations.</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-light text-dark">Tous niveaux</span>
                            <a href="#" class="small text-decoration-none">Lire →</a>
                        </div>
                    `;
                    newNews.dataset.level = 'Tous niveaux';
                    newNews.style.opacity = '0';
                    newsFeed.appendChild(newNews);

                    // Animation
                    setTimeout(() => {
                        newNews.style.transition = 'opacity 0.5s ease';
                        newNews.style.opacity = '1';
                    }, 10);
                }

                this.innerHTML = '<i class="bi bi-arrow-clockwise me-2"></i> Charger plus d\'actualités';
                this.disabled = false;
            }, 1500);
        });
    }

    // ===== 6. ANIMATION DES STATS BADGES =====
    const statsBadges = document.querySelectorAll('.stats-badge');
    statsBadges.forEach((badge, index) => {
        badge.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });

        badge.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    // ===== 7. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'actualites.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
                link.classList.add('fw-bold');
            }
        });
    }

    // ===== 8. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.card, .news-card, .stats-badge, .alert-info');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(element => {
            observer.observe(element);
        });
    }

    // ===== 9. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Actualités IFOAD - Version Premium');

        updateDate();
        setActiveMenuItem();
        setupScrollAnimation();

        // Ajouter animation de chargement
        const style = document.createElement('style');
        style.textContent = `
            .spin {
                animation: spin 1s linear infinite;
            }
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);

        // Tooltips pour les badges
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    });

})();