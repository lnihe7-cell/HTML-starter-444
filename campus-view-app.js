// Campus View App Logic
const currentUniversityId = localStorage.getItem('currentUniversity');
const university = universities.find(u => u.id === currentUniversityId);

if (!university) {
    window.location.href = 'universities.html';
}

// Building Data with NPCs
const buildingData = {
    'Admissions Office': {
        icon: '🏛️',
        npc: '👨‍💼',
        npcName: 'Dean of Admissions',
        description: 'Learn about application requirements and admission statistics',
        dialogue: `Welcome to ${university.name}! I'm the Dean of Admissions. Let me tell you about what we look for in our students.`,
        info: {
            'Application Deadline': university.applicationDeadline || 'January 1st (Regular Decision)',
            'Early Decision': 'November 1st',
            'Application Fee': '$85 (waivers available)',
            'Essays Required': 'Common App + Supplemental',
            'Interviews': 'Optional but recommended',
            'Decision Date': 'Late March / Early April'
        },
        statistics: {
            'Acceptance Rate': `${university.acceptanceRate}%`,
            'Average SAT': university.avgSAT || 'N/A',
            'Average GPA': university.avgGPA || 'N/A',
            'Total Applicants': university.totalApplicants || '~50,000+',
            'Class Size': '~1,600',
            'Yield Rate': '~65%'
        },
        expertStats: university.admissionsModel ? {
            'Admissions Model': university.admissionsModel,
            'SAT Range (25th-75th)': university.satRange || 'N/A',
            'ACT Range (25th-75th)': university.actRange || 'N/A',
            'Offer Rate (UK)': university.offerRate ? `${university.offerRate}%` : 'N/A',
            'A-Level Requirement': university.aLevelRequirement || 'N/A',
            'Intl Requirements': university.intlRequirement || 'N/A',
            'Retention Rate': university.retentionRate ? `${university.retentionRate}%` : 'N/A',
            'Graduation Rate': university.graduationRate ? `${university.graduationRate}%` : 'N/A'
        } : null,
        strategicNotes: university.strategicNotes || []
    },
    'Library': {
        icon: '📚',
        npc: '👩‍🏫',
        npcName: 'Head Librarian',
        description: 'Discover academic resources and study facilities',
        dialogue: `Our library is the heart of academic life at ${university.name}. We have over 15 million volumes and 24/7 study spaces!`,
        info: {
            'Collections': '15+ million volumes',
            'Study Rooms': '200+ available',
            'Hours': '24/7 during term',
            'Special Collections': 'Rare books, archives, manuscripts',
            'Digital Resources': 'Unlimited online database access',
            'Research Support': 'Librarians available for consultation'
        }
    },
    'Student Center': {
        icon: '🎓',
        npc: '👨‍🎓',
        npcName: 'Student Body President',
        description: 'Learn about student life and activities',
        dialogue: `Hey! Life at ${university.name} is amazing! We have over 500 student organizations. Let me tell you what makes our community special!`,
        info: {
            'Student Organizations': '500+',
            'Dining Halls': '12 locations',
            'Recreation': 'Gym, pool, sports facilities',
            'Health Services': '24/7 medical care',
            'Career Services': 'Lifetime access',
            'Study Abroad': '60+ countries'
        }
    },
    'Research Center': {
        icon: '🔬',
        npc: '👩‍🔬',
        npcName: 'Research Director',
        description: 'Explore research opportunities and facilities',
        dialogue: `${university.name} is a research powerhouse! We invest over $1 billion annually in groundbreaking research. Undergrads can get involved from day one!`,
        info: {
            'Research Funding': '$1+ billion annually',
            'Research Centers': '100+ specialized labs',
            'Undergraduate Research': 'Available from freshman year',
            'Nobel Laureates': 'Faculty & alumni',
            'Patents Filed': '500+ per year',
            'Industry Partnerships': 'Fortune 500 collaborations'
        },
        strongAreas: university.strongPrograms
    },
    'Academic Building': {
        icon: '🏫',
        npc: '👨‍🏫',
        npcName: 'Academic Advisor',
        description: 'Learn about academic programs and requirements',
        dialogue: `${university.name} offers world-class programs across all disciplines. Our student-faculty ratio is exceptional, and our professors are leaders in their fields!`,
        info: {
            'Student-Faculty Ratio': '6:1',
            'Average Class Size': '15-20 students',
            'Majors Offered': '50+ undergraduate programs',
            'Core Curriculum': 'Varies by school',
            'Study Load': '4-5 courses per semester',
            'Graduation Rate': '95%+ (4 years)'
        },
        topPrograms: university.strongPrograms
    },
    'Dormitory': {
        icon: '🏠',
        npc: '👨‍💼',
        npcName: 'Residential Life Director',
        description: 'Explore housing options and residential life',
        dialogue: `Housing at ${university.name} is a key part of the experience! Most students live on campus all four years in our residential communities.`,
        info: {
            'Housing Guarantee': 'All 4 years',
            'Dorm Styles': 'Singles, doubles, suites',
            'Dining Plans': 'Flexible meal options',
            'RAs & Support': 'Trained residential advisors',
            'Living-Learning': 'Themed communities available',
            'Cost per Year': '$12,000-15,000'
        }
    },
    'Admissions Kiosk': {
        icon: '💻',
        npc: '👩‍🎓',
        npcName: 'Student Volunteer (Recent Admit)',
        description: 'Interactive terminal with FAQs and info sessions',
        dialogue: `Hi! I'm a current student doing community service hours. I got accepted last year and I'm here to help answer your questions about ${university.name}!`,
        info: {
            'Contact': 'admissions@' + university.name.toLowerCase().replace(/\s+/g, '') + '.edu',
            'Phone': '1-800-' + Math.floor(Math.random() * 9000 + 1000),
            'Office Hours': 'Mon-Fri 9AM-5PM',
            'Virtual Tours': 'Available daily at 2PM',
            'Info Sessions': 'Hosted by student volunteers',
            'Community Service': 'Students earn hours by helping prospective applicants'
        },
        faqs: [
            { q: 'What is the application deadline?', a: 'Regular Decision: January 1st, Early Decision: November 1st' },
            { q: 'Do you require SAT/ACT scores?', a: 'Test-optional for 2024-2025 cycle. Scores can strengthen your application.' },
            { q: 'How important are extracurriculars?', a: 'Very important! We look for depth and leadership, not just quantity.' },
            { q: 'What GPA do I need?', a: `Average admitted GPA is ${university.avgGPA}. But we review applications holistically!` },
            { q: 'Can I visit campus?', a: 'Yes! Book tours online or join our virtual info sessions hosted by student volunteers.' }
        ],
        upcomingEvents: [
            { date: 'Next Monday 2PM EST', event: 'Virtual Campus Tour', host: 'Sarah Chen (Class of 2027)' },
            { date: 'Wednesday 4PM EST', event: 'Engineering Info Session', host: 'Marcus Johnson (Engineering \' 26)' },
            { date: 'Friday 3PM EST', event: 'Q&A with Admissions', host: 'Student Panel (5 volunteers)' },
            { date: 'Saturday 1PM EST', event: 'Athletics & Campus Life', host: 'Jordan Smith (Varsity Athlete)' }
        ]
    },
    'SAT Training Center': {
        icon: '📚',
        npc: '👨‍🏫',
        npcName: 'Test Prep Coach',
        description: 'Interactive SAT/ACT training with mini-games',
        dialogue: `Welcome to the ${university.name} SAT Training Center! Master test-taking through fun, interactive mini-games and track your progress!`,
        info: {
            'Training Zones': '6 specialized areas',
            'Mini-Games': 'Math, Reading, Vocab, Grammar, Science',
            'Streak Rewards': 'Earn bonus XP for consecutive correct answers',
            'Leaderboard': 'Weekly rankings (age-compliant)',
            'Practice Exams': 'Full-length tests available',
            'Difficulty Levels': 'Easy → Medium → Hard → Elite'
        },
        features: [
            '🔢 Math Obstacle Course - Solve problems to unlock gates',
            '📖 Vocabulary Maze - Collect word tokens',
            '📚 Reading Tower - Climb levels with comprehension',
            '✍️ Grammar Arena - Fix sentences',
            '🔬 Science Lab - Data analysis challenges',
            '🎯 Practice Exam - Full test simulation'
        ]
    }
};

