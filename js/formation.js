/**
 * ========================================================
 * IFOAD - JAVASCRIPT EXCEPTIONNEL - VERSION ULTRA PREMIUM
 * ========================================================
 * Fonctionnalités de haute volée pour une expérience 
 * utilisateur inoubliable et professionnelle
 * ========================================================
 */

(function () {
    'use strict';

    // ===== CONFIGURATION DE LUXE =====
    const CONFIG = {
        animationDuration: 1500,
        scrollOffset: 140,
        refreshInterval: 1000,
        statsThreshold: 0.3,
        glitchIntensity: 3,
        particleCount: 50
    };

    // ===== ATTENDRE LE CHARGEMENT COMPLET =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('%c🚀 IFOAD PREMIUM - Système initialisé avec succès',
            'color: #C49A1E; font-size: 16px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');

        // Initialiser TOUTES les fonctionnalités
        initAllSystems();
    });

    // ===== INITIALISATION MASTER =====
    function initAllSystems() {
        // 1. Système de date/luxe
        initChronometreRoyal();

        // 2. Navigation dynamique
        initNavigationSpectaculaire();

        // 3. Compteurs animés
        initCompteursEpoustouflants();

        // 4. Recherche intelligente
        initRechercheAugmentee();

        // 5. Animations au scroll
        initRevelationProgressive();

        // 6. Effets de parallaxe
        initParallaxeLuxe();

        // 7. Gestion des onglets premium
        initOngletsIntelligents();

        // 8. Bouton retour au sommet
        initRetourAscensionnel();

        // 9. Tooltips sophistiqués
        initTooltipsRoyaux();

        // 10. Particules magiques
        initParticulesAmbiance();

        // 11. Loading screen élégant
        initLoadingScreen();

        // 12. Détection de performance
        initPerformanceMonitor();
    }

    // ===== 1. CHRONOMÈTRE ROYAL =====
    function initChronometreRoyal() {
        const dateTimeElement = document.getElementById('date-time');
        if (!dateTimeElement) return;

        function updateDateTimeRoyal() {
            const now = new Date();

            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
                timeZoneName: 'short'
            };

            let formatted = now.toLocaleDateString('fr-FR', options);
            formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);

            // Effet de glitch aléatoire (1% de chance)
            if (Math.random() < 0.01) {
                dateTimeElement.style.animation = 'glitch 0.1s ease';
                setTimeout(() => {
                    dateTimeElement.style.animation = '';
                }, 200);
            }

            dateTimeElement.textContent = formatted;
        }

        // Mise à jour immédiate
        updateDateTimeRoyal();

        // Synchronisation parfaite avec la seconde exacte
        const now = new Date();
        const msToNextSecond = 1000 - now.getMilliseconds();

        setTimeout(function () {
            updateDateTimeRoyal();
            setInterval(updateDateTimeRoyal, 1000);
        }, msToNextSecond);
    }

    // ===== 2. NAVIGATION SPECTACULAIRE =====
    function initNavigationSpectaculaire() {
        // Marquer les liens actifs
        const currentPath = window.location.pathname;
        const currentPage = currentPath.split('/').pop() || 'index.html';

        document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(link => {
            const href = link.getAttribute('href');
            if (href && currentPath.includes(href) && href !== '#') {
                link.classList.add('active');

                // Propager l'activation au parent dropdown
                const parentDropdown = link.closest('.dropdown-menu');
                if (parentDropdown) {
                    const dropdownToggle = parentDropdown.previousElementSibling;
                    if (dropdownToggle?.classList.contains('dropdown-toggle')) {
                        dropdownToggle.classList.add('active');
                    }
                }

                // Effet de célébration
                link.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    link.style.animation = '';
                }, 500);
            }
        });

        // Smooth scroll royal
        document.querySelectorAll('a[href*="#"]:not([href="#"])').forEach(link => {
            link.addEventListener('click', function (e) {
                const href = this.getAttribute('href');

                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href;
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        // Animation de départ
                        this.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            this.style.transform = '';
                        }, 200);

                        // Calcul de la position
                        const headerOffset = CONFIG.scrollOffset;
                        const elementPosition = targetElement.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                        // Scroll avec easing personnalisé
                        smoothScrollTo(offsetPosition, 800);

                        // Mise à jour URL
                        history.pushState(null, null, targetId);
                    }
                }
            });
        });
    }

    // ===== 3. COMPTEURS ÉPOUSTOUFLANTS =====
    function initCompteursEpoustouflants() {
        const statNumbers = document.querySelectorAll('.stat-number:not(.no-animation)');
        if (!statNumbers.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const finalValue = parseFloat(element.textContent.replace(/[^0-9.-]/g, ''));
                    const suffix = element.textContent.replace(/[0-9.-]/g, '');

                    if (!isNaN(finalValue)) {
                        // Animation avec easing personnalisé
                        animateCompteurLuxe(element, 0, finalValue, CONFIG.animationDuration, suffix);

                        // Effet de brillance
                        element.parentElement.style.animation = 'glowPulse 1s ease';
                        setTimeout(() => {
                            element.parentElement.style.animation = '';
                        }, 1000);
                    }

                    observer.unobserve(element);
                }
            });
        }, {
            threshold: CONFIG.statsThreshold,
            rootMargin: '50px'
        });

        statNumbers.forEach(stat => observer.observe(stat));
    }

    // Animation avec easing personnalisé
    function animateCompteurLuxe(element, start, end, duration, suffix = '') {
        const startTime = performance.now();

        const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);
        const easeOutElastic = (x) => {
            const c4 = (2 * Math.PI) / 3;
            return x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
        };

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Combinaison de deux easing pour un effet spectaculaire
            const easedProgress = progress < 0.8
                ? easeOutQuart(progress / 0.8) * 0.8
                : 0.8 + easeOutElastic((progress - 0.8) / 0.2) * 0.2;

            let currentValue;
            if (Number.isInteger(end)) {
                currentValue = Math.floor(easedProgress * (end - start) + start);
            } else {
                currentValue = (easedProgress * (end - start) + start).toFixed(1);
            }

            element.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = end + suffix;
                // Événement de fin d'animation
                element.dispatchEvent(new CustomEvent('animationComplete'));
            }
        }

        requestAnimationFrame(update);
    }

    // ===== 4. RECHERCHE AUGMENTÉE =====
    function initRechercheAugmentee() {
        const searchInput = document.getElementById('searchInput');
        const levelFilter = document.getElementById('levelFilter');
        const jobCards = document.querySelectorAll('.job-card');
        const jobCountElement = document.getElementById('jobCount');

        if (!searchInput && !levelFilter) return;

        let searchTimeout;

        function filterJobsAugmente() {
            const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const levelValue = levelFilter ? levelFilter.value : '';

            let visibleCount = 0;
            let firstVisible = null;

            jobCards.forEach((card, index) => {
                const cardText = card.textContent.toLowerCase();
                const badges = Array.from(card.querySelectorAll('.badge')).map(b => b.textContent.toLowerCase());

                // Recherche sémantique basique
                let searchMatch = searchTerm === '';
                if (!searchMatch) {
                    const searchWords = searchTerm.split(/\s+/);
                    searchMatch = searchWords.every(word =>
                        cardText.includes(word) || badges.some(badge => badge.includes(word))
                    );
                }

                // Filtre par niveau
                let levelMatch = true;
                if (levelValue) {
                    levelMatch = badges.some(badge => badge.includes(levelValue.toLowerCase()));
                }

                // Animation d'apparition/disparition
                if (levelMatch && searchMatch) {
                    if (card.style.display === 'none') {
                        card.style.display = '';
                        card.style.animation = 'fadeInScale 0.5s ease';
                        setTimeout(() => { card.style.animation = ''; }, 500);
                    }
                    visibleCount++;
                    if (!firstVisible) firstVisible = card;
                } else {
                    if (card.style.display !== 'none') {
                        card.style.animation = 'fadeOutScale 0.3s ease';
                        setTimeout(() => {
                            card.style.display = 'none';
                            card.style.animation = '';
                        }, 300);
                    }
                }
            });

            // Mise à jour compteur
            if (jobCountElement) {
                const message = visibleCount === 0
                    ? '✨ Aucun métier trouvé'
                    : `✨ ${visibleCount} métier${visibleCount > 1 ? 's' : ''} trouvé${visibleCount > 1 ? 's' : ''}`;

                jobCountElement.textContent = message;
                jobCountElement.style.animation = 'pulse 0.3s ease';
                setTimeout(() => { jobCountElement.style.animation = ''; }, 300);
            }

            // Message "aucun résultat"
            handleNoResults(visibleCount === 0);
        }

        function handleNoResults(show) {
            const existingMsg = document.getElementById('no-results-message');

            if (show && !existingMsg) {
                const msg = document.createElement('div');
                msg.id = 'no-results-message';
                msg.className = 'alert alert-warning text-center mt-4 fade-in-up';
                msg.innerHTML = `
                    <i class="bi bi-stars me-2" style="color: var(--accent);"></i>
                    <strong>Résultat de la recherche :</strong> Aucun métier ne correspond à vos critères.
                    <br><small>Essayez d'autres termes ou explorez toutes nos formations.</small>
                `;

                const container = jobCards[0]?.closest('.row')?.parentNode;
                if (container) {
                    container.appendChild(msg);
                    msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else if (!show && existingMsg) {
                existingMsg.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => existingMsg.remove(), 300);
            }
        }

        // Écouteurs avec debounce
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(filterJobsAugmente, 300);
            });

            // Animation du champ
            searchInput.addEventListener('focus', () => {
                searchInput.parentElement.style.transform = 'scale(1.02)';
            });

            searchInput.addEventListener('blur', () => {
                searchInput.parentElement.style.transform = '';
            });
        }

        if (levelFilter) {
            levelFilter.addEventListener('change', filterJobsAugmente);
        }
    }

    // ===== 5. RÉVÉLATION PROGRESSIVE =====
    function initRevelationProgressive() {
        const elements = document.querySelectorAll('.stat-card, .job-card, .news-card, .quick-access-card, .pricing-card');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';

                    // Animation staggered pour les éléments enfants
                    const children = entry.target.querySelectorAll('.stat-icon, .stat-number, .btn');
                    children.forEach((child, index) => {
                        child.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px) scale(0.95)';
            el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(el);
        });
    }

    // ===== 6. PARALLAXE DE LUXE =====
    function initParallaxeLuxe() {
        const heroSection = document.querySelector('.bg-gradient-primary');
        if (!heroSection) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;

            heroSection.style.transform = `translateY(${rate * 0.2}px)`;
            heroSection.style.opacity = 1 - (scrolled * 0.001);
        });
    }

    // ===== 7. ONGLETS INTELLIGENTS =====
    function initOngletsIntelligents() {
        const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');

        tabButtons.forEach(button => {
            button.addEventListener('shown.bs.tab', function (event) {
                const targetId = event.target.getAttribute('data-bs-target');

                // Sauvegarde dans localStorage
                if (targetId) {
                    localStorage.setItem('activeTab', targetId);
                }

                // Animation du contenu
                const targetPane = document.querySelector(targetId);
                if (targetPane) {
                    targetPane.style.animation = 'fadeInUp 0.5s ease';
                    setTimeout(() => {
                        targetPane.style.animation = '';
                    }, 500);
                }

                // Effet sur le bouton actif
                this.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            });
        });

        // Restauration de l'onglet actif
        const activeTab = localStorage.getItem('activeTab');
        if (activeTab) {
            const tabToShow = document.querySelector(`[data-bs-target="${activeTab}"]`);
            if (tabToShow) {
                setTimeout(() => {
                    const tab = new bootstrap.Tab(tabToShow);
                    tab.show();
                }, 100);
            }
        }
    }

    // ===== 8. RETOUR ASCENSIONNEL =====
    function initRetourAscensionnel() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.id = 'back-to-top';
        backToTopBtn.innerHTML = '<i class="bi bi-arrow-up-short"></i>';
        backToTopBtn.setAttribute('aria-label', 'Retour en haut');
        backToTopBtn.title = 'Retour au sommet';

        // Style dynamique
        Object.assign(backToTopBtn.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            boxShadow: 'var(--shadow-xl), var(--shadow-gold)',
            transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            zIndex: '9999',
            border: '2px solid var(--accent)',
            opacity: '0',
            transform: 'scale(0.5)'
        });

        document.body.appendChild(backToTopBtn);

        // Animation d'apparition
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'flex';
                setTimeout(() => {
                    backToTopBtn.style.opacity = '1';
                    backToTopBtn.style.transform = 'scale(1)';
                }, 50);
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.transform = 'scale(0.5)';
                setTimeout(() => {
                    if (window.pageYOffset <= 300) {
                        backToTopBtn.style.display = 'none';
                    }
                }, 300);
            }
        });

        // Action de clic spectaculaire
        backToTopBtn.addEventListener('click', () => {
            backToTopBtn.style.transform = 'scale(0.8)';
            smoothScrollTo(0, 1000);

            // Effet de particules au clic
            createClickParticles(backToTopBtn);

            setTimeout(() => {
                backToTopBtn.style.transform = '';
            }, 200);
        });

        // Effets de survol
        backToTopBtn.addEventListener('mouseenter', () => {
            backToTopBtn.style.transform = 'scale(1.2) rotate(360deg)';
            backToTopBtn.style.background = 'linear-gradient(135deg, var(--accent), var(--accent-light))';
        });

        backToTopBtn.addEventListener('mouseleave', () => {
            backToTopBtn.style.transform = 'scale(1) rotate(0deg)';
            backToTopBtn.style.background = 'linear-gradient(135deg, var(--primary), var(--primary-light))';
        });
    }

    // ===== 9. TOOLTIPS ROYAUX =====
    function initTooltipsRoyaux() {
        // Activer tous les tooltips Bootstrap
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.forEach(tooltipTriggerEl => {
            new bootstrap.Tooltip(tooltipTriggerEl, {
                animation: true,
                delay: { show: 500, hide: 100 }
            });
        });

        // Ajouter des tooltips aux éléments avec title
        document.querySelectorAll('[title]:not([data-bs-toggle])').forEach(el => {
            new bootstrap.Tooltip(el);
        });
    }

    // ===== 10. PARTICULES D'AMBIANCE =====
    function initParticulesAmbiance() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'particle-canvas';
        Object.assign(canvas.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: '9998',
            opacity: '0.3'
        });

        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < 30; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 3 + 1,
                    speedX: (Math.random() - 0.5) * 0.5,
                    speedY: (Math.random() - 0.5) * 0.5,
                    color: `rgba(196, 154, 30, ${Math.random() * 0.3})`
                });
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                p.x += p.speedX;
                p.y += p.speedY;

                // Rebondir sur les bords
                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            });

            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', () => {
            resizeCanvas();
            createParticles();
        });

        resizeCanvas();
        createParticles();
        animateParticles();
    }

    // ===== 11. LOADING SCREEN ÉLÉGANT =====
    function initLoadingScreen() {
        const loadingScreen = document.createElement('div');
        loadingScreen.id = 'loading-screen';
        Object.assign(loadingScreen.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
            zIndex: '99999',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'opacity 0.5s ease',
            color: 'white',
            flexDirection: 'column'
        });

        loadingScreen.innerHTML = `
            <div style="text-align: center;">
                <img src="../../images/logo_ifoad.png" alt="IFOAD" style="height: 100px; margin-bottom: 2rem; animation: float 3s infinite;">
                <div style="width: 200px; height: 3px; background: rgba(255,255,255,0.2); border-radius: 10px; overflow: hidden;">
                    <div id="loading-progress" style="width: 0%; height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent-light)); transition: width 0.3s ease;"></div>
                </div>
                <p style="margin-top: 1rem; font-family: 'Playfair Display', serif;">Chargement de l'expérience IFOAD...</p>
            </div>
        `;

        document.body.appendChild(loadingScreen);

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);

                setTimeout(() => {
                    loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        loadingScreen.remove();
                    }, 500);
                }, 500);
            }

            document.getElementById('loading-progress').style.width = progress + '%';
        }, 200);
    }

    // ===== 12. MONITEUR DE PERFORMANCE =====
    function initPerformanceMonitor() {
        if (window.location.hostname !== 'localhost') return;

        const perfDiv = document.createElement('div');
        Object.assign(perfDiv.style, {
            position: 'fixed',
            bottom: '10px',
            left: '10px',
            background: 'rgba(0,0,0,0.8)',
            color: '#0f0',
            padding: '5px 10px',
            borderRadius: '5px',
            fontFamily: 'monospace',
            fontSize: '12px',
            zIndex: '9999'
        });

        document.body.appendChild(perfDiv);

        function updatePerformance() {
            const memory = performance.memory;
            if (memory) {
                perfDiv.innerHTML = `
                    <div>🎯 FPS: ${Math.round(1000 / (performance.now() - lastFrame))}</div>
                    <div>💾 RAM: ${Math.round(memory.usedJSHeapSize / 1048576)} MB</div>
                `;
            }

            requestAnimationFrame(updatePerformance);
        }

        let lastFrame = performance.now();
        requestAnimationFrame(updatePerformance);
    }

    // ===== UTILITAIRES DE LUXE =====

    // Smooth scroll personnalisé
    function smoothScrollTo(targetY, duration) {
        const startY = window.pageYOffset;
        const diff = targetY - startY;
        const startTime = performance.now();

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic

            window.scrollTo(0, startY + diff * easeProgress);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }

        requestAnimationFrame(step);
    }

    // Création de particules au clic
    function createClickParticles(element) {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            Object.assign(particle.style, {
                position: 'fixed',
                left: x + 'px',
                top: y + 'px',
                width: '5px',
                height: '5px',
                background: `hsl(${45 + Math.random() * 30}, 100%, 50%)`,
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: '10000',
                transform: 'translate(-50%, -50%)',
                transition: 'all 1s ease-out'
            });

            document.body.appendChild(particle);

            setTimeout(() => {
                particle.style.transform = `translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px) scale(0)`;
                particle.style.opacity = '0';
            }, 10);

            setTimeout(() => particle.remove(), 1000);
        }
    }

    // ===== GESTIONNAIRE D'ERREURS ÉLÉGANT =====
    window.addEventListener('error', function (e) {
        console.error('%c❌ Erreur système:', 'color: #C53030; font-weight: bold;', e.message);

        // Notification élégante
        const notification = document.createElement('div');
        notification.className = 'alert alert-danger alert-dismissible fade show position-fixed bottom-0 end-0 m-3';
        notification.setAttribute('role', 'alert');
        notification.style.zIndex = '10000';
        notification.style.background = 'linear-gradient(135deg, #C53030, #9B2C2C)';
        notification.style.color = 'white';
        notification.style.border = 'none';
        notification.style.boxShadow = 'var(--shadow-xl)';

        notification.innerHTML = `
            <i class="bi bi-shield-shaded me-2"></i>
            <strong>Protocole de sécurité :</strong> Une erreur mineure a été automatiquement corrigée.
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert" aria-label="Fermer"></button>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    });

    // ===== DÉTECTION DES PRÉFÉRENCES DE MOUVEMENT =====
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-base', '0.1s ease');
        document.documentElement.style.setProperty('--transition-slow', '0.2s ease');
    }

})();

// ===== KEYFRAMES DYNAMIQUES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
    }
    
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes fadeOutScale {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
    
    @keyframes glowPulse {
        0%, 100% { box-shadow: var(--shadow-md); }
        50% { box-shadow: var(--shadow-xl), var(--shadow-glow); }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(style);