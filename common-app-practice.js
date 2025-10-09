// Common App Practice System
// Generates mock profiles, provides essay feedback, runs interview simulations

// Pre-generated Student Profiles
const studentProfiles = [
    {
        name: "Alex Johnson",
        highschool: "Lincoln High School",
        address: "2847 Oak Street, Portland, OR 97214",
        gpa: "3.85",
        sat: "1450",
        intended_major: "Computer Science",
        state: "Oregon"
    },
    {
        name: "Maria Garcia",
        highschool: "Jefferson Academy",
        address: "1523 Maple Avenue, Austin, TX 78701",
        gpa: "3.92",
        sat: "1520",
        intended_major: "Biology",
        state: "Texas"
    },
    {
        name: "James Chen",
        highschool: "Riverside Prep",
        address: "4156 Pine Road, Seattle, WA 98101",
        gpa: "4.0",
        sat: "1580",
        intended_major: "Engineering",
        state: "Washington"
    },
    {
        name: "Emma Williams",
        highschool: "Central High School",
        address: "789 Elm Drive, Boston, MA 02101",
        gpa: "3.78",
        sat: "1410",
        intended_major: "English Literature",
        state: "Massachusetts"
    }
];

let currentProfile = null;
let currentQuestion = 0;
let interviewAnswers = [];

// Interview Questions
const interviewQuestions = [
    {
        question: "Tell me about yourself.",
        goodAnswers: ["personal background", "interests", "goals", "passion"],
        feedback: {
            good: "Great start! You provided a clear overview of who you are.",
            improve: "Try adding more personal impact and specific examples."
        }
    },
    {
        question: "Why do you want to attend this university?",
        goodAnswers: ["specific programs", "research", "professors", "opportunities", "fit"],
        feedback: {
            good: "Excellent! You showed genuine interest with specific details.",
            improve: "Be more specific about what attracts you to this school."
        }
    },
    {
        question: "What is your greatest strength?",
        goodAnswers: ["example", "evidence", "impact", "leadership", "achievement"],
        feedback: {
            good: "Well done! You backed up your strength with concrete examples.",
            improve: "Add a specific example to illustrate your strength."
        }
    },
    {
        question: "Tell me about a challenge you've overcome.",
        goodAnswers: ["obstacle", "solution", "learned", "grew", "resilience"],
        feedback: {
            good: "Strong answer! You showed resilience and growth.",
            improve: "Focus more on what you learned from the challenge."
        }
    },
    {
        question: "Where do you see yourself in 10 years?",
        goodAnswers: ["goals", "career", "impact", "contribution", "aspirations"],
        feedback: {
            good: "Thoughtful response! You connected your goals to your major.",
            improve: "Connect your future goals more clearly to your intended major."
        }
    },
    {
        question: "What would you contribute to our campus community?",
        goodAnswers: ["unique perspective", "clubs", "activities", "diversity", "leadership"],
        feedback: {
            good: "Perfect! You showed how you'd enrich the community.",
            improve: "Be more specific about what unique perspective you bring."
        }
    }
];

// Initialize
function initialize() {
    currentProfile = studentProfiles[Math.floor(Math.random() * studentProfiles.length)];
    displayProfile();
    setupCharacterCounters();
}

// Display Profile
function displayProfile() {
    const card = document.getElementById('profile-card');
    card.innerHTML = `
        <div class="profile-item">
            <span class="profile-label">Full Name:</span>
            <span class="profile-value">${currentProfile.name}</span>
        </div>
        <div class="profile-item">
            <span class="profile-label">High School:</span>
            <span class="profile-value">${currentProfile.highschool}</span>
        </div>
        <div class="profile-item">
            <span class="profile-label">Address:</span>
            <span class="profile-value">${currentProfile.address}</span>
        </div>
        <div class="profile-item">
            <span class="profile-label">GPA:</span>
            <span class="profile-value">${currentProfile.gpa}</span>
        </div>
        <div class="profile-item">
            <span class="profile-label">SAT Score:</span>
            <span class="profile-value">${currentProfile.sat}</span>
        </div>
        <div class="profile-item">
            <span class="profile-label">Intended Major:</span>
            <span class="profile-value">${currentProfile.intended_major}</span>
        </div>
    `;
}

