// ============================================================
//  MULTI-WHEEL STATE (2nd & 3rd Photo Style)
// ============================================================

let allWheels = JSON.parse(localStorage.getItem('wheelData')) || [
    { 
        id: 1, 
        name: 'Wheel 1', 
        entries: ['Beatrix', 'Hanna', 'Fatima', 'Gabriel', 'Diya', 'Eric', 'Charles'],
        colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#FF8A5C']
    }
];
let currentWheelId = 1;
let spinCount = 0;
let lastWinner = null;
let isSpinning = false;
let rotation = 0;
let maxNamesVisible = 100;

// Global variable to track current wheel's entries
let entries = [];
let COLORS = [];

// ============================================================
//  AUDIO & CONFETTI (Same as before)
// ============================================================

let audioCtx = null;
function initAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}
function playTick() {
    try {
        initAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = 800 + Math.random() * 400;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.04);
    } catch(e) {}
}
function playWinnerJingle() {
    try {
        initAudio();
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.value = freq;
            osc.type = 'sine';
            const start = audioCtx.currentTime + i * 0.1;
            gain.gain.setValueAtTime(0.12, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
            osc.start(start);
            osc.stop(start + 0.12);
        });
    } catch(e) {}
}

let confettiPieces = [];
let confettiRunning = false;
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';

    confettiPieces = [];
    for (let i = 0; i < 100; i++) {
        confettiPieces.push({
            x: Math.random() * w,
            y: Math.random() * h * 0.5 - 20,
            w: Math.random() * 8 + 4,
            h: Math.random() * 6 + 3,
            color: `hsl(${Math.random() * 360}, 80%, 60%)`,
            vx: (Math.random() - 0.5) * 8,
            vy: Math.random() * 6 + 2,
            life: 1,
            decay: 0.005 + Math.random() * 0.01
        });
    }
    confettiRunning = true;
    animateConfetti(ctx, w, h);
}
function animateConfetti(ctx, w, h) {
    if (!confettiRunning) return;
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    confettiPieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1;
        p.life -= p.decay;
        if (p.life > 0) {
            alive = true;
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.w, p.h);
        }
    });
    if (alive) {
        requestAnimationFrame(() => animateConfetti(ctx, w, h));
    } else {
        confettiRunning = false;
        ctx.clearRect(0, 0, w, h);
    }
}

// ============================================================
//  TABS MANAGEMENT (New Feature for 2nd/3rd Photo)
// ============================================================

function renderTabs() {
    const container = document.getElementById('wheelTabs');
    if(!container) return;
    container.innerHTML = '';
    
    allWheels.forEach((w, index) => {
        const tab = document.createElement('div');
        tab.className = 'wheel-tab' + (w.id === currentWheelId ? ' active' : '');
        tab.innerHTML = `
            ${w.name} 
            ${allWheels.length > 1 ? `<span class="del-tab" onclick="event.stopPropagation(); removeWheel(${w.id})">✕</span>` : ''}
        `;
        tab.onclick = () => switchWheel(w.id);
        container.appendChild(tab);
    });
    
    // Save to local storage
    localStorage.setItem('wheelData', JSON.stringify(allWheels));
}

function addNewWheelTab() {
    const name = prompt("Enter new wheel name:", "Wheel " + (allWheels.length + 1));
    if(!name) return;
    
    const newWheel = { 
        id: Date.now(), 
        name: name, 
        entries: ['Please', 'khjbk'], // Default 2 entries
        colors: ['#4ECDC4', '#FF6B6B'] // Default 2 colors
    };
    
    allWheels.push(newWheel);
    currentWheelId = newWheel.id;
    loadWheelData();
    renderTabs();
    renderEntries();
    drawWheel();
}

function removeWheel(id) {
    if(allWheels.length <= 1) return alert("At least one wheel required!");
    if(!confirm("Delete this wheel?")) return;
    allWheels = allWheels.filter(w => w.id !== id);
    if(currentWheelId === id) currentWheelId = allWheels[0].id;
    loadWheelData();
    renderTabs();
    renderEntries();
    drawWheel();
}

function switchWheel(id) {
    currentWheelId = id;
    loadWheelData();
    renderTabs();
    renderEntries();
    drawWheel();
}

// ============================================================
//  LOAD DATA
// ============================================================

function loadWheelData() {
    const w = allWheels.find(w => w.id === currentWheelId);
    if(!w) return;
    entries = w.entries;
    COLORS = w.colors;
}

// ============================================================
//  WHEEL DRAW
// ============================================================

function drawWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 8;

    ctx.clearRect(0, 0, w, h);
    const visible = [...entries].slice(0, maxNamesVisible);

    if (visible.length === 0) {
        ctx.fillStyle = '#f0f2f5';
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#9ca3af';
        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('➕ Add entries', cx, cy);
        return;
    }

    const angleStep = (2 * Math.PI) / visible.length;
    visible.forEach((entry, i) => {
        const start = i * angleStep + rotation;
        const end = start + angleStep;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, start, end);
        ctx.closePath();
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (visible.length <= 40) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(start + angleStep / 2);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ffffff';
            const fontSize = Math.min(15, 32 / Math.sqrt(visible.length));
            ctx.font = `bold ${fontSize}px 'Segoe UI', sans-serif`;
            ctx.shadowColor = 'rgba(0,0,0,0.3)';
            ctx.shadowBlur = 6;
            const tr = radius * 0.65;
            const display = entry.length > 10 ? entry.slice(0, 9) + '…' : entry;
            ctx.fillText(display, tr, 0);
            ctx.restore();
        }
    });

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 40);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#e5e7eb');
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, 2 * Math.PI);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#4b5563';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SPIN', cx, cy + 1);

    ctx.beginPath();
    ctx.moveTo(cx - 14, 16);
    ctx.lineTo(cx, 2);
    ctx.lineTo(cx + 14, 16);
    ctx.fillStyle = '#ef4444';
    ctx.fill();
    ctx.shadowColor = 'rgba(239,68,68,0.3)';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
}

// ============================================================
//  SPIN
// ============================================================

function spinWheel() {
    if (isSpinning || entries.length < 2) return;

    isSpinning = true;
    document.getElementById('spinBtn').disabled = true;
    document.getElementById('resultBanner').classList.remove('show');
    document.getElementById('resultBanner').style.display = 'none';

    // User ne customise mein jo time diya, wo use karo, warna default 4-6 second
    const userDuration = parseInt(localStorage.getItem('spinDuration'));
    const duration = userDuration || (4000 + Math.random() * 2000);
    const startRot = rotation;
    const visible = [...entries].slice(0, maxNamesVisible);
    const angleStep = (2 * Math.PI) / visible.length;

    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    const randomIndex = Math.floor(arr[0] / 4294967296 * visible.length);

    const tickInterval = setInterval(() => {
        if (isSpinning) playTick();
    }, 150);

    const targetAngle = randomIndex * angleStep + angleStep / 2;
    const extraSpins = 5 + Math.floor(Math.random() * 4);
    const totalRotation = extraSpins * 2 * Math.PI + targetAngle;
    const endRot = startRot + totalRotation;
    const startTime = performance.now();

    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const rot = startRot + totalRotation * eased;
        rotation = rot;
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            clearInterval(tickInterval);
            rotation = endRot;
            drawWheel();
            isSpinning = false;
            document.getElementById('spinBtn').disabled = false;
            spinCount++;
            document.getElementById('spinCount').textContent = spinCount;
            lastWinner = visible[randomIndex];
            document.getElementById('winnerBadge').textContent = '🏆 ' + lastWinner;

            playWinnerJingle();
            launchConfetti();

            const banner = document.getElementById('resultBanner');
            banner.textContent = '🎉 Winner: ' + lastWinner + ' 🎉';
            banner.style.display = 'block';
            requestAnimationFrame(() => banner.classList.add('show'));
            setTimeout(() => {
                banner.classList.remove('show');
                setTimeout(() => { banner.style.display = 'none'; }, 350);
            }, 4000);

            if (document.getElementById('autoRemoveWinner').checked) {
                const idx = entries.indexOf(lastWinner);
                if (idx !== -1) {
                    entries.splice(idx, 1);
                    // Update the wheel data in allWheels
                    const w = allWheels.find(w => w.id === currentWheelId);
                    if(w) w.entries = entries;
                    saveWheels();
                    renderEntries();
                }
            }
        }
    }
    requestAnimationFrame(animate);
}

// ============================================================
//  ENTRIES MANAGEMENT (Updated for Multi-Wheel)
// ============================================================

function renderEntries() {
    const list = document.getElementById('entryList');
    if(!list) return;
    list.innerHTML = '';
    const visible = entries.slice(0, maxNamesVisible);

    if (entries.length === 0) {
        list.innerHTML = '<div class="entry-empty">No entries yet. Add some!</div>';
        document.getElementById('entryCount').textContent = '0';
        document.getElementById('entriesCountBadge').textContent = '0';
        drawWheel();
        return;
    }

    visible.forEach((entry, i) => {
        const div = document.createElement('div');
        div.className = 'entry-item';
        div.innerHTML = `
            <div>
                <span class="idx">${i + 1}</span>
                <span class="name">${entry}</span>
            </div>
            <button class="del" onclick="removeEntry(${i})">✕</button>
        `;
        list.appendChild(div);
    });

    if (entries.length > maxNamesVisible) {
        const more = document.createElement('div');
        more.className = 'entry-empty';
        more.style.padding = '8px 0';
        more.style.fontSize = '13px';
        more.textContent = `+ ${entries.length - maxNamesVisible} more entries hidden (max ${maxNamesVisible} visible)`;
        list.appendChild(more);
    }

    document.getElementById('entryCount').textContent = entries.length;
    document.getElementById('entriesCountBadge').textContent = entries.length;
    drawWheel();
}

