/* ==========================================================================
   AeroFinance // Premium Expense Tracker & Budget Planner Logical Core
   ========================================================================== */

// Global System State
let appState = {
    transactions: [],
    budgets: {
        monthly: 3000,
        weekly: 800,
        category: {
            "Food": 500,
            "Shopping": 400,
            "Bills": 300,
            "Rent": 1200
        }
    },
    goals: [],
    currency: 'USD',
    theme: 'dark',
    unlockedAchievements: []
};

// Global Calendar State
let calendarDate = new Date();
let calendarSelectedDate = new Date();

// Global Chart References
let activeCharts = {
    cashFlow: null,
    expenseSpread: null,
    savingsGrowth: null,
    budgetUsage: null,
    monthlyCompare: null
};

// List of Worldwide Currencies (Flag, Code, Symbol, Label)
const Currencies = [
    { code: 'USD', symbol: '$', flag: '🇺🇸', label: 'USD ($) United States' },
    { code: 'EUR', symbol: '€', flag: '🇪🇺', label: 'EUR (€) Eurozone' },
    { code: 'GBP', symbol: '£', flag: '🇬🇧', label: 'GBP (£) United Kingdom' },
    { code: 'PKR', symbol: '₨', flag: '🇵🇰', label: 'PKR (₨) Pakistan' },
    { code: 'INR', symbol: '₹', flag: '🇮🇳', label: 'INR (₹) India' },
    { code: 'AED', symbol: 'د.إ', flag: '🇦🇪', label: 'AED (د.إ) UAE' },
    { code: 'SAR', symbol: 'ر.س', flag: '🇸🇦', label: 'SAR (ر.س) Saudi Arabia' },
    { code: 'QAR', symbol: 'ر.ق', flag: '🇶🇦', label: 'QAR (ر.ق) Qatar' },
    { code: 'KWD', symbol: 'د.ك', flag: '🇰🇼', label: 'KWD (د.ك) Kuwait' },
    { code: 'BHD', symbol: '.د.ب', flag: '🇧🇭', label: 'BHD (.د.ب) Bahrain' },
    { code: 'OMR', symbol: 'ر.ع.', flag: '🇴🇲', label: 'OMR (ر.ع.) Oman' },
    { code: 'TRY', symbol: '₺', flag: '🇹🇷', label: 'TRY (₺) Turkey' },
    { code: 'CNY', symbol: '¥', flag: '🇨🇳', label: 'CNY (¥) China' },
    { code: 'JPY', symbol: '¥', flag: '🇯🇵', label: 'JPY (¥) Japan' },
    { code: 'KRW', symbol: '₩', flag: '🇰🇷', label: 'KRW (₩) South Korea' },
    { code: 'SGD', symbol: 'S$', flag: '🇸🇬', label: 'SGD (S$) Singapore' },
    { code: 'MYR', symbol: 'RM', flag: '🇲🇾', label: 'MYR (RM) Malaysia' },
    { code: 'THB', symbol: '฿', flag: '🇹🇭', label: 'THB (฿) Thailand' },
    { code: 'IDR', symbol: 'Rp', flag: '🇮🇩', label: 'IDR (Rp) Indonesia' },
    { code: 'PHP', symbol: '₱', flag: '🇵🇭', label: 'PHP (₱) Philippines' },
    { code: 'VND', symbol: '₫', flag: '🇻🇳', label: 'VND (₫) Vietnam' },
    { code: 'AUD', symbol: 'A$', flag: '🇦🇺', label: 'AUD (A$) Australia' },
    { code: 'NZD', symbol: 'NZ$', flag: '🇳🇿', label: 'NZD (NZ$) New Zealand' },
    { code: 'CAD', symbol: 'C$', flag: '🇨🇦', label: 'CAD (C$) Canada' },
    { code: 'CHF', symbol: 'CHF', flag: '🇨🇭', label: 'CHF Switzerland' },
    { code: 'SEK', symbol: 'kr', flag: '🇸🇪', label: 'SEK (kr) Sweden' },
    { code: 'NOK', symbol: 'kr', flag: '🇳🇴', label: 'NOK (kr) Norway' },
    { code: 'DKK', symbol: 'kr', flag: '🇩🇰', label: 'DKK (kr) Denmark' },
    { code: 'PLN', symbol: 'zł', flag: '🇵🇱', label: 'PLN (zł) Poland' },
    { code: 'CZK', symbol: 'Kč', flag: '🇨🇿', label: 'CZK (Kč) Czechia' },
    { code: 'HUF', symbol: 'Ft', flag: '🇭🇺', label: 'HUF (Ft) Hungary' },
    { code: 'RUB', symbol: '₽', flag: '🇷🇺', label: 'RUB (₽) Russia' },
    { code: 'UAH', symbol: '₴', flag: '🇺🇦', label: 'UAH (₴) Ukraine' },
    { code: 'ZAR', symbol: 'R', flag: '🇿🇦', label: 'ZAR (R) South Africa' },
    { code: 'EGP', symbol: 'E£', flag: '🇪🇬', label: 'EGP (E£) Egypt' },
    { code: 'NGN', symbol: '₦', flag: '🇳🇬', label: 'NGN (₦) Nigeria' },
    { code: 'KES', symbol: 'KSh', flag: '🇰🇪', label: 'KES (KSh) Kenya' },
    { code: 'GHS', symbol: 'GH₵', flag: '🇬🇭', label: 'GHS (GH₵) Ghana' },
    { code: 'MAD', symbol: 'DH', flag: '🇲🇦', label: 'MAD (DH) Morocco' },
    { code: 'BRL', symbol: 'R$', flag: '🇧🇷', label: 'BRL (R$) Brazil' },
    { code: 'ARS', symbol: '$', flag: '🇦🇷', label: 'ARS ($) Argentina' },
    { code: 'CLP', symbol: '$', flag: '🇨🇱', label: 'CLP ($) Chile' },
    { code: 'COP', symbol: '$', flag: '🇨🇴', label: 'COP ($) Colombia' },
    { code: 'MXN', symbol: '$', flag: '🇲🇽', label: 'MXN ($) Mexico' }
];

// Default Category Definitions
const Categories = {
    income: [
        { name: "Salary", icon: "💼" },
        { name: "Freelancing", icon: "💻" },
        { name: "Business", icon: "📈" },
        { name: "Investments", icon: "📊" },
        { name: "Bonus", icon: "💰" },
        { name: "Gifts", icon: "🎁" },
        { name: "Rental Income", icon: "🏠" },
        { name: "Other", icon: "🌐" }
    ],
    expense: [
        { name: "Food", icon: "🍔" },
        { name: "Transport", icon: "🚗" },
        { name: "Shopping", icon: "🛍️" },
        { name: "Entertainment", icon: "🎬" },
        { name: "Health", icon: "🏥" },
        { name: "Education", icon: "📚" },
        { name: "Bills", icon: "💡" },
        { name: "Travel", icon: "✈️" },
        { name: "Rent", icon: "🏠" },
        { name: "Groceries", icon: "🛒" },
        { name: "Mobile", icon: "📱" },
        { name: "Internet", icon: "🌐" },
        { name: "Other", icon: "⚙️" }
    ]
};

// System Achievements System Badges
const AchievementBadges = [
    { id: 'first-income', name: 'First Income', desc: 'Added your first income journal', icon: '💼' },
    { id: 'first-expense', name: 'First Expense', desc: 'Logged your first expense outlay', icon: '💸' },
    { id: 'budget-defined', name: 'Smart Planner', desc: 'Set up customized target limits', icon: '🎯' },
    { id: 'milestone-savings', name: 'Nest Egg Builder', desc: 'Accumulate a balance of 10,000+', icon: '🪙' },
    { id: 'goal-achieved', name: 'Dream Chaser', desc: 'Fully complete a savings target goal', icon: '🏆' },
    { id: 'streak-30', name: 'Finance Master', desc: 'Maintain records for 5+ transactions', icon: '🔥' }
];

// History View Settings & Pagination
let historyFilters = {
    preset: 'ALL',
    search: '',
    type: 'ALL',
    sort: 'date-desc',
    startDate: '',
    endDate: ''
};
let historyCurrentPage = 1;
const historyPageSize = 8;

// Current Modal Operation Mode
let activeTxModalType = 'expense';

// Initialize App Lifecycle
document.addEventListener('DOMContentLoaded', () => {
    loadAppState();
    initClock();
    setupEventListeners();
    applyTheme(appState.theme);
    populateCategorySelectors();
    initCurrencyPicker();
    
    // Simulate Skeleton Loader hide
    setTimeout(() => {
        const loader = document.getElementById('loadingScreen');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }
    }, 1200);

    // Initial Views Rendering
    renderDashboard();
    renderIncomeView();
    renderExpensesView();
    renderHistoryView();
    renderBudgetView();
    renderSavingsView();
    renderReportsView();
    renderCalendarView();
});

// ==========================================
// Theme, Clock & Navigation Controllers
// ==========================================

function initClock() {
    const liveDateEl = document.getElementById('liveDate');
    const liveTimeEl = document.getElementById('liveTime');
    
    function tick() {
        const now = new Date();
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
        liveDateEl.textContent = now.toLocaleDateString('en-US', dateOptions);
        
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();
        let ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 matches 12
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;
        liveTimeEl.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
    }
    
    tick();
    setInterval(tick, 1000);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const themeIcon = document.getElementById('themeIcon');
    const settingsToggle = document.getElementById('settingsThemeToggle');
    
    if (theme === 'dark') {
        themeIcon.innerHTML = `<circle cx="12" cy="12" r="4"/><path d="M12 3v1M12 20v1M4.9 4.9l.7.7M18.4 18.4l.7.7M2 12h1M21 12h1M5.6 18.4l-.7.7M19.1 5.6l-.7.7"/>`;
        if (settingsToggle) settingsToggle.checked = true;
    } else {
        themeIcon.innerHTML = `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`;
        if (settingsToggle) settingsToggle.checked = false;
    }
    appState.theme = theme;
    saveAppState();
}