// Generate New Profile
window.generateNewProfile = function() {
    currentProfile = studentProfiles[Math.floor(Math.random() * studentProfiles.length)];
    displayProfile();
    showNotification('✅ New Profile Generated', `You are now ${currentProfile.name}`);
};

// Character Counters
function setupCharacterCounters() {
    const fields = [
        { id: 'activities', counter: 'activities-count', max: 1000 },
        { id: 'honors', counter: 'honors-count', max: 500 },
        { id: 'why-college', counter: 'why-count', max: 1500 }
    ];

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        if (input) {
            input.addEventListener('input', function() {
                updateCharacterCount(this, field.counter, field.max);
            });
        }
    });

    // Essay word counter
    const essayText = document.getElementById('essay-text');
    if (essayText) {
        essayText.addEventListener('input', function() {
            updateWordCount(this);
        });
    }
}

function updateCharacterCount(input, counterId, max) {
    const counter = document.getElementById(counterId);
    const length = input.value.length;
    counter.textContent = `${length}/${max} characters`;
    
    if (length > max * 0.9) {
        counter.className = 'character-count warning';
    } else if (length > max) {
        counter.className = 'character-count error';
    } else {
        counter.className = 'character-count';
    }
}

function updateWordCount(input) {
    const text = input.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    const counter = document.getElementById('essay-count');
    const limit = 500; // Free version
    
    counter.textContent = `${words} / ${limit} words (Free)`;
    
    if (words > limit * 0.9) {
        counter.className = 'character-count warning';
    } else if (words > limit) {
        counter.className = 'character-count error';
    } else {
        counter.className = 'character-count';
    }
}

// Analyze Application
window.analyzeApplication = function() {
    const activities = document.getElementById('activities').value;
    const honors = document.getElementById('honors').value;
    const whyCollege = document.getElementById('why-college').value;

    const feedback = analyzeApplicationContent(activities, honors, whyCollege);
    displayApplicationFeedback(feedback);
    
    // Track progress
    if (typeof window.updateProgress !== 'undefined') {
        window.updateProgress.awardCoins(15, 'completing application practice');
    }
};

function analyzeApplicationContent(activities, honors, whyCollege) {
    const feedback = {
        score: 0,
        maxScore: 100,
        items: []
    };

    // Activities analysis
    if (activities.length < 50) {
        feedback.items.push({ type: 'error', text: '❌ Activities: Too brief. Aim for detailed descriptions of your top 5 activities.' });
    } else if (activities.length < 200) {
        feedback.items.push({ type: 'warning', text: '⚠️ Activities: Good start, but add more specific details about your roles and impact.' });
        feedback.score += 15;
    } else {
        feedback.items.push({ type: 'success', text: '✅ Activities: Excellent detail! Clear descriptions with impact.' });
        feedback.score += 25;
    }

    // Honors analysis
    if (honors.length < 30) {
        feedback.items.push({ type: 'warning', text: '⚠️ Honors: List more awards or recognitions if available.' });
        feedback.score += 10;
    } else {
        feedback.items.push({ type: 'success', text: '✅ Honors: Good list of achievements!' });
        feedback.score += 20;
    }

    // Why College analysis
    const hasSpecifics = /program|professor|research|opportunity|campus/i.test(whyCollege);
    const wordCount = whyCollege.trim().split(/\s+/).length;
    
    if (wordCount < 50) {
        feedback.items.push({ type: 'error', text: '❌ Why College: Too short. Aim for 150-250 words with specific reasons.' });
    } else if (!hasSpecifics) {
        feedback.items.push({ type: 'warning', text: '⚠️ Why College: Add specific programs, professors, or opportunities that attract you.' });
        feedback.score += 20;
    } else {
        feedback.items.push({ type: 'success', text: '✅ Why College: Great! You mentioned specific aspects of the university.' });
        feedback.score += 35;
    }

    // Completeness bonus
    if (activities && honors && whyCollege) {
        feedback.items.push({ type: 'success', text: '✅ Completeness: All sections filled out!' });
        feedback.score += 20;
    }

    return feedback;
}

