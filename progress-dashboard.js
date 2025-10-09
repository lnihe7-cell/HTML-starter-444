// Progress Dashboard System
// Track player progress, badges, skills, and rewards

// Badge Definitions
const badges = [
    {
        id: 'future-scholar',
        name: 'Future Scholar',
        icon: '🎓',
        description: 'Visited 5 campuses',
        requirement: 'colleges-visited',
        threshold: 5,
        reward: 50
    },
    {
        id: 'campus-explorer',
        name: 'Campus Explorer',
        icon: '🗺️',
        description: 'Visited 10 campuses',
        requirement: 'colleges-visited',
        threshold: 10,
        reward: 100
    },
    {
        id: 'university-expert',
        name: 'University Expert',
        icon: '🏛️',
        description: 'Visited 20 campuses',
        requirement: 'colleges-visited',
        threshold: 20,
        reward: 200
    },
    {
        id: 'sat-crusher',
        name: 'SAT Crusher',
        icon: '💪',
        description: 'Scored 90%+ in timed quiz',
        requirement: 'sat-high-score',
        threshold: 90,
        reward: 75
    },
    {
        id: 'perfect-score',
        name: 'Perfect Score',
        icon: '💯',
        description: 'Achieved 1600 on SAT',
        requirement: 'sat-perfect',
        threshold: 1600,
        reward: 500
    },
    {
        id: 'test-taker',
        name: 'Test Taker',
        icon: '📝',
        description: 'Completed 5 practice tests',
        requirement: 'tests-completed',
        threshold: 5,
        reward: 100
    },
    {
        id: 'essay-builder',
        name: 'Essay Builder',
        icon: '✍️',
        description: 'Finished mock application section',
        requirement: 'essay-completed',
        threshold: 1,
        reward: 50
    },
    {
        id: 'bookworm',
        name: 'Bookworm',
        icon: '📚',
        description: 'Studied 10 books in library',
        requirement: 'books-studied',
        threshold: 10,
        reward: 75
    },
    {
        id: 'scholar',
        name: 'Scholar',
        icon: '👨‍🎓',
        description: 'Studied 25 books in library',
        requirement: 'books-studied',
        threshold: 25,
        reward: 150
    },
    {
        id: 'master-student',
        name: 'Master Student',
        icon: '🧙‍♂️',
        description: 'Studied all 50 books',
        requirement: 'books-studied',
        threshold: 50,
        reward: 300
    },
    {
        id: 'training-novice',
        name: 'Training Novice',
        icon: '🥉',
        description: 'Completed first training zone',
        requirement: 'training-zones',
        threshold: 1,
        reward: 30
    },
    {
        id: 'training-master',
        name: 'Training Master',
        icon: '🥇',
        description: 'Mastered all 6 training zones',
        requirement: 'training-zones',
        threshold: 6,
        reward: 250
    },
    {
        id: 'streak-keeper',
        name: 'Streak Keeper',
        icon: '🔥',
        description: '7-day login streak',
        requirement: 'login-streak',
        threshold: 7,
        reward: 100
    },
    {
        id: 'dedicated-student',
        name: 'Dedicated Student',
        icon: '⭐',
        description: '30-day login streak',
        requirement: 'login-streak',
        threshold: 30,
        reward: 500
    },
    {
        id: 'campus-ambassador',
        name: 'Campus Ambassador',
        icon: '🤝',
        description: 'Helped 10 other players',
        requirement: 'players-helped',
        threshold: 10,
        reward: 200
    },
    {
        id: 'math-wizard',
        name: 'Math Wizard',
        icon: '🔢',
        description: '90%+ in Math training zone',
        requirement: 'math-mastery',
        threshold: 90,
        reward: 75
    },
    {
        id: 'vocab-virtuoso',
        name: 'Vocab Virtuoso',
        icon: '📖',
        description: '90%+ in Vocabulary zone',
        requirement: 'vocab-mastery',
        threshold: 90,
        reward: 75
    },
    {
        id: 'reading-master',
        name: 'Reading Master',
        icon: '📚',
        description: '90%+ in Reading zone',
        requirement: 'reading-mastery',
        threshold: 90,
        reward: 75
    },
    {
        id: 'first-steps',
        name: 'First Steps',
        icon: '👣',
        description: 'Started your college journey',
        requirement: 'game-started',
        threshold: 1,
        reward: 25
    },
    {
        id: 'ivy-league-explorer',
        name: 'Ivy League Explorer',
        icon: '🏆',
        description: 'Visited all 8 Ivy League schools',
        requirement: 'ivy-visited',
        threshold: 8,
        reward: 300
    }
];

