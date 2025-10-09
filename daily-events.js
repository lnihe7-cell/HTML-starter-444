// Daily Events & Progression Calendar System
// Dynamic time-based goals for consistent engagement

// Daily event schedule
const dailyEvents = {
    monday: {
        name: 'Morning Motivation',
        icon: '☀️',
        description: 'Lecture XP doubled! Start your week strong.',
        bonus: 'lecture_xp_2x',
        reward: 'Coffee mug cosmetic',
        color: '#FFD700'
    },
    tuesday: {
        name: 'Tutorial Tuesday',
        icon: '📖',
        description: 'Complete any training exercise for bonus XP.',
        bonus: 'training_xp_1.5x',
        reward: '150 bonus XP',
        color: '#4CAF50'
    },
    wednesday: {
        name: 'Jeopardy Night',
        icon: '🎯',
        description: 'SAT Jeopardy awards 500 bonus XP!',
        bonus: 'jeopardy_xp_500',
        reward: '500 XP boost',
        color: '#9C27B0'
    },
    thursday: {
        name: 'Essay Workshop',
        icon: '✍️',
        description: 'Essay practice earns double Study Points.',
        bonus: 'essay_sp_2x',
        reward: 'Vintage pen cosmetic',
        color: '#FF9800'
    },
    friday: {
        name: 'Campus Chill',
        icon: '🎨',
        description: 'Social XP doubled & aesthetics on sale!',
        bonus: 'social_xp_2x_sale_20',
        reward: 'Exclusive decor 20% off',
        color: '#2196F3'
    },
    saturday: {
        name: 'Study Sprint',
        icon: '⚡',
        description: 'All mini-games award +25% XP.',
        bonus: 'all_games_1.25x',
        reward: 'Sprint badge',
        color: '#f44336'
    },
    sunday: {
        name: 'Study Marathon',
        icon: '📚',
        description: 'XP for staying active in study rooms.',
        bonus: 'active_time_xp',
        reward: 'Marathon completion badge',
        color: '#00BCD4'
    }
};

// Titles & Badges Achievement System
const achievements = [
    {
        id: 'freshman_dreamer',
        name: 'Freshman Dreamer',
        icon: '🌟',
        requirement: 'Reach 1,000 XP',
        xpNeeded: 1000,
        reward: 'Dorm poster',
        rewardType: 'collectible'
    },
    {
        id: 'candlelight_scholar',
        name: 'Candlelight Scholar',
        icon: '🕯️',
        requirement: 'Reach 5,000 XP',
        xpNeeded: 5000,
        reward: 'Warm lighting option',
        rewardType: 'theme'
    },
    {
        id: 'deans_list',
        name: 'Dean\'s List',
        icon: '🎓',
        requirement: 'Reach 10,000 XP',
        xpNeeded: 10000,
        reward: 'Special outfit',
        rewardType: 'cosmetic'
    },
    {
        id: 'tenured_thinker',
        name: 'Tenured Thinker',
        icon: '📚',
        requirement: 'Reach 20,000 XP',
        xpNeeded: 20000,
        reward: 'Private library upgrade',
        rewardType: 'dorm'
    },
    {
        id: 'campus_contributor',
        name: 'Campus Contributor',
        icon: '📝',
        requirement: 'Upload 5 study sets',
        uploadsNeeded: 5,
        reward: 'Decorative notebook',
        rewardType: 'collectible'
    },
    {
        id: 'sat_champion',
        name: 'SAT Champion',
        icon: '🏆',
        requirement: 'Win 50 Jeopardy games',
        jeopardyWins: 50,
        reward: 'Rare decor',
        rewardType: 'collectible'
    },
    {
        id: 'essay_master',
        name: 'Essay Master',
        icon: '✍️',
        requirement: 'Complete 20 essays with A grade',
        essayAGrades: 20,
        reward: 'Vintage typewriter',
        rewardType: 'collectible'
    },
    {
        id: 'interview_pro',
        name: 'Interview Pro',
        icon: '🎙️',
        requirement: 'Ace 10 interviews (90%+)',
        interviewAces: 10,
        reward: 'Professional outfit',
        rewardType: 'cosmetic'
    },
    {
        id: 'streak_master',
        name: 'Streak Master',
        icon: '🔥',
        requirement: 'Maintain 10-day login streak',
        loginStreak: 10,
        reward: '500 Study Points',
        rewardType: 'currency'
    },
    {
        id: 'collector',
        name: 'Aesthetic Collector',
        icon: '🎨',
        requirement: 'Own 15 collectibles',
        collectiblesOwned: 15,
        reward: 'Display cabinet',
        rewardType: 'furniture'
    },
    {
        id: 'prestige_scholar',
        name: 'Prestige Scholar',
        icon: '⭐',
        requirement: 'Reach 100 Prestige',
        prestigeNeeded: 100,
        reward: 'Golden nameplate',
        rewardType: 'cosmetic'
    },
    {
        id: 'dark_academia',
        name: 'Dark Academia Devotee',
        icon: '📖',
        requirement: 'Reach Dark Academia tier',
        levelNeeded: 11,
        reward: 'Moody lamp',
        rewardType: 'lighting'
    }
];

