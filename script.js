// Motivational Quotes
const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "— Steve Jobs" },
    { text: "Focus on being productive instead of busy.", author: "— Tim Ferriss" },
    { text: "Success is the sum of small efforts repeated day in and day out.", author: "— Robert Collier" },
    { text: "Your focus determines your reality.", author: "— George Lucas" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "— Sam Levenson" },
    { text: "The secret of getting ahead is getting started.", author: "— Mark Twain" },
    { text: "Quality is not an act, it is a habit.", author: "— Aristotle" },
    { text: "Do or do not. There is no try.", author: "— Yoda" },
    { text: "The early bird catches the worm.", author: "— English Proverb" },
    { text: "Discipline is choosing between what you want now and what you want most.", author: "— Abraham Lincoln" },
    { text: "Great things never come from comfort zones.", author: "— Unknown" },
    { text: "Every moment is a fresh beginning.", author: "— T.S. Eliot" },
    { text: "You don't have to be great to start, but you have to start to be great.", author: "— Zig Ziglar" },
    { text: "I am not a product of my circumstances. I am a product of my decisions.", author: "— Stephen Covey" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "— Arthur Ashe" },
];

// DOM Elements
const siteInput = document.getElementById('siteInput');
const addSiteBtn = document.getElementById('addSiteBtn');
const sitesList = document.getElementById('sitesList');
const clearSitesBtn = document.getElementById('clearSitesBtn');

const focusTime = document.getElementById('focusTime');
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const sessionStatus = document.getElementById('sessionStatus');

const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');

const sessionCountEl = document.getElementById('sessionCount');
const totalMinutesEl = document.getElementById('totalMinutes');
const blockedCountEl = document.getElementById('blockedCount');

// State
let sites = JSON.parse(localStorage.getItem('blockedSites')) || [];
let timeLeft = 25 * 60;
let timerInterval = null;
let isRunning = false;
let stats = JSON.parse(localStorage.getItem('stats')) || {
    sessions: 0,
    totalMinutes: 0
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderSites();
    updateTimerDisplay();
    updateStats();
    displayRandomQuote();
});

// Site Management Functions
function addSite() {
    const site = siteInput.value.trim();
    if (site === '') {
        alert('Please enter a website');
        return;
    }

    if (sites.includes(site)) {
        alert('This site is already in your list');
        return;
    }

    sites.push(site);
    saveSites();
    renderSites();
    siteInput.value = '';
    siteInput.focus();
}

function removeSite(index) {
    sites.splice(index, 1);
    saveSites();
    renderSites();
}

function clearAllSites() {
    if (sites.length === 0) {
        alert('No sites to clear');
        return;
    }
    if (confirm('Are you sure you want to remove all sites?')) {
        sites = [];
        saveSites();
        renderSites();
    }
}

function renderSites() {
    sitesList.innerHTML = '';
    sites.forEach((site, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="site-item-text">${escapeHtml(site)}</span>
            <button class="remove-btn" onclick="removeSite(${index})">Remove</button>
        `;
        sitesList.appendChild(li);
    });

    blockedCountEl.textContent = sites.length;
}

function saveSites() {
    localStorage.setItem('blockedSites', JSON.stringify(sites));
}

// Timer Functions
function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    focusTime.disabled = true;
    sessionStatus.textContent = '🚀 Focus session started! Stay focused!';
    sessionStatus.classList.add('active');

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft === 0) {
            completeSession();
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    isRunning = false;
    clearInterval(timerInterval);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    sessionStatus.textContent = '⏸️ Session paused';
    sessionStatus.classList.remove('active');
}

function resetTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    timeLeft = parseInt(focusTime.value) * 60;
    updateTimerDisplay();
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    focusTime.disabled = false;
    sessionStatus.textContent = 'Ready to focus 💪';
    sessionStatus.classList.remove('active', 'completed');
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const timerMinutes = timerDisplay.querySelector('.timer-minutes');
    const timerSeconds = timerDisplay.querySelector('.timer-seconds');

    timerMinutes.textContent = String(minutes).padStart(2, '0');
    timerSeconds.textContent = String(seconds).padStart(2, '0');
}

function completeSession() {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    focusTime.disabled = false;

    sessionStatus.textContent = '✨ Great job! Focus session completed!';
    sessionStatus.classList.remove('active');
    sessionStatus.classList.add('completed');

    // Update stats
    stats.sessions++;
    stats.totalMinutes += parseInt(focusTime.value);
    saveStats();
    updateStats();

    // Play notification sound and show alert
    showNotification();
    
    // Reset timer
    timeLeft = parseInt(focusTime.value) * 60;
    updateTimerDisplay();
}

function showNotification() {
    alert('🎉 Focus session completed!\n\nYou stayed focused for ' + focusTime.value + ' minutes!\n\nGreat job on avoiding distractions! 💪');
}

// Quote Functions
function displayRandomQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteText.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = randomQuote.author;
}

// Stats Functions
function updateStats() {
    sessionCountEl.textContent = stats.sessions;
    totalMinutesEl.textContent = stats.totalMinutes;
}

function saveStats() {
    localStorage.setItem('stats', JSON.stringify(stats));
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event Listeners
addSiteBtn.addEventListener('click', addSite);
siteInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addSite();
});

clearSitesBtn.addEventListener('click', clearAllSites);

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

focusTime.addEventListener('change', () => {
    if (!isRunning) {
        timeLeft = parseInt(focusTime.value) * 60;
        updateTimerDisplay();
    }
});

newQuoteBtn.addEventListener('click', displayRandomQuote);

// Update timer display when focus time changes
focusTime.addEventListener('input', () => {
    if (!isRunning) {
        timeLeft = parseInt(focusTime.value) * 60;
        updateTimerDisplay();
    }
});