function setupEventListeners() {
    // Collapsible Sidebar Desktop Toggle
    const sidebar = document.getElementById('appSidebar');
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    const arrow = document.getElementById('collapseArrow');
    
    collapseBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        document.body.classList.toggle('sidebar-collapsed');
        
        if (sidebar.classList.contains('collapsed')) {
            arrow.innerHTML = `<polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/>`;
            collapseBtn.querySelector('span').textContent = 'Expand Menu';
        } else {
            arrow.innerHTML = `<polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/>`;
            collapseBtn.querySelector('span').textContent = 'Minimize Menu';
        }
    });

    // Mobile Navbar Hamburguer toggle
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    menuToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.toggle('mobile-active');
    });

    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !menuToggleBtn.contains(e.target)) {
            sidebar.classList.remove('mobile-active');
        }
    });

    // Theme Toggle click handlers
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
        applyTheme(appState.theme === 'dark' ? 'light' : 'dark');
        updateChartsThemeColors();
    });

    // SPA Routing Handler clicks
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Switch navigation highlights
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            const targetView = item.getAttribute('data-target');
            document.querySelectorAll('.page-view').forEach(view => {
                view.classList.remove('active');
            });
            document.getElementById(`view-${targetView}`).classList.add('active');
            
            // Update title header
            document.getElementById('navbarPageTitle').textContent = item.querySelector('span').textContent;
            
            // Close mobile menu if showing
            sidebar.classList.remove('mobile-active');
            
            // Re-render target logic
            if (targetView === 'dashboard') renderDashboard();
            if (targetView === 'income') renderIncomeView();
            if (targetView === 'expenses') renderExpensesView();
            if (targetView === 'history') renderHistoryView();
            if (targetView === 'budget') renderBudgetView();
            if (targetView === 'savings') renderSavingsView();
            if (targetView === 'analytics') renderAnalyticsView();
            if (targetView === 'reports') renderReportsView();
            if (targetView === 'calendar') renderCalendarView();
        });
    });

    // Setup shortcuts mapping
    document.getElementById('currencyBadge').addEventListener('click', () => {
        // Go directly to settings & focus currency dropdown
        document.querySelector('[data-target="settings"]').click();
        setTimeout(() => {
            document.getElementById('settingsCurrencyBtn').click();
        }, 100);
    });

    // Modals form submission triggers
    document.getElementById('formTransaction').addEventListener('submit', handleTransactionSubmit);
    document.getElementById('formGoal').addEventListener('submit', handleGoalSubmit);
    document.getElementById('formBudgetLimit').addEventListener('submit', handleCoreBudgetSubmit);

    // Advanced search & real-time filters
    document.getElementById('searchIncome').addEventListener('input', renderIncomeView);
    document.getElementById('filterIncomeCategory').addEventListener('change', renderIncomeView);
    
    document.getElementById('searchExpenses').addEventListener('input', renderExpensesView);
    document.getElementById('filterExpenseCategory').addEventListener('change', renderExpensesView);

    // History real-time filters
    document.getElementById('historySearch').addEventListener('input', () => { historyCurrentPage = 1; renderHistoryView(); });
    document.getElementById('historySort').addEventListener('change', () => { historyCurrentPage = 1; renderHistoryView(); });
    document.getElementById('historyType').addEventListener('change', () => { historyCurrentPage = 1; renderHistoryView(); });
    
    // History Date Filter Presets
    document.getElementById('historyPresets').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        
        document.querySelectorAll('#historyPresets button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        historyFilters.preset = btn.getAttribute('data-preset');
        historyCurrentPage = 1;
        
        const customDiv = document.getElementById('historyCustomDates');
        if (historyFilters.preset === 'CUSTOM') {
            customDiv.style.display = 'flex';
        } else {
            customDiv.style.display = 'none';
            renderHistoryView();
        }
    });

    document.getElementById('btnApplyCustomDates').addEventListener('click', () => {
        historyFilters.startDate = document.getElementById('historyStartDate').value;
        historyFilters.endDate = document.getElementById('historyEndDate').value;
        historyCurrentPage = 1;
        renderHistoryView();
    });

    // Pagination Events
    document.getElementById('historyPrevPage').addEventListener('click', () => {
        if (historyCurrentPage > 1) {
            historyCurrentPage--;
            renderHistoryView();
        }
    });
    document.getElementById('historyNextPage').addEventListener('click', () => {
        const totalFiltered = getFilteredTransactions().length;
        if (historyCurrentPage * historyPageSize < totalFiltered) {
            historyCurrentPage++;
            renderHistoryView();
        }
    });

    // Settings page actions
    document.getElementById('settingsThemeToggle').addEventListener('change', (e) => {
        applyTheme(e.target.checked ? 'dark' : 'light');
        updateChartsThemeColors();
    });

    // Backup & Reset bindings
    document.getElementById('btnExportDataJSON').addEventListener('click', exportStateToJSON);
    document.getElementById('btnTriggerImport').addEventListener('click', () => {
        document.getElementById('importFile').click();
    });
    document.getElementById('importFile').addEventListener('change', importStateFromJSON);
    document.getElementById('btnResetApp').addEventListener('click', resetAppState);

    // Save Budget settings events
    document.getElementById('btnSaveCategoryBudget').addEventListener('click', saveCategoryBudget);

    // Detail view modifiers
    document.getElementById('btnEditDetailTx').addEventListener('click', () => {
        const uuid = document.getElementById('detailUuid').textContent;
        const tx = appState.transactions.find(t => t.id === uuid);
        closeModal('modalTxDetail');
        if (tx) openAddTransactionModal(tx.type, tx);
    });
    document.getElementById('btnDeleteDetailTx').addEventListener('click', () => {
        const uuid = document.getElementById('detailUuid').textContent;
        closeModal('modalTxDetail');
        deleteTransaction(uuid);
    });

    // Reports View Event Triggers
    document.getElementById('reportPeriodSelect').addEventListener('change', renderReportsView);
    document.getElementById('btnExportReportCSV').addEventListener('click', exportReportCSV);
    document.getElementById('btnExportReportPDF').addEventListener('click', () => window.print());

    // Calendar month pagination events
    document.getElementById('btnPrevMonth').addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        renderCalendarView();
    });
    document.getElementById('btnNextMonth').addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendarView();
    });
}

// ==========================================
// Toast Popups & Formatting Helpers
// ==========================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconContent = '💡';
    if (type === 'success') iconContent = '✓';
    if (type === 'danger') iconContent = '✕';
    if (type === 'warning') iconContent = '⚠️';

    toast.innerHTML = `
        <div class="toast-icon">${iconContent}</div>
        <div class="toast-body">${message}</div>
    `;

    container.appendChild(toast);

    // Trigger remove sequence after delay
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

function getCurrencyInfo() {
    return Currencies.find(c => c.code === appState.currency) || Currencies[0];
}

function formatMoney(amount) {
    const cur = getCurrencyInfo();
    const formatted = Math.abs(amount).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return amount < 0 ? `-${cur.symbol} ${formatted}` : `${cur.symbol} ${formatted}`;
}

// ==========================================
// Storage State Logic & Mock Preloads
// ==========================================

function saveAppState() {
    localStorage.setItem('AEROFINANCE_STATE', JSON.stringify(appState));
}

function loadAppState() {
    const raw = localStorage.getItem('AEROFINANCE_STATE');
    if (raw) {
        try {
            appState = JSON.parse(raw);
            
            // Clean legacy configurations if exists
            if (!appState.transactions) appState.transactions = [];
            if (!appState.budgets) appState.budgets = { monthly: 3000, weekly: 800, category: {} };
            if (!appState.goals) appState.goals = [];
            if (!appState.unlockedAchievements) appState.unlockedAchievements = [];
        } catch (e) {
            console.error("Storage parsing error. Resetting to mock defaults", e);
            preloadMockData();
        }
    } else {
        preloadMockData();
    }
    
    // Auto-update top currency flags UI
    const cur = getCurrencyInfo();
    document.getElementById('activeCurrencyFlag').textContent = cur.flag;
    document.getElementById('activeCurrencyCode').textContent = cur.code;
}

function preloadMockData() {
    // Generate dates relative to current date for realistic charts display
    const getPastDateStr = (daysAgo) => {
        const d = new Date();
        d.setDate(d.getDate() - daysAgo);
        return d.toISOString().split('T')[0];
    };

    appState = {
        theme: 'dark',
        currency: 'USD',
        budgets: {
            monthly: 3200,
            weekly: 800,
            category: {
                "Food": 450,
                "Shopping": 300,
                "Bills": 400,
                "Rent": 1200
            }
        },
        goals: [
            { id: 'mock-goal-1', name: 'Japan Travel Fund', target: 5000, current: 2300, deadline: getPastDateStr(-180) },
            { id: 'mock-goal-2', name: 'Emergency Liquid Cash', target: 4000, current: 4000, deadline: getPastDateStr(-30) }
        ],
        transactions: [
            { id: 'mock-tx-1', amount: 4800, type: 'income', category: 'Salary', description: 'Enterprise Dev Month Pay', date: getPastDateStr(15), time: '09:00' },
            { id: 'mock-tx-2', amount: 650, type: 'income', category: 'Freelancing', description: 'Visual UI Mockups Design', date: getPastDateStr(6), time: '14:30' },
            { id: 'mock-tx-3', amount: 1200, type: 'expense', category: 'Rent', description: 'Executive Suite Monthly Rent', date: getPastDateStr(14), time: '10:00' },
            { id: 'mock-tx-4', amount: 155.6, type: 'expense', category: 'Groceries', description: 'Costco Wholesale Bulk Refills', date: getPastDateStr(10), time: '11:15' },
            { id: 'mock-tx-5', amount: 98.4, type: 'expense', category: 'Food', description: 'Steakhouse Dinner & Wine', date: getPastDateStr(8), time: '20:30' },
            { id: 'mock-tx-6', amount: 240, type: 'expense', category: 'Bills', description: 'HVAC Electric & Water utility', date: getPastDateStr(12), time: '08:00' },
            { id: 'mock-tx-7', amount: 149.9, type: 'expense', category: 'Shopping', description: 'Smart LED Monitor Mount', date: getPastDateStr(3), time: '16:00' },
            { id: 'mock-tx-8', amount: 55, type: 'expense', category: 'Mobile', description: 'Unlimited LTE Data Plan', date: getPastDateStr(11), time: '12:00' },
            { id: 'mock-tx-9', amount: 79.5, type: 'expense', category: 'Entertainment', description: 'OmniMAX Cinema Deluxe Seats', date: getPastDateStr(2), time: '21:00' },
            { id: 'mock-tx-10', amount: 12.5, type: 'expense', category: 'Transport', description: 'Town Center Rideshare Uber', date: getPastDateStr(0), time: '13:00' }
        ],
        unlockedAchievements: ['first-income', 'first-expense', 'budget-defined', 'goal-achieved']
    };
    saveAppState();
}

