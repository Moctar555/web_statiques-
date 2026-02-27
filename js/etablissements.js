// ==================================================
// ETABLISSEMENTS.JS - PAGE ÉTABLISSEMENTS IFOAD
// Filtres, recherche, modal, export CSV, effets waouh
// ==================================================

(function () {
    'use strict';

    // ===== 1. ÉLÉMENTS DOM =====
    const searchInput = document.getElementById('estSearch');
    const filterSelect = document.getElementById('estFilter');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const showAllBtn = document.getElementById('showAll');
    const exportCsvBtn = document.getElementById('exportCsv');
    const printBtn = document.getElementById('printList');
    const showAllCardsBtn = document.getElementById('showAllBtn');
    const dateFooter = document.getElementById('dateFooter');

    // Cartes et modal
    const cards = document.querySelectorAll('.est-card');
    const viewMoreBtns = document.querySelectorAll('.view-more');
    const modal = document.getElementById('estModal');
    const modalLogo = document.getElementById('modalLogo');
    const modalName = document.getElementById('modalName');
    const modalType = document.getElementById('modalType');
    const modalDesc = document.getElementById('modalDesc');
    const modalResp = document.getElementById('modalResp');
    const modalContact = document.getElementById('modalContact');
    const modalSite = document.getElementById('modalSite');
    const modalVisit = document.getElementById('modalVisit');

    // ===== 2. DATE EN DIRECT =====
    function updateDate() {
        if (dateFooter) {
            const now = new Date();
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            dateFooter.textContent = now.toLocaleDateString('fr-FR', options);
        }
    }

    updateDate();

    // ===== 3. RECHERCHE ET FILTRES =====
    function filterCards() {
        const searchTerm = searchInput?.value.toLowerCase() || '';
        const filterValue = filterSelect?.value || 'all';

        let visibleCount = 0;

        cards.forEach(card => {
            const name = card.dataset.name?.toLowerCase() || '';
            const keywords = card.dataset.keywords?.toLowerCase() || '';
            const type = card.dataset.type || 'all';

            const matchesSearch = searchTerm === '' ||
                name.includes(searchTerm) ||
                keywords.includes(searchTerm);

            const matchesFilter = filterValue === 'all' || type === filterValue;

            if (matchesSearch && matchesFilter) {
                card.style.display = 'flex';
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

        // Afficher un message si aucun résultat
        const grid = document.getElementById('estGrid');
        let noResultsMsg = document.getElementById('noResultsMsg');

        if (visibleCount === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'noResultsMsg';
                noResultsMsg.className = 'alert alert-warning text-center mt-4';
                noResultsMsg.innerHTML = '<i class="bi bi-info-circle me-2"></i>Aucun établissement ne correspond à votre recherche.';
                grid?.parentNode?.insertBefore(noResultsMsg, grid.nextSibling);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }

        // Confettis si des résultats sont trouvés
        if (visibleCount > 0 && typeof confetti !== 'undefined') {
            confetti({
                particleCount: 30,
                spread: 50,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    function clearFilters() {
        if (searchInput) searchInput.value = '';
        if (filterSelect) filterSelect.value = 'all';
        filterCards();

        // Animation de reset
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#FFD700']
            });
        }
    }

    function showAll() {
        clearFilters();
    }

    // ===== 4. MODAL FICHE DÉTAILLÉE =====
    function openModal(card) {
        if (!modal) return;

        // Récupérer les données de la carte
        const logo = card.querySelector('.est-logo')?.src || '';
        const title = card.querySelector('.est-title')?.textContent || '';
        const type = card.dataset.type || '';
        const desc = card.querySelector('.est-desc')?.textContent || '';

        // Extraire responsable et contact
        const metaElements = card.querySelectorAll('.meta');
        let responsable = '';
        let contact = '';
        let site = '';

        metaElements.forEach(el => {
            if (el.innerHTML.includes('Responsable')) {
                responsable = el.innerHTML.replace('<strong>Responsable :</strong>', '').trim();
            } else if (el.innerHTML.includes('Contact')) {
                contact = el.innerHTML.replace('<strong>Contact :</strong>', '').trim();
            }
        });

        const siteLink = card.querySelector('.btn-outline-primary')?.href || '#';

        // Mise à jour de la modal
        if (modalLogo) modalLogo.src = logo;
        if (modalName) modalName.textContent = title;
        if (modalType) modalType.textContent = type.charAt(0).toUpperCase() + type.slice(1);
        if (modalDesc) modalDesc.textContent = desc;
        if (modalResp) modalResp.textContent = responsable;
        if (modalContact) modalContact.innerHTML = contact;
        if (modalSite) {
            modalSite.href = siteLink;
            modalSite.textContent = siteLink;
        }
        if (modalVisit) modalVisit.href = siteLink;

        // Ouvrir la modal Bootstrap
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();

        // Confettis légers
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#FFD700']
            });
        }
    }

    // ===== 5. EXPORT CSV =====
    function exportToCSV() {
        const data = [];

        // En-têtes
        data.push(['Établissement', 'Type', 'Description', 'Responsable', 'Contact', 'Site']);

        // Données
        cards.forEach(card => {
            const name = card.querySelector('.est-title')?.textContent || '';
            const type = card.dataset.type || '';
            const desc = card.querySelector('.est-desc')?.textContent || '';

            const metaElements = card.querySelectorAll('.meta');
            let responsable = '';
            let contact = '';

            metaElements.forEach(el => {
                if (el.innerHTML.includes('Responsable')) {
                    responsable = el.innerHTML.replace('<strong>Responsable :</strong>', '').trim();
                } else if (el.innerHTML.includes('Contact')) {
                    contact = el.innerHTML.replace('<strong>Contact :</strong>', '').trim();
                }
            });

            const site = card.querySelector('.btn-outline-primary')?.href || '';

            data.push([`"${name}"`, type, `"${desc}"`, `"${responsable}"`, `"${contact}"`, site]);
        });

        // Conversion en CSV
        const csvContent = data.map(row => row.join(';')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `etablissements_ifoad_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.display = 'none';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Confettis de succès
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 50,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    // ===== 6. IMPRESSION =====
    function printList() {
        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        const styles = document.querySelectorAll('link[rel="stylesheet"], style');
        let stylesHTML = '';
        styles.forEach(style => {
            if (style.tagName === 'LINK') {
                stylesHTML += `<link rel="stylesheet" href="${style.href}">`;
            } else {
                stylesHTML += `<style>${style.innerHTML}</style>`;
            }
        });

        const cardsHTML = Array.from(cards).map(card => card.outerHTML).join('');

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Établissements IFOAD-UJKZ</title>
                ${stylesHTML}
                <style>
                    body { padding: 2rem; font-family: 'Poppins', sans-serif; }
                    .est-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
                    .est-card { page-break-inside: avoid; }
                    .btn, .est-actions .btn { display: none; }
                </style>
            </head>
            <body>
                <h1>Liste des établissements IFOAD-UJKZ</h1>
                <p>Généré le ${new Date().toLocaleDateString('fr-FR')}</p>
                <div class="est-grid">${cardsHTML}</div>
            </body>
            </html>
        `);

        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    }

    // ===== 7. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'etablissements.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
                link.classList.add('fw-bold');
            }
        });
    }

    // ===== 8. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Établissements IFOAD - Version Premium');

        setActiveMenuItem();

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }
    });

    // ===== 9. EVENT LISTENERS =====
    if (searchInput) {
        searchInput.addEventListener('input', filterCards);
    }

    if (filterSelect) {
        filterSelect.addEventListener('change', filterCards);
    }

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }

    if (showAllBtn) {
        showAllBtn.addEventListener('click', showAll);
    }

    if (showAllCardsBtn) {
        showAllCardsBtn.addEventListener('click', showAll);
    }

    viewMoreBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            openModal(cards[index]);
        });
    });

    if (exportCsvBtn) {
        exportCsvBtn.addEventListener('click', exportToCSV);
    }

    if (printBtn) {
        printBtn.addEventListener('click', printList);
    }

    // ===== 10. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.est-card, .card, .page-header');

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