// Inspirational quotes from famous thinkers
const inspiringQuotes = [
    {
        quote: "We are all apprentices in a craft where no one ever becomes a master.",
        author: "Ernest Hemingway",
        context: 'writing'
    },
    {
        quote: "Education is the most powerful weapon which you can use to change the world.",
        author: "Nelson Mandela",
        context: 'general'
    },
    {
        quote: "The beautiful thing about learning is that no one can take it away from you.",
        author: "B.B. King",
        context: 'general'
    },
    {
        quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
        author: "Mahatma Gandhi",
        context: 'motivation'
    },
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        context: 'passion'
    },
    {
        quote: "Knowledge is power. Information is liberating.",
        author: "Kofi Annan",
        context: 'study'
    },
    {
        quote: "The mind is not a vessel to be filled, but a fire to be kindled.",
        author: "Plutarch",
        context: 'learning'
    },
    {
        quote: "In learning you will teach, and in teaching you will learn.",
        author: "Phil Collins",
        context: 'teaching'
    }
];

// Get today's event
function getTodayEvent() {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date().getDay();
    const dayName = days[today];
    return dailyEvents[dayName];
}

// Check and award daily login
function checkDailyLogin() {
    const lastLogin = localStorage.getItem('lastLoginDate');
    const today = new Date().toDateString();
    
    if (lastLogin !== today) {
        // New day! Award daily bonus
        const currentStreak = parseInt(localStorage.getItem('loginStreak') || '0');
        const newStreak = lastLogin === new Date(Date.now() - 86400000).toDateString() 
            ? currentStreak + 1 
            : 1;
        
        localStorage.setItem('lastLoginDate', today);
        localStorage.setItem('loginStreak', newStreak.toString());
        
        // Award daily bonus
        const dailyBonus = 50 + (newStreak * 5); // Increases with streak
        if (typeof window.awardStudyPoints !== 'undefined') {
            window.awardStudyPoints(dailyBonus, `Day ${newStreak} login streak`);
        }
        
        showDailyLoginReward(newStreak, dailyBonus);
        checkAchievements();
    }
}

