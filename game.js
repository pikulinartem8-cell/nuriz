// Звуковые эффекты
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'correct') {
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.4);
        } else if (type === 'wrong') {
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } else if (type === 'blitz') {
            oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(1174.66, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(1480, audioContext.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.4);
        } else if (type === 'win') {
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.2, audioContext.currentTime + i * 0.15);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.15 + 0.3);
                osc.start(audioContext.currentTime + i * 0.15);
                osc.stop(audioContext.currentTime + i * 0.15 + 0.3);
            });
        } else if (type === 'achievement') {
            oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(1318.51, audioContext.currentTime + 0.1);
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        }
    } catch(e) {
        console.log('Audio error:', e);
    }
}

// Состояние игры
let gameState = {
    mode: 'classic',
    players: [],
    currentPlayer: 0,
    currentQuestion: 0,
    timer: 15,
    timerInterval: null,
    combo: 0,
    maxCombo: 0,
    fiftyFiftyUsed: false,
    extraTimeUsed: false,
    doublePointsUsed: false,
    blitzMode: false,
    questions: [],
    achievements: [],
    unlockedAchievements: [],
    wrongAnswers: 0,
    miniGameCounter: 0,
    tempPhotos: {},
    isProcessingAnswer: false, // Блокировка спама кликов
    usedMiniGames: [] // Для предотвращения повторов
};

const playerColors = ['#3b82f6', '#ef4444', '#8b5cf6', '#f59e0b'];
const playerIcons = ['👤', '👤', '👤', '👤'];

// DOM элементы
let startScreen, gameScreen, resultScreen, minigameScreen;

// Инициализация
function init() {
    startScreen = document.getElementById('start-screen');
    gameScreen = document.getElementById('game-screen');
    resultScreen = document.getElementById('result-screen');
    minigameScreen = document.getElementById('minigame-screen');
    
    renderModeCards();
    setupPlayerButtons();
    
    const confirmBtn = document.getElementById('confirm-players-btn');
    if (confirmBtn) confirmBtn.addEventListener('click', confirmPlayers);
    
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) restartBtn.addEventListener('click', restartGame);
    
    const saveBtn = document.getElementById('save-score-btn');
    if (saveBtn) saveBtn.addEventListener('click', saveScore);
    
    const fiftyBtn = document.getElementById('fifty-fifty');
    if (fiftyBtn) fiftyBtn.addEventListener('click', useFiftyFifty);
    
    const timeBtn = document.getElementById('extra-time');
    if (timeBtn) timeBtn.addEventListener('click', useExtraTime);
    
    const doubleBtn = document.getElementById('double-points');
    if (doubleBtn) doubleBtn.addEventListener('click', useDoublePoints);
    
    loadLeaderboard();
    loadAchievements();
}

// Рендер карточек режимов
function renderModeCards() {
    const container = document.getElementById('mode-cards');
    if (!container) return;
    
    container.innerHTML = gameModes.map((mode, i) => `
        <div class="mode-card ${i === 0 ? 'selected' : ''}" data-mode="${mode.id}">
            <span class="icon">${mode.icon}</span>
            <div class="name">${mode.name}</div>
            <div class="description">${mode.description}</div>
        </div>
    `).join('');
    
    container.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', () => {
            container.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            gameState.mode = card.dataset.mode;
        });
    });
}

// Настройка кнопок игроков
function setupPlayerButtons() {
    document.querySelectorAll('.player-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.player-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            const count = parseInt(btn.dataset.players);
            const nameInputs = document.getElementById('name-inputs');
            const playersNames = document.getElementById('players-names');
            
            nameInputs.innerHTML = Array.from({ length: count }, (_, i) => `
                <div class="player-setup" data-player-index="${i}">
                    <div class="player-photo-container">
                        <div class="player-photo-placeholder" id="photo-placeholder-${i}">
                            <span class="placeholder-icon">${playerIcons[i]}</span>
                        </div>
                        <input type="file" id="photo-input-${i}" class="photo-upload-input" accept="image/*">
                        <button type="button" class="photo-upload-btn" onclick="document.getElementById('photo-input-${i}').click()">
                            📷
                        </button>
                    </div>
                    <div class="player-input-group">
                        <label>Имя игрока ${i + 1}</label>
                        <input type="text" id="player-name-${i}" placeholder="Введите имя" value="Игрок ${i + 1}">
                    </div>
                </div>
            `).join('');
            
            setTimeout(() => {
                for (let j = 0; j < count; j++) {
                    const photoInput = document.getElementById(`photo-input-${j}`);
                    if (photoInput) {
                        photoInput.addEventListener('change', (e) => handlePhotoUpload(e, j));
                    }
                }
            }, 100);
            
            playersNames.classList.remove('hidden');
        });
    });
}