// Shop Items
const shopItems = [
    {
        id: 'avatar-scholar-hat',
        name: '🎓 Scholar Hat',
        description: 'Classic graduation cap avatar item',
        price: 100,
        type: 'avatar'
    },
    {
        id: 'avatar-glasses',
        name: '👓 Smart Glasses',
        description: 'Look the part of a scholar',
        price: 75,
        type: 'avatar'
    },
    {
        id: 'avatar-backpack',
        name: '🎒 Study Backpack',
        description: 'Essential for campus tours',
        price: 125,
        type: 'avatar'
    },
    {
        id: 'badge-gold-star',
        name: '⭐ Gold Star Badge',
        description: 'Show off your excellence',
        price: 150,
        type: 'badge'
    },
    {
        id: 'badge-trophy',
        name: '🏆 Trophy Badge',
        description: 'Champion status',
        price: 200,
        type: 'badge'
    },
    {
        id: 'perk-double-xp',
        name: '2️⃣ Double XP (24h)',
        description: 'Earn 2x XP for 24 hours',
        price: 250,
        type: 'perk'
    },
    {
        id: 'perk-sat-retake',
        name: '📝 Free SAT Retake',
        description: 'One free SAT retake',
        price: 50,
        type: 'perk'
    },
    {
        id: 'perk-unlock-university',
        name: '🔓 Unlock Any University',
        description: 'Instant unlock for one university',
        price: 300,
        type: 'perk'
    },
    {
        id: 'accessory-calculator',
        name: '🧮 Golden Calculator',
        description: 'Math mastery symbol',
        price: 100,
        type: 'accessory'
    },
    {
        id: 'accessory-notebook',
        name: '📓 Legendary Notebook',
        description: 'For the ultimate note-taker',
        price: 125,
        type: 'accessory'
    },
    {
        id: 'theme-dark-mode',
        name: '🌙 Dark Mode Theme',
        description: 'Study late into the night',
        price: 200,
        type: 'theme'
    },
    {
        id: 'theme-ivy-league',
        name: '🏛️ Ivy League Theme',
        description: 'Prestigious color scheme',
        price: 250,
        type: 'theme'
    }
];

// Skills Tracking
const skills = [
    { id: 'math', name: 'Mathematics', icon: '🔢', level: 0, xp: 0, maxXp: 1000 },
    { id: 'reading', name: 'Reading Comprehension', icon: '📚', level: 0, xp: 0, maxXp: 1000 },
    { id: 'writing', name: 'Writing & Grammar', icon: '✍️', level: 0, xp: 0, maxXp: 1000 },
    { id: 'vocabulary', name: 'Vocabulary', icon: '📖', level: 0, xp: 0, maxXp: 1000 },
    { id: 'science', name: 'Science Reasoning', icon: '🔬', level: 0, xp: 0, maxXp: 1000 },
    { id: 'college-research', name: 'College Research', icon: '🏛️', level: 0, xp: 0, maxXp: 1000 }
];

// Initialize Progress Data
function initializeProgress() {
    // Get existing data or create new
    let progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
    
    // Set defaults
    if (!progress.collegesVisited) progress.collegesVisited = [];
    if (!progress.testsCompleted) progress.testsCompleted = 0;
    if (!progress.booksStudied) progress.booksStudied = 0;
    if (!progress.trainingZones) progress.trainingZones = 0;
    if (!progress.badgesEarned) progress.badgesEarned = [];
    if (!progress.skillsData) progress.skillsData = skills;
    if (!progress.studyCoins) progress.studyCoins = 0;
    if (!progress.ownedItems) progress.ownedItems = [];
    if (!progress.activityLog) progress.activityLog = [];
    if (!progress.playersHelped) progress.playersHelped = 0;
    if (!progress.loginStreak) {
        progress.loginStreak = {
            current: 0,
            lastLogin: null,
            longest: 0
        };
    }
    if (!progress.gameStarted) {
        progress.gameStarted = true;
        addActivity('🎮 Started your college journey!');
        checkAndAwardBadge('first-steps');
    }
    
    // Update streak
    updateLoginStreak(progress);
    
    localStorage.setItem('playerProgress', JSON.stringify(progress));
    return progress;
}

