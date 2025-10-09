// My Dorm - Aesthetic Progression & Study Lifestyle System
// Transform studying into a lifestyle journey

// Player data
let playerData = JSON.parse(localStorage.getItem('dormData') || JSON.stringify({
    totalXP: parseInt(localStorage.getItem('trainingXP') || '0'),
    studyPoints: parseInt(localStorage.getItem('studyPoints') || '500'),
    currentTier: 1,
    ownedCollectibles: [],
    dormLayout: {
        time: 'morning',
        furniture: ['desk', 'window'],
        decorations: []
    },
    prestigeScore: 0
}));

// Level-based aesthetic themes system
const aestheticThemes = [
    {
        levelRange: '1-5',
        minLevel: 1,
        maxLevel: 5,
        xpRequired: 0,
        name: 'Minimal Student',
        title: 'Freshman Dreamer',
        unlocks: ['Plastic chair', 'Laptop', 'Bright dorm', 'Simple poster'],
        vibe: 'Bright lighting, basic necessities',
        color: '#f5f5f5',
        ambient: 'Quiet room tone',
        effects: ['Basic lighting'],
        xpBoost: 0
    },
    {
        levelRange: '6-10',
        minLevel: 6,
        maxLevel: 10,
        xpRequired: 1000,
        name: 'Cozy Focus',
        title: 'Candlelight Scholar',
        unlocks: ['Candlelight', 'Small bookshelf', 'Ivy plant', 'Warm lamp'],
        vibe: 'Soft glow, natural elements',
        color: '#e8dcc8',
        ambient: 'Gentle crackling',
        effects: ['Candle flicker', 'Soft shadows'],
        xpBoost: 2
    },
    {
        levelRange: '11-15',
        minLevel: 11,
        maxLevel: 15,
        xpRequired: 3000,
        name: 'Dark Academia',
        title: 'Dean\'s List',
        unlocks: ['Wooden desk', 'Old books', 'Moody lamp', 'Vintage rug'],
        vibe: 'Rich browns, intellectual atmosphere',
        color: '#8b7355',
        ambient: 'Page turning, clock ticking',
        effects: ['Dust particles', 'Warm glow', 'Book stacks'],
        xpBoost: 5
    },
    {
        levelRange: '16-20',
        minLevel: 16,
        maxLevel: 20,
        xpRequired: 6000,
        name: 'Scholarly Elite',
        title: 'Tenured Thinker',
        unlocks: ['Leather chair', 'Antique globe', 'Typewriter', 'Oil paintings'],
        vibe: 'Refined elegance, classic study',
        color: '#6b5d4f',
        ambient: 'Typewriter clacks, soft jazz',
        effects: ['Sunbeam rays', 'Shadow depth', 'Ambient particles'],
        xpBoost: 8
    },
    {
        levelRange: '21-25',
        minLevel: 21,
        maxLevel: 25,
        xpRequired: 10000,
        name: 'Research Royalty',
        title: 'Master Scholar',
        unlocks: ['Private library', 'Gothic windows', 'Fireplace', 'Grand bookcase'],
        vibe: 'Majestic, knowledge temple',
        color: '#4a4035',
        ambient: 'Crackling fire, rain on windows',
        effects: ['Fire glow', 'Window reflections', 'Book shimmer'],
        xpBoost: 12
    },
    {
        levelRange: '26+',
        minLevel: 26,
        maxLevel: 999,
        xpRequired: 15000,
        name: 'Philosopher\'s Sanctum',
        title: 'Living Legend',
        unlocks: ['Massive book walls', 'Sunlight effects', 'Balcony view', 'Chandelier'],
        vibe: 'Ultimate scholarly paradise',
        color: '#3a342e',
        ambient: 'Birds chirping, distant bells',
        effects: ['Volumetric lighting', 'Floating dust', 'Dynamic shadows', 'Window views'],
        xpBoost: 15
    }
];

// Calculate player level from XP (100 XP per level)
function calculateLevel(xp) {
    return Math.floor(xp / 100) + 1;
}

