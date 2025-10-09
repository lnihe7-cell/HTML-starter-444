// Global Universities Database - Expert Admissions Statistics
// Based on comprehensive admissions research and analysis

const globalUniversities = [
    // ULTRA-COMPETITIVE UK (Oxbridge)
    {
        id: 'cambridge',
        name: 'University of Cambridge',
        location: 'Cambridge, UK',
        country: 'UK',
        tier: 'elite',
        rank: 2,
        unlockCost: 0,
        knownFor: 'Collegiate system, tutorial-based learning, world-leading research',
        acceptanceRate: 14.1, // 2024 Entry Final Acceptance Rate
        offerRate: 16.4, // 2024 Entry Offer Rate
        avgSAT: null, // UK uses A-Levels
        avgGPA: null,
        aLevelRequirement: 'A*A*A - A*AA typical',
        studentBody: 24000,
        colors: ['#A3C1AD', '#FFFFFF'],
        buildings: ['Great Court', 'University Library', 'King\'s College Chapel', 'Cavendish Laboratory', 'Senate House'],
        strongPrograms: ['Mathematics', 'Natural Sciences', 'Engineering', 'Law', 'Economics'],
        admissionsModel: 'UK Threshold',
        strategicNotes: [
            '🎯 Offer Rate (16.4%) vs Acceptance Rate (14.1%) - must meet conditional offer requirements',
            '📚 Interview is critical - demonstrates intellectual depth beyond curriculum',
            '⚠️ Cannot apply to both Oxford and Cambridge in same cycle',
            '📊 Acceptance varies by subject: Economics 12.1%, Anglo-Saxon 41.5%',
            '💡 Strategic applicants may consider less saturated subjects',
            '🔍 Applications increased 34% from 2018-2024, tightening competition'
        ],
        applicationDeadline: 'October 15th (annually)',
        website: 'https://www.cam.ac.uk',
        admissionsURL: 'https://www.undergraduate.study.cam.ac.uk/applying'
    },
    {
        id: 'durham',
        name: 'Durham University',
        location: 'Durham, UK',
        country: 'UK',
        tier: 'prestigious',
        rank: 78,
        unlockCost: 30,
        knownFor: 'Collegiate system, high research quality, strong regional reputation',
        acceptanceRate: 41.0,
        avgSAT: null,
        avgGPA: null,
        intlRequirement: 'India: 85-90% CBSE/ISC (best of 4)',
        studentBody: 21000,
        undergraduatePercentage: 79,
        colors: ['#4B0082', '#FFFFFF'],
        buildings: ['Durham Castle', 'Palace Green Library', 'Department of Physics', 'Palatine Centre'],
        strongPrograms: ['Business', 'Law', 'Natural Sciences', 'Engineering', 'Geography'],
        admissionsModel: 'UK Threshold',
        strategicNotes: [
            '📊 41% acceptance rate but requires rigorous academic achievement',
            '🌍 International students: Must exceed 85-90% minimum in board exams',
            '🎓 Contextual offers available for UK home students (reduced requirements)',
            '⚠️ Successful candidates often exceed published minimums',
            '📈 Ranked 7th Guardian University Guide 2024',
            '💡 Purely academic evaluation for international applicants'
        ],
        website: 'https://www.dur.ac.uk',
        admissionsURL: 'https://www.dur.ac.uk/study/ug/apply/'
    },
    {
        id: 'royalholloway',
        name: 'Royal Holloway, University of London',
        location: 'Egham, UK',
        country: 'UK',
        tier: 'competitive',
        rank: 110,
        unlockCost: 25,
        knownFor: 'Beautiful campus, strong humanities, University of London member',
        acceptanceRate: 17.0,
        avgSAT: null,
        minGPA_UG: 3.0,
        minGPA_UG_Competitive: 3.3, // History, English, Drama
        minGPA_PG: '2.8-3.2',
        studentBody: 11000,
        colors: ['#8B0000', '#FFFFFF'],
        buildings: ['Founder\'s Building', 'Bedford Library', 'Moore Building', 'Students\' Union'],
        strongPrograms: ['History', 'English', 'Drama & Theatre', 'Business', 'Computer Science'],
        admissionsModel: 'UK Threshold',
        strategicNotes: [
            '📊 17% admission rate - highly competitive',
            '📚 UG requires 3.0 GPA minimum, 3.3 for competitive departments',
            '🎭 History, English, Drama require higher 3.3 GPA',
            '💼 Business and Computer Science face highest competition',
            '🌍 Actively seeks international students',
            '📈 Undergraduate entry more competitive than postgraduate'
        ],
        website: 'https://www.royalholloway.ac.uk',
        admissionsURL: 'https://www.royalholloway.ac.uk/studying-here/applying/'
    },

    // US HIGHLY SELECTIVE
    {
        id: 'rice',
        name: 'Rice University',
        location: 'Houston, TX',
        country: 'USA',
        tier: 'elite',
        rank: 17,
        unlockCost: 50,
        knownFor: 'Research excellence, residential college system, STEM powerhouse',
        acceptanceRate: 8.0, // Class of 2028
        avgSAT: 1535, // Mid-50%: 1510-1560
        satRange: '1510-1560',
        avgACT: 34.5, // Mid-50%: 34-35
        actRange: '34-35',
        avgGPA: 3.96,
        studentBody: 8000,
        retentionRate: 97,
        graduationRate: 91,
        colors: ['#00205B', '#C1C6C8'],
        buildings: ['Lovett Hall', 'Fondren Library', 'Baker Institute', 'Rice Stadium', 'BioScience Research'],
        strongPrograms: ['Engineering', 'Computer Science', 'Architecture', 'Business', 'Natural Sciences'],
        admissionsModel: 'US Holistic',
        strategicNotes: [
            '🎯 8% acceptance rate - ultra-competitive',
            '📊 SAT 1510-1560 (25th-75th percentile) - HARD FLOOR',
            '⚠️ Scores below 1510 significantly weaken application',
            '🎓 Aim for 75th percentile (1560 SAT / 35 ACT) for safety',
            '✨ Holistic review after quantitative threshold met',
            '📈 97% freshman retention, 91% graduation rate',
            '💼 40% pursue graduate school immediately after',
            '🔬 Comprehensive Behavioral Evaluation (CBE) system'
        ],
        website: 'https://www.rice.edu',
        admissionsURL: 'https://admission.rice.edu'
    },
    {
        id: 'swarthmore',
        name: 'Swarthmore College',
        location: 'Swarthmore, PA',
        country: 'USA',
        tier: 'elite',
        rank: 4,
        unlockCost: 75,
        knownFor: 'Elite liberal arts, Honors Program, intellectual rigor',
        acceptanceRate: 7.0,
        avgSAT: 1520, // Range: 1480-1560
        satRange: '1480-1560',
        medianSAT: 1495,
        medianACT: 34,
        avgGPA: 3.95,
        studentBody: 1600,
        graduationRate: 94,
        fourYearGradRate: 90,
        colors: ['#8B0000', '#FFFFFF'],
        buildings: ['Parrish Hall', 'McCabe Library', 'Kohlberg Hall', 'Lang Performing Arts', 'Scott Arboretum'],
        strongPrograms: ['Political Science', 'Economics', 'Biology', 'Engineering', 'English'],
        admissionsModel: 'US Holistic',
        strategicNotes: [
            '🏆 7% acceptance rate - most selective liberal arts college',
            '📊 SAT 1480-1560, Median 1495',
            '🎓 94% graduation rate (Top 5% nationally)',
            '⏱️ 90% complete degree in 4 years',
            '✨ After quantitative threshold, essays/character dominate',
            '📚 Honors Program for top students',
            '💡 Small size (1,600 students) = personalized education'
        ],
        website: 'https://www.swarthmore.edu',
        admissionsURL: 'https://www.swarthmore.edu/admissions'
    },
    {
        id: 'tufts',
        name: 'Tufts University',
        location: 'Medford, MA',
        country: 'USA',
        tier: 'elite',
        rank: 30,
        unlockCost: 50,
        knownFor: 'Active citizenship, international relations, interdisciplinary study',
        acceptanceRate: 11.5,
        avgSAT: 1510, // Range: 1480-1540
        satRange: '1480-1540',
        avgACT: 34, // Range: 33-35
        actRange: '33-35',
        recommendedMinSAT: 1300, // Official guidance
        competitiveMinSAT: 1480, // Actual 25th percentile
        avgGPA: 3.91,
        studentBody: 12000,
        colors: ['#3E8EDE', '#805A46'],
        buildings: ['Ballou Hall', 'Tisch Library', 'Fletcher School', 'Olin Center', 'Carmichael Hall'],
        strongPrograms: ['International Relations', 'Engineering', 'Medicine', 'Public Health', 'Economics'],
        admissionsModel: 'US Holistic',
        strategicNotes: [
            '📊 11.5% acceptance rate',
            '⚠️ TEST PARADOX: Recommends 1300+ SAT, but 25th percentile is 1480',
            '🎯 "Test-optional" = "test-required" for competitive applicants',
            '📈 Submit only if 1480+ SAT or 33+ ACT',
            '✨ Most heavily weighted: Rigor, GPA, Essays, Recommendations',
            '💡 After quantitative floor, qualitative factors decide admission',
            '🌍 Strong international relations program'
        ],
        website: 'https://www.tufts.edu',
        admissionsURL: 'https://admissions.tufts.edu'
    },
    {
        id: 'sdsu',
        name: 'San Diego State University',
        location: 'San Diego, CA',
        country: 'USA',
        tier: 'competitive',
        rank: 105,
        unlockCost: 20,
        knownFor: 'Large public research university, strong business & engineering',
        acceptanceRate: 35.0, // 34-36%
        avgSAT: 1235, // Range: 1130-1340
        satRange: '1130-1340',
        avgACT: 26, // Range: 23-29
        actRange: '23-29',
        totalApplicants: 90509,
        studentBody: 36000,
        graduationRate: 78,
        colors: ['#A6192E', '#000000'],
        buildings: ['Hepner Hall', 'Love Library', 'Engineering Building', 'Viejas Arena', 'Student Union'],
        strongPrograms: ['Business', 'Engineering', 'Psychology', 'Public Health', 'Communications'],
        admissionsModel: 'High-Volume Quantitative',
        strategicNotes: [
            '📊 34-36% acceptance BUT 90,509 applicants',
            '🤖 High volume = automated screening of quantitative metrics',
            '🎯 Aim for UPPER range (1340 SAT, 29 ACT) due to volume',
            '📈 78% graduation rate',
            '⚠️ Holistic review deprioritized due to application volume',
            '💡 Exceed published ranges for competitive advantage',
            '🌴 Popular for location and strong programs'
        ],
        website: 'https://www.sdsu.edu',
        admissionsURL: 'https://admissions.sdsu.edu'
    },
    {
        id: 'act-greece',
        name: 'American College of Thessaloniki',
        location: 'Thessaloniki, Greece',
        country: 'Greece',
        tier: 'accessible',
        rank: null,
        unlockCost: 10,
        knownFor: 'Affordable international education, American curriculum in Europe',
        acceptanceRate: 76.0, // Female admissions data
        avgSAT: null,
        testOptional: true,
        studentBody: 800,
        studentFacultyRatio: '13:1',
        avgClassSize: 18,
        financialAidPercentage: 76,
        colors: ['#003DA5', '#FFFFFF'],
        buildings: ['Main Academic Building', 'Library', 'Student Center', 'Athletic Facilities'],
        strongPrograms: ['Business', 'International Relations', 'Computer Science', 'Psychology'],
        admissionsModel: 'Accessible International',
        strategicNotes: [
            '🌍 76% acceptance rate - accessible',
            '💰 76% of students receive financial aid',
            '📚 Small classes (avg 18 students)',
            '👥 13:1 student-faculty ratio',
            '🎓 SAT/ACT optional but encouraged',
            '💡 Affordable alternative to US universities',
            '🇪🇺 American curriculum in European setting'
        ],
        website: 'https://www.act.edu',
        admissionsURL: 'https://www.act.edu/admissions'
    }
];

