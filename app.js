// ===== LIFE OS - CORE + FINANCE MODULE =====

// ============================================
// SECTION 1: CONFIGURATION & CONSTANTS
// ============================================

const CATEGORIES = {
  'food':          { emoji: '🍔', label: 'Food & Dining',    color: '#e74c3c' },
  'groceries':     { emoji: '🛒', label: 'Groceries',        color: '#e67e22' },
  'transport':     { emoji: '🚗', label: 'Transportation',   color: '#f39c12' },
  'shopping':      { emoji: '🛍️', label: 'Shopping',         color: '#2ecc71' },
  'entertainment': { emoji: '🎬', label: 'Entertainment',    color: '#1abc9c' },
  'bills':         { emoji: '📄', label: 'Bills & Utilities', color: '#3498db' },
  'health':        { emoji: '💊', label: 'Health',            color: '#9b59b6' },
  'education':     { emoji: '📚', label: 'Education',         color: '#34495e' },
  'travel':        { emoji: '✈️', label: 'Travel',            color: '#e91e63' },
  'subscriptions': { emoji: '🔁', label: 'Subscriptions',    color: '#00bcd4' },
  'housing':       { emoji: '🏠', label: 'Housing & Rent',   color: '#795548' },
  'savings':       { emoji: '🏦', label: 'Savings',           color: '#8bc34a' },
  'income':        { emoji: '💰', label: 'Income',            color: '#4caf50' },
  'other':         { emoji: '📦', label: 'Other',             color: '#95a5a6' }
};

const AUTO_CAT_KEYWORDS = {
  'food': ['restaurant','pizza','burger','sushi','mcdonald','kfc','starbucks','coffee','cafe','lunch','dinner','breakfast','sandwich','taco','kebab','thai','chinese','indian','brunch','bakery','donut','ice cream','bar','pub','drinks','beer','wine','cocktail'],
  'groceries': ['grocery','supermarket','market','lidl','aldi','carrefour','walmart','costco','whole foods','trader joe','wegmans','kroger','tesco','sainsbury','coop','vegetables','fruit','meat'],
  'transport': ['uber','lyft','taxi','gas','fuel','petrol','parking','metro','bus','train','transit','toll','car wash','oil change','mechanic','flight','airline'],
  'shopping': ['amazon','ebay','clothing','shoes','nike','adidas','zara','h&m','ikea','furniture','electronics','apple store','best buy','target','gift'],
  'entertainment': ['netflix','spotify','hulu','disney','cinema','movie','concert','game','steam','playstation','xbox','nintendo','ticket','museum','park','bowling','gym','yoga','sport'],
  'bills': ['electricity','water','internet','phone','mobile','bill','utility','insurance','verizon','at&t','t-mobile','comcast','rent','mortgage'],
  'health': ['pharmacy','doctor','hospital','dentist','therapy','medicine','prescription','vitamin','clinic','health','medical','eye','optical'],
  'education': ['book','course','udemy','coursera','tutor','school','university','college','class','tutorial','lesson','training','certification'],
  'travel': ['hotel','airbnb','booking','hostel','resort','vacation','luggage','souvenir','travel'],
  'subscriptions': ['subscription','monthly','annual','membership','patreon','premium','pro plan','cloud storage','icloud','google one','dropbox'],
  'housing': ['rent','mortgage','property','apartment','house','maintenance','repair','plumber','electrician','cleaning'],
  'savings': ['savings','investment','stock','crypto','deposit','401k','ira','etf','fund']
};

const CURRENCIES = {
  'EUR': '€', 'USD': '$', 'GBP': '£', 'JPY': '¥', 'CHF': 'CHF',
  'CAD': 'CA$', 'AUD': 'A$', 'SEK': 'kr', 'NOK': 'kr', 'DKK': 'kr',
  'PLN': 'zł', 'CZK': 'Kč', 'HUF': 'Ft', 'BRL': 'R$', 'MXN': 'MX$',
  'INR': '₹', 'CNY': '¥', 'KRW': '₩', 'THB': '฿'
};

const TASK_CATS = {
  personal: { emoji: '👤', label: 'Personal', color: '#6366f1' },
  work: { emoji: '💼', label: 'Work', color: '#3498db' },
  health: { emoji: '💪', label: 'Health', color: '#22c55e' },
  finance: { emoji: '💰', label: 'Finance', color: '#f59e0b' },
  errands: { emoji: '🏃', label: 'Errands', color: '#e74c3c' },
  learning: { emoji: '📚', label: 'Learning', color: '#9b59b6' },
  other: { emoji: '📌', label: 'Other', color: '#95a5a6' }
};

const HABIT_CATS = {
  health: { emoji: '💪', label: 'Health', color: '#22c55e' },
  mindfulness: { emoji: '🧘', label: 'Mindfulness', color: '#8b5cf6' },
  productivity: { emoji: '⚡', label: 'Productivity', color: '#f59e0b' },
  learning: { emoji: '📖', label: 'Learning', color: '#3498db' },
  social: { emoji: '👥', label: 'Social', color: '#e74c3c' },
  other: { emoji: '🎯', label: 'Other', color: '#95a5a6' }
};

const NOTE_CATS = {
  ideas: { emoji: '💡', label: 'Ideas', color: '#f59e0b' },
  personal: { emoji: '👤', label: 'Personal', color: '#6366f1' },
  work: { emoji: '💼', label: 'Work', color: '#3498db' },
  finance: { emoji: '💰', label: 'Finance', color: '#22c55e' },
  goals: { emoji: '🎯', label: 'Goals', color: '#e74c3c' },
  reminders: { emoji: '🔔', label: 'Reminders', color: '#9b59b6' },
  other: { emoji: '📌', label: 'Other', color: '#95a5a6' }
};

