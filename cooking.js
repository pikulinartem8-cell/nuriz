// Симулятор готовки Наурыз-коже с улучшенной графикой
class CookingGame {
    constructor() {
        this.ingredients = [];
        this.cart = [];
        this.recipe = [
            { id: 'meat', name: 'Мясо', icon: '🥩', color: '#ef4444' },
            { id: 'milk', name: 'Молоко/Айран', icon: '🥛', color: '#f1f5f9' },
            { id: 'grain', name: 'Зерно/Крупы', icon: '🌾', color: '#f59e0b' },
            { id: 'salt', name: 'Соль', icon: '🧂', color: '#e2e8f0' },
            { id: 'water', name: 'Вода/Бульон', icon: '💧', color: '#06b6d4' },
            { id: 'herbs', name: 'Зелень', icon: '🌿', color: '#10b981' },
            { id: 'baursak', name: 'Бауырсаки', icon: '🥐', color: '#fbbf24' }
        ];
        this.money = 150;
        this.timeLeft = 180;
        this.cookingProgress = 0;
        this.cookingStep = 0;
        this.minigameResult = 0;
        this.gameOver = false;
        this.potContents = [];
        this.stars = 0;
    }

    start() {
        this.showShop();
        this.startTimer();
    }

    startTimer() {
        const timerInterval = setInterval(() => {
            if (this.gameOver) { clearInterval(timerInterval); return; }
            this.timeLeft--;
            const timerEl = document.getElementById('cooking-time');
            if (timerEl) timerEl.textContent = this.timeLeft;
            if (this.timeLeft <= 0) { clearInterval(timerInterval); this.finishCooking(); }
        }, 1000);
    }