function resetAppState() {
    if (confirm("Are you absolutely sure you want to trigger a complete system wipe? All local history and preferences will be permanently erased.")) {
        localStorage.removeItem('AEROFINANCE_STATE');
        showToast("System memory wiped successfully", "danger");
        setTimeout(() => location.reload(), 1000);
    }
}

// ==========================================
// Modal Handlers
// ==========================================

function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
}

// Transaction Modal Logic
function openAddTransactionModal(prefType = 'expense', editTx = null) {
    const modal = document.getElementById('modalTransaction');
    const form = document.getElementById('formTransaction');
    
    // Clear form
    form.reset();
    document.getElementById('txId').value = '';
    
    // Today's Date and Time defaults
    const now = new Date();
    document.getElementById('txDate').value = now.toISOString().split('T')[0];
    document.getElementById('txTime').value = now.toTimeString().substring(0, 5);

    if (editTx) {
        document.getElementById('modalTxTitle').textContent = 'Edit Journal Entry';
        document.getElementById('txId').value = editTx.id;
        document.getElementById('txAmount').value = editTx.amount;
        document.getElementById('txDescription').value = editTx.description;
        document.getElementById('txDate').value = editTx.date;
        document.getElementById('txTime').value = editTx.time;
        setTxModalType(editTx.type);
        document.getElementById('txCategory').value = editTx.category;
    } else {
        document.getElementById('modalTxTitle').textContent = 'Record Transaction';
        setTxModalType(prefType);
    }
    
    openModal('modalTransaction');
}

function setTxModalType(type) {
    activeTxModalType = type;
    const btnExpense = document.getElementById('btnSelectExpense');
    const btnIncome = document.getElementById('btnSelectIncome');
    const catSelect = document.getElementById('txCategory');
    
    // Set Active State
    if (type === 'income') {
        btnIncome.className = 'btn-primary';
        btnIncome.style.opacity = '1';
        btnExpense.className = 'btn-secondary';
        btnExpense.style.opacity = '0.6';
    } else {
        btnExpense.className = 'btn-primary';
        btnExpense.style.opacity = '1';
        btnIncome.className = 'btn-secondary';
        btnIncome.style.opacity = '0.6';
    }

    // Load correct Categories dropdown
    catSelect.innerHTML = '';
    Categories[type].forEach(cat => {
        const icon = cat.icon;
        const opt = document.createElement('option');
        opt.value = cat.name;
        opt.textContent = `${cat.name} ${icon}`;
        catSelect.appendChild(opt);
    });
}

function populateCategorySelectors() {
    // Prefill Income Filter
    const filterInc = document.getElementById('filterIncomeCategory');
    if (filterInc) {
        filterInc.innerHTML = '<option value="ALL">All Categories</option>';
        Categories.income.forEach(cat => {
            filterInc.innerHTML += `<option value="${cat.name}">${cat.name} ${cat.icon}</option>`;
        });
    }

    // Prefill Expense Filter
    const filterExp = document.getElementById('filterExpenseCategory');
    if (filterExp) {
        filterExp.innerHTML = '<option value="ALL">All Categories</option>';
        Categories.expense.forEach(cat => {
            filterExp.innerHTML += `<option value="${cat.name}">${cat.name} ${cat.icon}</option>`;
        });
    }
}

// Goal Modal Logic
function openAddGoalModal(editGoal = null) {
    const form = document.getElementById('formGoal');
    form.reset();
    document.getElementById('goalId').value = '';
    document.getElementById('modalGoalTitle').textContent = 'New Savings Goal';
    
    const now = new Date();
    now.setMonth(now.getMonth() + 6); // default 6 months from now
    document.getElementById('goalDeadline').value = now.toISOString().split('T')[0];

    if (editGoal) {
        document.getElementById('modalGoalTitle').textContent = 'Modify Savings Goal';
        document.getElementById('goalId').value = editGoal.id;
        document.getElementById('goalName').value = editGoal.name;
        document.getElementById('goalTarget').value = editGoal.target;
        document.getElementById('goalCurrent').value = editGoal.current;
        document.getElementById('goalDeadline').value = editGoal.deadline;
    }
    
    openModal('modalGoal');
}

// Details modal logic
function showTransactionDetail(id) {
    const tx = appState.transactions.find(t => t.id === id);
    if (!tx) return;

    const catInfo = [...Categories.income, ...Categories.expense].find(c => c.name === tx.category);
    const catIcon = catInfo ? catInfo.icon : '⚙️';

    document.getElementById('detailCategoryIcon').textContent = catIcon;
    document.getElementById('detailAmount').textContent = formatMoney(tx.amount);
    
    const badge = document.getElementById('detailTypeBadge');
    badge.textContent = tx.type.toUpperCase();
    if (tx.type === 'income') {
        badge.className = 'health-status-badge';
        badge.style.background = 'var(--color-success-light)';
        badge.style.color = 'var(--color-success)';
    } else {
        badge.className = 'health-status-badge';
        badge.style.background = 'var(--color-danger-light)';
        badge.style.color = 'var(--color-danger)';
    }

    document.getElementById('detailDesc').textContent = tx.description;
    document.getElementById('detailCategory').textContent = tx.category;
    document.getElementById('detailDateTime').textContent = `${tx.date} @ ${tx.time}`;
    document.getElementById('detailUuid').textContent = tx.id;

    openModal('modalTxDetail');
}

// ==========================================
// Data Manipulations: Add, Edit, Delete
// ==========================================

function handleTransactionSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('txId').value;
    const amount = parseFloat(document.getElementById('txAmount').value);
    const category = document.getElementById('txCategory').value;
    const description = document.getElementById('txDescription').value;
    const date = document.getElementById('txDate').value;
    const time = document.getElementById('txTime').value;

    const txData = {
        id: id || 'tx-' + Date.now() + Math.random().toString(36).substr(2, 5),
        amount,
        type: activeTxModalType,
        category,
        description,
        date,
        time
    };

    if (id) {
        // Edit Mode
        const index = appState.transactions.findIndex(t => t.id === id);
        if (index !== -1) appState.transactions[index] = txData;
        showToast("Transaction record updated", "success");
    } else {
        // Create Mode
        appState.transactions.unshift(txData);
        showToast("Transaction recorded successfully", "success");
    }

    saveAppState();
    closeModal('modalTransaction');
    checkBudgetAlerts(txData);
    checkAchievements();
    
    // Reload everything
    renderDashboard();
    renderIncomeView();
    renderExpensesView();
    renderHistoryView();
    renderBudgetView();
    renderSavingsView();
    renderReportsView();
}

function deleteTransaction(id) {
    if (confirm("Are you sure you want to delete this transaction ledger?")) {
        appState.transactions = appState.transactions.filter(t => t.id !== id);
        saveAppState();
        showToast("Transaction entry deleted", "warning");
        
        renderDashboard();
        renderIncomeView();
        renderExpensesView();
        renderHistoryView();
        renderBudgetView();
        renderSavingsView();
        renderReportsView();
    }
}

function handleGoalSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('goalId').value;
    const name = document.getElementById('goalName').value;
    const target = parseFloat(document.getElementById('goalTarget').value);
    const current = parseFloat(document.getElementById('goalCurrent').value);
    const deadline = document.getElementById('goalDeadline').value;

    const goalData = {
        id: id || 'goal-' + Date.now(),
        name,
        target,
        current,
        deadline
    };

    if (id) {
        const index = appState.goals.findIndex(g => g.id === id);
        if (index !== -1) appState.goals[index] = goalData;
        showToast("Savings goal modified", "success");
    } else {
        appState.goals.push(goalData);
        showToast("Savings goal created", "success");
    }

    saveAppState();
    closeModal('modalGoal');
    checkAchievements();
    renderSavingsView();
    renderDashboard();
}

function deleteSavingsGoal(id) {
    if (confirm("Are you sure you want to delete this savings goal?")) {
        appState.goals = appState.goals.filter(g => g.id !== id);
        saveAppState();
        showToast("Savings goal removed", "warning");
        renderSavingsView();
        renderDashboard();
    }
}

function contributeSavingsGoal(id) {
    const goal = appState.goals.find(g => g.id === id);
    if (!goal) return;
    const amtStr = prompt(`Enter amount to add to your "${goal.name}" savings target:`);
    if (!amtStr) return;
    const amount = parseFloat(amtStr);
    
    if (isNaN(amount) || amount <= 0) {
        showToast("Please enter a valid positive number", "danger");
        return;
    }

    goal.current += amount;
    if (goal.current > goal.target) goal.current = goal.target;
    
    saveAppState();
    showToast(`Contributed ${formatMoney(amount)} to "${goal.name}"!`, "success");
    checkAchievements();
    renderSavingsView();
    renderDashboard();
}

function handleCoreBudgetSubmit(e) {
    e.preventDefault();
    appState.budgets.monthly = parseFloat(document.getElementById('budgetMonthly').value) || 0;
    appState.budgets.weekly = parseFloat(document.getElementById('budgetWeekly').value) || 0;
    
    saveAppState();
    showToast("Global budget targets saved", "success");
    checkAchievements();
    renderBudgetView();
    renderDashboard();
}

function saveCategoryBudget() {
    const category = document.getElementById('budgetCategorySelect').value;
    const amount = parseFloat(document.getElementById('budgetCategoryAmount').value);
    
    if (isNaN(amount) || amount < 0) {
        showToast("Please enter a valid amount", "danger");
        return;
    }

    appState.budgets.category[category] = amount;
    saveAppState();
    showToast(`Monthly budget for ${category} set to ${formatMoney(amount)}`, "success");
    document.getElementById('budgetCategoryAmount').value = '';
    
    checkAchievements();
    renderBudgetView();
    renderDashboard();
}

