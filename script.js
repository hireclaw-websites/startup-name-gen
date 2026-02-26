// Startup Name Generator Logic

// Word banks for each category
const wordBanks = {
    tech: ['code', 'byte', 'data', 'cloud', 'sync', 'node', 'api', 'dev', 'stack', 'bit', 'chip', 'wire', 'net', 'web', 'app', 'soft', 'hard', 'tech', 'cyber', 'digital'],
    food: ['bite', 'taste', 'flavor', 'chef', 'cook', 'dish', 'meal', 'eats', 'feast', 'yum', 'nom', 'spice', 'fresh', 'sweet', 'savor', 'crave', 'munch', 'snack', 'plate', 'fork'],
    fashion: ['style', 'chic', 'vogue', 'trend', 'moda', 'couture', 'glam', 'fab', 'drip', 'fit', 'look', 'wear', 'threads', 'drape', 'stitch', 'sew', 'lace', 'silk', 'velvet', 'suede'],
    crypto: ['block', 'chain', 'coin', 'token', 'hash', 'mine', 'vault', 'ledger', 'decent', 'crypto', 'bit', 'ether', 'swap', 'trade', 'yield', 'stake', 'mint', 'wallet', 'node', 'dao'],
    ai: ['neural', 'brain', 'mind', 'cortex', 'synapse', 'intel', 'cogni', 'think', 'learn', 'smart', 'bot', 'agent', 'model', 'train', 'infer', 'logic', 'reason', 'sense', 'aware', 'deep'],
    fitness: ['fit', 'gym', 'lift', 'run', 'move', 'active', 'strong', 'flex', 'pump', 'burn', 'sweat', 'train', 'work', 'health', 'vital', 'peak', 'pulse', 'cardio', 'power', 'zen']
};

// Name patterns
const patterns = [
    { prefix: '', suffix: 'ify', transform: (w) => w },
    { prefix: '', suffix: 'ly', transform: (w) => w },
    { prefix: '', suffix: 'io', transform: (w) => w },
    { prefix: '', suffix: 'ai', transform: (w) => w },
    { prefix: '', suffix: 'hub', transform: (w) => w },
    { prefix: '', suffix: 'er', transform: (w) => w },
    { prefix: '', suffix: 'able', transform: (w) => w },
    { prefix: '', suffix: 'ify', transform: (w) => w.slice(0, -1) },
    { prefix: 'get', suffix: '', transform: (w) => w },
    { prefix: 'use', suffix: '', transform: (w) => w },
    { prefix: 'my', suffix: '', transform: (w) => w },
    { prefix: '', suffix: 'box', transform: (w) => w },
    { prefix: '', suffix: 'base', transform: (w) => w },
    { prefix: '', suffix: 'verse', transform: (w) => w }
];

// Additional suffixes for variety
const extraSuffixes = ['app', 'pro', 'co', 'labs', 'inc', 'xyz', 'now', 'up', 'go', 'me'];

let currentCategory = 'tech';
let generatedNames = [];
let savedNames = JSON.parse(localStorage.getItem('savedStartupNames') || '[]');

// DOM Elements
const categoryBtns = document.querySelectorAll('.category-btn');
const generateBtn = document.getElementById('generateBtn');
const resultsList = document.getElementById('resultsList');
const savedList = document.getElementById('savedList');
const savedSection = document.getElementById('savedSection');
const toast = document.getElementById('toast');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateSavedDisplay();
    
    // Category selection
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
        });
    });

    // Generate button
    generateBtn.addEventListener('click', generateNames);
});

function generateNames() {
    const words = wordBanks[currentCategory];
    generatedNames = [];

    for (let i = 0; i < 10; i++) {
        const word = words[Math.floor(Math.random() * words.length)];
        const pattern = patterns[Math.floor(Math.random() * patterns.length)];
        
        let name;
        const transformed = pattern.transform(word);
        
        // Randomly choose pattern type
        const patternType = Math.random();
        
        if (patternType < 0.4) {
            // Standard suffix pattern
            name = transformed + pattern.suffix;
        } else if (patternType < 0.6) {
            // Prefix pattern
            name = pattern.prefix + word;
        } else if (patternType < 0.8) {
            // Extra suffix
            const suffix = extraSuffixes[Math.floor(Math.random() * extraSuffixes.length)];
            name = word + suffix;
        } else {
            // Compound words
            const word2 = words[Math.floor(Math.random() * words.length)];
            name = word + word2;
        }
        
        // Capitalize first letter
        name = name.charAt(0).toUpperCase() + name.slice(1);
        
        // Mock domain availability check
        const isAvailable = Math.random() > 0.3;
        
        generatedNames.push({
            name,
            domain: `${name.toLowerCase()}.com`,
            available: isAvailable,
            category: currentCategory
        });
    }

    displayResults();
}

function displayResults() {
    resultsList.innerHTML = generatedNames.map((item, index) => `
        <div class="name-card">
            <div class="name-info">
                <span class="name-text">${item.name}</span>
                <span class="domain-badge ${item.available ? 'available' : 'taken'}">
                    ${item.available ? '✓ Available' : '✗ Taken'}
                </span>
            </div>
            <div class="name-actions">
                <button class="action-btn ${isSaved(item.name) ? 'liked' : ''}" onclick="toggleSave(${index})">
                    ${isSaved(item.name) ? '★ Saved' : '☆ Save'}
                </button>
                <button class="action-btn" onclick="copyToClipboard('${item.name}')">
                    Copy
                </button>
            </div>
        </div>
    `).join('');
}

function isSaved(name) {
    return savedNames.some(item => item.name === name);
}

function toggleSave(index) {
    const item = generatedNames[index];
    const existingIndex = savedNames.findIndex(s => s.name === item.name);
    
    if (existingIndex >= 0) {
        savedNames.splice(existingIndex, 1);
        showToast(`Removed ${item.name} from saved`);
    } else {
        savedNames.push({ ...item, savedAt: new Date().toISOString() });
        showToast(`Saved ${item.name}`);
    }
    
    localStorage.setItem('savedStartupNames', JSON.stringify(savedNames));
    displayResults();
    updateSavedDisplay();
}

function updateSavedDisplay() {
    if (savedNames.length === 0) {
        savedSection.classList.add('hidden');
        return;
    }
    
    savedSection.classList.remove('hidden');
    savedList.innerHTML = savedNames.map((item, index) => `
        <div class="name-card">
            <div class="name-info">
                <span class="name-text">${item.name}</span>
                <span class="domain-badge ${item.available ? 'available' : 'taken'}">
                    ${item.available ? '✓ Available' : '✗ Taken'}
                </span>
            </div>
            <div class="name-actions">
                <button class="action-btn liked" onclick="removeSaved(${index})">
                    ★ Saved
                </button>
                <button class="action-btn" onclick="copyToClipboard('${item.name}')">
                    Copy
                </button>
            </div>
        </div>
    `).join('');
}

function removeSaved(index) {
    const item = savedNames[index];
    savedNames.splice(index, 1);
    localStorage.setItem('savedStartupNames', JSON.stringify(savedNames));
    updateSavedDisplay();
    displayResults();
    showToast(`Removed ${item.name}`);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`Copied ${text} to clipboard`);
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied ${text} to clipboard`);
    });
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Make functions globally available for onclick handlers
window.toggleSave = toggleSave;
window.removeSaved = removeSaved;
window.copyToClipboard = copyToClipboard;