// Загрузка фото
function handlePhotoUpload(event, playerIndex) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const placeholder = document.getElementById(`photo-placeholder-${playerIndex}`);
        if (placeholder) {
            placeholder.innerHTML = `<img src="${e.target.result}" class="player-photo" id="player-photo-${playerIndex}">`;
        }
        gameState.tempPhotos[playerIndex] = e.target.result;
        
        const playerSetup = document.querySelector(`.player-setup[data-player-index="${playerIndex}"]`);
        if (playerSetup) {
            playerSetup.style.animation = 'playerDropIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }
    };
    reader.readAsDataURL(file);
}

// Подтверждение игроков
function confirmPlayers() {
    const selectedBtn = document.querySelector('.player-btn.selected');
    if (!selectedBtn) {
        alert('Выберите количество игроков!');
        return;
    }
    
    const count = parseInt(selectedBtn.dataset.players);
    
    gameState.players = Array.from({ length: count }, (_, i) => {
        const nameInput = document.getElementById(`player-name-${i}`);
        return {
            name: nameInput ? (nameInput.value || `Игрок ${i + 1}`) : `Игрок ${i + 1}`,
            score: 0,
            correctAnswers: 0,
            color: playerColors[i],
            icon: playerIcons[i],
            photo: gameState.tempPhotos[i] || null
        };
    });
    
    gameState.tempPhotos = {};
    startGame();
}

// Загрузка достижений
function loadAchievements() {
    const saved = localStorage.getItem('nauryzAchievements');
    gameState.achievements = saved ? JSON.parse(saved) : [];
}

// Сохранение достижений
function saveAchievements() {
    localStorage.setItem('nauryzAchievements', JSON.stringify(gameState.achievements));
}

// Проверка достижений
function checkAchievement(id) {
    if (gameState.unlockedAchievements.includes(id)) return;
    
    const achievement = achievements.find(a => a.id === id);
    if (!achievement) return;
    
    const player = gameState.players[gameState.currentPlayer];
    
    const conditions = {
        first_blood: () => player.correctAnswers === 1,
        combo_5: () => gameState.combo >= 5,
        combo_10: () => gameState.combo >= 10,
        speed_demon: () => gameState.timer >= 12,
        blitz_master: () => (player.blitzCorrect || 0) >= 3,
        survivor: () => gameState.fiftyFiftyUsed && gameState.extraTimeUsed && gameState.doublePointsUsed,
        rich: () => player.score >= 500,
        scholar: () => (player.hardCorrect || 0) >= 10
    };
    
    if (conditions[id] && conditions[id]()) {
        gameState.unlockedAchievements.push(id);
        gameState.achievements.push({ ...achievement, date: new Date().toLocaleDateString('ru-RU') });
        saveAchievements();
        showAchievementToast(achievement);
    }
}

// Показ уведомления о достижении
function showAchievementToast(achievement) {
    const container = document.getElementById('achievements-popup');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    toast.innerHTML = `
        <span class="icon">${achievement.icon}</span>
        <div class="info">
            <div class="title">🏅 Достижение!</div>
            <div class="name">${achievement.name}</div>
        </div>
    `;
    
    container.appendChild(toast);
    container.classList.remove('hidden');
    playSound('achievement');
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => { toast.remove(); if (container.children.length === 0) container.classList.add('hidden'); }, 500);
    }, 3000);
}

