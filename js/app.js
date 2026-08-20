// ============================================================
//  ENTRIES MANAGEMENT
// ============================================================

function renderEntries() {
    const list = document.getElementById('entryList');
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
    input.value = '';
    renderEntries();
    input.focus();
}

function removeEntry(index) {
    entries.splice(index, 1);
    renderEntries();
}

function shuffleEntries() {
    if (entries.length < 2) return;
    for (let i = entries.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    renderEntries();
}

function sortEntries() {
    if (entries.length < 2) return;
    entries.sort((a, b) => a.localeCompare(b));
    renderEntries();
}

function clearEntries() {
    if (entries.length === 0) return;
    if (!confirm('Clear all entries?')) return;
    entries = [];
    spinCount = 0;
    lastWinner = null;
    document.getElementById('spinCount').textContent = '0';
    document.getElementById('winnerBadge').textContent = '🏆 Winner: —';
    renderEntries();
}

// ============================================================
//  SAVE / EXPORT / IMPORT
// ============================================================

function saveData() {
    const data = { entries, spinCount, lastWinner };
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
                if (data.entries) entries = data.entries;
                if (data.spinCount) spinCount = data.spinCount;
                if (data.lastWinner) lastWinner = data.lastWinner;
                document.getElementById('spinCount').textContent = spinCount;
                if (lastWinner) document.getElementById('winnerBadge').textContent = '🏆 ' + lastWinner;
                renderEntries();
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
//  LIVE COUNTERS
// ============================================================

let liveSpins = 13133362238;
let liveHours = 3648156;

setInterval(() => {
    liveSpins += Math.floor(Math.random() * 100) + 1;
    liveHours += Math.floor(Math.random() * 5) + 1;
    document.getElementById('liveSpins').textContent = liveSpins.toLocaleString();
    document.getElementById('liveHours').textContent = liveHours.toLocaleString();
}, 3000);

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

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('liveSpins').textContent = liveSpins.toLocaleString();
    document.getElementById('liveHours').textContent = liveHours.toLocaleString();
    renderEntries();
    drawWheel();
    console.log('🎡 App loaded successfully!');
});