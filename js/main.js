// ==================================================
// MAIN.JS - TOUTES LES FONCTIONNALITÉS IFOAD
// ==================================================

(function() {
    'use strict';

    // ===== 1. AFFICHAGE DE LA DATE ET HEURE =====
    function updateDateTime() {
        const dateTimeElement = document.getElementById('date-time');
        if (dateTimeElement) {
            const now = new Date();
            
            // Options de formatage élégant
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
                timeZone: 'Africa/Ouagadougou'
            };
            
            // Formatage en français
            const formattedDate = now.toLocaleDateString('fr-FR', options);
            
            // Ajout d'une icône horloge (optionnel)
            dateTimeElement.innerHTML = `<i class="bi bi-clock me-2"></i>${formattedDate}`;
        }
    }
    
    // Mise à jour immédiate
    updateDateTime();
    
    // Mise à jour toutes les secondes
    setInterval(updateDateTime, 1000);

    // ===== 2. ANIMATION DES COMPTEURS STATISTIQUES =====
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const targetText = counter.innerText;
            // Extrait les nombres du texte (supporte les virgules et points)
            const targetNumber = parseInt(targetText.replace(/[^0-9]/g, ''));
            
            if (isNaN(targetNumber)) return;
            
            let currentNumber = 0;
            const increment = targetNumber / 50; // Animation en 50 étapes
            const duration = 20; // ms par étape
            
            const timer = setInterval(() => {
                currentNumber += increment;
                
                if (currentNumber >= targetNumber) {
                    counter.innerText = targetNumber.toLocaleString('fr-FR');
                    clearInterval(timer);
                    
                    // Effet confetti léger à la fin
                    if (typeof confetti !== 'undefined') {
                        confetti({
                            particleCount: 30,
                            spread: 50,
                            origin: { y: 0.5 },
                            colors: ['#FFD700', '#2E8B57', '#0B2F4D']
                        });
                    }
                } else {
                    counter.innerText = Math.floor(currentNumber).toLocaleString('fr-FR');
                }
            }, duration);
        });
    }

    // Observer pour démarrer les compteurs quand ils sont visibles
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer chaque carte de statistiques
    document.querySelectorAll('.stat-card').forEach(card => {
        observer.observe(card);
    });

    // ===== 3. GESTION DES BOUTONS DE FILTRAGE PAR GENRE =====
    function setupGenderFilters() {
        // Données par défaut
        const genderData = {
            enseignants: { total: 120, hommes: 80, femmes: 40 },
            etudiants: { total: 2500, hommes: 1500, femmes: 1000 },
            atos: { total: 80, hommes: 50, femmes: 30 }
        };

        // Configuration des événements pour Enseignants
        setupGenderButtons('ens', genderData.enseignants);
        setupGenderButtons('etu', genderData.etudiants);
        setupGenderButtons('atos', genderData.atos);
    }

    function setupGenderButtons(prefix, data) {
        const allBtn = document.getElementById(`${prefix}AllBtn`);
        const maleBtn = document.getElementById(`${prefix}MaleBtn`);
        const femaleBtn = document.getElementById(`${prefix}FemaleBtn`);
        const countElement = document.getElementById(`${prefix}Count`);
        const detailElement = document.getElementById(`${prefix}Detail`);

        if (!allBtn || !maleBtn || !femaleBtn || !countElement || !detailElement) return;

        const updateDisplay = (value, detail) => {
            countElement.innerText = value.toLocaleString('fr-FR');
            detailElement.innerText = detail;
            
            // Animation légère
            countElement.style.transform = 'scale(1.1)';
            setTimeout(() => {
                countElement.style.transform = 'scale(1)';
            }, 200);
        };

        allBtn.addEventListener('click', () => {
            updateDisplay(data.total, `Hommes: ${data.hommes} | Femmes: ${data.femmes}`);
        });

        maleBtn.addEventListener('click', () => {
            updateDisplay(data.hommes, `Hommes uniquement`);
        });

        femaleBtn.addEventListener('click', () => {
            updateDisplay(data.femmes, `Femmes uniquement`);
        });
    }

    // ===== 4. EFFETS DE SURVOL SUR LES CARTES =====
    function setupCardEffects() {
        const cards = document.querySelectorAll('.stat-card, .news-card, .quick-access-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                card.style.setProperty('--mouse-x', `${x}%`);
                card.style.setProperty('--mouse-y', `${y}%`);
            });
        });
    }

    // ===== 5. ANIMATION AU SCROLL =====
    function setupScrollAnimations() {
        const elements = document.querySelectorAll('.stat-card, .news-card, .quick-access-card, .directrice-message');
        
        const scrollObserver = new IntersectionObserver((entries) => {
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
            scrollObserver.observe(element);
        });
    }

    // ===== 6. GESTION DU MENU MOBILE =====
    function setupMobileMenu() {
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');

        if (navbarToggler && navbarCollapse) {
            navbarToggler.addEventListener('click', () => {
                navbarCollapse.classList.toggle('show');
                
                // Animation du bouton
                navbarToggler.classList.toggle('active');
            });

            // Fermer le menu au clic sur un lien
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navbarCollapse.classList.remove('show');
                    navbarToggler.classList.remove('active');
                });
            });
        }
    }

    // ===== 7. INITIALISATION AU CHARGEMENT =====
    document.addEventListener('DOMContentLoaded', () => {
        console.log('🚀 IFOAD - Site prêt avec les nouvelles couleurs !');
        
        setupGenderFilters();
        setupCardEffects();
        setupScrollAnimations();
        setupMobileMenu();
        
        // AOS (Animate On Scroll) si disponible
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
        
        // Animation d'entrée pour le header
        const header = document.querySelector('header');
        if (header) {
            header.classList.add('animate__animated', 'animate__fadeInDown');
        }
    });

    // ===== 8. GESTION DES ERREURS =====
    window.addEventListener('error', (e) => {
        console.error('❌ Erreur détectée:', e.message);
    });

})();