// Загрузка таблицы лидеров
function loadLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    if (!list) return;
    
    const leaderboard = JSON.parse(localStorage.getItem('nauryzLeaderboard') || '[]');
    
    if (leaderboard.length === 0) {
        list.innerHTML = '<p style="color: #64748b; padding: 20px;">Пока нет результатов</p>';
        return;
    }
    
    leaderboard.sort((a, b) => b.score - a.score);
    const top3 = leaderboard.slice(0, 5);
    
    list.innerHTML = top3.map((item, i) => `
        <div class="leaderboard-item">
            <span>${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '🏅'} ${item.name}</span>
            <span>${item.score} очков</span>
        </div>
    `).join('');
}

// Сохранение результата
function saveScore() {
    const winner = gameState.players.reduce((a, b) => a.score > b.score ? a : b);
    const name = prompt('Введите ваше имя для таблицы лидеров:', winner.name);
    if (!name) return;
    
    const leaderboard = JSON.parse(localStorage.getItem('nauryzLeaderboard') || '[]');
    leaderboard.push({ name, score: winner.score, date: new Date().toLocaleDateString('ru-RU'), mode: gameState.mode });
    localStorage.setItem('nauryzLeaderboard', JSON.stringify(leaderboard));
    alert('Результат сохранён!');
    loadLeaderboard();
}

// Начало игры
function startGame() {
    const mode = gameModes.find(m => m.id === gameState.mode);
    if (!mode) return;
    
    let selectedQuestions = [...questions];
    
    if (gameState.mode === 'marathon') {
        selectedQuestions = questions;
    } else if (gameState.mode === 'survival') {
        selectedQuestions = [...questions].sort(() => Math.random() - 0.5);
    } else {
        // Берём поровну вопросов каждой сложности
        const easy = questions.filter(q => q.difficulty === 'easy').sort(() => Math.random() - 0.5);
        const medium = questions.filter(q => q.difficulty === 'medium').sort(() => Math.random() - 0.5);
        const hard = questions.filter(q => q.difficulty === 'hard').sort(() => Math.random() - 0.5);
        const expert = questions.filter(q => q.difficulty === 'expert').sort(() => Math.random() - 0.5);
        
        // Минимум по 5 вопросов каждой сложности
        selectedQuestions = [
            ...easy.slice(0, Math.max(5, easy.length)),
            ...medium.slice(0, Math.max(5, medium.length)),
            ...hard.slice(0, Math.max(3, hard.length)),
            ...expert.slice(0, Math.max(2, expert.length))
        ].sort(() => Math.random() - 0.5);
    }
    
    if (mode.questions > 0) {
        // Если вопросов меньше чем нужно, берём все
        selectedQuestions = selectedQuestions.slice(0, Math.min(mode.questions, selectedQuestions.length));
    }
    
    console.log('Questions selected:', selectedQuestions.length);
    gameState.questions = selectedQuestions;
    gameState.currentQuestion = 0;
    gameState.currentPlayer = 0;
    gameState.timer = mode.timePerQuestion;
    gameState.combo = 0;
    gameState.maxCombo = 0;
    gameState.wrongAnswers = 0;
    gameState.miniGameCounter = 0;
    gameState.unlockedAchievements = [];
    gameState.isProcessingAnswer = false;
    gameState.usedMiniGames = [];
    
    gameState.players.forEach(p => { p.score = 0; p.correctAnswers = 0; p.blitzCorrect = 0; p.hardCorrect = 0; });
    
    startScreen.classList.remove('active');
    startScreen.classList.add('hidden');
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    gameScreen.classList.add('active');
    
    if (audioContext.state === 'suspended') audioContext.resume();
    
    updatePlayersIndicator();
    showQuestion();
}

// Индикатор игроков
function updatePlayersIndicator() {
    const container = document.getElementById('players-indicator');
    if (!container) return;
    
    if (gameState.players.length === 1) { container.classList.remove('active'); return; }
    
    container.classList.add('active');
    container.innerHTML = gameState.players.map((p, i) => `
        <div class="player-indicator p${i + 1} ${i === gameState.currentPlayer ? 'active' : ''}" style="--player-color: ${p.color}">
            ${p.photo ? `<img src="${p.photo}" class="player-avatar" alt="${p.name}">` : `<span style="font-size:24px">${p.icon}</span>`}
            <span>${p.name}</span>
            <span style="opacity:0.8">(${p.score})</span>
        </div>
    `).join('');
}