const GOAL_CATS = {
  health: { emoji: '💪', label: 'Health', color: '#22c55e' },
  career: { emoji: '💼', label: 'Career', color: '#3498db' },
  finance: { emoji: '💰', label: 'Finance', color: '#f59e0b' },
  personal: { emoji: '👤', label: 'Personal', color: '#6366f1' },
  learning: { emoji: '📚', label: 'Learning', color: '#9b59b6' },
  fitness: { emoji: '🏃', label: 'Fitness', color: '#e74c3c' },
  other: { emoji: '🎯', label: 'Other', color: '#95a5a6' }
};

const MOODS = [
  { emoji: '😄', label: 'Great', color: '#22c55e' },
  { emoji: '🙂', label: 'Good', color: '#84cc16' },
  { emoji: '😐', label: 'Okay', color: '#f59e0b' },
  { emoji: '😔', label: 'Low', color: '#f97316' },
  { emoji: '😢', label: 'Bad', color: '#ef4444' }
];

// ============================================
// SECTION 2: APP STATE
// ============================================

let state = {
  // Navigation
  currentPage: 'dashboard',
  financeView: 'overview', // overview, transactions, add, analytics

  // Finance (preserved)
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
  expenses: [],
  budgets: {},
  editingId: null,

  // Settings (expanded)
  settings: {
    currency: 'EUR',
    darkMode: false,
    monthlyBudget: 2000
  },

  // Daily
  tasks: [],
  habits: [],
  habitEntries: {}, // { "2026-04-10": { "habitId": { value: true/number, ts: number } } }

  // Goals
  goals: [],

  // Notes
  notes: [],

  // Journal
  journalEntries: [],

  // Weekly Reviews
  weeklyReviews: [],

  // UI state
  selectedDate: new Date().toISOString().split('T')[0],
  dailyTab: 'tasks', // tasks or habits
  charts: {}
};

// ============================================
// SECTION 3: DATA PERSISTENCE
// ============================================

function loadAllData() {
  try {
    // Finance data (backward compatible)
    const fin = localStorage.getItem('fintrack_data');
    if (fin) {
      const d = JSON.parse(fin);
      state.expenses = d.expenses || [];
      state.budgets = d.budgets || {};
      state.settings = { ...state.settings, ...d.settings };
    }
    // New modules
    const t = localStorage.getItem('lifeos_tasks'); if (t) state.tasks = JSON.parse(t);
    const h = localStorage.getItem('lifeos_habits'); if (h) state.habits = JSON.parse(h);
    const he = localStorage.getItem('lifeos_habitEntries'); if (he) state.habitEntries = JSON.parse(he);
    const g = localStorage.getItem('lifeos_goals'); if (g) state.goals = JSON.parse(g);
    const n = localStorage.getItem('lifeos_notes'); if (n) state.notes = JSON.parse(n);
    const j = localStorage.getItem('lifeos_journal'); if (j) state.journalEntries = JSON.parse(j);
    const r = localStorage.getItem('lifeos_reviews'); if (r) state.weeklyReviews = JSON.parse(r);
  } catch (e) { console.warn('Load error:', e); }
}

function saveFinanceData() {
  localStorage.setItem('fintrack_data', JSON.stringify({
    expenses: state.expenses, budgets: state.budgets, settings: state.settings
  }));
}

// Convenience aliases
function saveData() { saveFinanceData(); }
function saveTasks() { localStorage.setItem('lifeos_tasks', JSON.stringify(state.tasks)); }
function saveHabits() { localStorage.setItem('lifeos_habits', JSON.stringify(state.habits)); }
function saveHabitEntries() { localStorage.setItem('lifeos_habitEntries', JSON.stringify(state.habitEntries)); }
function saveGoals() { localStorage.setItem('lifeos_goals', JSON.stringify(state.goals)); }
function saveNotes() { localStorage.setItem('lifeos_notes', JSON.stringify(state.notes)); }
function saveJournal() { localStorage.setItem('lifeos_journal', JSON.stringify(state.journalEntries)); }
function saveReviews() { localStorage.setItem('lifeos_reviews', JSON.stringify(state.weeklyReviews)); }

// ============================================
// SECTION 4: SHARED UTILITIES
// ============================================

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function formatMoney(amount, showSign = false) {
  const sym = CURRENCIES[state.settings.currency] || state.settings.currency;
  const formatted = Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sign = showSign && amount > 0 ? '+' : '';
  return `${sign}${sym}${formatted}`;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatDateFull(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function monthName(month, year) {
  return new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function getToday() { return new Date().toISOString().split('T')[0]; }

function getWeekRange(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const day = d.getDay();
  const mon = new Date(d); mon.setDate(d.getDate() - ((day + 6) % 7));
  const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  return { start: mon.toISOString().split('T')[0], end: sun.toISOString().split('T')[0] };
}

function getDatesInRange(start, end) {
  const dates = [];
  const d = new Date(start + 'T00:00:00');
  const e = new Date(end + 'T00:00:00');
  while (d <= e) { dates.push(d.toISOString().split('T')[0]); d.setDate(d.getDate() + 1); }
  return dates;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function autoCategorize(description) {
  const lower = description.toLowerCase();
  for (const [cat, keywords] of Object.entries(AUTO_CAT_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw))) return cat;
  }
  return 'other';
}

function getMonthExpenses(month, year) {
  return state.expenses.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === month && d.getFullYear() === year;
  });
}

function getCategoryBreakdown(expenses) {
  const breakdown = {};
  expenses.forEach(e => {
    if (e.type === 'income') return;
    if (!breakdown[e.category]) breakdown[e.category] = 0;
    breakdown[e.category] += e.amount;
  });
  return Object.entries(breakdown)
    .sort((a, b) => b[1] - a[1])
    .map(([cat, amount]) => ({ category: cat, amount, ...CATEGORIES[cat] }));
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('hide'), 2000);
  setTimeout(() => toast.remove(), 2500);
}

// ============================================
// SECTION 5: NAVIGATION & ROUTING
// ============================================

const MORE_PAGES = ['goals', 'notes', 'journal', 'review', 'settings'];

