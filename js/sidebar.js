// ============================================================
//  SIDEBAR TOGGLE
// ============================================================

function toggleSidebar() {
    document.getElementById('sidebarPanel').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
}

// ============================================================
//  FULLSCREEN
// ============================================================

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
    } else {
        document.exitFullscreen?.();
    }
}

// ============================================================
//  MODAL
// ============================================================

const modalContent = {
    home: {
        title: '🏠 Home',
        body: `<p>Welcome to Wheel of Names! Spin the wheel to pick a random winner.</p>
        <p>Add your entries, customize the wheel, and spin to make decisions fun!</p>`
    },
    features: {
        title: '✨ Features',
        body: `<ul>
        <li>🎵 Rich audio library — 150+ tracks</li>
        <li>🔄 Multi-wheel management</li>
        <li>⚖️ Weighted wheels</li>
        <li>🔗 Instant sharing</li>
        <li>🎨 Your own visuals</li>
        <li>🖼️ Millions of images</li>
        <li>🔒 Privacy-first storage</li>
        <li>⚡ Authentic physics</li>
        <li>👥 Built for large groups</li>
        <li>🌍 65 languages</li>
        </ul>`
    },
    random: {
        title: '🎲 Random Picker',
        body: `<p>Use the wheel to pick random names, numbers, or any entries you add!</p>
        <p>Perfect for raffles, giveaways, and random selections.</p>`
    },
    classroom: {
        title: '📚 Classroom',
        body: `<p>Random name picker in the classroom — pick which student will answer the next question.</p>
        <p>Teachers love using our wheel to keep students engaged!</p>`
    },
    giveaway: {
        title: '🎁 Giveaway',
        body: `<p>If you are a retailer, spin the wheel to pick which loyal customer will get the monthly giveaway.</p>
        <p>Perfect for contests and promotions!</p>`
    },
    meetings: {
        title: '🤝 Meetings',
        body: `<p>Random name picker at work — in your daily standup meeting, randomize who speaks first.</p>
        <p>Keep meetings fair and engaging!</p>`
    },
    games: {
        title: '🎮 Games',
        body: `<p>Use the wheel for game nights, character builds, and in-game challenges.</p>
        <p>Streamers use our wheel for viewer giveaways!</p>`
    },
    dinner: {
        title: '🍕 Dinner',
        body: `<p>If you can't agree on what to have for dinner, put the alternatives on the wheel and spin.</p>
        <p>Let the wheel decide what to eat!</p>`
    },
    todo: {
        title: '✅ To-Do',
        body: `<p>If you are overwhelmed by your to do items, put them on a wheel and spin to find which one to start with.</p>
        <p>Make your to-do list more fun!</p>`
    },
    party: {
        title: '🎉 Party',
        body: `<p>Lucky draw name picker at a party — put all your friends' names on the wheel and spin to pick who will go first in a game.</p>`
    },
    streaming: {
        title: '📺 Streaming',
        body: `<p>Use the wheel in OBS or Streamlabs for in-game challenges, character builds, and viewer giveaways.</p>
        <p>Add as a browser source in your streaming software!</p>`
    },
    more: {
        title: 'More ▼',
        body: `<p>Explore more features and uses of Wheel of Names!</p>
        <ul>
        <li>🎓 Education</li>
        <li>🏢 Corporate</li>
        <li>🎮 Gaming</li>
        <li>🎉 Events</li>
        <li>📊 Analytics</li>
        </ul>`
    },
    new: {
        title: '📄 New Wheel',
        body: `<p>Create a new wheel. This will clear your current entries.</p>
        <button onclick="if(confirm('Create new wheel?')){entries=['Beatrix','Hanna','Fatima','Gabriel','Diya','Eric','Charles'];spinCount=0;lastWinner=null;document.getElementById('spinCount').textContent='0';document.getElementById('winnerBadge').textContent='🏆 Winner: —';renderEntries();closeModal();}" class="modal-btn">Create New Wheel</button>`
    },
    open: {
        title: '📂 Open Wheel',
        body: `<p>Open a saved wheel from your device.</p>
        <button onclick="importJson();closeModal();" class="modal-btn">📂 Import from JSON</button>`
    },
    share: {
        title: '🔗 Share Wheel',
        body: `<p>Generate a shareable link for your current wheel.</p>
        <div class="share-box"><code>https://wheelofnames.com/share/abcd1234</code></div>
        <button onclick="navigator.clipboard.writeText('https://wheelofnames.com/share/abcd1234').then(()=>alert('✅ Copied!'))" class="modal-btn">📋 Copy Link</button>`
    },
    gallery: {
        title: '🖼️ Gallery',
        body: `<p>Browse public wheels created by other users.</p>
        <div class="gallery-grid">
        <div class="gallery-item">🎡 Class Picker</div>
        <div class="gallery-item">🎁 Giveaway 2026</div>
        <div class="gallery-item">🏆 Team Draft</div>
        <div class="gallery-item">🎮 Game Night</div>
        </div>`
    },
    preferences: {
        title: '⚙️ Preferences',
        body: `
        <div class="pref-group">
        <label><input type="checkbox" checked /> Enable Sound</label>
        <label><input type="checkbox" checked /> Ticking Sound</label>
        <label><input type="checkbox" /> Spin Slowly</label>
        <label><input type="checkbox" checked /> Show Title</label>
        <div>
        <label>Volume: <span id="volDisplay">50</span>%</label>
        <input type="range" min="0" max="100" value="50" oninput="document.getElementById('volDisplay').textContent=this.value" />
        </div>
        </div>`
    },
    language: {
        title: '🌐 Language',
        body: `<p>Choose your preferred language. Available in 65 languages.</p>
        <div class="lang-grid">
        <button class="lang-btn active">English</button>
        <button class="lang-btn">हिन्दी</button>
        <button class="lang-btn">Español</button>
        <button class="lang-btn">Français</button>
        <button class="lang-btn">Deutsch</button>
        <button class="lang-btn">中文</button>
        </div>
        <p style="font-size:12px;color:#9ca3af;">+ 59 more languages available</p>`
    },
    feedback: {
        title: '💬 Feedback',
        body: `<p>We'd love to hear your thoughts!</p>
        <textarea class="feedback-text" placeholder="Your feedback..."></textarea>
        <button onclick="alert('✅ Thank you for your feedback!')" class="modal-btn">Submit Feedback</button>`
    },
    faq: {
        title: '❓ FAQ',
        body: `
        <h3>Is the wheel truly random?</h3>
        <p>Yes! We use <code>crypto.getRandomValues()</code> for cryptographically secure randomness.</p>
        <h3>Can I use the wheel in OBS?</h3>
        <p>Yes! Add as a browser source in OBS or Streamlabs.</p>
        <h3>Is my data private?</h3>
        <p>Yes! We comply with GDPR, CCPA, and industry best practices.</p>
        <h3>How many entries can I have?</h3>
        <p>Unlimited! The wheel handles thousands of names.</p>`
    },
    import: {
        title: '📊 Import Google spreadsheet',
        body: `<p>Import entries directly from Google Sheets.</p>
        <div class="import-box">
        <p>Paste your Google Sheets URL:</p>
        <input type="text" placeholder="https://docs.google.com/spreadsheets/d/..." />
        </div>
        <button onclick="alert('📊 Import from Google Sheets coming soon!')" class="modal-btn">Import</button>`
    },
    account: {
        title: '👤 My Account',
        body: `
        <div class="account-card">
        <div class="avatar">U</div>
        <div>
        <div class="name">User</div>
        <div class="email">user@example.com</div>
        </div>
        </div>
        <div class="account-actions">
        <button>📝 Edit Profile</button>
        <button>🔑 Change Password</button>
        <button>📊 My Wheels</button>
        <button>🚪 Logout</button>
        </div>`
    },
    customize: {
        title: '🎨 Customize',
        body: `
        <div class="customize-group">
        <div>
        <label>🔊 Sound</label>
        <label><input type="checkbox" checked id="soundToggle" /> Enable Sound</label>
        <label><input type="checkbox" checked id="tickToggle" /> Ticking Sound</label>
        <label><input type="checkbox" /> Spin slowly</label>
        <label><input type="checkbox" checked /> Show title</label>
        </div>
        <div>
        <label>⏱️ Spin time (seconds)</label>
        <div class="radio-group">
        <button class="radio-btn">1</button>
        <button class="radio-btn active">10</button>
        <button class="radio-btn">20</button>
        <button class="radio-btn">30</button>
        <button class="radio-btn">40</button>
        <button class="radio-btn">50</button>
        <button class="radio-btn">60</button>
        </div>
        </div>
        <div>
        <label>📏 Max names visible</label>
        <div class="radio-group">
        <button class="radio-btn">4</button>
        <button class="radio-btn active">100</button>
        <button class="radio-btn">200</button>
        <button class="radio-btn">300</button>
        <button class="radio-btn">400</button>
        <button class="radio-btn">500</button>
        <button class="radio-btn">600</button>
        <button class="radio-btn">700</button>
        <button class="radio-btn">800</button>
        <button class="radio-btn">900</button>
        <button class="radio-btn">1000</button>
        </div>
        <div class="note">All names have the same chance of winning</div>
        </div>
        <div class="customize-actions">
        <button onclick="closeModal()" class="cancel-btn">Cancel</button>
        <button onclick="closeModal()" class="ok-btn">OK</button>
        </div>
        </div>`
    },
    privacy: {
        title: '🔒 Privacy Policy',
        body: `
        <h3>1. Information We Collect</h3>
        <p>We collect information you provide directly to us, such as your name and email address when you register for an account. We also collect information about your use of our services, such as the names you add to the wheel and your spin history.</p>

        <h3>2. How We Use Your Information</h3>
        <p>We use the information we collect to provide, maintain, and improve our services, to develop new ones, and to protect Wheel of Names. We do not sell or share your personal information with third parties for their marketing purposes without your consent.</p>

        <h3>3. Data Storage</h3>
        <p>Your data (entries, spin counts) is stored locally on your device using your browser's local storage. We do not store your personal data on our servers unless you explicitly choose to save it to the cloud.</p>

        <h3>4. Cookies and Tracking</h3>
        <p>We use cookies to remember your preferences (like your saved wheels) and to show you relevant Google Ads. You can disable cookies in your browser settings, but some features may not work properly.</p>

        <h3>5. Contact Us</h3>
        <p>If you have any questions about this Privacy Policy, please contact us at <strong>prahalad773767@gmail.com</strong>.</p>

        <p style="font-size:12px; color:#9ca3af; margin-top:15px;">Last updated: August 2026</p>
        `
    },
    terms: {
        title: '📜 Terms & Conditions',
        body: `
        <h3>1. Acceptance of Terms</h3>
        <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>

        <h3>2. Use of Service</h3>
        <p>Our Wheel of Names tool is provided for entertainment and decision-making purposes. While we strive for accuracy and randomness, we do not guarantee that the results will meet your specific expectations.</p>

        <h3>3. User Conduct</h3>
        <p>You agree not to use the service for any illegal or harmful purposes. You are solely responsible for the names and entries you input into the wheel.</p>

        <h3>4. Intellectual Property</h3>
        <p>The design, layout, and code of this website are the exclusive property of Wheel of Names. You may not copy, reproduce, or distribute any part of this website without our prior written permission.</p>

        <h3>5. Limitation of Liability</h3>
        <p>Wheel of Names is not liable for any damages or losses resulting from the use of this website or the information it provides. Use the service at your own risk.</p>

        <h3>6. Changes to Terms</h3>
        <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on this page.</p>

        <p style="font-size:12px; color:#9ca3af; margin-top:15px;">Last updated: August 2026</p>
        `
    }
};

function openModal(type) {
    const overlay = document.getElementById('modalOverlay');
    const content = modalContent[type];
    if (!content) return;
    document.getElementById('modalTitle').textContent = content.title;
    document.getElementById('modalBody').innerHTML = content.body;
    overlay.classList.add('open');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        document.getElementById('sidebarPanel').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('open');
    }
});