// Показ вопроса
function showQuestion() {
    const q = gameState.questions[gameState.currentQuestion];
    if (!q) { endGame(); return; }
    
    gameState.blitzMode = q.isBlitz;
    const mode = gameModes.find(m => m.id === gameState.mode);
    gameState.isProcessingAnswer = false; // Разблокируем ответы
    
    const questionText = document.getElementById('question-text');
    const categoryBadge = document.getElementById('category-badge');
    const currentQ = document.getElementById('current-q');
    const totalQ = document.getElementById('total-q');
    const diffBadge = document.getElementById('difficulty-badge');
    const blitzBadge = document.getElementById('blitz-badge');
    
    if (questionText) questionText.textContent = q.question;
    if (categoryBadge) categoryBadge.textContent = q.category;
    if (currentQ) currentQ.textContent = gameState.currentQuestion + 1;
    if (totalQ) totalQ.textContent = gameState.questions.length;
    
    if (diffBadge) {
        diffBadge.textContent = q.difficulty === 'easy' ? 'Легко' : q.difficulty === 'medium' ? 'Средне' : q.difficulty === 'hard' ? 'Сложно' : 'Эксперт';
        diffBadge.className = `difficulty-badge ${q.difficulty}`;
    }
    
    if (blitzBadge) {
        if (q.isBlitz) { blitzBadge.classList.remove('hidden'); gameState.timer = 20; playSound('blitz'); }
        else { blitzBadge.classList.add('hidden'); gameState.timer = mode.timePerQuestion; }
    }
    
    updateTimerDisplay();
    
    const answersContainer = document.getElementById('answers-container');
    if (answersContainer) {
        answersContainer.innerHTML = '';
        q.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = answer;
            btn.dataset.index = index;
            btn.addEventListener('click', () => selectAnswer(index));
            answersContainer.appendChild(btn);
        });
    }
    
    updatePowerUps();
    updateComboDisplay();
    startTimer();
}

function updatePowerUps() {
    const fiftyBtn = document.getElementById('fifty-fifty');
    const timeBtn = document.getElementById('extra-time');
    const doubleBtn = document.getElementById('double-points');
    const fiftyCount = document.getElementById('fifty-count');
    const timeCount = document.getElementById('time-count');
    const doubleCount = document.getElementById('double-count');
    
    if (fiftyBtn) fiftyBtn.disabled = gameState.fiftyFiftyUsed;
    if (timeBtn) timeBtn.disabled = gameState.extraTimeUsed;
    if (doubleBtn) doubleBtn.disabled = gameState.doublePointsUsed;
    if (fiftyCount) fiftyCount.textContent = gameState.fiftyFiftyUsed ? '0' : '1';
    if (timeCount) timeCount.textContent = gameState.extraTimeUsed ? '0' : '1';
    if (doubleCount) doubleCount.textContent = gameState.doublePointsUsed ? '0' : '1';
}

// Таймер
function startTimer() {
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    
    updateTimerDisplay();
    const startTime = Date.now();
    const startTimerValue = gameState.timer;
    
    gameState.timerInterval = setInterval(() => {
        if (gameState.isProcessingAnswer) {
            clearInterval(gameState.timerInterval);
            return;
        }
        const elapsed = (Date.now() - startTime) / 1000;
        gameState.timer = Math.max(0, startTimerValue - elapsed);
        updateTimerDisplay();
        
        if (gameState.timer <= 0) {
            clearInterval(gameState.timerInterval);
            timeUp();
        }
    }, 100);
}

function updateTimerDisplay() {
    const timerText = document.getElementById('timer-text');
    const timerFill = document.getElementById('timer-fill');
    if (timerText) timerText.textContent = Math.ceil(gameState.timer);
    if (timerFill) timerFill.style.width = `${(gameState.timer / 20) * 100}%`;
}

function timeUp() {
    if (gameState.isProcessingAnswer) return;
    playSound('wrong');
    const buttons = document.querySelectorAll('.answer-btn');
    const correct = gameState.questions[gameState.currentQuestion].correct;
    
    buttons.forEach(btn => {
        btn.classList.add('disabled');
        if (parseInt(btn.dataset.index) === correct) btn.classList.add('correct');
    });
    
    handleWrongAnswer();
    setTimeout(nextStep, 2000);
}