// Render Campus Header
function renderCampusHeader() {
    const header = document.getElementById('campus-header');
    document.getElementById('campus-title').textContent = `${university.name} - Campus View`;
    
    header.innerHTML = `
        <h1>${university.name}</h1>
        <div class="campus-location">📍 ${university.location}</div>
        <div class="campus-tagline">"${university.knownFor}"</div>
        <div class="quick-stats">
            <div class="quick-stat">
                <div class="quick-stat-value">${university.acceptanceRate}%</div>
                <div class="quick-stat-label">Acceptance Rate</div>
            </div>
            <div class="quick-stat">
                <div class="quick-stat-value">${university.avgSAT}</div>
                <div class="quick-stat-label">Average SAT</div>
            </div>
            <div class="quick-stat">
                <div class="quick-stat-value">#${university.rank}</div>
                <div class="quick-stat-label">National Rank</div>
            </div>
            <div class="quick-stat">
                <div class="quick-stat-value">${(university.studentBody / 1000).toFixed(1)}K</div>
                <div class="quick-stat-label">Students</div>
            </div>
        </div>
    `;
}

// Render Buildings
function renderBuildings() {
    const grid = document.getElementById('buildings-grid');
    
    const buildingTypes = ['Admissions Office', 'Admissions Kiosk', 'Library', 'Student Center', 'Research Center', 'Academic Building', 'Dormitory', 'SAT Training Center'];
    
    buildingTypes.forEach(buildingType => {
        const building = buildingData[buildingType];
        const card = document.createElement('div');
        card.className = 'building';
        card.onclick = () => openBuildingModal(buildingType);
        
        card.innerHTML = `
            ${building.npc ? `<div class="npc-badge">💬 NPC</div>` : ''}
            <div class="building-icon">${building.icon}</div>
            <div class="building-name">${buildingType}</div>
            <div class="building-desc">${building.description}</div>
        `;
        
        grid.appendChild(card);
    });
}

