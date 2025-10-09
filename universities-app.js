// University Explorer App Logic
let explorationPoints = parseInt(localStorage.getItem('explorationPoints') || '0');
let unlockedUniversities = JSON.parse(localStorage.getItem('unlockedUniversities') || '["harvard","yale","princeton","columbia"]');
let gems = parseInt(localStorage.getItem('gems') || '50');

function updateStats() {
    document.getElementById('exp-points').textContent = explorationPoints;
    document.getElementById('unlocked-count').textContent = unlockedUniversities.length;
    document.getElementById('gems-display').textContent = gems;
}

function renderUniversities(filter = 'all', searchQuery = '') {
    const grid = document.getElementById('universities-grid');
    grid.innerHTML = '';

    let filteredUniversities = universities;
    
    // Apply tier filter
    if (filter !== 'all') {
        filteredUniversities = universities.filter(u => u.tier === filter);
    }
    
    // Apply search
    if (searchQuery) {
        filteredUniversities = filteredUniversities.filter(u => 
            u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.location.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    filteredUniversities.forEach(uni => {
        const isUnlocked = unlockedUniversities.includes(uni.id);
        const canAfford = explorationPoints >= uni.unlockCost;
        
        const card = document.createElement('div');
        card.className = `university-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        
        card.innerHTML = `
            ${!isUnlocked ? `<div class="lock-overlay">🔒</div>` : ''}
            <div class="uni-header" style="background: linear-gradient(135deg, ${uni.colors[0]}, ${uni.colors[1] || uni.colors[0]});">
                <div class="uni-rank">#${uni.rank}</div>
                <h3>${uni.name}</h3>
                <div class="uni-location">📍 ${uni.location}</div>
            </div>
            <div class="uni-body">
                <div class="known-for">
                    <strong>🌟 Known For:</strong>
                    <p>${uni.knownFor}</p>
                </div>
                <div class="stats-grid">
                    <div class="stat">
                        <div class="stat-label">Acceptance Rate</div>
                        <div class="stat-value">${uni.acceptanceRate}%</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">Avg SAT</div>
                        <div class="stat-value">${uni.avgSAT}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">Students</div>
                        <div class="stat-value">${(uni.studentBody / 1000).toFixed(1)}K</div>
                    </div>
                </div>
                <div class="programs">
                    <strong>Top Programs:</strong>
                    <div class="program-tags">
                        ${uni.strongPrograms.slice(0, 3).map(p => `<span class="program-tag">${p}</span>`).join('')}
                    </div>
                </div>
                ${uni.admissionsModel ? `
                    <div style="margin-top: 1rem; padding: 0.8rem; background: linear-gradient(135deg, #FFD700, #FFA500); border-radius: 8px; text-align: center;">
                        <strong style="color: #333;">⭐ EXPERT DATA AVAILABLE</strong>
                    </div>
                ` : ''}
            </div>
            <div class="uni-footer">
                ${isUnlocked ? 
                    `<button class="btn btn-primary" onclick="visitCampus('${uni.id}')">🏛️ Visit Campus</button>` :
                    `<button class="btn ${canAfford ? 'btn-unlock' : 'btn-locked'}" onclick="unlockUniversity('${uni.id}')">
                        ${canAfford ? `🔓 Unlock (${uni.unlockCost} pts)` : `🔒 Need ${uni.unlockCost} pts`}
                    </button>`
                }
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function unlockUniversity(universityId) {
    const uni = universities.find(u => u.id === universityId);
    
    if (explorationPoints >= uni.unlockCost) {
        explorationPoints -= uni.unlockCost;
        unlockedUniversities.push(universityId);
        
        localStorage.setItem('explorationPoints', explorationPoints);
        localStorage.setItem('unlockedUniversities', JSON.stringify(unlockedUniversities));
        
        updateStats();
        renderUniversities();
        
        alert(`🎉 ${uni.name} Unlocked!\n\nYou can now explore their campus and learn about their programs!`);
    } else {
        alert(`❌ Not enough points!\n\nYou need ${uni.unlockCost} exploration points. You have ${explorationPoints}.\n\nEarn more by:\n• Completing campus activities\n• Studying in the library\n• Taking the SAT`);
    }
}

function visitCampus(universityId) {
    localStorage.setItem('currentUniversity', universityId);
    window.location.href = 'campus-view.html';
}

// Award exploration points
function awardExplorationPoints(amount, reason) {
    explorationPoints += amount;
    localStorage.setItem('explorationPoints', explorationPoints);
    updateStats();
    showNotification(`+${amount} Exploration Points for ${reason}!`);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    renderUniversities();
    
    // Filters
    document.getElementById('tier-filter').addEventListener('change', (e) => {
        const search = document.getElementById('search-box').value;
        renderUniversities(e.target.value, search);
    });
    
    document.getElementById('search-box').addEventListener('input', (e) => {
        const filter = document.getElementById('tier-filter').value;
        renderUniversities(filter, e.target.value);
    });
});

// Make functions globally available
window.unlockUniversity = unlockUniversity;
window.visitCampus = visitCampus;
window.awardExplorationPoints = awardExplorationPoints;