// Выбор ответа - ИСПРАВЛЕНИЕ БАГА СПАМА
function selectAnswer(index) {
    // Блокируем повторные нажатия
    if (gameState.isProcessingAnswer) return;
    gameState.isProcessingAnswer = true;
    
    // Очищаем таймер
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
    
    const buttons = document.querySelectorAll('.answer-btn');
    const correct = gameState.questions[gameState.currentQuestion].correct;
    const player = gameState.players[gameState.currentPlayer];
    const q = gameState.questions[gameState.currentQuestion];
    
    // Блокируем все кнопки
    buttons.forEach(btn => {
        btn.classList.add('disabled');
        btn.style.pointerEvents = 'none'; // Дополнительная защита
    });
    
    if (gameState.timer >= 12) checkAchievement('speed_demon');
    
    if (index === correct) {
        buttons[index].classList.add('correct');
        playSound('correct');
        
        let points = 10;
        if (q.difficulty === 'medium') points = 15;
        else if (q.difficulty === 'hard') points = 20;
        else if (q.difficulty === 'expert') points = 25;
        
        if (gameState.blitzMode) {
            points *= 2;
            player.blitzCorrect = (player.blitzCorrect || 0) + 1;
            checkAchievement('blitz_master');
        }
        
        if (gameState.doublePointsUsed) points *= 2;
        
        points += Math.floor(gameState.timer);
        if (gameState.combo >= 5) points += 5;
        if (gameState.combo >= 10) points += 10;
        
        player.score += points;
        player.correctAnswers++;
        
        if (q.difficulty === 'hard' || q.difficulty === 'expert') player.hardCorrect = (player.hardCorrect || 0) + 1;
        
        gameState.combo++;
        if (gameState.combo > gameState.maxCombo) gameState.maxCombo = gameState.combo;
        
        checkAchievement('first_blood');
        checkAchievement('combo_5');
        checkAchievement('combo_10');
        checkAchievement('rich');
        checkAchievement('scholar');
        
        const scoreDisplay = document.getElementById('score');
        if (scoreDisplay) scoreDisplay.textContent = player.score;
    } else {
        buttons[index].classList.add('wrong');
        buttons[correct].classList.add('correct');
        playSound('wrong');
        gameState.combo = 0;
        handleWrongAnswer();
    }
    
    updateComboDisplay();
    updatePlayersIndicator();
    
    // Фиксированная задержка перед следующим вопросом
    setTimeout(() => {
        gameState.isProcessingAnswer = false;
        nextStep();
    }, 1500);
}

function handleWrongAnswer() {
    gameState.combo = 0;
    updateComboDisplay();
    
    if (gameState.mode === 'survival') {
        gameState.wrongAnswers++;
        if (gameState.wrongAnswers >= 3) setTimeout(endGame, 1000);
    }
}

function updateComboDisplay() {
    const comboDisplay = document.getElementById('combo-display');
    const comboCount = document.getElementById('combo-count');
    if (!comboDisplay || !comboCount) return;
    
    if (gameState.combo >= 2) {
        comboDisplay.classList.add('active');
        comboCount.textContent = `x${gameState.combo}`;
    } else {
        comboDisplay.classList.remove('active');
    }
}

// Следующий шаг
function nextStep() {
    console.log('nextStep called, currentQuestion:', gameState.currentQuestion);
    
    gameState.currentQuestion++;
    console.log('nextQuestion:', gameState.currentQuestion);

    // Мини-игра после каждых 5 вопросов
    if (gameState.currentQuestion > 0 && gameState.currentQuestion % 5 === 0 && gameState.currentQuestion < gameState.questions.length) {
        console.log('Starting mini-game at question', gameState.currentQuestion);
        startMiniGame();
        return;
    }
    
    if (gameState.mode === 'survival' && gameState.wrongAnswers >= 3) { 
        console.log('Survival mode ended');
        endGame(); 
        return; 
    }
    
    if (gameState.currentQuestion >= gameState.questions.length) { 
        console.log('Game ended, no more questions');
        endGame(); 
    } else {
        if (gameState.players.length > 1) {
            gameState.currentPlayer = (gameState.currentPlayer + 1) % gameState.players.length;
            updatePlayersIndicator();
        }
        console.log('Showing question', gameState.currentQuestion + 1);
        showQuestion();
    }
}