    // SVG графика для ингредиентов
    getIngredientSVG(id) {
        const svgs = {
            meat: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="40" ry="30" fill="#ef4444"/><ellipse cx="35" cy="45" rx="15" ry="10" fill="#fecaca"/><path d="M30 40 Q40 35 50 40" stroke="#fecaca" stroke-width="3" fill="none"/></svg>`,
            milk: `<svg viewBox="0 0 100 100"><path d="M25 30 L30 85 L70 85 L75 30 Q75 20 50 20 Q25 20 25 30" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="3"/><ellipse cx="50" cy="30" rx="20" ry="8" fill="#ffffff"/></svg>`,
            grain: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="35" ry="25" fill="#f59e0b"/><path d="M30 50 L70 50 M35 40 L65 40 M35 60 L65 60" stroke="#d97706" stroke-width="2"/></svg>`,
            salt: `<svg viewBox="0 0 100 100"><rect x="30" y="35" width="40" height="35" rx="5" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="3"/><circle cx="40" cy="45" r="3" fill="#94a3b8"/><circle cx="60" cy="45" r="3" fill="#94a3b8"/><circle cx="50" cy="60" r="3" fill="#94a3b8"/></svg>`,
            water: `<svg viewBox="0 0 100 100"><path d="M50 15 Q70 40 70 60 Q70 85 50 85 Q30 85 30 60 Q30 40 50 15" fill="#06b6d4" opacity="0.8"/><path d="M45 25 Q55 40 55 55 Q55 75 45 75 Q35 75 35 55 Q35 40 45 25" fill="#67e8f9" opacity="0.6"/></svg>`,
            herbs: `<svg viewBox="0 0 100 100"><path d="M50 90 L50 50" stroke="#22c55e" stroke-width="4"/><ellipse cx="35" cy="40" rx="20" ry="12" fill="#10b981"/><ellipse cx="65" cy="35" rx="20" ry="12" fill="#10b981"/><ellipse cx="50" cy="25" rx="18" ry="10" fill="#34d399"/></svg>`,
            baursak: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="35" ry="25" fill="#fbbf24"/><ellipse cx="35" cy="45" rx="8" ry="5" fill="#fcd34d"/><ellipse cx="60" cy="45" rx="8" ry="5" fill="#fcd34d"/><ellipse cx="45" cy="60" rx="8" ry="5" fill="#fcd34d"/></svg>`
        };
        return svgs[id] || '';
    }

    showShop() {
        const container = document.getElementById('cooking-container');
        this.cart = [];
        
        container.innerHTML = `
            <div class="shop-game">
                <div class="shop-header" style="margin-bottom:25px;">
                    <div class="money-display">💰 <span id="money-value">${this.money}</span> ₸</div>
                    <div class="cart-display">🛒 <span id="cart-count">0</span>/7</div>
                </div>
                <div class="shop-instruction">
                    <span class="instruction-icon">🏪</span>
                    <p>Купите ингредиенты для <strong>Наурыз-коже</strong></p>
                    <p style="font-size:14px;color:#64748b;margin-top:8px;">Нужно минимум 3 ингредиента</p>
                </div>
                <div class="shop-items">
                    ${this.recipe.map(item => `
                        <div class="shop-item" data-id="${item.id}" data-cost="${this.getItemCost(item)}" style="--item-color: ${item.color}">
                            <div class="item-svg" style="width:70px;height:70px;">${this.getIngredientSVG(item.id)}</div>
                            <span class="item-name">${item.name}</span>
                            <span class="item-cost">${this.getItemCost(item)} ₸</span>
                            <button class="buy-btn">Купить</button>
                        </div>
                    `).join('')}
                </div>
                <div class="shop-actions">
                    <button id="finish-shop-btn" class="btn-primary">
                        <span>Начать готовку!</span>
                        <span>👨‍🍳</span>
                    </button>
                </div>
            </div>
        `;
        
        this.setupShopListeners();
    }

    getItemCost(item) {
        const costs = { meat: 20, milk: 10, grain: 8, salt: 5, water: 3, herbs: 12, baursak: 15 };
        return costs[item.id];
    }

    setupShopListeners() {
        const self = this;
        document.querySelectorAll('.shop-item').forEach(item => {
            item.addEventListener('click', function() {
                const id = this.dataset.id;
                const cost = parseInt(this.dataset.cost);
                const buyBtn = this.querySelector('.buy-btn');
                if (buyBtn.disabled) return;
                if (self.money < cost) {
                    this.style.animation = 'wrongShake 0.5s ease';
                    setTimeout(() => this.style.animation = '', 500);
                    return;
                }
                self.money -= cost;
                self.cart.push({ id, ...self.recipe.find(r => r.id === id) });
                document.getElementById('money-value').textContent = self.money;
                document.getElementById('cart-count').textContent = self.cart.length;
                buyBtn.disabled = true;
                buyBtn.textContent = '✓';
                this.classList.add('purchased');
                if (self.cart.length === self.recipe.length) {
                    document.getElementById('finish-shop-btn').classList.add('ready');
                }
            });
        });
        document.getElementById('finish-shop-btn').addEventListener('click', () => {
            if (this.cart.length < 3) { alert('Нужно купить минимум 3 ингредиента!'); return; }
            this.startCooking();
        });
    }

    startCooking() {
        const container = document.getElementById('cooking-container');
        this.cookingProgress = 0;
        this.cookingStep = 0;

        container.innerHTML = `
            <div class="cooking-game">
                <div class="cooking-progress">
                    <div class="progress-bar">
                        <div id="cooking-fill" class="cooking-fill" style="width: 0%"></div>
                    </div>
                    <span id="cooking-percent">0%</span>
                </div>
                <div class="cooking-visual">
                    <div class="pot-container">
                        <div class="pot" id="pot">
                            <div class="pot-handle-left"></div>
                            <div class="pot-handle-right"></div>
                            <div class="pot-contents" id="pot-contents"></div>
                            <div class="steam" id="steam">💨</div>
                        </div>
                        <div class="stove" id="stove">
                            <div class="flame" id="flame">🔥</div>
                        </div>
                    </div>
                </div>
                <div class="cooking-steps">
                    <div id="current-step" class="step-display"></div>
                </div>
                <div id="cooking-minigame" class="cooking-minigame"></div>
            </div>
        `;

        this.updatePotVisual();
        this.nextCookingStep();
    }

    updatePotVisual() {
        const contents = document.getElementById('pot-contents');
        if (!contents) return;
        contents.innerHTML = this.cart.map(item => `
            <span class="pot-ingredient" style="--ing-color: ${item.color}">${this.getIngredientSVG(item.id)}</span>
        `).join('');
    }

    nextCookingStep() {
        const steps = [
            { name: 'Нарезка мяса', icon: '🔪', minigame: 'clicker', target: 25, description: 'Быстро кликайте, чтобы нарезать мясо!' },
            { name: 'Замешивание теста', icon: '🥟', minigame: 'hold', target: 50, description: 'Остановите маркер в зелёной зоне!' },
            { name: 'Добавление мяса в котёл', icon: '🥩', minigame: 'timing', target: 5, description: 'Нажимайте, когда стрелка в центре!' },
            { name: 'Варка на огне', icon: '🔥', minigame: 'temperature', target: 40, description: 'Поддерживайте температуру в зелёной зоне!' },
            { name: 'Добавление крупы', icon: '🌾', minigame: 'timing', target: 3, description: 'Правильно отмерь крупу!' },
            { name: 'Замешивание с молоком', icon: '🥛', minigame: 'clicker', target: 20, description: 'Быстро перемешивай!' },
            { name: 'Добавление специй', icon: '🧂', minigame: 'hold', target: 40, description: 'Поймай идеальный момент!' },
            { name: 'Финальная варка', icon: '🍲', minigame: 'temperature', target: 35, description: 'Не дай сбежать!' },
            { name: 'Украшение блюда', icon: '🍽️', minigame: 'decoration', target: 5, description: 'Красиво укрась блюдо!' }
        ];

        if (this.cookingStep >= steps.length) { this.finishCooking(); return; }

        const step = steps[this.cookingStep];
        document.getElementById('current-step').innerHTML = `
            <div class="step-info">
                <span class="step-icon">${step.icon}</span>
                <span class="step-name">${step.name}</span>
            </div>
            <p class="step-desc">${step.description}</p>
        `;
        this.startCookingMinigame(step);
    }

    startCookingMinigame(step) {
        const container = document.getElementById('cooking-minigame');
        switch(step.minigame) {
            case 'clicker': this.clickerMinigame(container, step); break;
            case 'hold': this.holdMinigame(container, step); break;
            case 'timing': this.timingMinigame(container, step); break;
            case 'temperature': this.temperatureMinigame(container, step); break;
            case 'decoration': this.decorationMinigame(container, step); break;
        }
    }

    clickerMinigame(container, step) {
        let clicks = 0;
        container.innerHTML = `
            <div class="clicker-game">
                <button id="click-btn" class="click-btn">🔪</button>
                <div class="clicker-progress">
                    <div class="clicker-bar"><div id="clicker-fill" class="clicker-fill" style="width: 0%"></div></div>
                    <span>${clicks}/${step.target}</span>
                </div>
            </div>
        `;
        document.getElementById('click-btn').addEventListener('click', () => {
            clicks++;
            document.getElementById('clicker-fill').style.width = `${(clicks / step.target) * 100}%`;
            container.querySelector('.clicker-progress span').textContent = `${clicks}/${step.target}`;
            const pot = document.getElementById('pot');
            if (pot) { pot.style.animation = 'potShake 0.1s ease'; setTimeout(() => pot.style.animation = '', 100); }
            if (clicks >= step.target) {
                this.cookingProgress += 20; this.updateCookingProgress(); this.cookingStep++;
                setTimeout(() => this.nextCookingStep(), 500);
            }
        });
    }

    holdMinigame(container, step) {
        let position = 0, direction = 2;
        container.innerHTML = `
            <div class="hold-game">
                <div class="hold-zone">
                    <div id="hold-marker" class="hold-marker"></div>
                    <div class="hold-target"></div>
                </div>
                <button id="hold-btn" class="hold-btn">СТОП!</button>
            </div>
        `;
        const marker = document.getElementById('hold-marker');
        const animation = setInterval(() => { position += direction; if (position >= 100 || position <= 0) direction *= -1; marker.style.left = `${position}%`; }, 20);
        document.getElementById('hold-btn').addEventListener('click', () => {
            clearInterval(animation);
            if (position >= 40 && position <= 60) { marker.classList.add('success'); this.cookingProgress += 20; const steam = document.getElementById('steam'); if (steam) steam.classList.add('visible'); }
            else { marker.classList.add('fail'); this.cookingProgress += 10; }
            this.updateCookingProgress(); this.cookingStep++;
            setTimeout(() => this.nextCookingStep(), 1000);
        });
    }

    timingMinigame(container, step) {
        let successes = 0;
        container.innerHTML = `
            <div class="timing-game">
                <div class="timing-circle">
                    <div id="timing-arrow" class="timing-arrow"></div>
                    <div class="timing-target"></div>
                </div>
                <button id="timing-btn" class="timing-btn">В центр!</button>
                <div class="timing-count">${successes}/${step.target}</div>
            </div>
        `;
        let rotation = 0;
        const arrow = document.getElementById('timing-arrow');
        const animate = () => { rotation += 5; arrow.style.transform = `rotate(${rotation}deg)`; if (successes < step.target) requestAnimationFrame(animate); };
        animate();
        document.getElementById('timing-btn').addEventListener('click', () => {
            const normalizedRotation = rotation % 360;
            const inTarget = (normalizedRotation >= 350 || normalizedRotation <= 10) || (normalizedRotation >= 170 && normalizedRotation <= 190);
            if (inTarget) {
                successes++; container.querySelector('.timing-count').textContent = `${successes}/${step.target}`;
                this.potContents.push('✨'); this.updatePotVisual();
                if (successes >= step.target) { this.cookingProgress += 20; this.updateCookingProgress(); this.cookingStep++; setTimeout(() => this.nextCookingStep(), 500); }
            }
        });
    }

    temperatureMinigame(container, step) {
        let temperature = 50, timeLeft = step.target;
        container.innerHTML = `
            <div class="temp-game">
                <div class="thermometer">
                    <div id="temp-fill" class="temp-fill" style="height: 50%"></div>
                    <div class="temp-markers"><div class="temp-optimal"></div></div>
                </div>
                <div class="temp-controls">
                    <button id="temp-down" class="temp-btn">❄️</button>
                    <button id="temp-up" class="temp-btn">🔥</button>
                </div>
                <div class="temp-display">${temperature}°C</div>
                <div class="temp-timer">⏱️ ${timeLeft}с</div>
            </div>
        `;
        const tempDisplay = container.querySelector('.temp-display');
        const timerDisplay = container.querySelector('.temp-timer');
        const interval = setInterval(() => {
            temperature += (Math.random() - 0.5) * 10;
            temperature = Math.max(0, Math.min(100, temperature));
            document.getElementById('temp-fill').style.height = `${temperature}%`;
            tempDisplay.textContent = `${Math.round(temperature)}°C`;
            const flame = document.getElementById('flame');
            if (flame) {
                if (temperature >= 40 && temperature <= 60) { flame.style.animation = 'flameDance 0.5s infinite'; container.querySelector('.thermometer').classList.add('optimal'); }
                else { flame.style.animation = ''; container.querySelector('.thermometer').classList.remove('optimal'); }
            }
        }, 100);
        const timerInterval = setInterval(() => {
            timeLeft--; timerDisplay.textContent = `⏱️ ${timeLeft}с`;
            if (timeLeft <= 0) { clearInterval(interval); clearInterval(timerInterval); this.cookingProgress += 20; this.updateCookingProgress(); this.cookingStep++; setTimeout(() => this.nextCookingStep(), 500); }
        }, 1000);
        document.getElementById('temp-up').addEventListener('click', () => { temperature = Math.min(100, temperature + 15); });
        document.getElementById('temp-down').addEventListener('click', () => { temperature = Math.max(0, temperature - 15); });
    }

    decorationMinigame(container, step) {
        let placed = 0;
        const decorations = ['🌿', '🥬', '🍋', '🌶️', '🧅'];
        container.innerHTML = `
            <div class="decoration-game">
                <div class="plate" id="plate">
                    <div class="koje-base">🍲</div>
                </div>
                <div class="decorations-palette">
                    ${decorations.map(d => `<span class="decoration-item" data-deco="${d}">${d}</span>`).join('')}
                </div>
                <div class="deco-count">${placed}/${step.target}</div>
            </div>
        `;
        let selectedDeco = null;
        container.querySelectorAll('.decoration-item').forEach(item => {
            item.addEventListener('click', () => {
                selectedDeco = item.dataset.deco;
                container.querySelectorAll('.decoration-item').forEach(i => i.classList.remove('selected'));
                item.classList.add('selected');
            });
        });
        document.getElementById('plate').addEventListener('click', (e) => {
            if (!selectedDeco || placed >= step.target) return;
            const deco = document.createElement('span');
            deco.textContent = selectedDeco;
            deco.className = 'plate-decoration';
            deco.style.left = `${e.offsetX - 15}px`;
            deco.style.top = `${e.offsetY - 15}px`;
            document.getElementById('plate').appendChild(deco);
            placed++;
            container.querySelector('.deco-count').textContent = `${placed}/${step.target}`;
            if (placed >= step.target) { this.cookingProgress += 20; this.updateCookingProgress(); this.cookingStep++; setTimeout(() => this.nextCookingStep(), 500); }
        });
    }

    updateCookingProgress() {
        document.getElementById('cooking-fill').style.width = `${this.cookingProgress}%`;
        document.getElementById('cooking-percent').textContent = `${this.cookingProgress}%`;
    }

    finishCooking() {
        this.gameOver = true;
        const container = document.getElementById('cooking-container');
        const ingredientsBonus = this.cart.length * 10;
        const cookingBonus = this.cookingProgress;
        const timeBonus = Math.max(0, this.timeLeft * 2);
        this.minigameResult = ingredientsBonus + cookingBonus + timeBonus;
        const allIngredients = this.cart.length >= 5;
        const goodCooking = this.cookingProgress >= 80;
        const enoughTime = this.timeLeft >= 30;
        this.stars = (allIngredients ? 1 : 0) + (goodCooking ? 1 : 0) + (enoughTime ? 1 : 0);

        container.innerHTML = `
            <div class="cooking-result">
                <div class="result-dish">🍲</div>
                <h3>Наурыз-коже готово!</h3>
                <div class="stars-display" style="font-size:60px;margin:20px 0;">${'⭐'.repeat(this.stars)}${'⚫'.repeat(3 - this.stars)}</div>
                <div class="result-visual">
                    <div class="finished-koje">
                        <span class="koje-bowl">🥣</span>
                        ${this.cart.map(item => `<span class="koje-ingredient">${this.getIngredientSVG(item.id)}</span>`).join('')}
                    </div>
                </div>
                <div class="result-stats">
                    <div class="result-stat"><span>Ингредиенты:</span><span>+${ingredientsBonus}</span></div>
                    <div class="result-stat"><span>Готовка:</span><span>+${cookingBonus}</span></div>
                    <div class="result-stat"><span>Время:</span><span>+${timeBonus}</span></div>
                    <div class="result-total"><span>Итого:</span><span>${this.minigameResult} очков</span></div>
                </div>
                <div class="result-actions">
                    <a href="index.html" class="btn-primary"><span>Вернуться в викторину</span><span>🎮</span></a>
                    <button onclick="location.reload()" class="btn-secondary"><span>Играть снова</span><span>🔄</span></button>
                </div>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => { const game = new CookingGame(); game.start(); });