// Get current theme based on level
function getCurrentTheme(level) {
    for (let theme of aestheticThemes) {
        if (level >= theme.minLevel && level <= theme.maxLevel) {
            return theme;
        }
    }
    return aestheticThemes[aestheticThemes.length - 1]; // Max theme
}

// Legacy tier system for backward compatibility
const tiers = aestheticThemes.map((theme, index) => ({
    tier: index + 1,
    name: theme.name,
    xpRequired: theme.xpRequired,
    unlocks: theme.unlocks,
    vibe: theme.vibe,
    color: theme.color
}));

// Collectibles catalog
const collectibles = [
    {
        id: 'candle',
        name: 'Candle of Focus',
        icon: '🕯️',
        category: 'Lighting',
        effect: '+5% XP per lecture',
        description: 'Flickering candlelight, warm tone',
        cost: 200,
        xpBonus: 5
    },
    {
        id: 'ivy',
        name: 'Potted Ivy',
        icon: '🌿',
        category: 'Nature',
        effect: '+5% Study XP',
        description: 'Symbol of steady growth',
        cost: 150,
        xpBonus: 5
    },
    {
        id: 'typewriter',
        name: 'Vintage Typewriter',
        icon: '⌨️',
        category: 'Desk Item',
        effect: '+10% Essay Score',
        description: 'Retro scholarly flair',
        cost: 350,
        xpBonus: 10
    },
    {
        id: 'coffee',
        name: 'Coffee Set',
        icon: '☕',
        category: 'Food/Drink',
        effect: 'Temp +10% XP boost',
        description: 'Caffeine Buff for 10 minutes',
        cost: 100,
        xpBonus: 10
    },
    {
        id: 'record',
        name: 'Record Player',
        icon: '📻',
        category: 'Sound',
        effect: 'Ambient music unlocks',
        description: 'Lofi Study Beats, Classical Focus',
        cost: 400,
        xpBonus: 0
    },
    {
        id: 'journal',
        name: 'Journal Stack',
        icon: '📔',
        category: 'Decoration',
        effect: '+1 Study Upload Slot',
        description: 'Symbolizes productivity',
        cost: 250,
        xpBonus: 0
    },
    {
        id: 'globe',
        name: 'Antique Globe',
        icon: '🌍',
        category: 'Decoration',
        effect: '+3% Geography XP',
        description: 'Classic academic piece',
        cost: 300,
        xpBonus: 3
    },
    {
        id: 'telescope',
        name: 'Desktop Telescope',
        icon: '🔭',
        category: 'Decoration',
        effect: '+5% Science XP',
        description: 'Peer into the cosmos',
        cost: 450,
        xpBonus: 5
    },
    {
        id: 'books',
        name: 'Leather-Bound Books',
        icon: '📚',
        category: 'Decoration',
        effect: '+2% Reading XP',
        description: 'Classic library aesthetic',
        cost: 200,
        xpBonus: 2
    },
    {
        id: 'lamp',
        name: 'Banker\'s Lamp',
        icon: '💡',
        category: 'Lighting',
        effect: '+3% Night Study XP',
        description: 'Green glass shade, brass base',
        cost: 275,
        xpBonus: 3
    },
    {
        id: 'quill',
        name: 'Quill & Inkwell',
        icon: '🪶',
        category: 'Desk Item',
        effect: '+5% Writing XP',
        description: 'Old-world scholarly charm',
        cost: 175,
        xpBonus: 5
    },
    {
        id: 'clock',
        name: 'Grandfather Clock',
        icon: '🕰️',
        category: 'Furniture',
        effect: '+10 Prestige',
        description: 'Timeless elegance',
        cost: 500,
        prestigeBonus: 10
    },
    {
        id: 'tea',
        name: 'Tea Service',
        icon: '🫖',
        category: 'Food/Drink',
        effect: 'Calm buff +5% focus',
        description: 'Refined study sessions',
        cost: 150,
        xpBonus: 5
    },
    {
        id: 'rug',
        name: 'Persian Rug',
        icon: '🧶',
        category: 'Decoration',
        effect: '+15 Prestige',
        description: 'Adds warmth and luxury',
        cost: 600,
        prestigeBonus: 15
    },
    {
        id: 'painting',
        name: 'Classical Painting',
        icon: '🖼️',
        category: 'Decoration',
        effect: '+10 Prestige',
        description: 'Museum-quality art',
        cost: 400,
        prestigeBonus: 10
    },
    {
        id: 'fireplace',
        name: 'Reading Nook Fireplace',
        icon: '🔥',
        category: 'Furniture',
        effect: '+8% Winter XP',
        description: 'Cozy crackling warmth',
        cost: 800,
        xpBonus: 8
    },
    {
        id: 'armchair',
        name: 'Leather Armchair',
        icon: '🪑',
        category: 'Furniture',
        effect: '+5 Prestige',
        description: 'Perfect for deep reading',
        cost: 350,
        prestigeBonus: 5
    },
    {
        id: 'violin',
        name: 'Violin Display',
        icon: '🎻',
        category: 'Decoration',
        effect: '+7% Music XP',
        description: 'Cultural sophistication',
        cost: 550,
        xpBonus: 7
    },
    {
        id: 'map',
        name: 'Vintage World Map',
        icon: '🗺️',
        category: 'Decoration',
        effect: '+4% History XP',
        description: 'Explore the past',
        cost: 225,
        xpBonus: 4
    },
    {
        id: 'microscope',
        name: 'Brass Microscope',
        icon: '🔬',
        category: 'Desk Item',
        effect: '+6% Biology XP',
        description: 'Scientific elegance',
        cost: 425,
        xpBonus: 6
    },
    {
        id: 'hourglass',
        name: 'Sand Hourglass',
        icon: '⏳',
        category: 'Desk Item',
        effect: 'Time management +3%',
        description: 'Track study sessions',
        cost: 175,
        xpBonus: 3
    },
    {
        id: 'chess',
        name: 'Chess Set',
        icon: '♟️',
        category: 'Decoration',
        effect: '+5% Logic XP',
        description: 'Strategic thinking',
        cost: 300,
        xpBonus: 5
    },
    {
        id: 'plant2',
        name: 'Monstera Plant',
        icon: '🪴',
        category: 'Nature',
        effect: '+3% Focus',
        description: 'Brings life to space',
        cost: 125,
        xpBonus: 3
    },
    {
        id: 'bookstand',
        name: 'Wooden Book Stand',
        icon: '📖',
        category: 'Desk Item',
        effect: '+4% Reading XP',
        description: 'Ergonomic study aid',
        cost: 200,
        xpBonus: 4
    }
];