// Update Login Streak
function updateLoginStreak(progress) {
    const today = new Date().toDateString();
    const lastLogin = progress.loginStreak.lastLogin;
    
    if (lastLogin !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        if (lastLogin === yesterdayStr) {
            // Consecutive day
            progress.loginStreak.current++;
        } else if (lastLogin !== null) {
            // Streak broken
            progress.loginStreak.current = 1;
        } else {
            // First login
            progress.loginStreak.current = 1;
        }
        
        progress.loginStreak.lastLogin = today;
        
        if (progress.loginStreak.current > progress.loginStreak.longest) {
            progress.loginStreak.longest = progress.loginStreak.current;
        }
        
        // Award streak coins
        const coins = progress.loginStreak.current * 10;
        progress.studyCoins = (progress.studyCoins || 0) + coins;
        
        addActivity(`🔥 ${progress.loginStreak.current}-day streak! Earned ${coins} Study Coins`);
        
        // Check streak badges
        if (progress.loginStreak.current >= 7) checkAndAwardBadge('streak-keeper');
        if (progress.loginStreak.current >= 30) checkAndAwardBadge('dedicated-student');
        
        localStorage.setItem('playerProgress', JSON.stringify(progress));
    }
}

// Load and Display Dashboard
function loadDashboard() {
    const progress = initializeProgress();
    
    // Update currency displays
    document.getElementById('gems-total').textContent = localStorage.getItem('gems') || 50;
    document.getElementById('coins-total').textContent = progress.studyCoins || 0;
    document.getElementById('exp-points-total').textContent = localStorage.getItem('explorationPoints') || 0;
    document.getElementById('xp-total').textContent = localStorage.getItem('trainingXP') || 0;
    
    // Update streak
    document.getElementById('streak-days').textContent = progress.loginStreak.current;
    const streakBonus = progress.loginStreak.current * 10;
    document.getElementById('streak-bonus').textContent = `Next login: +${streakBonus + 10} Study Coins`;
    
    // Update stats
    document.getElementById('colleges-visited').textContent = progress.collegesVisited.length;
    document.getElementById('tests-completed').textContent = progress.testsCompleted;
    document.getElementById('skills-mastered').textContent = progress.skillsData.filter(s => s.level >= 5).length;
    document.getElementById('badges-earned').textContent = progress.badgesEarned.length;
    
    // Render badges
    renderBadges(progress);
    
    // Render skills
    renderSkills(progress);
    
    // Render milestones
    renderMilestones(progress);
    
    // Render activity timeline
    renderTimeline(progress);
    
    // Render shop
    renderShop(progress);
}