function navigateTo(page) {
  state.currentPage = page;
  // Update bottom nav active state
  document.querySelectorAll('#bottomNav .nav-btn').forEach(btn => {
    const p = btn.dataset.page;
    if (p) btn.classList.toggle('active', p === page);
  });
  // More button active when on a "more" page
  document.getElementById('moreBtn').classList.toggle('active', MORE_PAGES.includes(page));
  render();
}

// Keep old navigate() for finance internal compatibility
function navigate(page) { navigateTo(page); }

function updateHeader() {
  const left = document.getElementById('headerLeft');
  const right = document.getElementById('headerRight');
  const title = document.getElementById('headerTitle');

  left.style.visibility = 'hidden'; left.onclick = null;
  right.style.visibility = 'hidden'; right.onclick = null;
  right.innerHTML = '&#8250;';
  left.innerHTML = '&#8249;';

  switch (state.currentPage) {
    case 'dashboard':
      title.textContent = 'LifeOS';
      title.onclick = null;
      break;
    case 'finance':
      title.textContent = monthName(state.currentMonth, state.currentYear);
      title.onclick = () => { state.currentMonth = new Date().getMonth(); state.currentYear = new Date().getFullYear(); render(); };
      left.style.visibility = 'visible';
      right.style.visibility = 'visible';
      left.onclick = () => { state.currentMonth--; if (state.currentMonth < 0) { state.currentMonth = 11; state.currentYear--; } render(); };
      right.onclick = () => { state.currentMonth++; if (state.currentMonth > 11) { state.currentMonth = 0; state.currentYear++; } render(); };
      break;
    case 'daily':
      const sd = new Date(state.selectedDate + 'T00:00:00');
      title.textContent = sd.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      title.onclick = () => { state.selectedDate = getToday(); render(); };
      left.style.visibility = 'visible';
      right.style.visibility = 'visible';
      left.onclick = () => { const d = new Date(state.selectedDate + 'T00:00:00'); d.setDate(d.getDate() - 1); state.selectedDate = d.toISOString().split('T')[0]; render(); };
      right.onclick = () => { const d = new Date(state.selectedDate + 'T00:00:00'); d.setDate(d.getDate() + 1); state.selectedDate = d.toISOString().split('T')[0]; render(); };
      break;
    case 'goals': title.textContent = 'Goals'; title.onclick = null; break;
    case 'notes': title.textContent = 'Notes'; title.onclick = null; break;
    case 'journal':
      title.textContent = 'Journal';
      title.onclick = null;
      break;
    case 'review': title.textContent = 'Weekly Review'; title.onclick = null; break;
    case 'settings': title.textContent = 'Settings'; title.onclick = null; break;
  }
}

function openMoreMenu() {
  document.getElementById('moreMenu').classList.remove('hidden');
}
function closeMoreMenu() {
  document.getElementById('moreMenu').classList.add('hidden');
}
function openQuickAdd() {
  document.getElementById('quickAddModal').classList.remove('hidden');
}
function closeQuickAdd() {
  document.getElementById('quickAddModal').classList.add('hidden');
}

function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modal').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

// ============================================
// SECTION 6: MAIN RENDER
// ============================================

function render() {
  updateHeader();
  const content = document.getElementById('content');
  Object.values(state.charts).forEach(c => { try { c.destroy(); } catch(e){} });
  state.charts = {};

  switch (state.currentPage) {
    case 'dashboard': renderDashboardPage(content); break;
    case 'finance': renderFinancePage(content); break;
    case 'daily': renderDailyPage(content); break;
    case 'goals': renderGoalsPage(content); break;
    case 'notes': renderNotesPage(content); break;
    case 'journal': renderJournalPage(content); break;
    case 'review': renderReviewPage(content); break;
    case 'settings': renderSettingsPage(content); break;
  }
}

// ============================================
// SECTION 7: FINANCE MODULE (PRESERVED)
// ============================================

function renderFinancePage(el) {
  const views = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'transactions', label: 'History', icon: '📋' },
    { id: 'add', label: '+ Add', icon: '➕' },
    { id: 'analytics', label: 'Analytics', icon: '📈' }
  ];
  const subNav = `<div class="sub-nav">${views.map(v =>
    `<button class="sub-nav-btn ${state.financeView === v.id ? 'active' : ''}" onclick="state.financeView='${v.id}';render()">${v.label}</button>`
  ).join('')}</div>`;

  // Create a wrapper
  const wrapper = document.createElement('div');
  wrapper.innerHTML = subNav;
  el.innerHTML = '';
  el.appendChild(wrapper.firstElementChild);

  const container = document.createElement('div');
  el.appendChild(container);

  switch (state.financeView) {
    case 'overview': renderFinanceOverview(container); break;
    case 'transactions': renderTransactions(container); break;
    case 'add': renderAddExpense(container); break;
    case 'analytics': renderAnalytics(container); break;
  }
}