function deleteCategoryBudget(category) {
    delete appState.budgets.category[category];
    saveAppState();
    showToast(`Monthly budget removed for ${category}`, "warning");
    renderBudgetView();
    renderDashboard();
}

// ==========================================
// Core Analytics Calculations
// ==========================================

function getPeriodSums(period = 'thisMonth') {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let sums = { income: 0, expense: 0, balance: 0, savingsRate: 0, todaySpend: 0, weeklySpend: 0, monthlySpend: 0 };

    appState.transactions.forEach(t => {
        const tDate = new Date(t.date);
        const amt = t.amount;

        // Cumulative aggregates
        if (t.type === 'income') sums.income += amt;
        else sums.expense += amt;

        // Time limits check
        if (tDate >= startOfDay) {
            if (t.type === 'expense') sums.todaySpend += amt;
        }
        if (tDate >= startOfWeek) {
            if (t.type === 'expense') sums.weeklySpend += amt;
        }
        if (tDate >= startOfMonth) {
            if (t.type === 'expense') sums.monthlySpend += amt;
        }
    });

    sums.balance = sums.income - sums.expense;
    sums.savingsRate = sums.income > 0 ? ((sums.income - sums.expense) / sums.income) * 100 : 0;
    if (sums.savingsRate < 0) sums.savingsRate = 0;
    
    return sums;
}

function calculateFinancialHealthScore() {
    const sums = getPeriodSums();
    let score = 100;

    // Check income ratio
    if (sums.income > 0) {
        const spentPct = (sums.monthlySpend / sums.income) * 100;
        if (spentPct > 90) score -= 35;
        else if (spentPct > 75) score -= 20;
        else if (spentPct > 50) score -= 10;
    } else if (sums.monthlySpend > 0) {
        score -= 40; // No income but spending
    }

    // Check category budget overflows
    let overSpendCount = 0;
    const catSpends = getExpenseCategorySpends();
    for (const cat in appState.budgets.category) {
        const limit = appState.budgets.category[cat];
        const actual = catSpends[cat] || 0;
        if (actual > limit) {
            overSpendCount++;
        }
    }
    
    score -= (overSpendCount * 12);
    
    // Constrain score
    score = Math.max(0, Math.min(100, Math.round(score)));
    return score;
}

function getExpenseCategorySpends() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    let categorySpends = {};
    appState.transactions.forEach(t => {
        const tDate = new Date(t.date);
        if (t.type === 'expense' && tDate >= startOfMonth) {
            categorySpends[t.category] = (categorySpends[t.category] || 0) + t.amount;
        }
    });
    return categorySpends;
}

// Budget Exceeded Warning checks
function checkBudgetAlerts(newTx) {
    if (newTx.type !== 'expense') return;
    
    const catSpends = getExpenseCategorySpends();
    const catLimit = appState.budgets.category[newTx.category];
    
    if (catLimit && catSpends[newTx.category] > catLimit) {
        showToast(`Budget warning! Exceeded spending limit for "${newTx.category}" Category!`, "danger");
    }

    const monthlySpends = getPeriodSums().monthlySpend;
    if (appState.budgets.monthly > 0 && monthlySpends > appState.budgets.monthly) {
        showToast(`Global Monthly Budget limit of ${formatMoney(appState.budgets.monthly)} exceeded!`, "warning");
    }
}

// Achievement checking
function checkAchievements() {
    const unlocked = appState.unlockedAchievements;
    
    // 1. First Income
    if (!unlocked.includes('first-income') && appState.transactions.some(t => t.type === 'income')) {
        unlocked.push('first-income');
        showToast("🏆 Achievement Unlocked: First Income Recorded!", "info");
    }
    
    // 2. First Expense
    if (!unlocked.includes('first-expense') && appState.transactions.some(t => t.type === 'expense')) {
        unlocked.push('first-expense');
        showToast("🏆 Achievement Unlocked: First Expense Logged!", "info");
    }

    // 3. Budgets defined
    if (!unlocked.includes('budget-defined') && (appState.budgets.monthly > 0 || Object.keys(appState.budgets.category).length > 0)) {
        unlocked.push('budget-defined');
        showToast("🏆 Achievement Unlocked: Smart Planner!", "info");
    }

    // 4. Milestone Savings
    const bal = getPeriodSums().balance;
    if (!unlocked.includes('milestone-savings') && bal >= 10000) {
        unlocked.push('milestone-savings');
        showToast("🏆 Achievement Unlocked: Nest Egg Builder!", "info");
    }

    // 5. Goal completed
    if (!unlocked.includes('goal-achieved') && appState.goals.some(g => g.current >= g.target)) {
        unlocked.push('goal-achieved');
        showToast("🏆 Achievement Unlocked: Dream Chaser!", "info");
    }

    // 6. Record count streak
    if (!unlocked.includes('streak-30') && appState.transactions.length >= 5) {
        unlocked.push('streak-30');
        showToast("🏆 Achievement Unlocked: Finance Master!", "info");
    }

    saveAppState();
}

// ==========================================
// SPA Page Rendering Modules
// ==========================================

// 1. DASHBOARD VIEW
function renderDashboard() {
    const sums = getPeriodSums();
    
    // Dynamic Health Metrics
    const health = calculateFinancialHealthScore();
    document.getElementById('healthVal').textContent = health;
    const ring = document.getElementById('healthProgressRing');
    
    // Stroke calculation (dashoffset mapping 282.7 radius base)
    const offset = 282.7 - (282.7 * health / 100);
    ring.style.strokeDashoffset = offset;
    
    const badge = document.getElementById('healthBadge');
    if (health >= 85) {
        badge.textContent = 'Excellent';
        badge.style.background = 'var(--color-success-light)';
        badge.style.color = 'var(--color-success)';
        ring.style.stroke = 'var(--color-success)';
    } else if (health >= 60) {
        badge.textContent = 'Stable';
        badge.style.background = 'var(--color-primary-light)';
        badge.style.color = 'var(--color-primary)';
        ring.style.stroke = 'var(--color-primary)';
    } else if (health >= 40) {
        badge.textContent = 'Fair';
        badge.style.background = 'var(--color-warning-light)';
        badge.style.color = 'var(--color-warning)';
        ring.style.stroke = 'var(--color-warning)';
    } else {
        badge.textContent = 'Critical';
        badge.style.background = 'var(--color-danger-light)';
        badge.style.color = 'var(--color-danger)';
        ring.style.stroke = 'var(--color-danger)';
    }

    // Update Text Blocks
    document.getElementById('dashBalance').textContent = formatMoney(sums.balance);
    document.getElementById('dashIncome').textContent = formatMoney(sums.income);
    document.getElementById('dashExpenses').textContent = formatMoney(sums.expense);
    document.getElementById('dashBudget').textContent = formatMoney(appState.budgets.monthly);
    
    // Today / Week metrics
    document.getElementById('dashSpendToday').textContent = formatMoney(sums.todaySpend);
    document.getElementById('dashSpendWeek').textContent = formatMoney(sums.weeklySpend);
    document.getElementById('dashSpendMonth').textContent = formatMoney(sums.monthlySpend);

    // Summary trend bars
    const savingsPercent = Math.min(100, Math.round(sums.savingsRate));
    document.getElementById('dashIncomeRate').textContent = `${savingsPercent}%`;
    
    const spentPercent = sums.income > 0 ? Math.round((sums.expense / sums.income) * 100) : 0;
    document.getElementById('dashExpenseRatio').textContent = `${spentPercent}%`;

    // Utilisation calculation
    const budgetPct = appState.budgets.monthly > 0 ? Math.min(150, Math.round((sums.monthlySpend / appState.budgets.monthly) * 100)) : 0;
    document.getElementById('dashBudgetUtilText').textContent = `${budgetPct}% utilized`;
    
    const progressFill = document.getElementById('dashBudgetProgressBar');
    progressFill.style.width = `${Math.min(100, budgetPct)}%`;
    if (budgetPct > 100) {
        progressFill.style.background = 'var(--color-danger)';
    } else if (budgetPct > 80) {
        progressFill.style.background = 'var(--color-warning)';
    } else {
        progressFill.style.background = 'var(--color-success)';
    }

    // Render Recent transactions items list
    const container = document.getElementById('dashRecentTransactions');
    container.innerHTML = '';
    const recents = appState.transactions.slice(0, 5);
    
    if (recents.length === 0) {
        container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px 0; font-size: 13px;">No transaction history yet.</div>`;
    } else {
        recents.forEach(t => {
            const cat = [...Categories.income, ...Categories.expense].find(c => c.name === t.category);
            const icon = cat ? cat.icon : '⚙️';
            
            const row = document.createElement('div');
            row.className = 'transaction-row';
            row.style.cursor = 'pointer';
            row.setAttribute('onclick', `showTransactionDetail('${t.id}')`);
            
            row.innerHTML = `
                <div class="tx-info-left">
                    <div class="tx-category-icon" style="background: ${t.type === 'income' ? 'var(--color-success-light)' : 'var(--color-danger-light)'};">
                        ${icon}
                    </div>
                    <div class="tx-meta">
                        <span class="tx-desc">${t.description}</span>
                        <span class="tx-subtext">${t.category} • ${t.date}</span>
                    </div>
                </div>
                <div class="tx-info-right">
                    <span class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}</span>
                </div>
            `;
            container.appendChild(row);
        });
    }

    // Load Mini Dashboard Charts
    renderMiniDashboardCharts();
    
    // Render Dashboard Achievements
    renderDashboardAchievements();
}