// Initialize display
function initializeDorm() {
    updateStats();
    renderTiers();
    renderCollectibles();
    renderDormScene();
    calculatePrestige();
}

// Update stats display
function updateStats() {
    const currentLevel = calculateLevel(playerData.totalXP);
    const currentTheme = getCurrentTheme(currentLevel);
    const nextLevel = currentLevel + 1;
    const xpForNextLevel = nextLevel * 100;
    const xpProgress = playerData.totalXP - (currentLevel - 1) * 100;
    
    document.getElementById('total-xp').textContent = playerData.totalXP.toLocaleString();
    document.getElementById('study-points').textContent = playerData.studyPoints.toLocaleString();
    document.getElementById('current-tier').textContent = `Lv ${currentLevel}`;
    document.getElementById('collectibles-owned').textContent = `${playerData.ownedCollectibles.length}/${collectibles.length}`;
    document.getElementById('prestige-rank').textContent = currentTheme.title;
    
    // Show XP boost from aesthetic
    const xpBoostDisplay = currentTheme.xpBoost > 0 ? ` (+${currentTheme.xpBoost}% XP)` : '';
    const tierElement = document.getElementById('current-tier');
    if (tierElement && xpBoostDisplay) {
        tierElement.title = `${currentTheme.name} ${xpBoostDisplay}`;
    }
}

