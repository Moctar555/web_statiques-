// ==================================================
// CONTACT.JS - PAGE CONTACT IFOAD
// Animations et effets "WAOUH"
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

        // Année pour le footer
        const yearElement = document.getElementById('yearFooter');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    updateDate();
    setInterval(updateDate, 60000); // Mise à jour toutes les minutes

    // ===== 2. GESTION DU FORMULAIRE DE CONTACT =====
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Récupérer les données du formulaire
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            // Validation simple
            if (!data.name || !data.email || !data.subject || !data.message) {
                showFormMessage('Veuillez remplir tous les champs', 'error');
                return;
            }

            if (!isValidEmail(data.email)) {
                showFormMessage('Veuillez entrer une adresse email valide', 'error');
                return;
            }

            // Simuler l'envoi (remplacer par un vrai fetch vers contact.php)
            showFormMessage('Envoi en cours...', 'info');

            // Simulation d'envoi (à remplacer par votre vrai code PHP)
            setTimeout(() => {
                // Succès simulé
                showFormMessage('✅ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
                contactForm.reset();

                // Confettis pour célébrer
                if (typeof confetti !== 'undefined') {
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#FFD700', '#2E8B57', '#0B2F4D']
                    });
                }
            }, 1500);

            /* Version réelle avec PHP :
            fetch('contact.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showFormMessage('✅ Message envoyé avec succès !', 'success');
                    contactForm.reset();
                } else {
                    showFormMessage('❌ Erreur : ' + data.message, 'error');
                }
            })
            .catch(error => {
                showFormMessage('❌ Erreur de connexion', 'error');
            });
            */
        });
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showFormMessage(message, type) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = 'mt-3 ' + type;
            formMessage.style.display = 'block';

            // Auto-cacher après 5 secondes pour les messages de succès
            if (type === 'success') {
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        }
    }

    // ===== 3. ANIMATION DES CHAMPS DU FORMULAIRE =====
    const formInputs = document.querySelectorAll('.form-control');

    formInputs.forEach(input => {
        // Effet de focus
        input.addEventListener('focus', function () {
            this.parentElement?.classList.add('focused');
        });

        input.addEventListener('blur', function () {
            this.parentElement?.classList.remove('focused');
        });

        // Effet de validation visuelle
        input.addEventListener('input', function () {
            if (this.value.length > 0) {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });

    // ===== 4. ANIMATION SUR LA CARTE =====
    const mapFrame = document.querySelector('.contact-map iframe');
    if (mapFrame) {
        mapFrame.addEventListener('load', function () {
            this.style.opacity = '0';
            setTimeout(() => {
                this.style.transition = 'opacity 1s ease';
                this.style.opacity = '1';
            }, 100);
        });
    }

    // ===== 5. COMPTEUR DE CARACTÈRES POUR LE MESSAGE =====
    const messageField = document.querySelector('textarea[name="message"]');
    if (messageField) {
        const counter = document.createElement('div');
        counter.className = 'char-counter text-muted small mt-1';
        counter.style.textAlign = 'right';
        messageField.parentNode?.insertBefore(counter, messageField.nextSibling);

        function updateCounter() {
            const length = messageField.value.length;
            counter.textContent = `${length} / 1000 caractères`;

            if (length > 900) {
                counter.style.color = '#dc3545';
            } else if (length > 700) {
                counter.style.color = '#ffc107';
            } else {
                counter.style.color = '#6c757d';
            }
        }

        messageField.addEventListener('input', updateCounter);
        updateCounter();

        // Limiter à 1000 caractères
        messageField.maxLength = 1000;
    }

    // ===== 6. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'contact.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
                link.classList.add('fw-bold');
            }
        });
    }

    // ===== 7. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.contact-card, .contact-title, .contact-subtitle');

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

    // ===== 8. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Contact IFOAD - Version Premium');

        updateDate();
        setActiveMenuItem();
        setupScrollAnimation();

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }
    });

})();