// Render Badges
function renderBadges(progress) {
    const grid = document.getElementById('badge-grid');
    grid.innerHTML = '';
    
    badges.forEach(badge => {
        const earned = progress.badgesEarned.includes(badge.id);
        const currentValue = getCurrentValue(badge.requirement, progress);
        const progressPercent = Math.min((currentValue / badge.threshold) * 100, 100);
        
        const card = document.createElement('div');
        card.className = `badge-card ${earned ? 'unlocked' : 'locked'}`;
        
        card.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-desc">${badge.description}</div>
            ${earned ? 
                `<div class="badge-progress">✅ Unlocked! +${badge.reward} coins</div>` :
                `<div class="badge-progress">${currentValue}/${badge.threshold} (${Math.floor(progressPercent)}%)</div>`
            }
        `;
        
        grid.appendChild(card);
    });
}

// Get Current Value for Badge Requirements
function getCurrentValue(requirement, progress) {
    switch(requirement) {
        case 'colleges-visited': return progress.collegesVisited.length;
        case 'tests-completed': return progress.testsCompleted;
        case 'books-studied': return progress.booksStudied;
        case 'training-zones': return progress.trainingZones;
        case 'login-streak': return progress.loginStreak.current;
        case 'players-helped': return progress.playersHelped;
        case 'sat-high-score': return parseInt(localStorage.getItem('trainingBestAccuracy') || 0);
        case 'sat-perfect': return parseInt(localStorage.getItem('satScore') || 0);
        case 'essay-completed': return localStorage.getItem('essayCompleted') ? 1 : 0;
        case 'math-mastery': return parseInt(localStorage.getItem('mathAccuracy') || 0);
        case 'vocab-mastery': return parseInt(localStorage.getItem('vocabAccuracy') || 0);
        case 'reading-mastery': return parseInt(localStorage.getItem('readingAccuracy') || 0);
        case 'ivy-visited': return (progress.collegesVisited.filter(id => 
            ['harvard', 'yale', 'princeton', 'columbia', 'penn', 'cornell', 'brown', 'dartmouth'].includes(id)
        ).length);
        case 'game-started': return 1;
        default: return 0;
    }
}

// Check and Award Badge
function checkAndAwardBadge(badgeId) {
    const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
    
    if (!progress.badgesEarned.includes(badgeId)) {
        const badge = badges.find(b => b.id === badgeId);
        if (badge) {
            const currentValue = getCurrentValue(badge.requirement, progress);
            
            if (currentValue >= badge.threshold) {
                progress.badgesEarned.push(badgeId);
                progress.studyCoins = (progress.studyCoins || 0) + badge.reward;
                
                addActivity(`🏅 Unlocked "${badge.name}" badge! +${badge.reward} Study Coins`);
                localStorage.setItem('playerProgress', JSON.stringify(progress));
                
                showAchievement(`🏅 ${badge.name}`, `Badge unlocked! +${badge.reward} Study Coins`);
                return true;
            }
        }
    }
    return false;
}

// Render Skills
function renderSkills(progress) {
    const list = document.getElementById('skill-list');
    list.innerHTML = '';
    
    progress.skillsData.forEach(skill => {
        const progressPercent = (skill.xp / skill.maxXp) * 100;
        
        const item = document.createElement('div');
        item.className = 'skill-item';
        
        item.innerHTML = `
            <div class="skill-header">
                <span class="skill-name">${skill.icon} ${skill.name}</span>
                <span class="skill-level">Level ${skill.level}</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progressPercent}%">
                    ${skill.xp}/${skill.maxXp} XP
                </div>
            </div>
        `;
        
        list.appendChild(item);
    });
}

// Render Milestones
function renderMilestones(progress) {
    const satScore = parseInt(localStorage.getItem('satScore') || 0);
    const majorSelected = localStorage.getItem('selectedMajor');
    
    if (satScore > 0) {
        document.getElementById('milestone-sat').classList.add('completed');
    }
    if (majorSelected) {
        document.getElementById('milestone-major').classList.add('completed');
    }
    if (progress.collegesVisited.length >= 5) {
        document.getElementById('milestone-colleges').classList.add('completed');
    }
    if (progress.trainingZones >= 3) {
        document.getElementById('milestone-training').classList.add('completed');
    }
}

// Render Timeline
function renderTimeline(progress) {
    const timeline = document.getElementById('activity-timeline');
    const activities = progress.activityLog.slice(-10).reverse();
    
    if (activities.length === 0) {
        timeline.innerHTML = '<p style="color: #888; text-align: center;">No recent activity. Start exploring!</p>';
        return;
    }
    
    timeline.innerHTML = activities.map(activity => `
        <div class="timeline-item">
            <div class="timeline-date">${activity.date}</div>
            <div class="timeline-event">${activity.event}</div>
        </div>
    `).join('');
}

// Render Shop
function renderShop(progress) {
    const grid = document.getElementById('shop-grid');
    grid.innerHTML = '';
    
    shopItems.forEach(item => {
        const owned = progress.ownedItems.includes(item.id);
        const canAfford = progress.studyCoins >= item.price;
        
        const card = document.createElement('div');
        card.className = `shop-item ${owned ? 'owned' : ''}`;
        
        card.innerHTML = `
            <div class="shop-icon">${item.name.split(' ')[0]}</div>
            <div class="shop-name">${item.name.substring(item.name.indexOf(' ') + 1)}</div>
            <div style="font-size: 0.85rem; color: #666; margin: 0.5rem 0;">${item.description}</div>
            <div class="shop-price">${item.price} 🪙</div>
            ${owned ? 
                '<button class="btn" disabled>✅ Owned</button>' :
                `<button class="btn" ${!canAfford ? 'disabled' : ''} onclick="purchaseItem('${item.id}')">${canAfford ? 'Buy Now' : 'Not Enough Coins'}</button>`
            }
        `;
        
        grid.appendChild(card);
    });
}

// Purchase Item
window.purchaseItem = function(itemId) {
    const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
    const item = shopItems.find(i => i.id === itemId);
    
    if (item && progress.studyCoins >= item.price && !progress.ownedItems.includes(itemId)) {
        progress.studyCoins -= item.price;
        progress.ownedItems.push(itemId);
        
        addActivity(`🛍️ Purchased ${item.name}!`);
        localStorage.setItem('playerProgress', JSON.stringify(progress));
        
        showAchievement('🛍️ Purchase Complete', `You bought ${item.name}!`);
        loadDashboard();
    }
};

// Add Activity to Log
function addActivity(event) {
    const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
    
    if (!progress.activityLog) progress.activityLog = [];
    
    progress.activityLog.push({
        event: event,
        date: new Date().toLocaleString()
    });
    
    // Keep only last 50 activities
    if (progress.activityLog.length > 50) {
        progress.activityLog = progress.activityLog.slice(-50);
    }
    
    localStorage.setItem('playerProgress', JSON.stringify(progress));
}

// Show Achievement Notification
function showAchievement(title, message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.5s;
        max-width: 300px;
    `;
    notification.innerHTML = `
        <div style="font-weight: bold; font-size: 1.2rem; margin-bottom: 0.5rem;">${title}</div>
        <div>${message}</div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 4000);
}

// Helper Functions for Other Pages to Update Progress
window.updateProgress = {
    visitCollege: function(collegeId) {
        const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
        if (!progress.collegesVisited.includes(collegeId)) {
            progress.collegesVisited.push(collegeId);
            progress.studyCoins = (progress.studyCoins || 0) + 10;
            addActivity(`🏛️ Visited ${collegeId} campus`);
            
            // Update college research skill
            const skill = progress.skillsData.find(s => s.id === 'college-research');
            if (skill) {
                skill.xp += 50;
                if (skill.xp >= skill.maxXp) {
                    skill.level++;
                    skill.xp = 0;
                    skill.maxXp = Math.floor(skill.maxXp * 1.5);
                    showAchievement('📈 Level Up!', `College Research is now Level ${skill.level}!`);
                }
            }
            
            localStorage.setItem('playerProgress', JSON.stringify(progress));
            
            // Check badges
            checkAndAwardBadge('future-scholar');
            checkAndAwardBadge('campus-explorer');
            checkAndAwardBadge('university-expert');
            checkAndAwardBadge('ivy-league-explorer');
        }
    },
    
    completeTest: function() {
        const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
        progress.testsCompleted = (progress.testsCompleted || 0) + 1;
        progress.studyCoins = (progress.studyCoins || 0) + 25;
        addActivity('📝 Completed a practice test');
        localStorage.setItem('playerProgress', JSON.stringify(progress));
        
        checkAndAwardBadge('test-taker');
        checkAndAwardBadge('sat-crusher');
        checkAndAwardBadge('perfect-score');
    },
    
    studyBook: function() {
        const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
        progress.booksStudied = (progress.booksStudied || 0) + 1;
        progress.studyCoins = (progress.studyCoins || 0) + 5;
        localStorage.setItem('playerProgress', JSON.stringify(progress));
        
        checkAndAwardBadge('bookworm');
        checkAndAwardBadge('scholar');
        checkAndAwardBadge('master-student');
    },
    
    completeTraining: function(zone) {
        const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
        progress.trainingZones = (progress.trainingZones || 0) + 1;
        progress.studyCoins = (progress.studyCoins || 0) + 20;
        addActivity(`🎮 Completed ${zone} training zone`);
        localStorage.setItem('playerProgress', JSON.stringify(progress));
        
        checkAndAwardBadge('training-novice');
        checkAndAwardBadge('training-master');
    },
    
    awardCoins: function(amount, reason) {
        const progress = JSON.parse(localStorage.getItem('playerProgress') || '{}');
        progress.studyCoins = (progress.studyCoins || 0) + amount;
        if (reason) addActivity(`🪙 Earned ${amount} Study Coins: ${reason}`);
        localStorage.setItem('playerProgress', JSON.stringify(progress));
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadDashboard);
