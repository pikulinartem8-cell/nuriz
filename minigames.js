// Мини-игры (упрощённые - эмодзи)
window.MiniGames = class MiniGames {
    constructor(onComplete) {
        this.onComplete = onComplete;
        this.timeLeft = 0;
        this.timerInterval = null;
        this.score = 0;
        this.gameContainer = null;
    }
    start(gameType) {
        this.gameContainer = document.getElementById('minigame-container');
        const minigameTitle = document.getElementById('minigame-title');
        const minigameInstruction = document.getElementById('minigame-instruction');
        const minigameTime = document.getElementById('minigame-time');
        const game = miniGames.find(g => g.name === gameType);
        if (!game) { this.endGame(); return; }
        this.timeLeft = game.duration || 30;
        minigameTime.textContent = this.timeLeft;
        minigameTitle.textContent = game.name;
        minigameInstruction.textContent = game.description;
        this.startTimer();
        switch(gameType) {
            case "Мемори": this.startMemory(); break;
            case "Собери флаг": this.startFlagPuzzle(); break;
            case "Угадай символ": this.startSymbolGame(); break;
            case "Баланс": this.startBalance(); break;
            case "Реакция": this.startReaction(); break;
            case "Счёт": this.startCounting(); break;
            case "Последовательность": this.startSequence(); break;
            case "Лопни": this.startPop(); break;
            case "Угадай число": this.startGuessNumber(); break;
            case "Собери монеты": this.startCollectCoins(); break;
            case "Найди лишнее": this.startFindOdd(); break;
            case "Поймай бабочку": this.startCatchButterfly(); break;
        }
    }
    startTimer() { this.timerInterval = setInterval(() => { this.timeLeft--; const t = document.getElementById('minigame-time'); if(t) t.textContent = this.timeLeft; if (this.timeLeft <= 0) this.endGame(); }, 1000); }
    endGame() { clearInterval(this.timerInterval); if (this.onComplete) this.onComplete(this.score); }
    startMemory() {
        const symbols = ['🌷', '🌸', '🌺', '🌻', '🦋', '🐞'];
        const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
        let flipped = [], matched = [];
        let html = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:15px;max-width:500px;margin:0 auto;">';
        cards.forEach((s, i) => { html += '<div class="mem-card" data-i="' + i + '" data-s="' + s + '" style="width:90px;height:90px;background:linear-gradient(135deg,#10b981,#06b6d4);border-radius:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:40px;">❓</div>'; });
        html += '</div>';
        this.gameContainer.innerHTML = html;
        this.gameContainer.querySelectorAll('.mem-card').forEach(c => {
            c.addEventListener('click', () => {
                if (flipped.length >= 2 || c.classList.contains('done') || matched.includes(c.dataset.i)) return;
                c.textContent = c.dataset.s; c.classList.add('flipped');
                flipped.push(c);
                if (flipped.length === 2) {
                    if (flipped[0].dataset.s === flipped[1].dataset.s) {
                        matched.push(flipped[0].dataset.i, flipped[1].dataset.i);
                        flipped.forEach(x => x.classList.add('done'));
                        flipped = []; this.score += 10;
                        if (matched.length === cards.length) { this.score += 50; setTimeout(() => this.endGame(), 500); }
                    } else { setTimeout(() => { flipped.forEach(x => { x.textContent = '❓'; x.classList.remove('flipped'); }); flipped = []; }, 800); }
                }
            });
        });
    }
    startFlagPuzzle() {
        let placed = 0;
        let html = '<div style="text-align:center;"><h3>🇰🇿 Собери флаг</h3><div style="width:300px;height:200px;background:#4aa3dd;margin:20px auto;border:5px solid #fbbf24;position:relative;" id="flag-board">';
        html += '<div data-p="0" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:80px;height:80px;border:3px dashed white;border-radius:50%;"></div>';
        html += '<div data-p="1" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:60px;height:50px;border:3px dashed white;"></div>';
        html += '<div data-p="2" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);width:25px;height:160px;border:3px dashed white;"></div></div>';
        html += '<div style="display:flex;gap:15px;justify-content:center;">';
        html += '<div class="flag-p" data-c="0" style="width:70px;height:70px;background:radial-gradient(circle,#fef3c7,#fbbf24);border-radius:50%;cursor:pointer;border:3px solid white;">☀️</div>';
        html += '<div class="flag-p" data-c="1" style="width:80px;height:55px;background:#fbbf24;border-radius:8px;cursor:pointer;border:3px solid white;">🦅</div>';
        html += '<div class="flag-p" data-c="2" style="width:30px;height:100px;background:#fbbf24;border-radius:4px;cursor:pointer;border:3px solid white;">📜</div>';
        html += '</div></div>';
        this.gameContainer.innerHTML = html;
        let sel = null;
        this.gameContainer.querySelectorAll('.flag-p').forEach(p => {
            p.addEventListener('click', () => { if(sel) sel.style.transform = 'scale(1)'; sel = p; p.style.transform = 'scale(1.1)'; });
        });
        this.gameContainer.querySelectorAll('[data-p]').forEach(z => {
            z.addEventListener('click', () => {
                if (!sel || z.querySelector('.flag-p')) return;
                if (sel.dataset.c === z.dataset.p) { z.innerHTML = ''; z.style.border = 'none'; z.appendChild(sel); sel.style.transform = 'scale(1)'; sel = null; placed++; this.score += 15; if (placed >= 3) { this.score += 30; setTimeout(() => this.endGame(), 1000); } }
            });
        });
    }
    startSymbolGame() {
        const symbols = [{n:'Домбра',e:'🎸'},{n:'Юрта',e:'⛺'},{n:'Орёл',e:'🦅'},{n:'Солнце',e:'☀️'}];
        const correct = symbols[Math.floor(Math.random() * symbols.length)];
        const opts = [...symbols].sort(() => Math.random() - 0.5);
        let html = '<div style="text-align:center;"><div style="font-size:80px;margin:20px;">' + correct.e + '</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;max-width:350px;margin:0 auto;">';
        opts.forEach(s => { html += '<button data-n="' + s.n + '" style="padding:15px;font-size:16px;font-weight:700;border:2px solid #e2e8f0;border-radius:15px;background:white;cursor:pointer;">' + s.e + ' ' + s.n + '</button>'; });
        html += '</div></div>';
        this.gameContainer.innerHTML = html;
        this.gameContainer.querySelectorAll('button').forEach(b => {
            b.addEventListener('click', () => { if (b.dataset.n === correct.n) { b.style.background = '#10b981'; b.style.color = 'white'; this.score = 45; setTimeout(() => this.endGame(), 500); } else { b.style.background = '#ef4444'; b.style.color = 'white'; this.timeLeft -= 5; document.getElementById('minigame-time').textContent = this.timeLeft; } });
        });
    }
    startBalance() {
        let pos = 50, dir = 1;
        let html = '<div style="text-align:center;"><div style="width:350px;height:45px;background:linear-gradient(90deg,#ef4444,#fbbf24,#10b981);border-radius:22px;position:relative;margin:20px auto;border:4px solid #1e293b;">';
        html += '<div style="position:absolute;left:40%;width:20%;height:100%;background:rgba(255,255,255,0.3);"></div>';
        html += '<div id="bal-m" style="position:absolute;left:' + pos + '%;width:8px;height:100%;background:white;transform:translateX(-50%);"></div></div>';
        html += '<button id="bal-b" style="padding:18px 60px;font-size:20px;font-weight:900;background:#ef4444;color:white;border:none;border-radius:50px;cursor:pointer;">СТОП!</button></div>';
        this.gameContainer.innerHTML = html;
        const m = document.getElementById('bal-m');
        const anim = setInterval(() => { pos += dir * 2.5; if (pos >= 96 || pos <= 4) dir *= -1; m.style.left = pos + '%'; }, 25);
        document.getElementById('bal-b').addEventListener('click', () => { clearInterval(anim); if (pos >= 40 && pos <= 60) { m.style.background = '#10b981'; this.score = 50; } else { m.style.background = '#ef4444'; this.score = 10; } setTimeout(() => this.endGame(), 500); });
    }
    startReaction() {
        let startT = null, wait = true;
        let html = '<div style="text-align:center;"><div id="rx-b" style="width:200px;height:200px;background:#ef4444;border-radius:30px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;color:white;cursor:pointer;margin:20px auto;">Жди...</div><div id="rx-r" style="font-size:22px;font-weight:800;"></div></div>';
        this.gameContainer.innerHTML = html;
        const b = document.getElementById('rx-b');
        setTimeout(() => { if (wait) { b.style.background = '#10b981'; b.textContent = 'ЖМИ!'; startT = Date.now(); wait = false; } }, 1500 + Math.random() * 3500);
        b.addEventListener('click', () => { if (wait) { b.textContent = 'Рано!'; this.score = 0; setTimeout(() => this.endGame(), 1000); } else if (startT) { const rt = Date.now() - startT; document.getElementById('rx-r').textContent = rt + ' мс'; if (rt < 200) this.score = 50; else if (rt < 300) this.score = 40; else if (rt < 400) this.score = 30; else this.score = 10; setTimeout(() => this.endGame(), 1000); } });
    }
    startCounting() {
        const icons = ['🍎', '⭐', '🎈', '💎', '🍊'];
        const icon = icons[Math.floor(Math.random() * icons.length)];
        const count = Math.floor(Math.random() * 8) + 3;
        let displayed = 0;
        let html = '<div style="text-align:center;"><h3>Посчитай!</h3><div id="cnt-d" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:350px;min-height:100px;padding:15px;background:rgba(255,255,255,0.5);border-radius:15px;margin:15px;"></div><div id="cnt-o" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;max-width:280px;"></div></div>';
        this.gameContainer.innerHTML = html;
        const d = document.getElementById('cnt-d'), o = document.getElementById('cnt-o');
        const int = setInterval(() => {
            if (displayed < count) { const s = document.createElement('span'); s.textContent = icon; s.style.fontSize = '40px'; d.appendChild(s); displayed++; }
            else { clearInterval(int); const opts = [count, count + Math.floor(Math.random() * 3) + 1, Math.max(1, count - Math.floor(Math.random() * 3) - 1)].sort(() => Math.random() - 0.5);
                opts.forEach(n => { const b = document.createElement('button'); b.textContent = n; b.style.cssText = 'padding:15px;font-size:22px;font-weight:800;border:2px solid #e2e8f0;border-radius:15px;background:white;cursor:pointer;'; b.addEventListener('click', () => { if (n === count) { b.style.background = '#10b981'; b.style.color = 'white'; this.score = 40; } else { b.style.background = '#ef4444'; b.style.color = 'white'; this.score = 10; } setTimeout(() => this.endGame(), 500); }); o.appendChild(b); });
            }
        }, 350);
    }
    startSequence() {
        const seq = [], btns = [{c:'#ef4444',e:'🔴'},{c:'#10b981',e:'🟢'},{c:'#3b82f6',e:'🔵'},{c:'#fbbf24',e:'🟡'}];
        let html = '<div style="text-align:center;"><h3>Запомни!</h3><div id="seq-b" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:200px;margin:20px auto;"></div><div id="seq-m" style="font-size:18px;font-weight:800;"></div></div>';
        this.gameContainer.innerHTML = html;
        const sb = document.getElementById('seq-b');
        btns.forEach((b, i) => { const btn = document.createElement('button'); btn.innerHTML = b.e; btn.style.cssText = 'width:80px;height:80px;font-size:40px;border:none;border-radius:15px;background:white;cursor:pointer;border:4px solid ' + b.c + ';'; btn.dataset.i = i; btn.dataset.c = b.c; btn.disabled = true; btn.addEventListener('click', () => this.handleSeq(i, seq, [], 0, 4, btn)); sb.appendChild(btn); });
        setTimeout(() => this.playSeq(seq, [], 0, 4), 800);
    }
    playSeq(seq, pl, rnd, max) {
        if (rnd >= max) { this.score = 50 + rnd * 10; document.getElementById('seq-m').textContent = '🏆 Победа!'; setTimeout(() => this.endGame(), 1000); return; }
        seq.push(Math.floor(Math.random() * 4)); pl = []; rnd++; document.getElementById('seq-m').textContent = 'Смотри...';
        const btns = document.querySelectorAll('#seq-b button'); btns.forEach(b => b.disabled = true);
        let i = 0; const int = setInterval(() => { if (i >= seq.length) { clearInterval(int); btns.forEach(b => b.disabled = false); document.getElementById('seq-m').textContent = 'Повторяй!'; return; } const b = btns[seq[i]]; b.style.transform = 'scale(0.9)'; setTimeout(() => b.style.transform = 'scale(1)', 200); i++; }, 500);
    }
    handleSeq(i, seq, pl, rnd, max, btn) {
        pl.push(i); btn.style.transform = 'scale(0.9)'; setTimeout(() => btn.style.transform = 'scale(1)', 150);
        if (pl[pl.length - 1] !== seq[pl.length - 1]) { document.getElementById('seq-m').textContent = '❌ Ошибка!'; this.score = rnd * 10; setTimeout(() => this.endGame(), 1000); return; }
        if (pl.length === seq.length) { document.getElementById('seq-m').textContent = '✅ Верно!'; this.score += 10; setTimeout(() => this.playSeq(seq, pl, rnd, max), 1000); }
    }
    startPop() {
        const count = 12, colors = ['#ef4444','#10b981','#3b82f6','#f59e0b','#8b5cf6','#f472b6'];
        let popped = 0;
        let html = '<div style="position:relative;width:100%;height:320px;overflow:hidden;background:linear-gradient(180deg,#87ceeb,#98fb98);border-radius:15px;"><div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);font-size:18px;font-weight:800;background:white;padding:10px 25px;border-radius:15px;">🎈 Лопни! <span id="pop-c">0/' + count + '</span></div></div>';
        this.gameContainer.innerHTML = html;
        const area = this.gameContainer.querySelector('div');
        for (let i = 0; i < count; i++) {
            const bal = document.createElement('div');
            bal.innerHTML = '<div style="position:absolute;width:55px;height:65px;background:' + colors[i % colors.length] + ';border-radius:50%;cursor:pointer;left:' + (Math.random() * 70 + 15) + '%;top:' + (Math.random() * 70 + 15) + '%;"></div>';
            bal.querySelector('div').addEventListener('click', () => { bal.textContent = '💥'; bal.style.fontSize = '40px'; bal.style.display = 'flex'; bal.style.alignItems = 'center'; bal.style.justifyContent = 'center'; setTimeout(() => bal.remove(), 250); popped++; document.getElementById('pop-c').textContent = popped + '/' + count; this.score += 8; if (popped >= count) { this.score += 30; setTimeout(() => this.endGame(), 500); } });
            area.appendChild(bal);
        }
    }
    startGuessNumber() {
        const target = Math.floor(Math.random() * 100) + 1; let att = 0; const max = 6;
        let html = '<div style="text-align:center;"><h3>Угадай 1-100</h3><p>Попыток: <span id="gs-a">' + max + '</span></p><div style="display:flex;gap:10px;justify-content:center;margin:15px;"><input type="number" id="gs-i" style="padding:15px;font-size:20px;width:100px;border:2px solid #e2e8f0;border-radius:12px;text-align:center;" /><button id="gs-b" style="padding:15px 30px;font-size:18px;font-weight:800;background:#10b981;color:white;border:none;border-radius:12px;cursor:pointer;">OK</button></div><div id="gs-f" style="font-size:18px;font-weight:800;"></div></div>';
        this.gameContainer.innerHTML = html;
        const inp = document.getElementById('gs-i'), btn = document.getElementById('gs-b'), fb = document.getElementById('gs-f'), ad = document.getElementById('gs-a');
        const chk = () => { const g = parseInt(inp.value); if (isNaN(g)) return; att++; ad.textContent = max - att; if (g === target) { fb.textContent = '🎉 Верно! ' + target; fb.style.color = '#10b981'; this.score = 60 - att * 8; setTimeout(() => this.endGame(), 1200); } else if (att >= max) { fb.textContent = '❌ Было ' + target; fb.style.color = '#ef4444'; this.score = 10; setTimeout(() => this.endGame(), 1200); } else { fb.textContent = g < target ? '⬆️ Больше!' : '⬇️ Меньше!'; fb.style.color = '#f59e0b'; inp.value = ''; inp.focus(); } };
        btn.addEventListener('click', chk); inp.addEventListener('keypress', e => { if (e.key === 'Enter') chk(); }); inp.focus();
    }
    startCollectCoins() {
        let collected = 0; const total = 10;
        let html = '<div style="position:relative;width:100%;height:350px;overflow:hidden;background:linear-gradient(180deg,#60a5fa,#4ade80);border-radius:15px;"><div id="cl-s" style="position:absolute;top:12px;left:12px;font-size:18px;font-weight:800;background:white;padding:10px 20px;border-radius:15px;">🪙 ' + collected + '/' + total + '</div></div>';
        this.gameContainer.innerHTML = html;
        const area = this.gameContainer.querySelector('div');
        const spawn = () => { if (collected >= total) return; const c = document.createElement('div'); c.innerHTML = '🪙'; c.style.cssText = 'position:absolute;font-size:35px;cursor:pointer;left:' + (Math.random() * 80 + 10) + '%;top:-45px;animation:coinFall 2.5s linear;'; c.addEventListener('click', () => { collected++; document.getElementById('cl-s').textContent = '🪙 ' + collected + '/' + total; c.textContent = '✨'; setTimeout(() => c.remove(), 150); this.score += 10; if (collected >= total) { this.score += 40; setTimeout(() => this.endGame(), 500); } }); area.appendChild(c); setTimeout(() => c.remove(), 2500); };
        const int = setInterval(spawn, 700);
        setTimeout(() => { clearInterval(int); if (collected < total) { this.score = collected * 10; setTimeout(() => this.endGame(), 500); } }, 18000);
    }
    startFindOdd() {
        const types = ['🍎', '⭐', '🎈', '💎'];
        const sel = types[Math.floor(Math.random() * types.length)];
        const odd = types.find(t => t !== sel);
        const items = Array(5).fill(sel);
        items[Math.floor(Math.random() * 5)] = odd;
        let html = '<div style="text-align:center;"><h3>Найди лишнее</h3><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;max-width:400px;margin:20px auto;">';
        items.forEach((it, i) => { html += '<div class="fo-i" data-io="' + (it === odd) + '" style="width:65px;height:65px;background:white;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:40px;cursor:pointer;border:2px solid #e2e8f0;">' + it + '</div>'; });
        html += '</div><div id="fo-m" style="font-size:18px;font-weight:800;"></div></div>';
        this.gameContainer.innerHTML = html;
        this.gameContainer.querySelectorAll('.fo-i').forEach(it => {
            it.addEventListener('click', () => { if (it.dataset.io === 'true') { it.style.background = '#10b981'; it.style.borderColor = '#10b981'; document.getElementById('fo-m').textContent = '✅ Верно!'; document.getElementById('fo-m').style.color = '#10b981'; this.score = 40; setTimeout(() => this.endGame(), 600); } else { it.style.background = '#ef4444'; it.style.borderColor = '#ef4444'; document.getElementById('fo-m').textContent = '❌ Не то!'; document.getElementById('fo-m').style.color = '#ef4444'; this.timeLeft -= 5; document.getElementById('minigame-time').textContent = this.timeLeft; } });
        });
    }
    startCatchButterfly() {
        let caught = 0; const total = 5;
        let html = '<div style="position:relative;width:100%;height:350px;overflow:hidden;background:linear-gradient(180deg,#60a5fa,#bbf7d0);border-radius:15px;"><div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);font-size:18px;font-weight:800;background:white;padding:10px 25px;border-radius:15px;">🦋 Поймай! <span id="ct-c">0/' + total + '</span></div><div style="position:absolute;bottom:15px;left:15px;font-size:50px;">🌻</div><div style="position:absolute;bottom:25px;right:25px;font-size:40px;">🌷</div></div>';
        this.gameContainer.innerHTML = html;
        const area = this.gameContainer.querySelector('div');
        const spawn = () => { if (caught >= total) return; const b = document.createElement('div'); b.innerHTML = '🦋'; b.style.cssText = 'position:absolute;font-size:40px;cursor:pointer;left:' + (Math.random() * 70 + 15) + '%;top:' + (Math.random() * 60 + 20) + '%;'; b.addEventListener('click', () => { b.textContent = '✨'; caught++; document.getElementById('ct-c').textContent = caught + '/' + total; setTimeout(() => b.remove(), 150); this.score += 15; if (caught >= total) { this.score += 35; setTimeout(() => this.endGame(), 500); } }); area.appendChild(b); setTimeout(() => b.remove(), 2500); };
        const int = setInterval(spawn, 1000);
        setTimeout(() => { clearInterval(int); if (caught < total) { this.score = caught * 15; setTimeout(() => this.endGame(), 500); } }, 18000);
    }
};

const miniGames = [
    { name: 'Мемори', duration: 60 }, { name: 'Собери флаг', duration: 45 }, { name: 'Угадай символ', duration: 30 },
    { name: 'Баланс', duration: 30 }, { name: 'Реакция', duration: 30 }, { name: 'Счёт', duration: 40 },
    { name: 'Последовательность', duration: 60 }, { name: 'Лопни', duration: 45 }, { name: 'Угадай число', duration: 45 },
    { name: 'Собери монеты', duration: 30 }, { name: 'Найди лишнее', duration: 30 }, { name: 'Поймай бабочку', duration: 40 }
];

const miniGamesStyle = document.createElement('style');
miniGamesStyle.textContent = '@keyframes coinFall{from{transform:translateY(-50px) rotate(0deg);opacity:0}to{transform:translateY(400px) rotate(360deg);opacity:1}}';
document.head.appendChild(miniGamesStyle);
window.miniGamesList = ['Мемори', 'Собери флаг', 'Угадай символ', 'Баланс', 'Реакция', 'Счёт', 'Последовательность', 'Лопни', 'Угадай число', 'Собери монеты', 'Найди лишнее', 'Поймай бабочку'];