function renderDashboardAchievements() {
    const grid = document.getElementById('dashAchievementsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    // Show top 4 badges
    AchievementBadges.slice(0, 4).forEach(badge => {
        const isUnlocked = appState.unlockedAchievements.includes(badge.id);
        const card = document.createElement('div');
        card.className = `glass-panel badge-card ${isUnlocked ? 'unlocked' : ''}`;
        
        card.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-desc">${isUnlocked ? 'Unlocked' : 'Locked'}</div>
        `;
        grid.appendChild(card);
    });
}

// 2. INCOME LIST PAGE
function renderIncomeView() {
    const list = document.getElementById('incomeList');
    if (!list) return;

    const search = document.getElementById('searchIncome').value.toLowerCase();
    const catFilter = document.getElementById('filterIncomeCategory').value;

    const filtered = appState.transactions.filter(t => {
        if (t.type !== 'income') return false;
        const matchesSearch = t.description.toLowerCase().includes(search);
        const matchesCat = catFilter === 'ALL' || t.category === catFilter;
        return matchesSearch && matchesCat;
    });

    list.innerHTML = '';
    if (filtered.length === 0) {
        list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px 0; font-size: 13px;">No income listings matches the filter.</div>`;
        return;
    }

    filtered.forEach(t => {
        const cat = Categories.income.find(c => c.name === t.category) || { icon: '💰' };
        const row = document.createElement('div');
        row.className = 'transaction-row';
        row.innerHTML = `
            <div class="tx-info-left" onclick="showTransactionDetail('${t.id}')" style="cursor:pointer; flex: 1;">
                <div class="tx-category-icon" style="background: var(--color-success-light);">${cat.icon}</div>
                <div class="tx-meta">
                    <span class="tx-desc">${t.description}</span>
                    <span class="tx-subtext">${t.category} • ${t.date} @ ${t.time}</span>
                </div>
            </div>
            <div class="tx-info-right">
                <span class="tx-amount income">+${formatMoney(t.amount)}</span>
                <div class="tx-actions">
                    <button class="btn-tx-action" onclick="openAddTransactionModal('income', ${JSON.stringify(t).replace(/"/g, '&quot;')})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="btn-tx-action delete" onclick="deleteTransaction('${t.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>
        `;
        list.appendChild(row);
    });
}

// 3. EXPENSES LIST PAGE
function renderExpensesView() {
    const list = document.getElementById('expenseList');
    if (!list) return;

    const search = document.getElementById('searchExpenses').value.toLowerCase();
    const catFilter = document.getElementById('filterExpenseCategory').value;

    const filtered = appState.transactions.filter(t => {
        if (t.type !== 'expense') return false;
        const matchesSearch = t.description.toLowerCase().includes(search);
        const matchesCat = catFilter === 'ALL' || t.category === catFilter;
        return matchesSearch && matchesCat;
    });

    list.innerHTML = '';
    if (filtered.length === 0) {
        list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px 0; font-size: 13px;">No expense listings matches the filter.</div>`;
        return;
    }

    filtered.forEach(t => {
        const cat = Categories.expense.find(c => c.name === t.category) || { icon: '💸' };
        const row = document.createElement('div');
        row.className = 'transaction-row';
        row.innerHTML = `
            <div class="tx-info-left" onclick="showTransactionDetail('${t.id}')" style="cursor:pointer; flex: 1;">
                <div class="tx-category-icon" style="background: var(--color-danger-light);">${cat.icon}</div>
                <div class="tx-meta">
                    <span class="tx-desc">${t.description}</span>
                    <span class="tx-subtext">${t.category} • ${t.date} @ ${t.time}</span>
                </div>
            </div>
            <div class="tx-info-right">
                <span class="tx-amount expense">-${formatMoney(t.amount)}</span>
                <div class="tx-actions">
                    <button class="btn-tx-action" onclick="openAddTransactionModal('expense', ${JSON.stringify(t).replace(/"/g, '&quot;')})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="btn-tx-action delete" onclick="deleteTransaction('${t.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>
        `;
        list.appendChild(row);
    });
}

// 4. TRANSACTION HISTORY VIEWER
function getFilteredTransactions() {
    let list = [...appState.transactions];

    // Search query parsing (matches description or category name)
    const sq = historyFilters.search.toLowerCase();
    if (sq) {
        list = list.filter(t => 
            t.description.toLowerCase().includes(sq) || 
            t.category.toLowerCase().includes(sq) ||
            t.amount.toString().includes(sq)
        );
    }

    // Type checking
    if (historyFilters.type !== 'ALL') {
        list = list.filter(t => t.type === historyFilters.type);
    }

    // Presets time parser
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const last7Days = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    const startOfThisYear = new Date(now.getFullYear(), 0, 1);

    if (historyFilters.preset === 'TODAY') {
        list = list.filter(t => new Date(t.date) >= startOfToday);
    } else if (historyFilters.preset === 'YESTERDAY') {
        list = list.filter(t => {
            const d = new Date(t.date);
            return d >= startOfYesterday && d < startOfToday;
        });
    } else if (historyFilters.preset === 'LAST7') {
        list = list.filter(t => new Date(t.date) >= last7Days);
    } else if (historyFilters.preset === 'THISWEEK') {
        list = list.filter(t => new Date(t.date) >= startOfWeek);
    } else if (historyFilters.preset === 'THISMONTH') {
        list = list.filter(t => new Date(t.date) >= startOfThisMonth);
    } else if (historyFilters.preset === 'LASTMONTH') {
        list = list.filter(t => {
            const d = new Date(t.date);
            return d >= startOfLastMonth && d <= endOfLastMonth;
        });
    } else if (historyFilters.preset === 'THISYEAR') {
        list = list.filter(t => new Date(t.date) >= startOfThisYear);
    } else if (historyFilters.preset === 'CUSTOM') {
        if (historyFilters.startDate) {
            const s = new Date(historyFilters.startDate);
            list = list.filter(t => new Date(t.date) >= s);
        }
        if (historyFilters.endDate) {
            const e = new Date(historyFilters.endDate);
            e.setHours(23, 59, 59, 999);
            list = list.filter(t => new Date(t.date) <= e);
        }
    }

    // Sort order mapping
    if (historyFilters.sort === 'date-desc') {
        list.sort((a, b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));
    } else if (historyFilters.sort === 'date-asc') {
        list.sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
    } else if (historyFilters.sort === 'amount-desc') {
        list.sort((a, b) => b.amount - a.amount);
    } else if (historyFilters.sort === 'amount-asc') {
        list.sort((a, b) => a.amount - b.amount);
    }

    return list;
}

function renderHistoryView() {
    const listEl = document.getElementById('historyList');
    if (!listEl) return;

    // Grab search filters values
    historyFilters.search = document.getElementById('historySearch').value;
    historyFilters.sort = document.getElementById('historySort').value;
    historyFilters.type = document.getElementById('historyType').value;

    const filtered = getFilteredTransactions();
    
    // Pagination slicing
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / historyPageSize) || 1;
    
    if (historyCurrentPage > totalPages) historyCurrentPage = totalPages;
    
    const startIndex = (historyCurrentPage - 1) * historyPageSize;
    const pageItems = filtered.slice(startIndex, startIndex + historyPageSize);

    // Update Pagination Info
    document.getElementById('historyPageNum').textContent = `Page ${historyCurrentPage} of ${totalPages}`;
    document.getElementById('historyPrevPage').disabled = historyCurrentPage === 1;
    document.getElementById('historyNextPage').disabled = historyCurrentPage === totalPages;

    listEl.innerHTML = '';
    if (pageItems.length === 0) {
        listEl.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px 0; font-size: 13px;">No matching transactions found in history ledger.</div>`;
        return;
    }

    pageItems.forEach(t => {
        const cat = [...Categories.income, ...Categories.expense].find(c => c.name === t.category) || { icon: '⚙%' };
        const row = document.createElement('div');
        row.className = 'transaction-row';
        row.innerHTML = `
            <div class="tx-info-left" onclick="showTransactionDetail('${t.id}')" style="cursor:pointer; flex: 1;">
                <div class="tx-category-icon" style="background: ${t.type === 'income' ? 'var(--color-success-light)' : 'var(--color-danger-light)'};">
                    ${cat.icon}
                </div>
                <div class="tx-meta">
                    <span class="tx-desc">${t.description}</span>
                    <span class="tx-subtext">${t.category} • ${t.date} @ ${t.time}</span>
                </div>
            </div>
            <div class="tx-info-right">
                <span class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}</span>
                <div class="tx-actions">
                    <button class="btn-tx-action" onclick="openAddTransactionModal('${t.type}', ${JSON.stringify(t).replace(/"/g, '&quot;')})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="btn-tx-action delete" onclick="deleteTransaction('${t.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>
        `;
        listEl.appendChild(row);
    });
}

// 5. BUDGET PLANNER MODULE
function renderBudgetView() {
    // Fill global budget form targets
    document.getElementById('budgetMonthly').value = appState.budgets.monthly || '';
    document.getElementById('budgetWeekly').value = appState.budgets.weekly || '';

    // Render list of category budgets configured
    const limitList = document.getElementById('categoryBudgetLimitsList');
    if (limitList) {
        limitList.innerHTML = '';
        const limitEntries = Object.entries(appState.budgets.category);
        if (limitEntries.length === 0) {
            limitList.innerHTML = `<span style="font-size:12px; color: var(--text-muted);">No category-specific limits established.</span>`;
        } else {
            limitEntries.forEach(([cat, val]) => {
                const item = document.createElement('div');
                item.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.05); padding: 8px 12px; border-radius:6px; font-size: 13px;";
                item.innerHTML = `
                    <span>${cat}</span>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <strong>${formatMoney(val)}</strong>
                        <button class="btn-tx-action delete" type="button" onclick="deleteCategoryBudget('${cat}')" style="width:20px; height:20px; border-radius:3px;">✕</button>
                    </div>
                `;
                limitList.appendChild(item);
            });
        }
    }

    // Render Progress tracker bars
    const progList = document.getElementById('budgetProgressList');
    const catSpends = getExpenseCategorySpends();
    
    progList.innerHTML = '';
    
    // Core Global progress bar
    const sums = getPeriodSums();
    if (appState.budgets.monthly > 0) {
        const monthlyPct = Math.round((sums.monthlySpend / appState.budgets.monthly) * 100);
        
        const wrap = document.createElement('div');
        wrap.className = 'glass-panel';
        wrap.style.padding = '16px';
        wrap.innerHTML = `
            <div style="display:flex; justify-content:space-between; font-size:14px; font-weight:700; margin-bottom:8px;">
                <span>Global Monthly Outlay Tracker</span>
                <span>${formatMoney(sums.monthlySpend)} of ${formatMoney(appState.budgets.monthly)} (${monthlyPct}%)</span>
            </div>
            <div class="metric-progress" style="height:10px; margin-top:0;">
                <div class="metric-progress-fill" style="width:${Math.min(100, monthlyPct)}%; background: ${monthlyPct > 100 ? 'var(--color-danger)' : 'var(--color-success)'};"></div>
            </div>
        `;
        progList.appendChild(wrap);
    }

    // Category progress lists
    Object.entries(appState.budgets.category).forEach(([cat, limit]) => {
        const actual = catSpends[cat] || 0;
        const pct = Math.round((actual / limit) * 100);
        const rem = limit - actual;

        const row = document.createElement('div');
        row.style.cssText = "display:flex; flex-direction:column; gap:6px; padding: 12px; background:rgba(0,0,0,0.02); border-radius:10px;";
        row.innerHTML = `
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:600;">
                <span>${cat} Budget</span>
                <span>${formatMoney(actual)} of ${formatMoney(limit)} (${pct}%)</span>
            </div>
            <div class="metric-progress" style="height:8px; margin-top:0;">
                <div class="metric-progress-fill" style="width:${Math.min(100, pct)}%; background: ${pct > 100 ? 'var(--color-danger)' : 'var(--color-primary)'};"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-muted);">
                <span>${pct > 100 ? 'Overspent!' : 'Remaining limit'}</span>
                <span>${rem < 0 ? formatMoney(Math.abs(rem)) + ' over limit' : formatMoney(rem) + ' left'}</span>
            </div>
        `;
        progList.appendChild(row);
    });

    // Toggle budget alerts banner layout checks
    const budgetAlertBanner = document.getElementById('budgetAlertBanner');
    let hasOverspend = false;
    for (const cat in appState.budgets.category) {
        if ((catSpends[cat] || 0) > appState.budgets.category[cat]) hasOverspend = true;
    }
    if (appState.budgets.monthly > 0 && sums.monthlySpend > appState.budgets.monthly) hasOverspend = true;

    if (hasOverspend) {
        budgetAlertBanner.style.display = 'flex';
        document.getElementById('budgetAlertMessage').textContent = `Some of your monthly budget targets are exceeding limits. Review the indicators below to calibrate outlays.`;
    } else {
        budgetAlertBanner.style.display = 'none';
    }

    // Dynamic smart suggestions engine
    renderBudgetSuggestions();
}