// Мини-игра - ИСПРАВЛЕНИЕ БАГА
function startMiniGame() {
    console.log('=== START MINI GAME ===');
    console.log('currentQuestion:', gameState.currentQuestion);
    console.log('MiniGames exists:', typeof window.MiniGames !== 'undefined');
    console.log('miniGamesList:', window.miniGamesList);
    
    // Проверка что MiniGames существует
    if (typeof window.MiniGames === 'undefined') {
        console.error('MiniGames class NOT FOUND!');
        alert('Ошибка: MiniGames не загружен!');
        showQuestion();
        return;
    }
    
    // Используем глобальный массив или дефолтный
    const miniGamesList = window.miniGamesList || ['Мемори', 'Собери флаг', 'Угадай символ', 'Баланс', 'Реакция', 'Счёт', 'Последовательность', 'Лопни', 'Найди лишнее', 'Поймай бабочку'];
    
    // Фильтруем уже сыгранные игры
    const availableGames = miniGamesList.filter(g => !gameState.usedMiniGames.includes(g));
    
    // Если все игры сыграны, сбрасываем
    if (availableGames.length === 0) {
        gameState.usedMiniGames = [];
    }
    
    const gameType = availableGames.length > 0 
        ? availableGames[Math.floor(Math.random() * availableGames.length)]
        : miniGamesList[Math.floor(Math.random() * miniGamesList.length)];
    
    // Добавляем в использованные
    gameState.usedMiniGames.push(gameType);
    gameState.miniGameCounter++;
    
    console.log('Mini-game selected:', gameType);
    
    try {
        const miniGame = new MiniGames((bonusPoints) => {
            console.log('Mini-game completed, bonus:', bonusPoints);
            if (gameState.players.length === 1) {
                gameState.players[0].score += bonusPoints;
            } else {
                gameState.players.sort((a, b) => b.score - a.score);
                gameState.players[0].score += bonusPoints;
            }
            
            updatePlayersIndicator();
            const scoreDisplay = document.getElementById('score');
            if (scoreDisplay) scoreDisplay.textContent = gameState.players[gameState.currentPlayer].score;
            
            // Возвращаемся к экрану игры
            minigameScreen.classList.remove('active');
            minigameScreen.classList.add('hidden');
            gameScreen.classList.remove('hidden');
            gameScreen.classList.add('active');
            
            // Показываем СЛЕДУЮЩИЙ вопрос
            // currentQuestion уже был увеличен в nextStep перед вызовом мини-игры
            console.log('After mini-game, showing question:', gameState.currentQuestion + 1);
            showQuestion();
        });
        
        // Переключаем экраны
        gameScreen.classList.remove('active');
        gameScreen.classList.add('hidden');
        minigameScreen.classList.remove('hidden');
        minigameScreen.classList.add('active');
        
        miniGame.start(gameType);
    } catch (e) {
        console.error('Error starting mini-game:', e);
        // НЕ увеличиваем currentQuestion, просто показываем вопрос
        showQuestion();
    }
}

// Подсказки
function useFiftyFifty() {
    if (gameState.fiftyFiftyUsed || gameState.isProcessingAnswer) return;
    
    const correct = gameState.questions[gameState.currentQuestion].correct;
    const buttons = Array.from(document.querySelectorAll('.answer-btn'));
    const wrongIndexes = buttons.map((_, i) => i).filter(i => i !== correct);
    const toRemove = wrongIndexes.sort(() => Math.random() - 0.5).slice(0, 2);
    
    toRemove.forEach(index => buttons[index].classList.add('disabled'));
    
    gameState.fiftyFiftyUsed = true;
    updatePowerUps();
}

function useExtraTime() {
    if (gameState.extraTimeUsed || gameState.isProcessingAnswer) return;
    gameState.timer = Math.min(gameState.timer + 10, 20);
    updateTimerDisplay();
    gameState.extraTimeUsed = true;
    updatePowerUps();
}

function useDoublePoints() {
    if (gameState.doublePointsUsed || gameState.isProcessingAnswer) return;
    gameState.doublePointsUsed = true;
    updatePowerUps();
}