// Render tier progression
function renderTiers() {
    const container = document.getElementById('tier-list');
    
    container.innerHTML = tiers.map((tier, index) => {
        const tierNum = index + 1;
        const isActive = playerData.currentTier === tierNum;
        const isLocked = playerData.totalXP < tier.xpRequired;
        const canUnlock = playerData.totalXP >= tier.xpRequired && !isActive && tierNum === playerData.currentTier + 1;
        
        return `
            <div class="tier-item ${isActive ? 'active' : ''} ${isLocked && tierNum > playerData.currentTier ? 'locked' : ''}" 
                 onclick="${canUnlock ? `unlockTier(${tierNum})` : 'void(0)'}">
                <div class="tier-name">Tier ${['I', 'II', 'III', 'IV', 'V'][index]}: ${tier.name}</div>
                <div class="tier-requirement">
                    ${isActive ? '✅ Current Tier' : isLocked ? `🔒 ${tier.xpRequired.toLocaleString()} XP Required` : canUnlock ? '🎯 Click to Unlock!' : '✓ Unlocked'}
                </div>
                <div style="font-size: 0.8rem; color: #888; margin-top: 0.3rem;">${tier.vibe}</div>
            </div>
        `;
    }).join('');
}

// Unlock new tier
window.unlockTier = function(tierNum) {
    if (playerData.totalXP >= tiers[tierNum - 1].xpRequired) {
        playerData.currentTier = tierNum;
        saveDormData();
        updateStats();
        renderTiers();
        renderDormScene();
        showNotification('🎉 Tier Unlocked!', `Welcome to ${tiers[tierNum - 1].name}!`);
    }
};

// Render collectibles shop
function renderCollectibles() {
    const container = document.getElementById('collectibles-grid');
    
    container.innerHTML = collectibles.map(item => {
        const owned = playerData.ownedCollectibles.includes(item.id);
        const canAfford = playerData.studyPoints >= item.cost;
        
        return `
            <div class="collectible-card ${owned ? 'owned' : !canAfford ? 'locked' : ''}" 
                 onclick="${!owned && canAfford ? `purchaseCollectible('${item.id}')` : 'void(0)'}">
                <div class="collectible-icon">${item.icon}</div>
                <div class="collectible-name">${item.name}</div>
                <div class="collectible-effect">${item.effect}</div>
                <div class="collectible-cost">
                    ${owned ? '✅ Owned' : `💰 ${item.cost} SP`}
                </div>
                ${owned ? '' : `<div style="font-size: 0.75rem; color: #666; margin-top: 0.3rem;">${item.description}</div>`}
            </div>
        `;
    }).join('');
}

// Purchase collectible
window.purchaseCollectible = function(itemId) {
    const item = collectibles.find(c => c.id === itemId);
    
    if (!item || playerData.ownedCollectibles.includes(itemId)) {
        return;
    }
    
    if (playerData.studyPoints >= item.cost) {
        playerData.studyPoints -= item.cost;
        playerData.ownedCollectibles.push(itemId);
        
        saveDormData();
        updateStats();
        renderCollectibles();
        renderDormScene();
        calculatePrestige();
        
        showNotification('🎨 Item Purchased!', `${item.name} added to your collection!`);
    } else {
        showNotification('💰 Not Enough Points', `You need ${item.cost} Study Points to purchase this item.`);
    }
};

