// ==================================================
// TRAITEMENT.JS - PAGE OUTILS MATHÉMATIQUES IFOAD
// Calculs, historique, export CSV, effets waouh
// ==================================================

(function () {
    'use strict';

    // ===== 1. VARIABLES GLOBALES =====
    const STORAGE_KEY = 'traitement_history_v2';
    let history = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    // ===== 2. ÉLÉMENTS DOM =====
    const functionSelect = document.getElementById('functionSelect');
    const inputsContainer = document.getElementById('inputsContainer');
    const funcForm = document.getElementById('funcForm');
    const errorMsg = document.getElementById('errorMsg');
    const resultBox = document.getElementById('resultBox');
    const historyList = document.getElementById('historyList');
    const clearBtn = document.getElementById('clearBtn');
    const exportBtn = document.getElementById('exportHistory');
    const clearHistoryBtn = document.getElementById('clearHistory');
    const dateElement = document.getElementById('date');

    // ===== 3. DATE EN DIRECT =====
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

    // ===== 4. CONFIGURATION DES FONCTIONS =====
    const functionConfig = {
        binary: {
            name: 'Conversion en binaire',
            inputs: [{ type: 'number', label: 'Nombre décimal', required: true }],
            validate: (vals) => !isNaN(vals[0]) && vals[0] >= 0,
            compute: (vals) => Number(vals[0]).toString(2)
        },
        factorial: {
            name: 'Factorielle',
            inputs: [{ type: 'number', label: 'Nombre entier n', required: true, step: 1, min: 0 }],
            validate: (vals) => Number.isInteger(Number(vals[0])) && vals[0] >= 0 && vals[0] <= 170,
            compute: (vals) => {
                let n = parseInt(vals[0]);
                if (n === 0 || n === 1) return 1;
                let result = 1;
                for (let i = 2; i <= n; i++) result *= i;
                return result;
            }
        },
        log: {
            name: 'Logarithme avec base',
            inputs: [
                { type: 'number', label: 'Valeur x > 0', required: true, min: 0.001 },
                { type: 'number', label: 'Base (défaut: e = 2.718)', required: false, default: Math.E }
            ],
            validate: (vals) => vals[0] > 0 && (!vals[1] || vals[1] > 0),
            compute: (vals) => {
                let x = parseFloat(vals[0]);
                let base = vals[1] ? parseFloat(vals[1]) : Math.E;
                return Math.log(x) / Math.log(base);
            }
        },
        power: {
            name: 'Puissance',
            inputs: [
                { type: 'number', label: 'Base', required: true },
                { type: 'number', label: 'Exposant', required: true }
            ],
            validate: (vals) => !isNaN(vals[0]) && !isNaN(vals[1]),
            compute: (vals) => Math.pow(parseFloat(vals[0]), parseFloat(vals[1]))
        },
        sqrt: {
            name: 'Racine carrée',
            inputs: [{ type: 'number', label: 'Nombre (≥ 0)', required: true, min: 0 }],
            validate: (vals) => vals[0] >= 0,
            compute: (vals) => Math.sqrt(parseFloat(vals[0]))
        },
        max: {
            name: 'Maximum',
            inputs: [{ type: 'text', label: 'Nombres séparés par des virgules', required: true }],
            validate: (vals) => {
                try {
                    let nums = vals[0].split(',').map(Number);
                    return nums.every(n => !isNaN(n)) && nums.length > 0;
                } catch {
                    return false;
                }
            },
            compute: (vals) => {
                let nums = vals[0].split(',').map(Number);
                return Math.max(...nums);
            }
        },
        min: {
            name: 'Minimum',
            inputs: [{ type: 'text', label: 'Nombres séparés par des virgules', required: true }],
            validate: (vals) => {
                try {
                    let nums = vals[0].split(',').map(Number);
                    return nums.every(n => !isNaN(n)) && nums.length > 0;
                } catch {
                    return false;
                }
            },
            compute: (vals) => {
                let nums = vals[0].split(',').map(Number);
                return Math.min(...nums);
            }
        },
        mean: {
            name: 'Moyenne',
            inputs: [{ type: 'text', label: 'Nombres séparés par des virgules', required: true }],
            validate: (vals) => {
                try {
                    let nums = vals[0].split(',').map(Number);
                    return nums.every(n => !isNaN(n)) && nums.length > 0;
                } catch {
                    return false;
                }
            },
            compute: (vals) => {
                let nums = vals[0].split(',').map(Number);
                let sum = nums.reduce((a, b) => a + b, 0);
                return sum / nums.length;
            }
        },
        exp: {
            name: 'Exponentielle e^x',
            inputs: [{ type: 'number', label: 'Valeur x', required: true }],
            validate: (vals) => !isNaN(vals[0]),
            compute: (vals) => Math.exp(parseFloat(vals[0]))
        }
    };

    // ===== 5. FONCTIONS DE GESTION DES INPUTS =====
    function renderInputs() {
        const func = functionSelect.value;
        const config = functionConfig[func];
        if (!config) return;

        let html = '';
        config.inputs.forEach((input, index) => {
            html += `
                <div class="mb-3">
                    <label for="input${index}" class="form-label">${input.label}</label>
                    <input type="${input.type}" class="form-control" id="input${index}" 
                           ${input.required ? 'required' : ''} 
                           ${input.step ? `step="${input.step}"` : ''}
                           ${input.min ? `min="${input.min}"` : ''}
                           ${input.default ? `value="${input.default}"` : ''}
                           placeholder="${input.label}">
                </div>
            `;
        });
        inputsContainer.innerHTML = html;

        // Animation des nouveaux inputs
        document.querySelectorAll('#inputsContainer .form-control').forEach((input, index) => {
            input.style.opacity = '0';
            input.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                input.style.transition = 'all 0.5s ease';
                input.style.opacity = '1';
                input.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }

    // ===== 6. FONCTIONS DE CALCUL =====
    function calculate() {
        const func = functionSelect.value;
        const config = functionConfig[func];
        if (!config) return;

        const inputs = [];
        for (let i = 0; i < config.inputs.length; i++) {
            const input = document.getElementById(`input${i}`);
            if (input) {
                inputs.push(input.value);
            }
        }

        // Validation
        if (!config.validate(inputs)) {
            errorMsg.textContent = 'Paramètres invalides. Vérifiez les valeurs saisies.';
            errorMsg.style.display = 'block';

            // Shake animation
            errorMsg.classList.add('shake');
            setTimeout(() => errorMsg.classList.remove('shake'), 500);

            // Confetti d'erreur (optionnel)
            if (typeof confetti !== 'undefined') {
                confetti({
                    particleCount: 20,
                    spread: 30,
                    origin: { y: 0.6 },
                    colors: ['#dc3545']
                });
            }
            return;
        }

        errorMsg.style.display = 'none';

        try {
            // Calcul
            const result = config.compute(inputs);

            // Formatage du résultat
            const formattedResult = typeof result === 'number'
                ? (Number.isInteger(result) ? result : result.toFixed(6))
                : result;

            // Affichage avec animation
            resultBox.style.opacity = '0';
            resultBox.style.transform = 'scale(0.9)';
            setTimeout(() => {
                resultBox.textContent = formattedResult;
                resultBox.style.transition = 'all 0.5s ease';
                resultBox.style.opacity = '1';
                resultBox.style.transform = 'scale(1)';
            }, 200);

            // Ajout à l'historique
            const historyEntry = {
                fn: func,
                fnLabel: config.name,
                inputs: inputs.join(', '),
                result: formattedResult,
                timestamp: new Date().toLocaleString('fr-FR')
            };

            history.unshift(historyEntry);
            if (history.length > 50) history.pop(); // Garder seulement 50 entrées

            saveHistory();
            renderHistory();

            // Confettis de succès
            if (typeof confetti !== 'undefined') {
                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { y: 0.6 },
                    colors: ['#FFD700', '#2E8B57', '#0B2F4D']
                });
            }

        } catch (err) {
            errorMsg.textContent = 'Erreur de calcul : ' + err.message;
            errorMsg.style.display = 'block';
        }
    }

    // ===== 7. GESTION DE L'HISTORIQUE =====
    function saveHistory() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        } catch (e) {
            console.error('Erreur de sauvegarde:', e);
        }
    }

    function renderHistory() {
        if (!historyList) return;

        historyList.innerHTML = '';

        if (history.length === 0) {
            historyList.innerHTML = '<div class="text-muted text-center p-3">Aucun calcul dans l\'historique.</div>';
            return;
        }

        history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'list-group-item';
            historyItem.innerHTML = `
                <div class="d-flex justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <div class="fw-semibold">${item.fnLabel}</div>
                        <div class="small text-muted">
                            <i class="bi bi-pencil me-1"></i>Entrées: ${item.inputs}
                        </div>
                        <div class="small text-muted">
                            <i class="bi bi-clock me-1"></i>${item.timestamp}
                        </div>
                        <div class="fw-bold text-primary mt-2">
                            <i class="bi bi-calculator me-1"></i>Résultat: ${item.result}
                        </div>
                    </div>
                    <button class="btn btn-sm btn-outline-danger delete-history" data-index="${index}">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `;
            historyList.appendChild(historyItem);
        });

        // Ajouter événements de suppression
        document.querySelectorAll('.delete-history').forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const index = parseInt(this.dataset.index);
                deleteHistoryItem(index);
            });
        });
    }

    function deleteHistoryItem(index) {
        history.splice(index, 1);
        saveHistory();
        renderHistory();

        // Animation de confirmation
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 20,
                spread: 30,
                origin: { y: 0.6 },
                colors: ['#dc3545']
            });
        }
    }

    function clearAllHistory() {
        if (history.length > 0 && confirm('Voulez-vous vraiment vider tout l\'historique ?')) {
            history = [];
            saveHistory();
            renderHistory();

            // Confettis de confirmation
            if (typeof confetti !== 'undefined') {
                confetti({
                    particleCount: 50,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#FFD700', '#2E8B57']
                });
            }
        }
    }

    // ===== 8. EXPORT CSV =====
    function exportToCSV() {
        if (history.length === 0) {
            alert('Aucun historique à exporter');
            return;
        }

        const headers = ['Fonction', 'Paramètres', 'Résultat', 'Date'];
        const csvRows = [];

        csvRows.push(headers.join(';'));

        history.forEach(item => {
            const row = [
                `"${item.fnLabel}"`,
                `"${item.inputs}"`,
                `"${item.result}"`,
                `"${item.timestamp}"`
            ];
            csvRows.push(row.join(';'));
        });

        const csvContent = csvRows.join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `historique_calculs_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.display = 'none';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Animation de succès
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 50,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#0B2F4D', '#2E8B57']
            });
        }
    }

    // ===== 9. RÉINITIALISATION =====
    function resetForm() {
        funcForm.reset();
        errorMsg.style.display = 'none';
        resultBox.innerHTML = 'Aucun calcul pour l\'instant.';
        renderInputs();

        // Animation
        resultBox.style.opacity = '0';
        setTimeout(() => {
            resultBox.style.transition = 'opacity 0.5s ease';
            resultBox.style.opacity = '1';
        }, 200);
    }

    // ===== 10. MENU ACTIF =====
    function setActiveMenuItem() {
        const currentPage = 'traitement.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(currentPage)) {
                link.classList.add('active');
                link.classList.add('fw-bold');
            }
        });
    }

    // ===== 11. INITIALISATION =====
    document.addEventListener('DOMContentLoaded', function () {
        console.log('✅ Page Traitement IFOAD - Version Premium');

        setActiveMenuItem();
        renderInputs();
        renderHistory();

        // Ajouter le script de confettis si nécessaire
        if (typeof confetti === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
            document.head.appendChild(script);
        }
    });

    // ===== 12. EVENT LISTENERS =====
    if (functionSelect) {
        functionSelect.addEventListener('change', renderInputs);
    }

    if (funcForm) {
        funcForm.addEventListener('submit', function (e) {
            e.preventDefault();
            calculate();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', resetForm);
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', exportToCSV);
    }

    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', clearAllHistory);
    }

    // ===== 13. OBSERVER POUR ANIMATIONS =====
    function setupScrollAnimation() {
        const elements = document.querySelectorAll('.card, .list-group-item');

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