// Конец игры
function endGame() {
    gameScreen.classList.remove('active');
    gameScreen.classList.add('hidden');
    minigameScreen.classList.remove('active');
    minigameScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('active');
    
    gameState.players.sort((a, b) => b.score - a.score);
    const winner = gameState.players[0];
    
    const finalScoreValue = document.getElementById('final-score-value');
    const resultTitle = document.getElementById('result-title');
    const resultEmoji = document.getElementById('result-emoji');
    const correctCount = document.getElementById('correct-count');
    const bonusPoints = document.getElementById('bonus-points');
    const maxCombo = document.getElementById('max-combo');
    const rankName = document.getElementById('rank-name');
    const secretMessage = document.getElementById('secret-message');
    const multiplayerResults = document.getElementById('multiplayer-results');
    const achievementsList = document.getElementById('achievements-list');
    
    if (finalScoreValue) finalScoreValue.textContent = winner.score;
    if (correctCount) correctCount.textContent = `${winner.correctAnswers}/${gameState.questions.length}`;
    if (bonusPoints) bonusPoints.textContent = gameState.players.reduce((sum, p) => sum + p.score - (p.correctAnswers * 10), 0);
    if (maxCombo) maxCombo.textContent = gameState.maxCombo;
    
    if (multiplayerResults) {
        if (gameState.players.length > 1) {
            multiplayerResults.classList.remove('hidden');
            multiplayerResults.innerHTML = gameState.players.map((p, i) => `
                <div class="player-result p${i + 1} ${i === 0 ? 'winner' : ''}">
                    <div class="player-info">
                        ${p.photo ? `<img src="${p.photo}" class="player-avatar" alt="${p.name}">` : `<span style="font-size:30px">${p.icon}</span>`}
                        <span>${p.name}</span>
                    </div>
                    <span>${p.score} очков</span>
                </div>
            `).join('');
        } else {
            multiplayerResults.classList.add('hidden');
        }
    }
    
    const percentage = (winner.correctAnswers / gameState.questions.length) * 100;
    let rank, emoji;
    
    if (percentage >= 90) { rank = '🏆 Мастер Наурыза'; emoji = '👑'; confetti.start(5000); playSound('win'); }
    else if (percentage >= 70) { rank = '⭐ Знаток традиций'; emoji = '🌟'; confetti.start(3000); playSound('win'); }
    else if (percentage >= 50) { rank = '🎉 Любитель праздника'; emoji = '🎊'; }
    else { rank = '📚 Начинающий'; emoji = '🌱'; }
    
    if (resultTitle) resultTitle.textContent = rank;
    if (resultEmoji) resultEmoji.textContent = emoji;
    if (rankName) rankName.textContent = rank;
    
    if (achievementsList) {
        if (gameState.unlockedAchievements.length > 0) {
            achievementsList.innerHTML = gameState.unlockedAchievements.map(id => {
                const a = achievements.find(ach => ach.id === id);
                return `<div class="achievement-item"><span class="icon">${a.icon}</span><div class="info"><div class="name">${a.name}</div><div class="description">${a.description}</div></div></div>`;
            }).join('');
        } else {
            achievementsList.innerHTML = '<p style="color: #64748b;">В этой игре достижения не открыты</p>';
        }
    }
    
    if (secretMessage) {
        if (winner.score >= 300) {
            secretMessage.classList.remove('hidden');
            secretMessage.querySelector('p').textContent = '🎁 Поздравляем! Вы набрали 300+ очков! Ваш класс получает дополнительный балл! 🎉';
        } else {
            secretMessage.classList.add('hidden');
        }
    }
}

function restartGame() {
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    startScreen.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('=== GAME INIT ===');
    console.log('MiniGames available:', typeof window.MiniGames !== 'undefined');
    console.log('miniGamesList available:', Array.isArray(window.miniGamesList));
    console.log('Questions available:', typeof questions !== 'undefined');
    console.log('Questions count:', questions ? questions.length : 0);
    
    if (typeof window.MiniGames === 'undefined') {
        console.error('MiniGames NOT LOADED! Check minigames.js');
        alert('Ошибка: мини-игры не загрузились! Проверьте консоль.');
    }
    
    init();
});