function addEntry() {
    const input = document.getElementById('entryInput');
    const val = input.value.trim();
    if (!val) return;
    if (entries.includes(val)) {
        alert('⚠️ Entry already exists!');
        return;
    }
    entries.push(val);
    // Save to allWheels
    const w = allWheels.find(w => w.id === currentWheelId);
    if(w) w.entries = entries;
    saveWheels();
    
    input.value = '';
    renderEntries();
    input.focus();
}

function removeEntry(index) {
    entries.splice(index, 1);
    // Save to allWheels
    const w = allWheels.find(w => w.id === currentWheelId);
    if(w) w.entries = entries;
    saveWheels();
    renderEntries();
}

function shuffleEntries() {
    if (entries.length < 2) return;
    for (let i = entries.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    const w = allWheels.find(w => w.id === currentWheelId);
    if(w) w.entries = entries;
    saveWheels();
    renderEntries();
}

function sortEntries() {
    if (entries.length < 2) return;
    entries.sort((a, b) => a.localeCompare(b));
    const w = allWheels.find(w => w.id === currentWheelId);
    if(w) w.entries = entries;
    saveWheels();
    renderEntries();
}

function clearEntries() {
    if (entries.length === 0) return;
    if (!confirm('Clear all entries?')) return;
    entries = [];
    const w = allWheels.find(w => w.id === currentWheelId);
    if(w) w.entries = entries;
    saveWheels();
    spinCount = 0;
    lastWinner = null;
    document.getElementById('spinCount').textContent = '0';
    document.getElementById('winnerBadge').textContent = '🏆 Winner: —';
    renderEntries();
}

// ============================================================
//  SAVE / IMPORT / EXPORT
// ============================================================

function saveWheels() {
    localStorage.setItem('wheelData', JSON.stringify(allWheels));
}

function saveData() {
    const data = { allWheels, spinCount, lastWinner, currentWheelId };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wheel-data.json';
    a.click();
    URL.revokeObjectURL(url);
}

function exportPng() {
    const canvas = document.getElementById('wheelCanvas');
    const link = document.createElement('a');
    link.download = 'wheel.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

function importJson() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result);
                if (data.allWheels) allWheels = data.allWheels;
                if (data.currentWheelId) currentWheelId = data.currentWheelId;
                if (data.spinCount) spinCount = data.spinCount;
                if (data.lastWinner) lastWinner = data.lastWinner;
                
                loadWheelData();
                renderTabs();
                renderEntries();
                drawWheel();
                document.getElementById('spinCount').textContent = spinCount;
                if (lastWinner) document.getElementById('winnerBadge').textContent = '🏆 ' + lastWinner;
                saveWheels();
                alert('✅ Import successful!');
            } catch {
                alert('❌ Invalid JSON file');
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

// ============================================================
//  10,000 SPINS
// ============================================================

function run10000Spins() {
    if (entries.length < 2) {
        alert('Add at least 2 entries first!');
        return;
    }
    const visible = entries.slice(0, maxNamesVisible);
    const results = {};
    const total = 10000;
    for (let i = 0; i < total; i++) {
        const arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        const idx = Math.floor(arr[0] / 4294967296 * visible.length);
        const name = visible[idx];
        results[name] = (results[name] || 0) + 1;
    }
    let report = '📊 10,000 Spins Results:\n\n';
    let sorted = Object.entries(results).sort((a, b) => b[1] - a[1]);
    sorted.forEach(([name, count]) => {
        const pct = ((count / total) * 100).toFixed(2);
        report += `${name}: ${count} (${pct}%)\n`;
    });
    report += `\nTotal: ${total} spins`;
    alert(report);
}

// ============================================================
//  INIT
// ============================================================

function initWheel() {
    loadWheelData();
    renderTabs();
    renderEntries();
    drawWheel();
    document.getElementById('spinCount').textContent = '0';
    document.getElementById('liveSpins').textContent = liveSpins.toLocaleString();
    document.getElementById('liveHours').textContent = liveHours.toLocaleString();
}

// Call init when DOM is ready
document.addEventListener('DOMContentLoaded', initWheel);