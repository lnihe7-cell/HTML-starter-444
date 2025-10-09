// Academic Mini-Games System
// Tracks player stats, XP, games played, and leaderboard

// Initialize player stats
let playerStats = JSON.parse(localStorage.getItem('miniGameStats') || JSON.stringify({
    totalXP: 0,
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    badgesEarned: [],
    gameHistory: []
}));

// Sample leaderboard data (in real app, this would be server-side)
let weeklyLeaderboard = JSON.parse(localStorage.getItem('weeklyLeaderboard') || JSON.stringify([
    { rank: 1, name: 'Alex M.', xp: 12500, games: 45 },
    { rank: 2, name: 'Jordan K.', xp: 11200, games: 38 },
    { rank: 3, name: 'Taylor S.', xp: 10800, games: 42 },
    { rank: 4, name: 'Casey R.', xp: 9500, games: 35 },
    { rank: 5, name: 'Morgan L.', xp: 8900, games: 30 }
]));

// Display player stats
function displayStats() {
    document.getElementById('total-xp').textContent = playerStats.totalXP.toLocaleString();
    document.getElementById('games-played').textContent = playerStats.gamesPlayed;
    
    const winRate = playerStats.gamesPlayed > 0 
        ? Math.round((playerStats.gamesWon / playerStats.gamesPlayed) * 100) 
        : 0;
    document.getElementById('win-rate').textContent = winRate + '%';
    
    document.getElementById('streak').textContent = playerStats.currentStreak;
    document.getElementById('badges-earned').textContent = playerStats.badgesEarned.length;
}

// Display leaderboard
function displayLeaderboard() {
    const container = document.getElementById('leaderboard-list');
    
    // Check if player should be on leaderboard
    const playerName = localStorage.getItem('playerName') || 'You';
    const playerOnBoard = weeklyLeaderboard.find(entry => entry.name === playerName);
    
    if (!playerOnBoard && playerStats.totalXP > 0) {
        weeklyLeaderboard.push({
            rank: 0,
            name: playerName,
            xp: playerStats.totalXP,
            games: playerStats.gamesPlayed
        });
        
        // Sort and update ranks
        weeklyLeaderboard.sort((a, b) => b.xp - a.xp);
        weeklyLeaderboard.forEach((entry, index) => {
            entry.rank = index + 1;
        });
        
        // Keep only top 10
        weeklyLeaderboard = weeklyLeaderboard.slice(0, 10);
        localStorage.setItem('weeklyLeaderboard', JSON.stringify(weeklyLeaderboard));
    }
    
    container.innerHTML = weeklyLeaderboard.map(entry => {
        const isPlayer = entry.name === playerName;
        return `
            <div class="leaderboard-entry" style="${isPlayer ? 'background: #e3f2fd; border-left: 4px solid #2196F3;' : ''}">
                <div class="leaderboard-rank rank-${entry.rank}">#${entry.rank}</div>
                <div style="flex: 1;">
                    <strong>${entry.name}${isPlayer ? ' (You)' : ''}</strong><br>
                    <span style="color: #666; font-size: 0.9rem;">${entry.games} games played</span>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.2rem; font-weight: bold; color: #4CAF50;">${entry.xp.toLocaleString()} XP</div>
                </div>
            </div>
        `;
    }).join('');
}

// Award XP after completing a game
window.awardGameXP = function(xpAmount, gameName, won = true) {
    playerStats.totalXP += xpAmount;
    playerStats.gamesPlayed++;
    
    if (won) {
        playerStats.gamesWon++;
        playerStats.currentStreak++;
        
        // Bonus XP for streak
        if (playerStats.currentStreak >= 3) {
            const bonusXP = Math.floor(xpAmount * 0.2); // 20% bonus
            playerStats.totalXP += bonusXP;
            showNotification(`🔥 ${playerStats.currentStreak}x Win Streak!`, `+${bonusXP} Bonus XP!`);
        }
    } else {
        playerStats.currentStreak = 0;
    }
    
    // Add to history
    playerStats.gameHistory.push({
        game: gameName,
        xp: xpAmount,
        won: won,
        timestamp: Date.now()
    });
    
    // Check for badges
    checkBadges();
    
    // Save and update display
    localStorage.setItem('miniGameStats', JSON.stringify(playerStats));
    displayStats();
    displayLeaderboard();
    
    // Also update progress dashboard if available
    if (typeof window.updateProgress !== 'undefined') {
        window.updateProgress.addXP(xpAmount);
        if (won) {
            window.updateProgress.completeTest();
        }
    }
};

// Check for earned badges
function checkBadges() {
    const badges = [
        {
            id: 'first_game',
            name: 'First Steps',
            condition: () => playerStats.gamesPlayed >= 1,
            icon: '🎮'
        },
        {
            id: 'game_master',
            name: 'Game Master',
            condition: () => playerStats.gamesPlayed >= 50,
            icon: '🏆'
        },
        {
            id: 'winner',
            name: 'Winner',
            condition: () => playerStats.gamesWon >= 10,
            icon: '🥇'
        },
        {
            id: 'streak_lord',
            name: 'Streak Lord',
            condition: () => playerStats.currentStreak >= 5,
            icon: '🔥'
        },
        {
            id: 'xp_hunter',
            name: 'XP Hunter',
            condition: () => playerStats.totalXP >= 5000,
            icon: '⭐'
        },
        {
            id: 'scholar',
            name: 'True Scholar',
            condition: () => playerStats.totalXP >= 10000,
            icon: '📚'
        }
    ];
    
    badges.forEach(badge => {
        if (badge.condition() && !playerStats.badgesEarned.includes(badge.id)) {
            playerStats.badgesEarned.push(badge.id);
            showBadgeNotification(badge);
        }
    });
}

// Show badge notification
function showBadgeNotification(badge) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FFD700, #FFA500);
        color: white;
        padding: 2rem 3rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        z-index: 10000;
        text-align: center;
        animation: badgePop 0.5s ease-out;
    `;
    
    notification.innerHTML = `
        <div style="font-size: 4rem; margin-bottom: 1rem;">${badge.icon}</div>
        <div style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.5rem;">Badge Unlocked!</div>
        <div style="font-size: 1.2rem;">${badge.name}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// Show notification
function showNotification(title, message) {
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

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes badgePop {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Display today's event
function displayTodayEvent() {
    if (typeof window.dailyEvents === 'undefined') return;
    
    const todayEvent = window.dailyEvents.getTodayEvent();
    const banner = document.getElementById('daily-event-banner');
    
    if (banner && todayEvent) {
        banner.style.background = `linear-gradient(135deg, ${todayEvent.color} 0%, #2c3e50 100%)`;
        document.getElementById('event-icon').textContent = todayEvent.icon;
        document.getElementById('event-name').textContent = todayEvent.name;
        document.getElementById('event-description').textContent = todayEvent.description;
        document.getElementById('event-reward').textContent = `🎁 ${todayEvent.reward}`;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    displayStats();
    displayLeaderboard();
    displayTodayEvent();
});