function displayApplicationFeedback(feedback) {
    const container = document.getElementById('app-feedback');
    const scorePercent = (feedback.score / feedback.maxScore) * 100;
    const grade = scorePercent >= 90 ? 'A' : scorePercent >= 80 ? 'B' : scorePercent >= 70 ? 'C' : 'D';
    
    container.innerHTML = `
        <div class="score-display" style="margin-top: 2rem;">
            <div class="score-number">${grade}</div>
            <div class="score-label">Application Score: ${feedback.score}/${feedback.maxScore}</div>
        </div>
        <div class="feedback-box">
            <div class="feedback-title">📋 Feedback & Suggestions:</div>
            ${feedback.items.map(item => `
                <div class="feedback-item">${item.text}</div>
            `).join('')}
        </div>
    `;
}

// Analyze Essay
window.analyzeEssay = function() {
    const essayText = document.getElementById('essay-text').value;
    const prompt = document.getElementById('essay-prompt').value;
    
    if (!essayText.trim()) {
        showNotification('⚠️ No Essay', 'Please write your essay first!');
        return;
    }

    const words = essayText.trim().split(/\s+/).length;
    if (words > 500) {
        showNotification('⚠️ Word Limit', 'Free version limited to 500 words. Upgrade for 650-word essays!');
        return;
    }

    const feedback = analyzeEssayContent(essayText, prompt);
    displayEssayFeedback(feedback);
    
    // Track progress and award badge
    if (typeof window.updateProgress !== 'undefined') {
        window.updateProgress.awardCoins(25, 'completing essay practice');
        localStorage.setItem('essayCompleted', 'true');
    }
};