// Render dorm scene
function renderDormScene() {
    const scene = document.getElementById('dorm-scene');
    const tier = tiers[playerData.currentTier - 1];
    
    // Clear scene
    scene.innerHTML = '<div class="ambient-light" id="ambient-light"></div>';
    
    // Set background color based on tier
    scene.style.background = `linear-gradient(180deg, ${tier.color}22 0%, ${tier.color}44 100%)`;
    
    // Add window
    const window = document.createElement('div');
    window.className = `dorm-item window ${playerData.dormLayout.time === 'night' ? 'night' : ''}`;
    scene.appendChild(window);
    
    // Add desk (always present)
    const desk = document.createElement('div');
    desk.className = 'dorm-item desk';
    scene.appendChild(desk);
    
    // Add tier-specific furniture
    if (playerData.currentTier >= 2) {
        const bookshelf = document.createElement('div');
        bookshelf.className = 'dorm-item bookshelf';
        scene.appendChild(bookshelf);
    }
    
    // Add owned collectibles
    playerData.ownedCollectibles.forEach((itemId, index) => {
        const item = collectibles.find(c => c.id === itemId);
        if (!item) return;
        
        const collectibleEl = document.createElement('div');
        collectibleEl.className = 'dorm-item';
        collectibleEl.style.cssText = `
            top: ${80 + (index % 3) * 60}px;
            left: ${300 + (index % 4) * 80}px;
            font-size: 2rem;
        `;
        collectibleEl.textContent = item.icon;
        scene.appendChild(collectibleEl);
    });
    
    // Special effects for certain items
    if (playerData.ownedCollectibles.includes('candle')) {
        const candle = document.createElement('div');
        candle.className = 'dorm-item candle';
        scene.appendChild(candle);
    }
    
    if (playerData.ownedCollectibles.includes('ivy') || playerData.ownedCollectibles.includes('plant2')) {
        const plant = document.createElement('div');
        plant.className = 'dorm-item plant';
        scene.appendChild(plant);
    }
}

// Set time/atmosphere
window.setTime = function(time) {
    playerData.dormLayout.time = time;
    
    // Update button states
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update scene
    const scene = document.getElementById('dorm-scene');
    const ambientLight = document.getElementById('ambient-light');
    const window = scene.querySelector('.window');
    
    switch(time) {
        case 'morning':
            if (window) window.classList.remove('night');
            ambientLight.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,215,0,0.2) 0%, transparent 50%)';
            break;
        case 'golden':
            if (window) window.classList.remove('night');
            ambientLight.style.background = 'radial-gradient(circle at 50% 50%, rgba(255,165,0,0.3) 0%, transparent 60%)';
            break;
        case 'night':
            if (window) window.classList.add('night');
            ambientLight.style.background = 'radial-gradient(circle at 40% 40%, rgba(100,100,255,0.1) 0%, transparent 50%)';
            break;
        case 'cafe':
            if (window) window.classList.remove('night');
            ambientLight.style.background = 'radial-gradient(circle at 60% 60%, rgba(139,69,19,0.2) 0%, transparent 50%)';
            break;
    }
    
    saveDormData();
};

// Calculate prestige
function calculatePrestige() {
    let prestige = 0;
    
    // Base prestige from tier
    prestige += (playerData.currentTier - 1) * 20;
    
    // Prestige from collectibles
    playerData.ownedCollectibles.forEach(itemId => {
        const item = collectibles.find(c => c.id === itemId);
        if (item && item.prestigeBonus) {
            prestige += item.prestigeBonus;
        }
    });
    
    // Bonus for collection completion
    const completionPercent = (playerData.ownedCollectibles.length / collectibles.length) * 100;
    prestige += Math.floor(completionPercent / 10);
    
    playerData.prestigeScore = prestige;
    
    // Update display
    const maxPrestige = 200;
    const percent = Math.min((prestige / maxPrestige) * 100, 100);
    document.getElementById('prestige-fill').style.width = percent + '%';
    document.getElementById('prestige-fill').textContent = Math.round(percent) + '%';
    
    saveDormData();
}

// Save design
window.saveDesign = function() {
    saveDormData();
    showNotification('💾 Design Saved!', 'Your aesthetic study space has been saved.');
};

// Save dorm data
function saveDormData() {
    localStorage.setItem('dormData', JSON.stringify(playerData));
    localStorage.setItem('studyPoints', playerData.studyPoints.toString());
}

// Show notification
function showNotification(title, message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #d4af37, #b8941f);
        color: #1a1a1a;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <div style="font-weight: bold; font-size: 1.2rem; margin-bottom: 0.5rem;">${title}</div>
        <div>${message}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 4000);
}

// Award study points from external sources
window.awardStudyPoints = function(points, reason) {
    playerData.studyPoints += points;
    playerData.totalXP = parseInt(localStorage.getItem('trainingXP') || '0');
    saveDormData();
    updateStats();
    renderTiers();
    showNotification('💰 Study Points Earned!', `+${points} SP for ${reason}`);
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initializeDorm();
});