// Show daily login reward
function showDailyLoginReward(streak, points) {
    const todayEvent = getTodayEvent();
    
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s;
    `;
    
    modal.innerHTML = `
        <div style="background: linear-gradient(135deg, ${todayEvent.color} 0%, #2c3e50 100%); 
                    padding: 3rem; border-radius: 20px; text-align: center; max-width: 500px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
            <div style="font-size: 4rem; margin-bottom: 1rem;">${todayEvent.icon}</div>
            <h2 style="color: white; margin-bottom: 1rem; font-size: 2rem;">Daily Login Reward!</h2>
            <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 10px; margin-bottom: 1rem;">
                <div style="color: #FFD700; font-size: 1.5rem; font-weight: bold;">🔥 ${streak} Day Streak!</div>
                <div style="color: white; margin-top: 0.5rem;">+${points} Study Points</div>
            </div>
            <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem;">
                <h3 style="color: ${todayEvent.color}; margin-bottom: 0.5rem;">${todayEvent.name}</h3>
                <p style="color: white; font-size: 0.95rem;">${todayEvent.description}</p>
                <div style="color: #4CAF50; margin-top: 0.5rem; font-weight: bold;">🎁 ${todayEvent.reward}</div>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: white; color: #2c3e50; border: none; padding: 1rem 2rem; 
                           border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 1rem;">
                ✨ Start Studying
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Check achievements
function checkAchievements() {
    const playerXP = parseInt(localStorage.getItem('trainingXP') || '0');
    const earnedBadges = JSON.parse(localStorage.getItem('earnedAchievements') || '[]');
    
    achievements.forEach(achievement => {
        if (earnedBadges.includes(achievement.id)) return;
        
        let earned = false;
        
        // Check XP-based achievements
        if (achievement.xpNeeded && playerXP >= achievement.xpNeeded) {
            earned = true;
        }
        
        // Check other achievement types
        if (achievement.loginStreak) {
            const streak = parseInt(localStorage.getItem('loginStreak') || '0');
            if (streak >= achievement.loginStreak) earned = true;
        }
        
        if (achievement.levelNeeded) {
            const level = Math.floor(playerXP / 100) + 1;
            if (level >= achievement.levelNeeded) earned = true;
        }
        
        if (earned) {
            earnedBadges.push(achievement.id);
            localStorage.setItem('earnedAchievements', JSON.stringify(earnedBadges));
            showAchievementUnlock(achievement);
        }
    });
}

// Show achievement unlock
function showAchievementUnlock(achievement) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
        color: white;
        padding: 2.5rem 3rem;
        border-radius: 20px;
        box-shadow: 0 15px 50px rgba(0,0,0,0.6);
        z-index: 10001;
        text-align: center;
        animation: achievementPop 0.6s forwards;
    `;
    
    notification.innerHTML = `
        <div style="font-size: 5rem; margin-bottom: 1rem; animation: bounce 1s infinite;">${achievement.icon}</div>
        <h2 style="font-size: 2rem; margin-bottom: 0.5rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">Achievement Unlocked!</h2>
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">${achievement.name}</h3>
        <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 10px; margin-bottom: 1rem;">
            <p style="margin-bottom: 0.5rem;">${achievement.requirement}</p>
            <p style="font-weight: bold; color: #4CAF50;">🎁 ${achievement.reward}</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Play sound effect (if available)
    playAchievementSound();
    
    setTimeout(() => {
        notification.style.animation = 'achievementPop 0.3s reverse forwards';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Get random inspiring quote
function getRandomQuote() {
    return inspiringQuotes[Math.floor(Math.random() * inspiringQuotes.length)];
}

// Show quote overlay
function showInspirationalQuote() {
    const quote = getRandomQuote();
    
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0,0,0,0.85);
        color: white;
        padding: 1.5rem;
        border-radius: 12px;
        max-width: 350px;
        border-left: 4px solid #d4af37;
        box-shadow: 0 8px 20px rgba(0,0,0,0.4);
        z-index: 9999;
        animation: slideInRight 0.5s;
    `;
    
    overlay.innerHTML = `
        <div style="font-style: italic; margin-bottom: 0.8rem; line-height: 1.5; color: #f5f5f5;">"${quote.quote}"</div>
        <div style="text-align: right; color: #d4af37; font-size: 0.9rem;">— ${quote.author}</div>
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.remove(), 8000);
}

// Play achievement sound (placeholder - would use Web Audio API)
function playAchievementSound() {
    // In real implementation, play triumphant sound effect
    console.log('🎵 Achievement sound played!');
}

// Apply daily bonus to XP
function applyDailyBonus(baseXP, activity) {
    const todayEvent = getTodayEvent();
    let multiplier = 1.0;
    
    switch(todayEvent.bonus) {
        case 'lecture_xp_2x':
            if (activity === 'lecture') multiplier = 2.0;
            break;
        case 'training_xp_1.5x':
            if (activity === 'training') multiplier = 1.5;
            break;
        case 'jeopardy_xp_500':
            if (activity === 'jeopardy') return baseXP + 500;
            break;
        case 'essay_sp_2x':
            if (activity === 'essay') multiplier = 2.0;
            break;
        case 'social_xp_2x_sale_20':
            if (activity === 'social') multiplier = 2.0;
            break;
        case 'all_games_1.25x':
            if (activity.includes('game')) multiplier = 1.25;
            break;
        case 'active_time_xp':
            if (activity === 'study_time') multiplier = 1.5;
            break;
    }
    
    return Math.floor(baseXP * multiplier);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes achievementPop {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.1); }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
    
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
    
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Initialize daily events
document.addEventListener('DOMContentLoaded', () => {
    checkDailyLogin();
    
    // Show inspiring quote every 10 minutes
    setInterval(showInspirationalQuote, 600000);
    
    // Show quote on first load
    setTimeout(showInspirationalQuote, 3000);
});

// Export functions for use in other files
window.dailyEvents = {
    getTodayEvent,
    applyDailyBonus,
    checkAchievements,
    showInspirationalQuote,
    getRandomQuote
};