function renderBudgetSuggestions() {
    const list = document.getElementById('budgetSuggestionsList');
    if (!list) return;
    list.innerHTML = '';

    const sums = getPeriodSums();
    const health = calculateFinancialHealthScore();
    const suggestions = [];

    // 1. Core health rating suggestions
    if (health >= 85) {
        suggestions.push({
            title: "Exceptional Savings Index",
            text: "Your savings velocity is ideal. Consider assigning surplus liquidity directly to long-term Savings Goals.",
            icon: "💎"
        });
    } else if (health < 60) {
        suggestions.push({
            title: "Rebalance Flow Allocation",
            text: "Expenses represent a high ratio of total receipts. Cut shopping or food budgets by 10% to restore margin.",
            icon: "⚖️"
        });
    }

    // 2. Budget limits overflow suggestions
    const catSpends = getExpenseCategorySpends();
    let highestOver = '';
    let highestDiff = 0;
    Object.entries(appState.budgets.category).forEach(([cat, limit]) => {
        const actual = catSpends[cat] || 0;
        if (actual > limit && (actual - limit) > highestDiff) {
            highestDiff = actual - limit;
            highestOver = cat;
        }
    });

    if (highestOver) {
        suggestions.push({
            title: `Cap "${highestOver}" spending`,
            text: `You have exceeded your ${highestOver} limit by ${formatMoney(highestDiff)}. Avoid non-essential transactions in this category.`,
            icon: "🚨"
        });
    }

    // 3. General tips
    if (sums.income === 0) {
        suggestions.push({
            title: "Establish Receipts Ledger",
            text: "Logging monthly salaries or business income unlocks complete analytics tracking capabilities.",
            icon: "📈"
        });
    }

    if (suggestions.length === 0) {
        suggestions.push({
            title: "Dynamic Suggestions Loading",
            text: "Establish standard budget parameters or add some transactional records to trigger insights.",
            icon: "🧠"
        });
    }

    suggestions.forEach(s => {
        const card = document.createElement('div');
        card.className = 'suggestion-card';
        card.innerHTML = `
            <span class="suggestion-icon">${s.icon}</span>
            <div class="suggestion-body">
                <span class="suggestion-title">${s.title}</span>
                <span class="suggestion-text">${s.text}</span>
            </div>
        `;
        list.appendChild(card);
    });
}

// 6. SAVINGS GOALS MODULE
function renderSavingsView() {
    const grid = document.getElementById('savingsGoalsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    if (appState.goals.length === 0) {
        grid.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px 0; width:100%; font-size: 13px;">No savings goals established yet. Configure a goal to track targets!</div>`;
        return;
    }

    appState.goals.forEach(goal => {
        const pct = Math.round((goal.current / goal.target) * 100);
        
        // Calculate days remaining
        const diffTime = new Date(goal.deadline) - new Date();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const daysLabel = diffDays > 0 ? `${diffDays} days left` : `Deadline passed (${Math.abs(diffDays)} days ago)`;

        const card = document.createElement('div');
        card.className = 'glass-card goal-card';
        card.innerHTML = `
            <div class="goal-header">
                <div>
                    <span class="goal-title">${goal.name}</span>
                    <div class="goal-deadline">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                        <span>${daysLabel}</span>
                    </div>
                </div>
                <div style="display:flex; gap:6px;">
                    <button class="btn-tx-action" onclick="openAddGoalModal(${JSON.stringify(goal).replace(/"/g, '&quot;')})" title="Modify Goal">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="btn-tx-action delete" onclick="deleteSavingsGoal('${goal.id}')" title="Delete Goal">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>
            
            <div class="goal-metrics">
                <span>Progress: ${pct}%</span>
                <strong>${formatMoney(goal.current)} of ${formatMoney(goal.target)}</strong>
            </div>

            <div class="goal-progress-bg">
                <div class="goal-progress-fill" style="width: ${Math.min(100, pct)}%;"></div>
            </div>

            <div class="goal-footer">
                <span>Goal Target: ${goal.deadline}</span>
                <button class="btn-primary" style="padding: 6px 12px; font-size:11px; height:auto;" onclick="contributeSavingsGoal('${goal.id}')">Add Funds</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 7. REPORTS MODULE PAGE
function renderReportsView() {
    const period = document.getElementById('reportPeriodSelect').value;
    const reportTitle = document.getElementById('reportHeaderTitle');
    const reportMeta = document.getElementById('reportHeaderMeta');
    
    const now = new Date();
    reportMeta.textContent = `Generated: ${now.toLocaleDateString()} @ ${now.toTimeString().substring(0, 5)}`;

    // Grouping dates logic
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const last7Days = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfThisYear = new Date(now.getFullYear(), 0, 1);

    let filtered = [];
    if (period === 'daily') {
        reportTitle.textContent = 'DAILY TRANSACTION LEDGER REPORT';
        filtered = appState.transactions.filter(t => new Date(t.date) >= startOfToday);
    } else if (period === 'weekly') {
        reportTitle.textContent = 'WEEKLY TRANSACTION LEDGER REPORT';
        filtered = appState.transactions.filter(t => new Date(t.date) >= last7Days);
    } else if (period === 'monthly') {
        reportTitle.textContent = 'MONTHLY TRANSACTION LEDGER REPORT';
        filtered = appState.transactions.filter(t => new Date(t.date) >= startOfThisMonth);
    } else if (period === 'yearly') {
        reportTitle.textContent = 'ANNUAL TRANSACTION LEDGER REPORT';
        filtered = appState.transactions.filter(t => new Date(t.date) >= startOfThisYear);
    }

    // Accumulators for report details
    let incomeSum = 0;
    let expenseSum = 0;
    let categoryOutlays = {};

    filtered.forEach(t => {
        if (t.type === 'income') {
            incomeSum += t.amount;
        } else {
            expenseSum += t.amount;
            categoryOutlays[t.category] = (categoryOutlays[t.category] || 0) + t.amount;
        }
    });

    const netSavings = incomeSum - expenseSum;
    const savesRate = incomeSum > 0 ? Math.round((netSavings / incomeSum) * 100) : 0;

    // Load Metrics Cards
    document.getElementById('reportIncomeAmt').textContent = formatMoney(incomeSum);
    document.getElementById('reportExpenseAmt').textContent = formatMoney(expenseSum);
    
    const savingsAmtEl = document.getElementById('reportSavingsAmt');
    savingsAmtEl.textContent = formatMoney(netSavings);
    savingsAmtEl.className = netSavings >= 0 ? 'color-success' : 'color-danger';
    if (netSavings >= 0) {
        savingsAmtEl.style.color = 'var(--color-success)';
    } else {
        savingsAmtEl.style.color = 'var(--color-danger)';
    }

    document.getElementById('reportSavingsRate').textContent = `${savesRate < 0 ? 0 : savesRate}%`;

    // Category Outlays Layout
    const outlaysContainer = document.getElementById('reportTopOutlays');
    outlaysContainer.innerHTML = '';
    
    const sortedOutlays = Object.entries(categoryOutlays).sort((a,b) => b[1] - a[1]);
    if (sortedOutlays.length === 0) {
        outlaysContainer.innerHTML = `<span style="font-size:12px; color:var(--text-muted);">No outflows logged in this period.</span>`;
    } else {
        sortedOutlays.forEach(([cat, val]) => {
            const row = document.createElement('div');
            row.style.cssText = "display:flex; justify-content:space-between; font-size:12px; border-bottom:1px dashed var(--panel-border); padding: 4px 0;";
            row.innerHTML = `<span>${cat}</span><strong>${formatMoney(val)}</strong>`;
            outlaysContainer.appendChild(row);
        });
    }

    // Budget usage metrics
    document.getElementById('reportBudgetValue').textContent = formatMoney(appState.budgets.monthly);
    const monthlyUtilPct = appState.budgets.monthly > 0 ? Math.round((expenseSum / appState.budgets.monthly) * 100) : 0;
    document.getElementById('reportBudgetUsageRateVal').textContent = `${monthlyUtilPct}%`;
    
    let overCount = 0;
    Object.entries(appState.budgets.category).forEach(([cat, limit]) => {
        if ((categoryOutlays[cat] || 0) > limit) overCount++;
    });
    document.getElementById('reportOverbudgetCatCount').textContent = `${overCount} Categories`;
    document.getElementById('reportHealthScoreVal').textContent = `${calculateFinancialHealthScore()}/100`;

    // Ledger Log Tables
    const tbody = document.getElementById('reportTableBody');
    tbody.innerHTML = '';
    
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="padding:20px; text-align:center; color:var(--text-muted);">No entries matching standard limits.</td></tr>`;
    } else {
        filtered.forEach(t => {
            const tr = document.createElement('tr');
            tr.style.cssText = "border-bottom:1px solid var(--panel-border);";
            tr.innerHTML = `
                <td style="padding: 10px 4px;">${t.date}</td>
                <td style="padding: 10px 4px; text-transform:uppercase; font-weight:600; color: ${t.type === 'income' ? 'var(--color-success)' : 'var(--color-danger)'};">${t.type}</td>
                <td style="padding: 10px 4px;">${t.category}</td>
                <td style="padding: 10px 4px;">${t.description}</td>
                <td style="padding: 10px 4px; text-align:right; font-weight:700; color: ${t.type === 'income' ? 'var(--color-success)' : 'var(--color-danger)'};">
                    ${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}
                </td>
            `;
            tbody.appendChild(tr);
        });
    }
}

// 8. ANALYTICS PAGE CHART DEFINITIONS
function renderAnalyticsView() {
    updateAnalyticsCharts();
}

// ==========================================
// Chart.js Operations Controllers
// ==========================================

function getThemeColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
        text: isDark ? '#d1d5db' : '#4b5563',
        grid: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        accent: '#818cf8',
        accentGradient: isDark ? 'rgba(129, 140, 248, 0.1)' : 'rgba(99, 102, 241, 0.05)',
        success: '#34d399',
        danger: '#f87171'
    };
}