// Admissions Model Definitions
const admissionsModels = {
    'UK Threshold': {
        name: 'UK Academic Threshold Model',
        description: 'Primarily based on meeting strict academic requirements (A-Levels, GPA)',
        keyMetrics: ['Offer Rate vs Acceptance Rate', 'A-Level Requirements', 'Subject-Specific Grades'],
        strategy: 'Meet or exceed published academic thresholds. Conditional offers require post-acceptance performance.',
        criticalFactors: ['Academic Grades', 'Subject Relevance', 'Interview Performance (for top unis)']
    },
    'US Holistic': {
        name: 'US Holistic Review Model',
        description: 'Comprehensive evaluation of academics, essays, recommendations, activities',
        keyMetrics: ['Acceptance Rate', 'SAT/ACT 25th-75th Percentile', 'Weighted Factors'],
        strategy: 'Exceed 75th percentile test scores. After quantitative threshold, essays and character differentiate.',
        criticalFactors: ['Test Scores (Floor)', 'GPA & Rigor', 'Essays', 'Recommendations', 'Activities']
    },
    'High-Volume Quantitative': {
        name: 'High-Volume Public Screening',
        description: 'Automated quantitative screening due to massive application volume',
        keyMetrics: ['Acceptance Rate', 'Test Score Ranges', 'GPA Requirements'],
        strategy: 'Aim for upper end of published ranges. Quantitative metrics prioritized over qualitative.',
        criticalFactors: ['Test Scores', 'GPA', 'Course Rigor']
    },
    'Accessible International': {
        name: 'Accessible International Model',
        description: 'Rolling admissions with flexible requirements, often test-optional',
        keyMetrics: ['Acceptance Rate', 'Financial Aid Availability'],
        strategy: 'Focus on academic fit and financial aid opportunities.',
        criticalFactors: ['Academic Background', 'Financial Need', 'Personal Statement']
    }
};

// Make available globally
if (typeof window !== 'undefined') {
    window.globalUniversities = globalUniversities;
    window.admissionsModels = admissionsModels;
}
