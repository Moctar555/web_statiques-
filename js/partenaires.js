// ==================================================
// PARTENAIRES.JS - PAGE PARTENAIRES IFOAD
// Filtres, carte Leaflet, modal, contacts, effets waouh
// ==================================================

(function () {
    'use strict';

    // ===== 1. ÉLÉMENTS DOM =====
    const partnerCards = document.querySelectorAll('.partner-card');
    const filterButtons = document.querySelectorAll('[data-filter]');
    const searchInput = document.getElementById('partnerSearch');
    const clearSearchBtn = document.getElementById('clearPartnerSearch');
    const contactsList = document.querySelector('.contacts-list');
    const modal = document.getElementById('partnerModal');
    const dateElement = document.getElementById('date');

    // ===== 2. DATE EN DIRECT =====
    function updateDate() {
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
    setInterval(updateDate, 60000);

    // ===== 3. INITIALISATION DE LA CARTE =====
    let map;
    let markers = [];

    function initMap() {
        const mapElement = document.getElementById('partnersMap');
        if (!mapElement) return;

        // Coordonnées approximatives de Ouagadougou
        const centerLat = 12.3657;
        const centerLng = -1.5333;

        map = L.map('partnersMap').setView([centerLat, centerLng], 12);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        // Ajouter les marqueurs pour chaque partenaire
        partnerCards.forEach(card => {
            const lat = parseFloat(card.dataset.lat);
            const lng = parseFloat(card.dataset.lng);
            const name = card.dataset.name;
            const category = card.dataset.category;

            if (lat && lng) {
                const marker = L.marker([lat, lng]).addTo(map);

                // Personnaliser l'icône selon la catégorie
                let iconColor = '#0B2F4D';
                if (category.includes('industrie')) iconColor = '#2E8B57';
                if (category.includes('institutionnel')) iconColor = '#FFD700';
                if (category.includes('international')) iconColor = '#764ba2';

                marker.setIcon(L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="background-color: ${iconColor}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>`,
                    iconSize: [20, 20]
                }));

                marker.bindPopup(`<strong>${name}</strong><br>Cliquez sur la carte ou sur le logo`);

                marker.on('click', () => {
                    openModal(card);
                });

                markers.push(marker);
            }
        });
    }

    // ===== 4. FILTRES =====
    function filterPartners(filter) {
        partnerCards.forEach(card => {
            const categories = card.dataset.category?.split(',') || [];

            if (filter === 'all' || categories.includes(filter)) {
                card.style.display = 'flex';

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

        // Mettre à jour les marqueurs sur la carte
        updateMapMarkers(filter);
    }

    function updateMapMarkers(filter) {
        markers.forEach((marker, index) => {
            const card = partnerCards[index];
            const categories = card.dataset.category?.split(',') || [];

            if (filter === 'all' || categories.includes(filter)) {
                if (map) {
                    marker.addTo(map);
                }
            } else {
                if (map) {
                    map.removeLayer(marker);
                }
            }
        });
    }

    function searchPartners(term) {
        term = term.toLowerCase().trim();

        partnerCards.forEach(card => {
            const name = card.dataset.name?.toLowerCase() || '';
            const category = card.dataset.category?.toLowerCase() || '';

            if (term === '' || name.includes(term) || category.includes(term)) {
                card.style.display = 'flex';

                // Animation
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
    }

    // ===== 5. MODAL =====
    function openModal(card) {
        if (!modal) return;

        const modalLogo = document.getElementById('partnerModalLogo');
        const modalTitle = document.getElementById('partnerModalLabel');
        const modalDesc = document.getElementById('partnerModalDesc');
        const modalAddress = document.getElementById('partnerModalAddress');
        const modalPhone = document.getElementById('partnerModalPhone');
        const modalEmail = document.getElementById('partnerModalEmail');
        const modalSite = document.getElementById('partnerModalSite');
        const directionsBtn = document.getElementById('partnerModalDirections');

        const logo = card.querySelector('.partner-logo')?.src || '';
        const name = card.dataset.name || '';
        const desc = card.dataset.description || '';
        const address = card.dataset.address || '';
        const phone = card.dataset.phone || '';
        const email = card.dataset.email || '';
        const url = card.dataset.url || '#';

        if (modalLogo) modalLogo.src = logo;
        if (modalTitle) modalTitle.textContent = name;
        if (modalDesc) modalDesc.textContent = desc;
        if (modalAddress) modalAddress.textContent = address;
        if (modalPhone) {
            modalPhone.href = `tel:${phone}`;
            modalPhone.textContent = phone;
        }
        if (modalEmail) {
            modalEmail.href = `mailto:${email}`;
            modalEmail.textContent = email;
        }
        if (modalSite) {
            modalSite.href = url;
            modalSite.textContent = url;
        }

        if (directionsBtn) {
            const lat = card.dataset.lat;
            const lng = card.dataset.lng;
            directionsBtn.onclick = () => {
                if (lat && lng) {
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
                }
            };
        }

        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();

        // Confettis légers
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    // ===== 6. CONTACTS RAPIDES =====
    function renderContacts() {
        if (!contactsList) return;

        let html = '';
        partnerCards.forEach(card => {
            const name = card.dataset.name || '';
            const phone = card.dataset.phone || '';
            const email = card.dataset.email || '';

            html += `
                <li class="contact-item">
                    <strong>${name}</strong>
                    <small>${card.dataset.category?.split(',').join(' · ') || ''}</small>
                    <div>
                        <i class="bi bi-telephone me-1"></i> <a href="tel:${phone}">${phone}</a><br>
                        <i class="bi bi-envelope me-1"></i> <a href="mailto:${email}">${email}</a>
                    </div>
                </li>
            `;
        });

        contactsList.innerHTML = html;
    }

    // ===== 7. RECHERCHE =====
    function clearSearch() {
        if (searchInput) {
            searchInput.value = '';
            searchPartners('');
        }
    }

    // ===== 8. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'partenaires.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
                link.classList.add('fw-bold');
            }
        });
    }

    // ===== 9. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Partenaires IFOAD - Version Premium');

        setActiveMenuItem();
        renderContacts();
        initMap();

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }
    });

    // ===== 10. EVENT LISTENERS =====
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const filter = this.dataset.filter;

            // Gérer la classe active
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            filterPartners(filter);

            // Confettis légers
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

    partnerCards.forEach(card => {
        card.addEventListener('click', () => openModal(card));
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(card);
            }
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => searchPartners(e.target.value));
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', clearSearch);
    }

    // ===== 11. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.partner-card, .page-header, .contacts-list');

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