function updateChartsThemeColors() {
    const cols = getThemeColors();
    const updateOptions = (chart) => {
        if (!chart) return;
        chart.options.scales.x.grid.color = cols.grid;
        chart.options.scales.x.ticks.color = cols.text;
        chart.options.scales.y.grid.color = cols.grid;
        chart.options.scales.y.ticks.color = cols.text;
        chart.update();
    };
    
    updateOptions(activeCharts.cashFlow);
    updateOptions(activeCharts.savingsGrowth);
    updateOptions(activeCharts.monthlyCompare);
}

function renderMiniDashboardCharts() {
    const cols = getThemeColors();
    
    // Group values by date (for last 7 days of transactions)
    const labelDays = [];
    const incomeDays = [];
    const expenseDays = [];
    
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dayStr = d.toISOString().split('T')[0];
        
        // Formatted Day label
        const options = { day: 'numeric', month: 'short' };
        labelDays.push(d.toLocaleDateString('en-US', options));
        
        let incSum = 0;
        let expSum = 0;
        appState.transactions.forEach(t => {
            if (t.date === dayStr) {
                if (t.type === 'income') incSum += t.amount;
                else expSum += t.amount;
            }
        });
        incomeDays.push(incSum);
        expenseDays.push(expSum);
    }

    // 1. Dashboard Flow Line Chart
    const ctxFlow = document.getElementById('chartCashFlowMini');
    if (ctxFlow) {
        if (activeCharts.cashFlow) activeCharts.cashFlow.destroy();
        activeCharts.cashFlow = new Chart(ctxFlow, {
            type: 'line',
            data: {
                labels: labelDays,
                datasets: [
                    {
                        label: 'Receipts',
                        data: incomeDays,
                        borderColor: cols.success,
                        backgroundColor: 'transparent',
                        tension: 0.3,
                        borderWidth: 2
                    },
                    {
                        label: 'Outlays',
                        data: expenseDays,
                        borderColor: cols.danger,
                        backgroundColor: 'transparent',
                        tension: 0.3,
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: cols.grid }, ticks: { color: cols.text, font: { size: 10 } } },
                    y: { grid: { color: cols.grid }, ticks: { color: cols.text, font: { size: 10 } } }
                }
            }
        });
    }

    // 2. Dashboard Pie Chart Expense categories
    const ctxSpread = document.getElementById('chartExpenseSpreadMini');
    if (ctxSpread) {
        const catSpends = getExpenseCategorySpends();
        const labels = Object.keys(catSpends);
        const data = Object.values(catSpends);

        if (activeCharts.expenseSpread) activeCharts.expenseSpread.destroy();
        
        if (labels.length === 0) {
            // Draw empty state mockup dataset
            activeCharts.expenseSpread = new Chart(ctxSpread, {
                type: 'doughnut',
                data: {
                    labels: ['No Outflows'],
                    datasets: [{
                        data: [1],
                        backgroundColor: [cols.grid]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });
        } else {
            activeCharts.expenseSpread = new Chart(ctxSpread, {
                type: 'doughnut',
                data: {
                    labels,
                    datasets: [{
                        data,
                        backgroundColor: [
                            '#818cf8', '#34d399', '#f87171', '#fbbf24', 
                            '#22d3ee', '#ec4899', '#a78bfa', '#f472b6', 
                            '#fb7185', '#38bdf8', '#fb923c', '#4ade80'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });
        }
    }
}

function updateAnalyticsCharts() {
    const cols = getThemeColors();

    // 1. Detailed Expense Spread Chart
    const ctxSpreadDet = document.getElementById('chartExpenseSpreadDetailed');
    if (ctxSpreadDet) {
        const catSpends = {};
        appState.transactions.forEach(t => {
            if (t.type === 'expense') {
                catSpends[t.category] = (catSpends[t.category] || 0) + t.amount;
            }
        });
        const labels = Object.keys(catSpends);
        const data = Object.values(catSpends);

        new Chart(ctxSpreadDet, {
            type: 'pie',
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: [
                        '#818cf8', '#34d399', '#f87171', '#fbbf24', 
                        '#22d3ee', '#ec4899', '#a78bfa', '#f472b6', 
                        '#fb7185', '#38bdf8', '#fb923c', '#4ade80'
                    ],
                    borderWidth: 1,
                    borderColor: cols.grid
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: cols.text } } }
            }
        });
    }

    // 2. Cumulative Savings Growth Area Chart
    const ctxGrowth = document.getElementById('chartSavingsGrowth');
    if (ctxGrowth) {
        if (activeCharts.savingsGrowth) activeCharts.savingsGrowth.destroy();
        
        // Group net savings chronologically by dates
        const chronos = [...appState.transactions].sort((a,b) => new Date(a.date) - new Date(b.date));
        
        let cumulative = 0;
        const labels = [];
        const data = [];
        
        chronos.forEach(t => {
            if (t.type === 'income') cumulative += t.amount;
            else cumulative -= t.amount;
            
            labels.push(t.date);
            data.push(cumulative);
        });

        activeCharts.savingsGrowth = new Chart(ctxGrowth, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Net Balance Worth',
                    data,
                    fill: true,
                    borderColor: cols.accent,
                    backgroundColor: cols.accentGradient,
                    tension: 0.4,
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: cols.grid }, ticks: { color: cols.text } },
                    y: { grid: { color: cols.grid }, ticks: { color: cols.text } }
                }
            }
        });
    }

    // 3. Budget Usage Rate Doughnut
    const ctxBudgetUsage = document.getElementById('chartBudgetUsageRate');
    if (ctxBudgetUsage) {
        if (activeCharts.budgetUsage) activeCharts.budgetUsage.destroy();
        
        const sums = getPeriodSums();
        const budgetLimit = appState.budgets.monthly || 1;
        const actualSpend = sums.monthlySpend;
        
        const remaining = Math.max(0, budgetLimit - actualSpend);
        const overspent = Math.max(0, actualSpend - budgetLimit);
        
        const data = overspent > 0 ? [budgetLimit, overspent] : [actualSpend, remaining];
        const labels = overspent > 0 ? ['Limit Used', 'Overspent'] : ['Spent', 'Remaining'];
        const colors = overspent > 0 ? [cols.accent, cols.danger] : [cols.accent, cols.grid];

        activeCharts.budgetUsage = new Chart(ctxBudgetUsage, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: colors,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: cols.text } } }
            }
        });
    }

    // 4. Monthly Flow side-by-side compare
    const ctxCompare = document.getElementById('chartMonthlyFlowCompare');
    if (ctxCompare) {
        if (activeCharts.monthlyCompare) activeCharts.monthlyCompare.destroy();

        // Group past 4 months dynamically
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const labels = [];
        const incomes = [];
        const expenses = [];

        for (let i = 3; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            const mIndex = d.getMonth();
            const yIndex = d.getFullYear();
            
            labels.push(`${monthNames[mIndex]} ${yIndex}`);
            
            let incTotal = 0;
            let expTotal = 0;
            appState.transactions.forEach(t => {
                const tDate = new Date(t.date);
                if (tDate.getMonth() === mIndex && tDate.getFullYear() === yIndex) {
                    if (t.type === 'income') incTotal += t.amount;
                    else expTotal += t.amount;
                }
            });
            incomes.push(incTotal);
            expenses.push(expTotal);
        }

        activeCharts.monthlyCompare = new Chart(ctxCompare, {
            type: 'bar',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Income',
                        data: incomes,
                        backgroundColor: cols.success,
                        borderRadius: 4
                    },
                    {
                        label: 'Expense',
                        data: expenses,
                        backgroundColor: cols.danger,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { labels: { color: cols.text } } },
                scales: {
                    x: { grid: { color: cols.grid }, ticks: { color: cols.text } },
                    y: { grid: { color: cols.grid }, ticks: { color: cols.text } }
                }
            }
        });
    }
}

// ==========================================
// Currency Selection Logic
// ==========================================