function analyzeEssayContent(text, prompt) {
    const feedback = {
        score: 0,
        maxScore: 100,
        items: [],
        rubric: [],
        strengths: [],
        improvements: []
    };

    const words = text.trim().split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0).length;
    const lowerText = text.toLowerCase();

    // === I. CONTENT AND VOICE CRITERIA ===

    // 1. Authentic Voice and Personality (15 points)
    let voiceScore = 0;
    const hasFirstPerson = (text.match(/\b(I|my|me|mine)\b/gi) || []).length;
    const firstPersonRatio = hasFirstPerson / words;
    const hasHumor = /funny|laugh|smile|joke|ironic|amusing/i.test(text);
    const hasCandor = /honest|truth|admit|confess|frankly|reality/i.test(text);
    const avoidsCliche = !/life-changing|eye-opening|opened my eyes|journey|passion|diversity|make a difference|change the world/i.test(text);
    
    if (firstPersonRatio > 0.05 && firstPersonRatio < 0.15) {
        voiceScore += 5;
        feedback.strengths.push('Strong personal voice with good balance of "I" statements');
    } else if (firstPersonRatio > 0) {
        voiceScore += 3;
        feedback.improvements.push('Adjust use of first-person pronouns for more natural flow');
    } else {
        feedback.improvements.push('Make essay more personal by using "I" statements');
    }
    
    if (hasHumor || hasCandor) {
        voiceScore += 5;
        feedback.strengths.push('Engaging tone with authenticity');
    }
    
    if (avoidsCliche) {
        voiceScore += 5;
        feedback.strengths.push('Avoids clichéd language - original expression');
    } else {
        feedback.improvements.push('Replace clichéd phrases with creative, specific language');
        voiceScore += 2;
    }
    
    feedback.score += voiceScore;
    feedback.items.push({ 
        type: voiceScore >= 12 ? 'success' : voiceScore >= 8 ? 'warning' : 'error', 
        text: `${voiceScore >= 12 ? '✅' : voiceScore >= 8 ? '⚠️' : '❌'} Authentic Voice: ${voiceScore}/15 points` 
    });

    // 2. In-Depth Focus on Meaning (15 points)
    let focusScore = 0;
    const hasThematicWords = /meaning|significance|important|value|matter|realize|understand|learn/i.test(text);
    const topicConsistency = paragraphs <= 5; // Not jumping between too many topics
    const hasDepth = words >= 350 && sentences >= 15;
    
    if (hasThematicWords) {
        focusScore += 7;
        feedback.strengths.push('Explores meaning and significance of experiences');
    } else {
        feedback.improvements.push('Explain WHY this topic matters to you - add deeper meaning');
    }
    
    if (topicConsistency && hasDepth) {
        focusScore += 8;
        feedback.strengths.push('Well-developed single focus with depth');
    } else if (!topicConsistency) {
        feedback.improvements.push('Focus on ONE topic/message instead of multiple unrelated points');
        focusScore += 3;
    } else {
        feedback.improvements.push('Develop your topic more deeply with additional analysis');
        focusScore += 5;
    }
    
    feedback.score += focusScore;
    feedback.items.push({ 
        type: focusScore >= 12 ? 'success' : focusScore >= 8 ? 'warning' : 'error', 
        text: `${focusScore >= 12 ? '✅' : focusScore >= 8 ? '⚠️' : '❌'} In-Depth Focus: ${focusScore}/15 points` 
    });

    // 3. Show, Don't Tell - Specificity (20 points)
    let specificityScore = 0;
    const hasNumbers = /\d+|\bfirst\b|\bsecond\b|\bthird\b/i.test(text);
    const hasProperNouns = /[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*/.test(text);
    const hasSensoryDetails = /see|saw|heard|sound|smell|taste|touch|feel|felt|color|bright|dark|soft|rough/i.test(text);
    const hasDialogue = /["']/.test(text);
    const hasConcreteNouns = words > 100; // Simplified check
    const avgWordLength = text.replace(/\s/g, '').length / words;
    
    if (hasNumbers && hasProperNouns) {
        specificityScore += 6;
        feedback.strengths.push('Uses specific names, places, and details');
    } else {
        feedback.improvements.push('Add specific names, numbers, or places to ground your story');
        specificityScore += 2;
    }
    
    if (hasSensoryDetails) {
        specificityScore += 7;
        feedback.strengths.push('Vivid sensory details bring story to life');
    } else {
        feedback.improvements.push('Include sensory details (what you saw, heard, felt) to "show" your experience');
        specificityScore += 2;
    }
    
    if (hasDialogue) {
        specificityScore += 4;
        feedback.strengths.push('Uses dialogue effectively');
    }
    
    if (avgWordLength >= 4.5) {
        specificityScore += 3;
        feedback.strengths.push('Sophisticated vocabulary and word choice');
    }
    
    feedback.score += specificityScore;
    feedback.items.push({ 
        type: specificityScore >= 15 ? 'success' : specificityScore >= 10 ? 'warning' : 'error', 
        text: `${specificityScore >= 15 ? '✅' : specificityScore >= 10 ? '⚠️' : '❌'} Show Don't Tell: ${specificityScore}/20 points` 
    });

    // 4. Reflection and Vulnerability (20 points)
    let reflectionScore = 0;
    const hasReflection = /learned|realized|understood|discovered|recognize|aware|grew|evolved|transformed|insight/i.test(text);
    const hasVulnerability = /struggle|difficult|challenge|fear|worry|doubt|fail|mistake|uncertain|awkward|embarrass/i.test(text);
    const hasEmotion = /feel|felt|emotion|happy|sad|angry|excited|nervous|proud|ashamed|grateful/i.test(text);
    const hasMaturity = /perspective|view|consider|reflect|think|thought|question|wonder/i.test(text);
    const showsGrowth = /before|after|now|changed|different|become|develop/i.test(text);
    
    if (hasReflection) {
        reflectionScore += 6;
        feedback.strengths.push('Demonstrates self-awareness and reflection');
    } else {
        feedback.improvements.push('Add reflection on what you learned or realized');
    }
    
    if (hasVulnerability) {
        reflectionScore += 7;
        feedback.strengths.push('Shows vulnerability - discusses challenges authentically');
    } else {
        feedback.improvements.push('Consider sharing a challenge or moment of vulnerability to humanize your story');
        reflectionScore += 2;
    }
    
    if (hasEmotion) {
        reflectionScore += 4;
        feedback.strengths.push('Conveys genuine emotion');
    }
    
    if (showsGrowth && hasMaturity) {
        reflectionScore += 3;
        feedback.strengths.push('Illustrates personal growth and maturity');
    }
    
    feedback.score += reflectionScore;
    feedback.items.push({ 
        type: reflectionScore >= 16 ? 'success' : reflectionScore >= 12 ? 'warning' : 'error', 
        text: `${reflectionScore >= 16 ? '✅' : reflectionScore >= 12 ? '⚠️' : '❌'} Reflection & Vulnerability: ${reflectionScore}/20 points` 
    });

    // 5. Originality and Cohesion (15 points)
    let originalityScore = 0;
    const hasHook = paragraphs >= 1 && text.substring(0, 200).includes('.');
    const hasConclusion = paragraphs >= 3;
    const avoidsSportsCliche = !/winning goal|championship|big game|final play/i.test(text) || words > 400;
    const avoidsServiceCliche = !/helping others|make a difference|community service|volunteer/i.test(text) || (words > 400 && hasVulnerability);
    const hasUniquePerspective = /unusual|unique|different|nobody|rarely|unexpected/i.test(text);
    
    if (hasHook) {
        originalityScore += 4;
        feedback.strengths.push('Strong opening');
    } else {
        feedback.improvements.push('Create a compelling hook in your introduction');
    }
    
    if (hasConclusion) {
        originalityScore += 4;
        feedback.strengths.push('Includes proper conclusion');
    }
    
    if (avoidsSportsCliche && avoidsServiceCliche) {
        originalityScore += 5;
        feedback.strengths.push('Original topic or approach');
    } else {
        feedback.improvements.push('If using common topic, ensure unique personal angle');
        originalityScore += 2;
    }
    
    if (hasUniquePerspective) {
        originalityScore += 2;
    }
    
    feedback.score += originalityScore;
    feedback.items.push({ 
        type: originalityScore >= 12 ? 'success' : originalityScore >= 8 ? 'warning' : 'error', 
        text: `${originalityScore >= 12 ? '✅' : originalityScore >= 8 ? '⚠️' : '❌'} Originality & Cohesion: ${originalityScore}/15 points` 
    });

    // 6. Writing Quality (10 points)
    let writingScore = 0;
    const sentenceVariety = sentences > words / 25 && sentences < words / 10; // Good sentence length variety
    const hasTransitions = /however|therefore|furthermore|moreover|although|while|because|since|first|next|finally|then/i.test(text);
    const hasMetaphor = /like|as if|resembled|metaphor|symbolize/i.test(text);
    const noRepetition = !/(\b\w+\b)(\s+\1){2,}/i.test(text); // Checks for word repeated 3+ times in a row
    
    if (sentenceVariety) {
        writingScore += 3;
        feedback.strengths.push('Good sentence variety');
    }
    
    if (hasTransitions) {
        writingScore += 3;
        feedback.strengths.push('Effective transitions');
    }
    
    if (hasMetaphor) {
        writingScore += 2;
        feedback.strengths.push('Uses rhetorical devices (metaphor/simile)');
    }
    
    if (noRepetition) {
        writingScore += 2;
    } else {
        feedback.improvements.push('Avoid excessive word repetition');
    }
    
    feedback.score += writingScore;
    feedback.items.push({ 
        type: writingScore >= 8 ? 'success' : writingScore >= 5 ? 'warning' : 'error', 
        text: `${writingScore >= 8 ? '✅' : writingScore >= 5 ? '⚠️' : '❌'} Writing Quality: ${writingScore}/10 points` 
    });

    // 7. Connection to Application (5 points)
    let connectionScore = 0;
    const hasNewInfo = words >= 300; // Simplified - assumes sufficient length means new content
    const linksToMajor = new RegExp(currentProfile.intended_major.split(' ')[0], 'i').test(text);
    
    if (hasNewInfo) {
        connectionScore += 3;
        feedback.strengths.push('Substantial content that adds to application');
    }
    
    if (linksToMajor) {
        connectionScore += 2;
        feedback.strengths.push('Connects to intended major');
    }
    
    feedback.score += connectionScore;
    feedback.items.push({ 
        type: connectionScore >= 4 ? 'success' : 'warning', 
        text: `${connectionScore >= 4 ? '✅' : '⚠️'} Application Connection: ${connectionScore}/5 points` 
    });

    // === SUPPLEMENTAL ESSAY CRITERIA (if applicable) ===
    const isWhyEssay = /why.*college|why.*school|why.*university|why us/i.test(prompt);
    if (isWhyEssay) {
        let suppScore = 0;
        const hasSpecificProgram = /program|major|department|school of|college of/i.test(text);
        const hasProfessor = /professor|dr\.|faculty|researcher/i.test(text);
        const hasCourse = /course|class|seminar/i.test(text);
        const hasClub = /club|organization|group|team/i.test(text);
        const hasValues = /value|mission|culture|community|environment/i.test(text);
        
        if (hasSpecificProgram || hasProfessor || hasCourse) {
            feedback.strengths.push('🎯 References specific academic opportunities');
            suppScore += 5;
        } else {
            feedback.improvements.push('Mention specific programs, professors, or courses');
        }
        
        if (hasClub) {
            feedback.strengths.push('🎯 Mentions extracurricular fit');
            suppScore += 2;
        }
        
        if (hasValues) {
            feedback.strengths.push('🎯 Demonstrates value alignment');
            suppScore += 3;
        } else {
            feedback.improvements.push('Explain how the school\'s values align with yours');
        }
    }

    // === FINAL SCORING ===
    
    // Word count check (affects overall score)
    if (words < 250) {
        feedback.items.unshift({ type: 'error', text: `❌ Word Count: ${words} words - TOO SHORT. Aim for 400-500.` });
        feedback.score = Math.max(0, feedback.score - 20);
    } else if (words < 350) {
        feedback.items.unshift({ type: 'warning', text: `⚠️ Word Count: ${words} words - add more depth (400-500 ideal).` });
    } else if (words >= 400 && words <= 500) {
        feedback.items.unshift({ type: 'success', text: `✅ Word Count: ${words} words - perfect length!` });
    } else {
        feedback.items.unshift({ type: 'success', text: `✅ Word Count: ${words} words - good length.` });
    }

    // Detailed Rubric
    feedback.rubric = [
        { criteria: 'Authentic Voice & Personality', score: Math.round(voiceScore / 3), max: 5 },
        { criteria: 'In-Depth Focus on Meaning', score: Math.round(focusScore / 3), max: 5 },
        { criteria: 'Show, Don\'t Tell (Specificity)', score: Math.round(specificityScore / 4), max: 5 },
        { criteria: 'Reflection & Vulnerability', score: Math.round(reflectionScore / 4), max: 5 },
        { criteria: 'Originality & Cohesion', score: Math.round(originalityScore / 3), max: 5 },
        { criteria: 'Writing Quality', score: Math.round(writingScore / 2), max: 5 },
        { criteria: 'Connection to Application', score: connectionScore, max: 5 }
    ];

    return feedback;
}

function displayEssayFeedback(feedback) {
    const container = document.getElementById('essay-feedback');
    const scorePercent = (feedback.score / feedback.maxScore) * 100;
    let grade, gradeColor, performance;
    
    if (scorePercent >= 90) {
        grade = 'A';
        gradeColor = '#4CAF50';
        performance = 'Outstanding - Ready for submission!';
    } else if (scorePercent >= 85) {
        grade = 'A-';
        gradeColor = '#66BB6A';
        performance = 'Excellent - Minor tweaks needed';
    } else if (scorePercent >= 80) {
        grade = 'B+';
        gradeColor = '#FFA726';
        performance = 'Very Good - Some improvements suggested';
    } else if (scorePercent >= 75) {
        grade = 'B';
        gradeColor = '#FF9800';
        performance = 'Good - Needs more development';
    } else if (scorePercent >= 70) {
        grade = 'C+';
        gradeColor = '#FF7043';
        performance = 'Fair - Significant revision needed';
    } else {
        grade = 'C or below';
        gradeColor = '#F44336';
        performance = 'Needs substantial work';
    }
    
    container.innerHTML = `
        <div class="score-display" style="margin-top: 2rem;">
            <div class="score-number" style="color: ${gradeColor}">${grade}</div>
            <div class="score-label">Essay Score: ${feedback.score}/${feedback.maxScore}</div>
            <div style="margin-top: 0.5rem; font-size: 1.1rem; color: #555;">${performance}</div>
        </div>
        
        ${feedback.strengths.length > 0 ? `
            <div class="feedback-box" style="margin-top: 1.5rem; background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%); border-left: 4px solid #4CAF50;">
                <div class="feedback-title" style="color: #2E7D32;">✨ Essay Strengths:</div>
                ${feedback.strengths.map(strength => `
                    <div class="feedback-item" style="color: #1B5E20; margin: 0.5rem 0;">• ${strength}</div>
                `).join('')}
            </div>
        ` : ''}
        
        ${feedback.improvements.length > 0 ? `
            <div class="feedback-box" style="margin-top: 1rem; background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%); border-left: 4px solid #FF9800;">
                <div class="feedback-title" style="color: #E65100;">💡 Areas for Improvement:</div>
                ${feedback.improvements.map(improvement => `
                    <div class="feedback-item" style="color: #E65100; margin: 0.5rem 0;">• ${improvement}</div>
                `).join('')}
            </div>
        ` : ''}
        
        <div class="feedback-box" style="margin-top: 1rem;">
            <div class="feedback-title">📈 Detailed Category Breakdown:</div>
            ${feedback.items.map(item => `
                <div class="feedback-item" style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">${item.text}</div>
            `).join('')}
        </div>
        
        <div class="feedback-box" style="margin-top: 1rem;">
            <div class="feedback-title">📊 Rubric Scores (Based on Top College Standards):</div>
            <table class="rubric-table" style="width: 100%; margin-top: 1rem; border-collapse: collapse;">
                <tr style="background: #f5f5f5; font-weight: bold;">
                    <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #ddd;">Criteria</th>
                    <th style="padding: 0.75rem; text-align: center; border-bottom: 2px solid #ddd;">Score</th>
                    <th style="padding: 0.75rem; text-align: center; border-bottom: 2px solid #ddd;">Rating</th>
                </tr>
                ${feedback.rubric.map(item => {
                    const percentage = (item.score / item.max) * 100;
                    let rating = percentage >= 80 ? '🌟 Strong' : percentage >= 60 ? '💪 Good' : '💡 Needs Work';
                    let barColor = percentage >= 80 ? '#4CAF50' : percentage >= 60 ? '#FFA726' : '#FF7043';
                    return `
                    <tr>
                        <td style="padding: 0.75rem; border-bottom: 1px solid #eee;">${item.criteria}</td>
                        <td style="padding: 0.75rem; text-align: center; border-bottom: 1px solid #eee; font-weight: bold;">${item.score}/${item.max}</td>
                        <td style="padding: 0.75rem; text-align: center; border-bottom: 1px solid #eee;">
                            <div style="background: #f0f0f0; border-radius: 10px; overflow: hidden; height: 20px; position: relative;">
                                <div style="background: ${barColor}; width: ${percentage}%; height: 100%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.75rem; font-weight: bold;">
                                    ${rating}
                                </div>
                            </div>
                        </td>
                    </tr>
                `}).join('')}
            </table>
        </div>
        
        <div style="margin-top: 1.5rem; padding: 1rem; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #2196F3;">
            <strong style="color: #1565C0;">🎯 Pro Tip:</strong>
            <p style="margin: 0.5rem 0 0 0; color: #1976D2;">
                Top colleges look for essays that reveal your authentic personality, demonstrate reflection and growth, 
                and use specific, vivid details. Focus on showing vulnerability and connecting your experiences to deeper meaning.
            </p>
        </div>
    `;
}

// Interview Simulator
window.startInterview = function() {
    currentQuestion = 0;
    interviewAnswers = [];
    document.getElementById('start-interview-btn').style.display = 'none';
    showNextQuestion();
};

function showNextQuestion() {
    if (currentQuestion >= interviewQuestions.length) {
        showInterviewResults();
        return;
    }

    const q = interviewQuestions[currentQuestion];
    const container = document.getElementById('interview-container');
    
    container.innerHTML = `
        <div class="feedback-box" style="margin: 2rem 0;">
            <div class="feedback-title">Question ${currentQuestion + 1}/${interviewQuestions.length}</div>
            <p style="font-size: 1.2rem; margin-top: 1rem;">${q.question}</p>
        </div>
        <div class="form-group">
            <label class="form-label">Your Answer:</label>
            <textarea id="interview-answer" class="form-input" style="min-height: 150px;" placeholder="Type your response..."></textarea>
        </div>
        <button class="btn" onclick="submitAnswer()">Submit Answer →</button>
    `;
}

window.submitAnswer = function() {
    const answer = document.getElementById('interview-answer').value;
    
    if (!answer.trim()) {
        showNotification('⚠️ No Answer', 'Please provide an answer!');
        return;
    }

    const q = interviewQuestions[currentQuestion];
    const feedback = evaluateAnswer(answer, q);
    
    interviewAnswers.push({
        question: q.question,
        answer: answer,
        feedback: feedback
    });

    showAnswerFeedback(feedback, q);
};

function evaluateAnswer(answer, question) {
    const lowerAnswer = answer.toLowerCase();
    let score = 0;
    let matchedKeywords = 0;

    question.goodAnswers.forEach(keyword => {
        if (lowerAnswer.includes(keyword)) {
            matchedKeywords++;
            score += 20;
        }
    });

    const wordCount = answer.trim().split(/\s+/).length;
    if (wordCount < 30) score -= 10;
    if (wordCount >= 50 && wordCount <= 150) score += 20;

    score = Math.min(100, Math.max(0, score));

    return {
        score: score,
        matched: matchedKeywords,
        feedback: matchedKeywords >= 2 ? question.feedback.good : question.feedback.improve
    };
}

function showAnswerFeedback(feedback, question) {
    const container = document.getElementById('interview-container');
    
    const feedbackClass = feedback.score >= 70 ? '' : 'warning';
    
    container.innerHTML = `
        <div class="feedback-box ${feedbackClass}" style="margin: 2rem 0;">
            <div class="feedback-title">💬 Interviewer Feedback:</div>
            <p style="margin: 1rem 0; font-size: 1.1rem;">"${feedback.feedback}"</p>
            <div style="margin-top: 1rem;">
                <strong>Score:</strong> ${feedback.score}/100
            </div>
        </div>
        <button class="btn" onclick="nextQuestion()">Next Question →</button>
    `;
}

window.nextQuestion = function() {
    currentQuestion++;
    showNextQuestion();
};

function showInterviewResults() {
    const container = document.getElementById('interview-container');
    const avgScore = interviewAnswers.reduce((sum, a) => sum + a.feedback.score, 0) / interviewAnswers.length;
    const grade = avgScore >= 85 ? 'Excellent' : avgScore >= 70 ? 'Good' : avgScore >= 60 ? 'Fair' : 'Needs Work';
    
    container.innerHTML = `
        <div class="score-display">
            <div class="score-number">${Math.round(avgScore)}</div>
            <div class="score-label">Average Interview Score</div>
            <div style="margin-top: 1rem; font-size: 1.3rem;">Performance: ${grade}</div>
        </div>
        <div class="feedback-box">
            <div class="feedback-title">🎙️ Interview Summary:</div>
            ${interviewAnswers.map((a, idx) => `
                <div class="feedback-item">
                    <strong>Q${idx + 1}:</strong> ${a.question}<br>
                    <span style="color: #666;">Score: ${a.feedback.score}/100 - ${a.feedback.feedback}</span>
                </div>
            `).join('')}
        </div>
        <button class="btn" onclick="window.location.reload()">Start New Interview</button>
    `;

    // Track progress
    if (typeof window.updateProgress !== 'undefined') {
        window.updateProgress.awardCoins(30, 'completing interview practice');
        window.updateProgress.completeTest();
    }
};

// Export Functions
window.exportApplication = function() {
    const data = {
        profile: currentProfile,
        activities: document.getElementById('activities').value,
        honors: document.getElementById('honors').value,
        whyCollege: document.getElementById('why-college').value,
        date: new Date().toLocaleDateString()
    };

    downloadJSON(data, 'my_application.json');
    showNotification('✅ Exported!', 'Application saved to my_application.json');
};

window.exportEssay = function() {
    const data = {
        profile: currentProfile,
        prompt: document.getElementById('essay-prompt').selectedOptions[0].text,
        essay: document.getElementById('essay-text').value,
        wordCount: document.getElementById('essay-text').value.trim().split(/\s+/).length,
        date: new Date().toLocaleDateString()
    };

    downloadJSON(data, 'my_essay.json');
    showNotification('✅ Saved!', 'Essay saved to my_essay.json');
};

function downloadJSON(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// Tab Switching
window.switchTab = function(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');
};

// Notification System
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
    `;
    notification.innerHTML = `
        <div style="font-weight: bold; font-size: 1.2rem; margin-bottom: 0.5rem;">${title}</div>
        <div>${message}</div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 4000);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initialize);