// Open Building Modal
function openBuildingModal(buildingType) {
    const building = buildingData[buildingType];
    const modal = document.getElementById('building-modal');
    const content = document.getElementById('modal-content');
    
    // Special handling for SAT Training Center
    if (buildingType === 'SAT Training Center') {
        content.innerHTML = `
            <button class="modal-close" onclick="closeModal()">×</button>
            <div class="npc-avatar">${building.icon}</div>
            <h2 style="text-align: center; margin-bottom: 1rem;">${buildingType}</h2>
            
            <div class="npc-dialogue">
                <strong>${building.npcName} says:</strong><br>
                "${building.dialogue}"
            </div>
            
            <div class="info-section">
                <h3>ℹ️ Features</h3>
                ${building.features.map(f => `<div style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">${f}</div>`).join('')}
            </div>
            
            <div class="info-section">
                <h3>🎮 Training Details</h3>
                ${Object.entries(building.info).map(([key, value]) => `
                    <div class="stat-row">
                        <span><strong>${key}:</strong></span>
                        <span>${value}</span>
                    </div>
                `).join('')}
            </div>
            
            <button class="btn" onclick="window.location.href='training-center.html'">
                🎮 Start Training
            </button>
        `;
        modal.classList.add('show');
        return;
    }
    
    // Special handling for Admissions Kiosk
    if (buildingType === 'Admissions Kiosk') {
        content.innerHTML = `
            <button class="modal-close" onclick="closeModal()">×</button>
            <div class="npc-avatar">${building.npc}</div>
            <h2 style="text-align: center; margin-bottom: 1rem;">💻 ${buildingType}</h2>
            
            <div class="npc-dialogue">
                <strong>${building.npcName} says:</strong><br>
                "${building.dialogue}"
            </div>
            
            <div class="info-section">
                <h3>📞 Contact Information</h3>
                ${Object.entries(building.info).map(([key, value]) => `
                    <div class="stat-row">
                        <span><strong>${key}:</strong></span>
                        <span>${value}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="info-section">
                <h3>❓ Frequently Asked Questions</h3>
                ${building.faqs.map(faq => `
                    <div style="background: #f5f5f5; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                        <strong style="color: #667eea;">❓ ${faq.q}</strong><br>
                        <span style="color: #666; margin-top: 0.5rem; display: block;">✅ ${faq.a}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="info-section">
                <h3>📅 Upcoming Info Sessions (Student-Led)</h3>
                ${building.upcomingEvents.map(event => `
                    <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem;">
                        <div style="font-weight: bold; margin-bottom: 0.3rem;">📍 ${event.event}</div>
                        <div style="font-size: 0.9rem; opacity: 0.95;">🕒 ${event.date}</div>
                        <div style="font-size: 0.85rem; opacity: 0.9; margin-top: 0.3rem;">👥 Hosted by: ${event.host}</div>
                    </div>
                `).join('')}
                <p style="font-size: 0.85rem; color: #666; margin-top: 1rem; font-style: italic;">
                    ✨ These sessions are run by current students completing community service hours!
                </p>
            </div>
            
            <button class="btn" onclick="window.open('${university.admissionsURL}', '_blank')">
                📧 Visit Admissions Portal
            </button>
        `;
        modal.classList.add('show');
        return;
    }
    
    let programsHTML = '';
    if (building.topPrograms) {
        programsHTML = `
            <div class="info-section">
                <h3>🌟 Top Programs at ${university.name}</h3>
                <div class="program-grid">
                    ${building.topPrograms.map(p => `<div class="program-badge">${p}</div>`).join('')}
                </div>
            </div>
        `;
    }
    
    if (building.strongAreas) {
        programsHTML = `
            <div class="info-section">
                <h3>🔬 Strong Research Areas</h3>
                <div class="program-grid">
                    ${building.strongAreas.map(p => `<div class="program-badge">${p}</div>`).join('')}
                </div>
            </div>
        `;
    }
    
    // Expert stats display for Admissions Office
    let expertStatsHTML = '';
    let strategicNotesHTML = '';
    
    if (buildingType === 'Admissions Office' && building.expertStats) {
        expertStatsHTML = `
            <div class="info-section" style="background: linear-gradient(135deg, #FFD700, #FFA500); padding: 1.5rem; border-radius: 10px; margin: 1.5rem 0;">
                <h3 style="color: #333; text-align: center; margin-bottom: 1rem;">⭐ EXPERT ADMISSIONS ANALYSIS</h3>
                ${Object.entries(building.expertStats).filter(([k,v]) => v !== 'N/A').map(([key, value]) => `
                    <div style="background: rgba(255,255,255,0.9); padding: 0.8rem; margin: 0.5rem 0; border-radius: 8px; display: flex; justify-content: space-between;">
                        <span style="font-weight: bold; color: #333;">${key}:</span>
                        <span style="color: #667eea; font-weight: bold;">${value}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    if (buildingType === 'Admissions Office' && building.strategicNotes && building.strategicNotes.length > 0) {
        strategicNotesHTML = `
            <div class="info-section" style="background: #f0f8ff; padding: 1.5rem; border-radius: 10px; border-left: 5px solid #667eea;">
                <h3 style="color: #667eea; margin-bottom: 1rem;">🎯 Strategic Application Insights</h3>
                ${building.strategicNotes.map(note => `
                    <div style="background: white; padding: 1rem; margin: 0.5rem 0; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                        ${note}
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    content.innerHTML = `
        <button class="modal-close" onclick="closeModal()">×</button>
        <div class="npc-avatar">${building.npc || building.icon}</div>
        <h2 style="text-align: center; margin-bottom: 1rem;">${buildingType}</h2>
        
        ${building.npc ? `
            <div class="npc-dialogue">
                <strong>${building.npcName} says:</strong><br>
                "${building.dialogue}"
            </div>
        ` : ''}
        
        <div class="info-section">
            <h3>ℹ️ Information</h3>
            ${Object.entries(building.info).map(([key, value]) => `
                <div class="stat-row">
                    <span><strong>${key}:</strong></span>
                    <span>${value}</span>
                </div>
            `).join('')}
        </div>
        
        ${building.statistics ? `
            <div class="info-section">
                <h3>📊 Admission Statistics</h3>
                ${Object.entries(building.statistics).map(([key, value]) => `
                    <div class="stat-row">
                        <span><strong>${key}:</strong></span>
                        <span style="color: #667eea; font-weight: bold;">${value}</span>
                    </div>
                `).join('')}
            </div>
        ` : ''}
        
        ${expertStatsHTML}
        ${strategicNotesHTML}
        
        ${programsHTML}
        
        <button class="btn" onclick="window.open('${university.website}', '_blank')">
            🌐 Visit Official Website
        </button>
        <button class="btn" onclick="window.open('${university.admissionsURL}', '_blank')" style="background: #4CAF50;">
            📧 Admissions Portal
        </button>
    `;
    
    modal.classList.add('show');
}

function closeModal() {
    document.getElementById('building-modal').classList.remove('show');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCampusHeader();
    renderBuildings();
    
    // Track college visit for progress
    if (typeof window.updateProgress !== 'undefined' && university && university.id) {
        window.updateProgress.visitCollege(university.id);
    }
});

window.closeModal = closeModal;
