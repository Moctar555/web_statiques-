// ==================================================
// DOCUMENTATION.JS - PAGE DOCUMENTATION IFOAD
// Filtres, recherche, compteur, effets waouh
// ==================================================

(function () {
    'use strict';

    // ===== 1. ÉLÉMENTS DOM =====
    const searchInput = document.getElementById('searchInput');
    const levelFilter = document.getElementById('levelFilter');
    const teacherFilter = document.getElementById('teacherFilter');
    const docCount = document.getElementById('docCount');
    const documentsContainer = document.getElementById('documentsContainer');
    const noResults = document.getElementById('noResults');

    // Footer dates
    const currentYearSpan = document.getElementById('currentYear');
    const lastUpdateSpan = document.getElementById('lastUpdate');
    const academicYearSpan = document.getElementById('academicYear');

    // ===== 2. DONNÉES DES DOCUMENTS =====
    const documents = [
        {
            id: 1,
            title: "Algorithmique et Programmation",
            level: "L1",
            semester: "S1",
            teacher: "Pr Françoise OUEDRAOGO",
            description: "Cours complet d'algorithmique avec exercices corrigés. Introduction aux structures de données.",
            icon: "bi bi-code-slash",
            tags: ["Algorithmique", "Python", "Exercices"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 2,
            title: "Systèmes d'Information",
            level: "L2",
            semester: "S2",
            teacher: "Dr Urbain TRAORE",
            description: "Bases de données, modélisation Merise, UML. Études de cas et projets.",
            icon: "bi bi-database",
            tags: ["BDD", "UML", "Merise"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 3,
            title: "Réseaux et Télécoms",
            level: "L2",
            semester: "S1",
            teacher: "Mr Florent SOMDA",
            description: "Architecture réseau, protocoles TCP/IP, adressage, routage. TP Cisco Packet Tracer.",
            icon: "bi bi-hdd-network",
            tags: ["TCP/IP", "Cisco", "Routage"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 4,
            title: "Programmation Web",
            level: "L2",
            semester: "S2",
            teacher: "Dr Gouagnon KOUALA",
            description: "HTML5, CSS3, JavaScript, Bootstrap. Projets de sites web responsives.",
            icon: "bi bi-browser-chrome",
            tags: ["HTML", "CSS", "JS"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 5,
            title: "Sécurité des Systèmes",
            level: "L3",
            semester: "S1",
            teacher: "Dr Athur SAWADOGO",
            description: "Cryptographie, sécurité réseau, bonnes pratiques, audits.",
            icon: "bi bi-shield-lock",
            tags: ["Cryptographie", "Sécurité", "Audit"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 6,
            title: "Intelligence Artificielle",
            level: "M1",
            semester: "S1",
            teacher: "Dr KONANE",
            description: "Machine learning, deep learning, Python, TensorFlow. Projets pratiques.",
            icon: "bi bi-robot",
            tags: ["IA", "Machine Learning", "Python"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 7,
            title: "Big Data",
            level: "M2",
            semester: "S2",
            teacher: "Dr Innoussa MALGOUBRI",
            description: "Hadoop, Spark, NoSQL, data mining. Analyse de grandes masses de données.",
            icon: "bi bi-bar-chart",
            tags: ["Hadoop", "Spark", "NoSQL"],
            downloadUrl: "#",
            previewUrl: "#"
        },
        {
            id: 8,
            title: "Méthodologie de recherche",
            level: "M1",
            semester: "S2",
            teacher: "Pr Françoise OUEDRAOGO",
            description: "Méthodologie de mémoire, recherche bibliographique, rédaction scientifique.",
            icon: "bi bi-journal-check",
            tags: ["Mémoire", "Recherche", "Publication"],
            downloadUrl: "#",
            previewUrl: "#"
        }
    ];

    // ===== 3. DATES ET ANNÉES =====
    function updateDates() {
        const now = new Date();

        if (currentYearSpan) {
            currentYearSpan.textContent = now.getFullYear();
        }

        if (lastUpdateSpan) {
            const options = {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            };
            lastUpdateSpan.textContent = now.toLocaleDateString('fr-FR', options);
        }

        if (academicYearSpan) {
            const year = now.getFullYear();
            const month = now.getMonth();
            const startYear = month >= 8 ? year : year - 1;
            const endYear = startYear + 1;
            academicYearSpan.textContent = `${startYear}-${endYear}`;
        }
    }

    updateDates();

    // ===== 4. FONCTIONS DE RENDU =====
    function renderDocuments(docs) {
        if (!documentsContainer) return;

        if (docs.length === 0) {
            documentsContainer.innerHTML = '';
            if (noResults) {
                noResults.classList.remove('d-none');
            }
            if (docCount) {
                docCount.textContent = '0';
            }
            return;
        }

        if (noResults) {
            noResults.classList.add('d-none');
        }

        if (docCount) {
            docCount.textContent = docs.length;
        }

        let html = '';
        docs.forEach(doc => {
            html += `
                <div class="document-card" data-level="${doc.level}" data-teacher="${doc.teacher}">
                    <div class="document-icon">
                        <i class="${doc.icon}"></i>
                    </div>
                    <h3 class="document-title">${doc.title}</h3>
                    <div class="document-meta">
                        <i class="bi bi-mortarboard"></i> ${doc.level} · ${doc.semester}
                    </div>
                    <div class="document-teacher">
                        <i class="bi bi-person-badge"></i> ${doc.teacher}
                    </div>
                    <p class="document-description">${doc.description}</p>
                    <div class="document-badges">
                        ${doc.tags.map(tag => `<span class="badge bg-light text-dark">${tag}</span>`).join('')}
                    </div>
                    <div class="document-actions">
                        <a href="${doc.previewUrl}" class="btn btn-outline-primary">
                            <i class="bi bi-eye"></i> Aperçu
                        </a>
                        <a href="${doc.downloadUrl}" class="btn btn-primary">
                            <i class="bi bi-download"></i> Télécharger
                        </a>
                    </div>
                </div>
            `;
        });

        documentsContainer.innerHTML = html;

        // Animation des nouvelles cartes
        const newCards = document.querySelectorAll('.document-card');
        newCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50 * index);
        });
    }

    // ===== 5. FILTRES =====
    function filterDocuments() {
        const searchTerm = searchInput?.value.toLowerCase() || '';
        const level = levelFilter?.value || '';
        const teacher = teacherFilter?.value || '';

        const filtered = documents.filter(doc => {
            const matchesSearch = searchTerm === '' ||
                doc.title.toLowerCase().includes(searchTerm) ||
                doc.description.toLowerCase().includes(searchTerm) ||
                doc.teacher.toLowerCase().includes(searchTerm) ||
                doc.tags.some(tag => tag.toLowerCase().includes(searchTerm));

            const matchesLevel = level === '' || doc.level === level;
            const matchesTeacher = teacher === '' || doc.teacher === teacher;

            return matchesSearch && matchesLevel && matchesTeacher;
        });

        renderDocuments(filtered);

        // Confettis si des résultats sont trouvés
        if (filtered.length > 0 && typeof confetti !== 'undefined') {
            confetti({
                particleCount: 30,
                spread: 50,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57', '#FFD700']
            });
        }
    }

    // ===== 6. RÉINITIALISATION =====
    window.resetFilters = function () {
        if (searchInput) searchInput.value = '';
        if (levelFilter) levelFilter.value = '';
        if (teacherFilter) teacherFilter.value = '';
        filterDocuments();

        // Confettis de reset
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#FFD700']
            });
        }
    };

    // ===== 7. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'documentation.html';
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
        console.log('✅ Page Documentation IFOAD - Version Premium');

        setActiveMenuItem();

        // Rendu initial
        renderDocuments(documents);

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }
    });

    // ===== 9. EVENT LISTENERS =====
    if (searchInput) {
        searchInput.addEventListener('input', filterDocuments);
    }

    if (levelFilter) {
        levelFilter.addEventListener('change', filterDocuments);
    }

    if (teacherFilter) {
        teacherFilter.addEventListener('change', filterDocuments);
    }

    // ===== 10. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.document-card, .page-header, .card');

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