// --- Finance Overview (was renderDashboard) ---
function renderFinanceOverview(el) {
  const expenses = getMonthExpenses(state.currentMonth, state.currentYear);
  const totalExpense = expenses.filter(e => e.type === 'expense').reduce((s, e) => s + e.amount, 0);
  const totalIncome = expenses.filter(e => e.type === 'income').reduce((s, e) => s + e.amount, 0);
  const balance = totalIncome - totalExpense;
  const breakdown = getCategoryBreakdown(expenses);
  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt).slice(0, 5);
  const budget = state.settings.monthlyBudget;
  const budgetPct = budget > 0 ? Math.round((totalExpense / budget) * 100) : 0;

  el.innerHTML = `
    <div class="stagger">
      <div class="summary-row animate-in">
        <div class="summary-box"><div class="label">Spent</div><div class="value expense">${formatMoney(totalExpense)}</div></div>
        <div class="summary-box"><div class="label">Income</div><div class="value income">${formatMoney(totalIncome)}</div></div>
        <div class="summary-box"><div class="label">Balance</div><div class="value balance">${formatMoney(balance, true)}</div></div>
      </div>
      ${budget > 0 ? `<div class="card animate-in"><div class="card-title">Monthly Budget</div><div class="budget-item"><div class="budget-header"><span class="budget-name">${formatMoney(totalExpense)} of ${formatMoney(budget)}</span><span class="budget-values" style="color:${budgetPct>100?'var(--danger)':budgetPct>80?'var(--warning)':'var(--success)'}">${budgetPct}%</span></div><div class="budget-bar"><div class="budget-fill ${budgetPct>100?'over':''}" style="width:${Math.min(budgetPct,100)}%;background:${budgetPct>100?'':budgetPct>80?'var(--warning)':'var(--primary)'}"></div></div></div></div>` : ''}
      <div class="card animate-in"><div class="card-title">Spending by Category</div>
        ${breakdown.length > 0 ? `<div class="chart-container"><canvas id="donutChart"></canvas><div class="chart-center-text"><div class="amount">${formatMoney(totalExpense)}</div><div class="label">Total Spent</div></div></div><div class="category-legend">${breakdown.map(b=>`<div class="legend-item"><span class="legend-dot" style="background:${b.color}"></span>${b.emoji} ${b.label}<span class="legend-amount">${formatMoney(b.amount)}</span></div>`).join('')}</div>` : `<div class="empty-state"><div class="icon">📊</div><div class="title">No data yet</div><div class="desc">Add your first expense to see the chart</div></div>`}
      </div>
      ${Object.keys(state.budgets).length > 0 ? `<div class="card animate-in"><div class="card-title">Category Budgets</div>${Object.entries(state.budgets).map(([cat,limit])=>{const spent=breakdown.find(b=>b.category===cat)?.amount||0;const pct=Math.round((spent/limit)*100);const ci=CATEGORIES[cat];return`<div class="budget-item"><div class="budget-header"><span class="budget-name">${ci.emoji} ${ci.label}</span><span class="budget-values">${formatMoney(spent)} / ${formatMoney(limit)} (${pct}%)</span></div><div class="budget-bar"><div class="budget-fill ${pct>100?'over':''}" style="width:${Math.min(pct,100)}%;background:${pct>100?'':ci.color}"></div></div></div>`;}).join('')}</div>` : ''}
      <div class="card animate-in"><div class="card-title">Recent Transactions</div>
        ${recent.length > 0 ? recent.map(e => transactionItem(e)).join('') : `<div class="empty-state"><div class="icon">📝</div><div class="title">No transactions yet</div><div class="desc">Tap + Add to create one</div></div>`}
        ${expenses.length > 5 ? `<button class="see-all-btn" onclick="state.financeView='transactions';render()">See all ${expenses.length} transactions →</button>` : ''}
      </div>
    </div>`;
  if (breakdown.length > 0) setTimeout(() => renderDonutChart(breakdown), 50);
}

function transactionItem(e) {
  const cat = CATEGORIES[e.category] || CATEGORIES['other'];
  const isIncome = e.type === 'income';
  return `<div class="transaction-item" onclick="openExpenseDetail('${e.id}')"><div class="transaction-icon" style="background:${cat.color}20;color:${cat.color}">${cat.emoji}</div><div class="transaction-info"><div class="transaction-desc">${escapeHtml(e.description)}${e.recurring?'<span class="recurring-badge">🔁 '+e.recurring+'</span>':''}</div><div class="transaction-cat">${cat.label}</div></div><div class="transaction-right"><div class="transaction-amount ${isIncome?'income':'expense'}">${isIncome?'+':'-'}${formatMoney(e.amount)}</div><div class="transaction-date">${formatDate(e.date)}</div></div></div>`;
}