function initCurrencyPicker() {
    const dropdownBtn = document.getElementById('settingsCurrencyBtn');
    const dropdownList = document.getElementById('currencyDropdownList');
    const searchInput = document.getElementById('currencySearchInput');
    const container = document.getElementById('currencyListContainer');

    if (!dropdownBtn) return;

    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownList.style.display = dropdownList.style.display === 'flex' ? 'none' : 'flex';
        if (dropdownList.style.display === 'flex') {
            searchInput.value = '';
            filterCurrencies('');
            searchInput.focus();
        }
    });

    document.addEventListener('click', (e) => {
        if (!dropdownBtn.contains(e.target) && !dropdownList.contains(e.target)) {
            dropdownList.style.display = 'none';
        }
    });

    searchInput.addEventListener('input', (e) => {
        filterCurrencies(e.target.value);
    });

    function filterCurrencies(query) {
        container.innerHTML = '';
        const q = query.toLowerCase();
        
        const filtered = Currencies.filter(c => 
            c.code.toLowerCase().includes(q) || 
            c.label.toLowerCase().includes(q)
        );

        filtered.forEach(cur => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.style.cssText = "display:flex; gap:10px; align-items:center; width:100%; border:none; padding:8px 12px; background:transparent; font-size:13px; color:var(--text-primary); cursor:pointer; text-align:left; border-radius:4px;";
            btn.className = "currency-opt-row";
            
            // Hover styles in JS
            btn.addEventListener('mouseenter', () => btn.style.background = 'var(--color-primary-light)');
            btn.addEventListener('mouseleave', () => btn.style.background = 'transparent');

            btn.innerHTML = `<span>${cur.flag}</span> <strong>${cur.code}</strong> <span style="color:var(--text-muted); font-size:11px;">(${cur.symbol})</span>`;
            
            btn.addEventListener('click', () => {
                appState.currency = cur.code;
                saveAppState();
                
                // Update badge and UI variables
                document.getElementById('settingsCurrencyLabel').textContent = `${cur.flag} ${cur.code} (${cur.symbol})`;
                document.getElementById('activeCurrencyFlag').textContent = cur.flag;
                document.getElementById('activeCurrencyCode').textContent = cur.code;
                
                dropdownList.style.display = 'none';
                showToast(`System primary currency set to ${cur.code}`, "success");
                
                // Rerender list views with correct formatting symbols
                renderDashboard();
                renderIncomeView();
                renderExpensesView();
                renderHistoryView();
                renderBudgetView();
                renderSavingsView();
                renderReportsView();
            });
            container.appendChild(btn);
        });
    }

    // Load initial select state label
    const initialCur = getCurrencyInfo();
    document.getElementById('settingsCurrencyLabel').textContent = `${initialCur.flag} ${initialCur.code} (${initialCur.symbol})`;
}

// ==========================================
// Backup System JSON Import & Exports
// ==========================================

function exportStateToJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `AeroFinance_Backup_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
    showToast("Backup exported successfully", "success");
}

function importStateFromJSON(e) {
    const fileReader = new FileReader();
    const files = e.target.files;
    
    if (files.length === 0) return;

    fileReader.onload = function(event) {
        try {
            const parsed = JSON.parse(event.target.result);
            if (parsed.transactions && Array.isArray(parsed.transactions)) {
                appState = parsed;
                saveAppState();
                showToast("System database restored successfully", "success");
                setTimeout(() => location.reload(), 1200);
            } else {
                showToast("Invalid backup JSON format", "danger");
            }
        } catch (error) {
            showToast("Failed to parse database backup", "danger");
        }
    };
    fileReader.readAsText(files[0]);
}

function exportReportCSV() {
    const period = document.getElementById('reportPeriodSelect').value;
    const now = new Date();
    
    // Grouping dates logic
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const last7Days = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfThisYear = new Date(now.getFullYear(), 0, 1);

    let filtered = [];
    if (period === 'daily') filtered = appState.transactions.filter(t => new Date(t.date) >= startOfToday);
    else if (period === 'weekly') filtered = appState.transactions.filter(t => new Date(t.date) >= last7Days);
    else if (period === 'monthly') filtered = appState.transactions.filter(t => new Date(t.date) >= startOfThisMonth);
    else if (period === 'yearly') filtered = appState.transactions.filter(t => new Date(t.date) >= startOfThisYear);

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Date,Time,Type,Category,Description,Amount\n";

    filtered.forEach(t => {
        csvContent += `"${t.id}","${t.date}","${t.time}","${t.type}","${t.category}","${t.description.replace(/"/g, '""')}",${t.amount}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `AeroFinance_Report_${period}_${now.toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Report exported as CSV", "success");
}

// ==========================================
// Calendar View Rendering & Operations
// ==========================================

function renderCalendarView() {
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const month = calendarDate.getMonth();
    const year = calendarDate.getFullYear();
    
    const monthYearEl = document.getElementById('calendarMonthYear');
    if (monthYearEl) {
        monthYearEl.textContent = `${monthNames[month]} ${year}`;
    }
    
    const container = document.getElementById('calendarDaysContainer');
    if (!container) return;
    container.innerHTML = '';
    
    // First day of current month
    const firstDay = new Date(year, month, 1);
    // Number of days in current month
    const totalDays = new Date(year, month + 1, 0).getDate();
    // Day of the week of first day (0 = Sun, 6 = Sat)
    const startOfWeekDay = firstDay.getDay();
    
    // Number of days in previous month
    const prevMonthTotalDays = new Date(year, month, 0).getDate();
    
    // Render previous month's trailing days
    for (let i = startOfWeekDay - 1; i >= 0; i--) {
        const d = prevMonthTotalDays - i;
        const cellDate = new Date(year, month - 1, d);
        const cell = createCalendarDayCell(d, cellDate, true);
        container.appendChild(cell);
    }
    
    // Render current month's days
    for (let d = 1; d <= totalDays; d++) {
        const cellDate = new Date(year, month, d);
        const cell = createCalendarDayCell(d, cellDate, false);
        container.appendChild(cell);
    }
    
    // Render next month's leading days to fill grid (42 cells total for grid stability)
    const renderedCount = startOfWeekDay + totalDays;
    const remainingCount = 42 - renderedCount;
    for (let d = 1; d <= remainingCount; d++) {
        const cellDate = new Date(year, month + 1, d);
        const cell = createCalendarDayCell(d, cellDate, true);
        container.appendChild(cell);
    }
    
    renderCalendarSelectedDayTransactions();
}

function createCalendarDayCell(dayNumber, cellDate, isOtherMonth) {
    const cell = document.createElement('div');
    cell.className = 'calendar-day-cell';
    if (isOtherMonth) cell.classList.add('other-month');
    
    const today = new Date();
    if (cellDate.toDateString() === today.toDateString()) {
        cell.classList.add('today');
    }
    
    if (cellDate.toDateString() === calendarSelectedDate.toDateString()) {
        cell.classList.add('selected');
    }
    
    cell.innerHTML = `<div>${dayNumber}</div>`;
    
    // Adjust cellDate to timezone-independent date string (YYYY-MM-DD)
    const offset = cellDate.getTimezoneOffset();
    const localDate = new Date(cellDate.getTime() - (offset*60*1000));
    const dateStr = localDate.toISOString().split('T')[0];
    
    const txsOnDay = appState.transactions.filter(t => t.date === dateStr);
    
    if (txsOnDay.length > 0) {
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'calendar-day-dots';
        
        const hasIncome = txsOnDay.some(t => t.type === 'income');
        const hasExpense = txsOnDay.some(t => t.type === 'expense');
        
        if (hasIncome) {
            const dot = document.createElement('span');
            dot.className = 'calendar-day-dot income';
            dotsContainer.appendChild(dot);
        }
        if (hasExpense) {
            const dot = document.createElement('span');
            dot.className = 'calendar-day-dot expense';
            dotsContainer.appendChild(dot);
        }
        cell.appendChild(dotsContainer);
    }
    
    // Click event to select date
    cell.addEventListener('click', () => {
        calendarSelectedDate = cellDate;
        renderCalendarView();
    });
    
    // Double click to open record modal
    cell.addEventListener('dblclick', () => {
        openAddTransactionModal('expense');
        document.getElementById('txDate').value = dateStr;
    });
    
    return cell;
}

function renderCalendarSelectedDayTransactions() {
    const container = document.getElementById('calendarDayTxList');
    const title = document.getElementById('selectedDateTitle');
    if (!container || !title) return;
    
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    title.textContent = `Transactions: ${calendarSelectedDate.toLocaleDateString('en-US', dateOptions)}`;
    
    // Adjust calendarSelectedDate to local date string (YYYY-MM-DD)
    const offset = calendarSelectedDate.getTimezoneOffset();
    const localDate = new Date(calendarSelectedDate.getTime() - (offset*60*1000));
    const dateStr = localDate.toISOString().split('T')[0];
    
    const filtered = appState.transactions.filter(t => t.date === dateStr);
    
    container.innerHTML = '';
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); padding: 40px 0; font-size: 13px; display: flex; flex-direction: column; gap: 8px; width: 100%;">
                <span>No transactions on this day.</span>
                <span style="font-size: 11px; color: var(--text-muted);">Double-click cell to add transaction!</span>
            </div>`;
        return;
    }
    
    filtered.forEach(t => {
        const cat = [...Categories.income, ...Categories.expense].find(c => c.name === t.category) || { icon: '⚙️' };
        const row = document.createElement('div');
        row.className = 'transaction-row';
        row.style.width = '100%';
        row.innerHTML = `
            <div class="tx-info-left" onclick="showTransactionDetail('${t.id}')" style="cursor:pointer; flex: 1;">
                <div class="tx-category-icon" style="background: ${t.type === 'income' ? 'var(--color-success-light)' : 'var(--color-danger-light)'};">
                    ${cat.icon}
                </div>
                <div class="tx-meta">
                    <span class="tx-desc">${t.description}</span>
                    <span class="tx-subtext">${t.category} • ${t.time}</span>
                </div>
            </div>
            <div class="tx-info-right">
                <span class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}</span>
                <div class="tx-actions">
                    <button class="btn-tx-action" onclick="openAddTransactionModal('${t.type}', ${JSON.stringify(t).replace(/"/g, '&quot;')})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="btn-tx-action delete" onclick="deleteTransaction('${t.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(row);
    });
}