function renderDonutChart(breakdown) {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  state.charts.donut = new Chart(canvas, {
    type: 'doughnut',
    data: { labels: breakdown.map(b => b.label), datasets: [{ data: breakdown.map(b => b.amount), backgroundColor: breakdown.map(b => b.color), borderWidth: 0, hoverOffset: 6 }] },
    options: { responsive: true, maintainAspectRatio: true, cutout: '70%', plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${formatMoney(ctx.parsed)} (${Math.round(ctx.parsed/breakdown.reduce((s,b)=>s+b.amount,0)*100)}%)` } } } }
  });
}

// --- Transactions ---
function renderTransactions(el) {
  const allExpenses = getMonthExpenses(state.currentMonth, state.currentYear);
  const cats = ['all', ...new Set(allExpenses.map(e => e.category))];
  el.innerHTML = `<div class="search-bar"><input type="text" class="search-input" id="searchInput" placeholder="Search transactions..." oninput="filterTransactions()"></div><div class="filter-chips" id="filterChips">${cats.map(c=>`<button class="chip ${c==='all'?'active':''}" data-filter="${c}" onclick="setFilter('${c}')">${c==='all'?'All':(CATEGORIES[c]?.emoji||'')+' '+(CATEGORIES[c]?.label||c)}</button>`).join('')}</div><div id="transactionList"></div>`;
  filterTransactions();
}

function filterTransactions() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const activeChip = document.querySelector('.chip.active');
  const filter = activeChip?.dataset.filter || 'all';
  let expenses = getMonthExpenses(state.currentMonth, state.currentYear);
  if (filter !== 'all') expenses = expenses.filter(e => e.category === filter);
  if (search) expenses = expenses.filter(e => e.description.toLowerCase().includes(search) || (CATEGORIES[e.category]?.label||'').toLowerCase().includes(search));
  expenses.sort((a,b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
  const list = document.getElementById('transactionList');
  if (!list) return;
  if (expenses.length === 0) { list.innerHTML = `<div class="empty-state"><div class="icon">🔍</div><div class="title">No transactions found</div><div class="desc">${search?'Try a different search':'No transactions this month'}</div></div>`; return; }
  const grouped = {};
  expenses.forEach(e => { if (!grouped[e.date]) grouped[e.date] = []; grouped[e.date].push(e); });
  list.innerHTML = Object.entries(grouped).map(([date,items]) => `<div style="margin-bottom:8px"><div style="font-size:.75rem;font-weight:600;color:var(--text-secondary);padding:8px 0;text-transform:uppercase;letter-spacing:.04em">${formatDateFull(date)}</div>${items.map(e=>transactionItem(e)).join('')}</div>`).join('');
}

function setFilter(cat) {
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.filter === cat));
  filterTransactions();
}

// --- Add Expense ---
function renderAddExpense(el, prefill = null) {
  const today = new Date().toISOString().split('T')[0];
  const p = prefill || { type:'expense', amount:'', description:'', category:'', date:today, recurring:'' };
  const quickTags = [
    { label:'☕ Coffee', amount:4.50, cat:'food' },{ label:'🥗 Lunch', amount:15, cat:'food' },
    { label:'🚕 Taxi', amount:20, cat:'transport' },{ label:'🛒 Groceries', amount:50, cat:'groceries' },
    { label:'⛽ Gas', amount:60, cat:'transport' },{ label:'🍕 Takeout', amount:25, cat:'food' }
  ];
  el.innerHTML = `<div class="stagger">
    <h2 class="animate-in" style="font-size:1.3rem;font-weight:800;margin-bottom:20px">${state.editingId?'Edit Transaction':'New Transaction'}</h2>
    <div class="type-toggle animate-in"><button class="type-btn ${p.type==='expense'?'active-expense':''}" onclick="setType('expense')">Expense</button><button class="type-btn ${p.type==='income'?'active-income':''}" onclick="setType('income')">Income</button></div>
    ${!state.editingId?`<div class="quick-tags animate-in">${quickTags.map(t=>`<button class="quick-tag" onclick="quickAddExpense('${t.label.split(' ')[1]}',${t.amount},'${t.cat}')">${t.label}</button>`).join('')}</div>`:''}
    <div class="form-group animate-in"><label class="form-label">Amount</label><div class="amount-input-wrapper"><span class="currency-symbol">${CURRENCIES[state.settings.currency]||state.settings.currency}</span><input type="number" class="form-input amount-input" id="amountInput" placeholder="0.00" step="0.01" min="0" value="${p.amount}" inputmode="decimal" oninput="validateExpenseForm()"></div></div>
    <div class="form-group animate-in"><label class="form-label">Description</label><input type="text" class="form-input" id="descInput" placeholder="What did you spend on?" value="${escapeHtml(p.description)}" oninput="onDescriptionChange()"></div>
    <div class="form-group animate-in"><label class="form-label">Date</label><input type="date" class="form-input" id="dateInput" value="${p.date}"></div>
    <div class="form-group animate-in" id="categorySection"><label class="form-label">Category <span id="autoDetect" style="color:var(--primary);font-size:.7rem;display:none">(auto-detected)</span></label><div class="category-grid" id="categoryGrid">${Object.entries(CATEGORIES).filter(([k])=>k!=='income').map(([key,cat])=>`<div class="category-option ${p.category===key?'active':''}" data-cat="${key}" onclick="selectCategory('${key}')"><span class="category-emoji">${cat.emoji}</span>${cat.label}</div>`).join('')}</div></div>
    <div class="form-group animate-in"><label class="form-label">Recurring (Optional)</label><select class="form-input" id="recurringInput" style="cursor:pointer"><option value="">One-time</option><option value="weekly" ${p.recurring==='weekly'?'selected':''}>Weekly</option><option value="monthly" ${p.recurring==='monthly'?'selected':''}>Monthly</option><option value="yearly" ${p.recurring==='yearly'?'selected':''}>Yearly</option></select></div>
    <button class="submit-btn animate-in" id="submitBtn" onclick="submitExpense()" disabled>${state.editingId?'Update Transaction':'Add Transaction'}</button>
    ${state.editingId?`<button class="submit-btn danger animate-in" style="margin-top:10px" onclick="deleteExpense('${state.editingId}')">Delete Transaction</button>`:''}
  </div>`;
  updateCategoryVisibility(p.type);
  setTimeout(() => validateExpenseForm(), 50);
}

function setType(type) {
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active-expense','active-income'));
  const btns = document.querySelectorAll('.type-btn');
  if (type==='expense') btns[0].classList.add('active-expense'); else btns[1].classList.add('active-income');
  updateCategoryVisibility(type);
}
function updateCategoryVisibility(type) { const s=document.getElementById('categorySection'); if(s) s.style.display=type==='income'?'none':''; }
function getSelectedType() { return document.querySelector('.type-btn.active-income')?'income':'expense'; }
function selectCategory(cat) { document.querySelectorAll('.category-option').forEach(o=>o.classList.toggle('active',o.dataset.cat===cat)); const ad=document.getElementById('autoDetect'); if(ad) ad.style.display='none'; validateExpenseForm(); }
function onDescriptionChange() {
  const desc=document.getElementById('descInput').value; const type=getSelectedType();
  if(desc.length>=2&&type!=='income'){const detected=autoCategorize(desc);if(detected!=='other'){const cur=document.querySelector('.category-option.active');if(!cur||cur.dataset.cat==='other'){selectCategory(detected);const ad=document.getElementById('autoDetect');if(ad)ad.style.display='inline';}}}
  validateExpenseForm();
}
function quickAddExpense(desc,amount,cat){document.getElementById('amountInput').value=amount;document.getElementById('descInput').value=desc;selectCategory(cat);validateExpenseForm();}
function validateExpenseForm(){const a=parseFloat(document.getElementById('amountInput')?.value);const d=document.getElementById('descInput')?.value.trim();const t=getSelectedType();const c=document.querySelector('.category-option.active');const v=a>0&&d.length>0&&(t==='income'||c);const btn=document.getElementById('submitBtn');if(btn)btn.disabled=!v;}
// Keep old name for compatibility
function validateForm() { validateExpenseForm(); }

function submitExpense() {
  const amount=parseFloat(document.getElementById('amountInput').value);
  const description=document.getElementById('descInput').value.trim();
  const date=document.getElementById('dateInput').value;
  const type=getSelectedType();
  const category=type==='income'?'income':document.querySelector('.category-option.active')?.dataset.cat||'other';
  const recurring=document.getElementById('recurringInput').value;
  if(state.editingId){const idx=state.expenses.findIndex(e=>e.id===state.editingId);if(idx>=0)state.expenses[idx]={...state.expenses[idx],amount,description,date,type,category,recurring};state.editingId=null;showToast('Transaction updated');}
  else{state.expenses.push({id:generateId(),amount,description,date,type,category,recurring,createdAt:Date.now()});showToast('Transaction added');}
  saveData();
  state.financeView='overview'; render();
}

function deleteExpense(id){openModal(`<div class="modal-handle"></div><div class="modal-title">Delete Transaction?</div><p style="color:var(--text-secondary);margin-bottom:20px">This action cannot be undone.</p><div style="display:flex;gap:10px"><button class="submit-btn danger" style="flex:1" onclick="confirmDeleteExpense('${id}')">Delete</button><button class="submit-btn" style="flex:1;background:var(--bg-input);color:var(--text)" onclick="closeModal()">Cancel</button></div>`);}
function confirmDeleteExpense(id){state.expenses=state.expenses.filter(e=>e.id!==id);state.editingId=null;saveData();closeModal();state.financeView='overview';render();showToast('Transaction deleted');}
// Keep old name
function confirmDelete(id) { confirmDeleteExpense(id); }

function openExpenseDetail(id){
  const e=state.expenses.find(x=>x.id===id);if(!e)return;
  const cat=CATEGORIES[e.category]||CATEGORIES['other'];
  openModal(`<div class="modal-handle"></div><div style="display:flex;align-items:center;gap:12px;margin-bottom:20px"><div class="transaction-icon" style="background:${cat.color}20;color:${cat.color};width:50px;height:50px;font-size:1.5rem">${cat.emoji}</div><div><div style="font-size:1.1rem;font-weight:700">${escapeHtml(e.description)}</div><div style="font-size:.8rem;color:var(--text-secondary)">${cat.label} · ${formatDateFull(e.date)}</div></div></div><div style="font-size:2rem;font-weight:800;margin-bottom:20px;color:${e.type==='income'?'var(--success)':'var(--danger)'}">${e.type==='income'?'+':'-'}${formatMoney(e.amount)}</div>${e.recurring?`<div style="margin-bottom:16px"><span class="recurring-badge" style="font-size:.8rem;padding:4px 10px">🔁 Repeats ${e.recurring}</span></div>`:''}<div style="display:flex;gap:10px"><button class="submit-btn" style="flex:1" onclick="editExpense('${id}')">Edit</button><button class="submit-btn danger" style="flex:1" onclick="deleteExpense('${id}')">Delete</button></div>`);
}

function editExpense(id){closeModal();const e=state.expenses.find(x=>x.id===id);if(!e)return;state.editingId=id;state.financeView='add';render();setTimeout(()=>renderAddExpense(document.getElementById('content').lastElementChild,e),10);}

// --- Analytics ---
function renderAnalytics(el) {
  const expenses=getMonthExpenses(state.currentMonth,state.currentYear);
  const totalExpense=expenses.filter(e=>e.type==='expense').reduce((s,e)=>s+e.amount,0);
  const totalIncome=expenses.filter(e=>e.type==='income').reduce((s,e)=>s+e.amount,0);
  const expenseOnly=expenses.filter(e=>e.type==='expense');
  const avgPerDay=expenseOnly.length>0?totalExpense/new Date(state.currentYear,state.currentMonth+1,0).getDate():0;
  const breakdown=getCategoryBreakdown(expenses);
  const yearlyData=[];for(let m=0;m<12;m++){const mE=getMonthExpenses(m,state.currentYear);yearlyData.push({month:new Date(state.currentYear,m).toLocaleDateString('en-US',{month:'short'}),expense:mE.filter(e=>e.type==='expense').reduce((s,e)=>s+e.amount,0),income:mE.filter(e=>e.type==='income').reduce((s,e)=>s+e.amount,0)});}
  const daysInMonth=new Date(state.currentYear,state.currentMonth+1,0).getDate();
  const dailyData=[];for(let d=1;d<=daysInMonth;d++){const ds=`${state.currentYear}-${String(state.currentMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;dailyData.push({day:d,amount:expenses.filter(e=>e.type==='expense'&&e.date===ds).reduce((s,e)=>s+e.amount,0)});}

  el.innerHTML = `<div class="stagger">
    <div class="stat-grid animate-in"><div class="stat-item"><div class="stat-value" style="color:var(--danger)">${formatMoney(totalExpense)}</div><div class="stat-label">Total Spent</div></div><div class="stat-item"><div class="stat-value" style="color:var(--success)">${formatMoney(totalIncome)}</div><div class="stat-label">Total Income</div></div><div class="stat-item"><div class="stat-value">${formatMoney(avgPerDay)}</div><div class="stat-label">Avg / Day</div></div><div class="stat-item"><div class="stat-value">${expenseOnly.length}</div><div class="stat-label">Transactions</div></div></div>
    <div class="tab-nav animate-in"><button class="tab-btn active" onclick="switchAnalyticsTab('daily')">Daily</button><button class="tab-btn" onclick="switchAnalyticsTab('monthly')">Monthly</button><button class="tab-btn" onclick="switchAnalyticsTab('categories')">Categories</button></div>
    <div class="card animate-in" id="dailyTab"><div class="card-title">Daily Spending</div><div class="analytics-chart"><canvas id="dailyChart"></canvas></div></div>
    <div class="card animate-in" id="monthlyTab" style="display:none"><div class="card-title">Monthly Trend (${state.currentYear})</div><div class="analytics-chart"><canvas id="trendChart"></canvas></div></div>
    <div class="card animate-in" id="categoriesTab" style="display:none"><div class="card-title">By Category</div>${breakdown.length>0?breakdown.map(b=>{const pct=Math.round((b.amount/totalExpense)*100);return`<div class="budget-item"><div class="budget-header"><span class="budget-name">${b.emoji} ${b.label}</span><span class="budget-values">${formatMoney(b.amount)} (${pct}%)</span></div><div class="budget-bar"><div class="budget-fill" style="width:${pct}%;background:${b.color}"></div></div></div>`;}).join(''):'<div class="empty-state"><div class="icon">📊</div><div class="title">No data</div></div>'}</div>
    ${expenseOnly.length>0?`<div class="card animate-in"><div class="card-title">Top Expenses</div>${[...expenseOnly].sort((a,b)=>b.amount-a.amount).slice(0,5).map(e=>transactionItem(e)).join('')}</div>`:''}
  </div>`;
  setTimeout(()=>{renderDailyChart(dailyData);renderTrendChart(yearlyData);},50);
}

function switchAnalyticsTab(tab){document.querySelectorAll('.tab-btn').forEach((b,i)=>b.classList.toggle('active',['daily','monthly','categories'][i]===tab));document.getElementById('dailyTab').style.display=tab==='daily'?'':'none';document.getElementById('monthlyTab').style.display=tab==='monthly'?'':'none';document.getElementById('categoriesTab').style.display=tab==='categories'?'':'none';}

function renderDailyChart(data){const c=document.getElementById('dailyChart');if(!c)return;const tc=getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim();state.charts.daily=new Chart(c,{type:'bar',data:{labels:data.map(d=>d.day),datasets:[{data:data.map(d=>d.amount),backgroundColor:'rgba(99,102,241,.6)',borderRadius:4,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>formatMoney(ctx.parsed.y)}}},scales:{x:{grid:{display:false},ticks:{color:tc,font:{size:10},maxTicksLimit:15}},y:{grid:{color:'rgba(148,163,184,.15)'},ticks:{color:tc,callback:v=>formatMoney(v)},beginAtZero:true}}}});}

function renderTrendChart(data){const c=document.getElementById('trendChart');if(!c)return;const tc=getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim();state.charts.trend=new Chart(c,{type:'line',data:{labels:data.map(d=>d.month),datasets:[{label:'Expenses',data:data.map(d=>d.expense),borderColor:'#ef4444',backgroundColor:'rgba(239,68,68,.1)',fill:true,tension:.3,pointRadius:4,pointHoverRadius:6},{label:'Income',data:data.map(d=>d.income),borderColor:'#22c55e',backgroundColor:'rgba(34,197,94,.1)',fill:true,tension:.3,pointRadius:4,pointHoverRadius:6}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{usePointStyle:true,padding:16}},tooltip:{callbacks:{label:ctx=>ctx.dataset.label+': '+formatMoney(ctx.parsed.y)}}},scales:{x:{grid:{display:false},ticks:{color:tc}},y:{grid:{color:'rgba(148,163,184,.15)'},ticks:{color:tc,callback:v=>formatMoney(v)},beginAtZero:true}}}});}

// --- Finance Settings (now global settings page) ---
function renderSettingsPage(el) {
  el.innerHTML = `<div class="stagger">
    <div class="card animate-in"><div class="card-title">Preferences</div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#eef2ff">🌙</div><div><div class="setting-name">Dark Mode</div><div class="setting-desc">Switch between light and dark theme</div></div></div><label class="toggle"><input type="checkbox" ${state.settings.darkMode?'checked':''} onchange="toggleDarkMode(this.checked)"><span class="toggle-slider"></span></label></div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#f0fdf4">💱</div><div><div class="setting-name">Currency</div><div class="setting-desc">Display currency for all amounts</div></div></div><select class="select-input" onchange="setCurrency(this.value)">${Object.entries(CURRENCIES).map(([code,sym])=>`<option value="${code}" ${state.settings.currency===code?'selected':''}>${code} (${sym})</option>`).join('')}</select></div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#fef2f2">🎯</div><div><div class="setting-name">Monthly Budget</div><div class="setting-desc">Set your total monthly spending limit</div></div></div><input type="number" class="select-input" style="width:100px;text-align:right" value="${state.settings.monthlyBudget}" onchange="setMonthlyBudget(this.value)" min="0" step="100"></div>
    </div>
    <div class="card animate-in"><div class="card-title">Category Budgets</div><div class="setting-desc" style="margin-bottom:12px">Set spending limits for each category</div>
      ${Object.entries(CATEGORIES).filter(([k])=>k!=='income').map(([key,cat])=>`<div class="setting-item" style="padding:8px 0"><div class="setting-left"><span>${cat.emoji}</span><span style="font-size:.85rem;font-weight:600">${cat.label}</span></div><input type="number" class="select-input" style="width:90px;text-align:right" value="${state.budgets[key]||''}" placeholder="No limit" onchange="setCategoryBudget('${key}',this.value)" min="0" step="50"></div>`).join('')}
    </div>
    <div class="card animate-in"><div class="card-title">Data Management</div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#eef2ff">📤</div><div><div class="setting-name">Export All Data</div><div class="setting-desc">Download everything as JSON backup</div></div></div><button class="action-btn primary" onclick="exportAllData()">Export</button></div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#eef2ff">📋</div><div><div class="setting-name">Export Finance CSV</div><div class="setting-desc">Download transactions as spreadsheet</div></div></div><button class="action-btn primary" onclick="exportCSV()">CSV</button></div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#f0fdf4">📥</div><div><div class="setting-name">Import Data</div><div class="setting-desc">Restore from a JSON backup file</div></div></div><button class="action-btn outline" onclick="importAllData()">Import</button></div>
      <div class="setting-item"><div class="setting-left"><div class="setting-icon" style="background:#fef2f2">🗑️</div><div><div class="setting-name">Clear All Data</div><div class="setting-desc">Permanently delete everything</div></div></div><button class="action-btn danger-outline" onclick="clearAllData()">Clear</button></div>
    </div>
    <div class="card animate-in" style="text-align:center;color:var(--text-secondary)"><div style="font-size:1.5rem;margin-bottom:8px">🧠</div><div style="font-weight:700;font-size:.9rem;color:var(--text)">LifeOS</div><div style="font-size:.75rem;margin-top:4px">Your personal life operating system</div><div style="font-size:.7rem;margin-top:8px">All data stored locally on your device</div></div>
  </div>`;
}

function toggleDarkMode(on){state.settings.darkMode=on;document.documentElement.setAttribute('data-theme',on?'dark':'light');saveData();}
function setCurrency(code){state.settings.currency=code;saveData();render();}
function setMonthlyBudget(val){state.settings.monthlyBudget=parseFloat(val)||0;saveData();}
function setCategoryBudget(cat,val){const v=parseFloat(val);if(v>0)state.budgets[cat]=v;else delete state.budgets[cat];saveData();}

function exportAllData(){
  const data=JSON.stringify({expenses:state.expenses,budgets:state.budgets,settings:state.settings,tasks:state.tasks,habits:state.habits,habitEntries:state.habitEntries,goals:state.goals,notes:state.notes,journalEntries:state.journalEntries,weeklyReviews:state.weeklyReviews,exportDate:new Date().toISOString()},null,2);
  download('lifeos-backup.json',data,'application/json');showToast('Data exported');
}
function exportData() { exportAllData(); }

function exportCSV(){
  const headers='Date,Description,Category,Type,Amount,Recurring\n';
  const rows=state.expenses.map(e=>{const cat=CATEGORIES[e.category]?.label||e.category;return`${e.date},"${e.description.replace(/"/g,'""')}",${cat},${e.type},${e.amount},${e.recurring||''}`;}).join('\n');
  download('lifeos-transactions.csv',headers+rows,'text/csv');showToast('CSV exported');
}

function download(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}

function importAllData(){
  const input=document.createElement('input');input.type='file';input.accept='.json';
  input.onchange=e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=ev=>{try{
    const d=JSON.parse(ev.target.result);
    if(d.expenses){state.expenses=[...state.expenses,...d.expenses];const seen=new Set();state.expenses=state.expenses.filter(e=>{if(seen.has(e.id))return false;seen.add(e.id);return true;});}
    if(d.budgets)state.budgets={...state.budgets,...d.budgets};
    if(d.settings)state.settings={...state.settings,...d.settings};
    if(d.tasks){state.tasks=[...state.tasks,...d.tasks];const seen=new Set();state.tasks=state.tasks.filter(t=>{if(seen.has(t.id))return false;seen.add(t.id);return true;});}
    if(d.habits)state.habits=d.habits;
    if(d.habitEntries)state.habitEntries={...state.habitEntries,...d.habitEntries};
    if(d.goals){state.goals=[...state.goals,...d.goals];const seen=new Set();state.goals=state.goals.filter(g=>{if(seen.has(g.id))return false;seen.add(g.id);return true;});}
    if(d.notes){state.notes=[...state.notes,...d.notes];const seen=new Set();state.notes=state.notes.filter(n=>{if(seen.has(n.id))return false;seen.add(n.id);return true;});}
    if(d.journalEntries)state.journalEntries=[...state.journalEntries,...(d.journalEntries||[])];
    if(d.weeklyReviews)state.weeklyReviews=[...state.weeklyReviews,...(d.weeklyReviews||[])];
    saveFinanceData();saveTasks();saveHabits();saveHabitEntries();saveGoals();saveNotes();saveJournal();saveReviews();
    render();showToast('Data imported');
  }catch{showToast('Invalid file format');}};reader.readAsText(file);};input.click();
}
function importData() { importAllData(); }

function clearAllData(){openModal(`<div class="modal-handle"></div><div class="modal-title">⚠️ Clear All Data?</div><p style="color:var(--text-secondary);margin-bottom:20px">This will permanently delete ALL data across all modules. This cannot be undone.</p><div style="display:flex;gap:10px"><button class="submit-btn danger" style="flex:1" onclick="confirmClear()">Delete Everything</button><button class="submit-btn" style="flex:1;background:var(--bg-input);color:var(--text)" onclick="closeModal()">Cancel</button></div>`);}
function confirmClear(){
  state.expenses=[];state.budgets={};state.settings={currency:'EUR',darkMode:false,monthlyBudget:2000};
  state.tasks=[];state.habits=[];state.habitEntries={};state.goals=[];state.notes=[];state.journalEntries=[];state.weeklyReviews=[];
  document.documentElement.setAttribute('data-theme','light');
  saveFinanceData();saveTasks();saveHabits();saveHabitEntries();saveGoals();saveNotes();saveJournal();saveReviews();
  closeModal();render();showToast('All data cleared');
}

// ============================================
// SECTION 8: PWA & INIT
// ============================================

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstallPrompt = e; window.deferredInstallPrompt = e; });
function installApp(){if(deferredInstallPrompt){deferredInstallPrompt.prompt();deferredInstallPrompt.userChoice.then(r=>{if(r.outcome==='accepted')showToast('App installed!');deferredInstallPrompt=null;window.deferredInstallPrompt=null;});}}
function dismissInstall(){localStorage.setItem('fintrack_dismissed_install','1');}

// Modal backdrop click
document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

// Bottom nav
document.querySelectorAll('#bottomNav .nav-btn[data-page]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.page === 'finance') { state.editingId = null; state.financeView = 'overview'; }
    navigateTo(btn.dataset.page);
  });
});
document.getElementById('moreBtn').addEventListener('click', openMoreMenu);
document.getElementById('quickAddBtn').addEventListener('click', openQuickAdd);

// Keyboard
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeMoreMenu(); closeQuickAdd(); } });

// Service Worker
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// Init (data load only - render() called from modules.js after all functions are defined)
loadAllData();
if (state.settings.darkMode) document.documentElement.setAttribute('data-theme', 'dark');
