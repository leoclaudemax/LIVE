// ===== LIFE OS - MODULE PAGES =====
// Dashboard, Daily (Tasks + Habits), Goals, Notes, Journal, Weekly Review

// ============================================
// HELPERS
// ============================================

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5) return 'Good night';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function getHabitStreak(habitId) {
  let current = 0;
  let best = 0;
  const today = getToday();
  const d = new Date(today + 'T00:00:00');
  // Walk backwards from today
  while (true) {
    const ds = d.toISOString().split('T')[0];
    const entry = state.habitEntries[ds] && state.habitEntries[ds][habitId];
    if (entry && isHabitComplete(habitId, entry.value)) {
      current++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  // Calculate best streak by scanning all entries
  let streak = 0;
  const allDates = Object.keys(state.habitEntries).sort();
  for (let i = 0; i < allDates.length; i++) {
    const entry = state.habitEntries[allDates[i]] && state.habitEntries[allDates[i]][habitId];
    if (entry && isHabitComplete(habitId, entry.value)) {
      streak++;
      if (streak > best) best = streak;
      // Check if next day is consecutive
      if (i < allDates.length - 1) {
        const curr = new Date(allDates[i] + 'T00:00:00');
        const next = new Date(allDates[i + 1] + 'T00:00:00');
        const diff = (next - curr) / (1000 * 60 * 60 * 24);
        if (diff !== 1) streak = 0;
      }
    } else {
      streak = 0;
    }
  }
  if (current > best) best = current;
  return { current, best };
}

function isHabitComplete(habitId, value) {
  const habit = state.habits.find(h => h.id === habitId);
  if (!habit) return false;
  if (habit.type === 'boolean') return value === true;
  return typeof value === 'number' && value >= habit.target;
}

function isHabitDueOnDate(habit, dateStr) {
  if (habit.frequency === 'daily') return true;
  if (Array.isArray(habit.frequency)) {
    const d = new Date(dateStr + 'T00:00:00');
    return habit.frequency.includes(d.getDay());
  }
  return true;
}

function getTaskCatBadge(cat) {
  const c = TASK_CATS[cat] || TASK_CATS.other;
  return `<span class="chip" style="background:${c.color}18;color:${c.color};font-size:.7rem">${c.emoji} ${c.label}</span>`;
}

function getGoalCatBadge(cat) {
  const c = GOAL_CATS[cat] || GOAL_CATS.other;
  return `<span class="chip" style="background:${c.color}18;color:${c.color};font-size:.7rem">${c.emoji} ${c.label}</span>`;
}

function getNoteCatBadge(cat) {
  const c = NOTE_CATS[cat] || NOTE_CATS.other;
  return `<span class="chip" style="background:${c.color}18;color:${c.color};font-size:.7rem">${c.emoji} ${c.label}</span>`;
}

function truncateText(text, maxLen) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.substring(0, maxLen) + '...';
}

// ============================================
// 1. DASHBOARD PAGE
// ============================================

function renderDashboardPage(el) {
  const today = getToday();
  const todayTasks = state.tasks.filter(t => !t.completed);
  const todayTasksTop3 = todayTasks.slice(0, 3);
  const completedToday = state.tasks.filter(t => t.completed && t.completedAt &&
    new Date(t.completedAt).toISOString().split('T')[0] === today).length;

  // Habits progress for today
  const activeHabits = state.habits.filter(h => h.active && isHabitDueOnDate(h, today));
  const completedHabits = activeHabits.filter(h => {
    const entry = state.habitEntries[today] && state.habitEntries[today][h.id];
    return entry && isHabitComplete(h.id, entry.value);
  }).length;
  const habitPct = activeHabits.length > 0 ? Math.round((completedHabits / activeHabits.length) * 100) : 0;

  // Finance summary
  const monthExpenses = getMonthExpenses(state.currentMonth, state.currentYear);
  const totalSpent = monthExpenses.filter(e => e.type === 'expense').reduce((s, e) => s + e.amount, 0);
  const budget = state.settings.monthlyBudget;
  const budgetRemaining = budget > 0 ? budget - totalSpent : 0;

  // Active goals top 3
  const activeGoals = state.goals.filter(g => g.status === 'active').slice(0, 3);

  // Recent notes (pinned first, then recent)
  const recentNotes = [...state.notes]
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt)
    .slice(0, 2);

  // Journal check
  const hasJournalToday = state.journalEntries.some(j => j.date === today);

  // Weekly review check
  const weekRange = getWeekRange(today);
  const hasReviewThisWeek = state.weeklyReviews.some(r => r.weekStart === weekRange.start);

  el.innerHTML = `
    <div class="stagger">
      <div class="dash-section animate-in" style="margin-bottom:4px">
        <h2 style="font-size:1.4rem;font-weight:800;margin-bottom:2px">${getGreeting()}</h2>
        <p style="color:var(--text-secondary);font-size:.85rem">${formatDateFull(today)}</p>
      </div>

      <div class="card animate-in" onclick="navigateTo('daily')">
        <div class="dash-section-title">Tasks</div>
        ${todayTasks.length > 0 ? `
          <p style="font-size:.8rem;color:var(--text-secondary);margin-bottom:8px">${todayTasks.length} remaining${completedToday > 0 ? ' &middot; ' + completedToday + ' done today' : ''}</p>
          ${todayTasksTop3.map(t => `
            <div class="mini-card" style="display:flex;align-items:center;gap:8px">
              <span style="color:var(--text-muted);font-size:.8rem">&#9675;</span>
              <span style="font-size:.85rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(t.title)}</span>
              ${getTaskCatBadge(t.category)}
            </div>
          `).join('')}
          ${todayTasks.length > 3 ? `<p style="font-size:.75rem;color:var(--primary);margin-top:6px;font-weight:600">+${todayTasks.length - 3} more</p>` : ''}
        ` : `
          <div class="empty-state" style="padding:12px 0">
            <div class="icon" style="font-size:1.5rem">&#10003;</div>
            <div class="title" style="font-size:.85rem">All caught up!</div>
          </div>
        `}
      </div>

      <div class="card animate-in" onclick="navigateTo('daily')">
        <div class="dash-section-title">Habits</div>
        ${activeHabits.length > 0 ? `
          <p style="font-size:.8rem;color:var(--text-secondary);margin-bottom:8px">${completedHabits} of ${activeHabits.length} completed</p>
          <div class="budget-bar" style="height:8px;border-radius:4px">
            <div class="budget-fill" style="width:${habitPct}%;background:${habitPct === 100 ? 'var(--success)' : 'var(--primary)'};border-radius:4px;transition:width .3s"></div>
          </div>
        ` : `
          <div class="empty-state" style="padding:12px 0">
            <div class="icon" style="font-size:1.5rem">&#128170;</div>
            <div class="title" style="font-size:.85rem">No habits yet</div>
            <div class="desc" style="font-size:.75rem">Go to Daily to create your first habit</div>
          </div>
        `}
      </div>

      <div class="card animate-in" onclick="navigateTo('finance')">
        <div class="dash-section-title">Finance</div>
        <div style="display:flex;gap:12px">
          <div style="flex:1">
            <div style="font-size:.75rem;color:var(--text-secondary)">Spent this month</div>
            <div style="font-size:1.1rem;font-weight:700;color:var(--danger)">${formatMoney(totalSpent)}</div>
          </div>
          ${budget > 0 ? `
            <div style="flex:1">
              <div style="font-size:.75rem;color:var(--text-secondary)">Budget left</div>
              <div style="font-size:1.1rem;font-weight:700;color:${budgetRemaining >= 0 ? 'var(--success)' : 'var(--danger)'}">${formatMoney(Math.abs(budgetRemaining))}</div>
            </div>
          ` : ''}
        </div>
      </div>

      ${activeGoals.length > 0 ? `
        <div class="card animate-in" onclick="navigateTo('goals')">
          <div class="dash-section-title">Goals</div>
          ${activeGoals.map(g => {
            const pct = g.targetValue > 0 ? Math.min(100, Math.round((g.currentValue / g.targetValue) * 100)) : 0;
            return `
              <div class="mini-card" style="margin-bottom:6px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                  <span style="font-size:.85rem;font-weight:600">${escapeHtml(g.title)}</span>
                  <span style="font-size:.75rem;color:var(--text-secondary)">${pct}%</span>
                </div>
                <div class="budget-bar" style="height:6px;border-radius:3px">
                  <div class="budget-fill" style="width:${pct}%;border-radius:3px;transition:width .3s"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      ${recentNotes.length > 0 ? `
        <div class="card animate-in" onclick="navigateTo('notes')">
          <div class="dash-section-title">Notes</div>
          ${recentNotes.map(n => `
            <div class="mini-card" style="display:flex;align-items:center;gap:8px">
              ${n.pinned ? '<span style="color:var(--warning);font-size:.7rem">&#128204;</span>' : ''}
              <span style="font-size:.85rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(n.title || 'Untitled')}</span>
              ${getNoteCatBadge(n.category)}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div style="display:flex;gap:10px" class="animate-in">
        <div class="card" style="flex:1;cursor:pointer" onclick="${hasJournalToday ? "navigateTo('journal')" : 'quickAddJournal()'}">
          <div style="text-align:center;padding:4px 0">
            <div style="font-size:1.5rem;margin-bottom:4px">${hasJournalToday ? '&#10003;' : '&#128214;'}</div>
            <div style="font-size:.8rem;font-weight:600">${hasJournalToday ? 'Journal done' : 'Write journal'}</div>
          </div>
        </div>
        <div class="card" style="flex:1;cursor:pointer" onclick="navigateTo('review')">
          <div style="text-align:center;padding:4px 0">
            <div style="font-size:1.5rem;margin-bottom:4px">${hasReviewThisWeek ? '&#10003;' : '&#128203;'}</div>
            <div style="font-size:.8rem;font-weight:600">${hasReviewThisWeek ? 'Review done' : 'Weekly review'}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ============================================
// 2. DAILY PAGE (Tasks + Habits)
// ============================================

function renderDailyPage(el) {
  el.innerHTML = `
    <div class="tab-nav">
      <button class="tab-btn ${state.dailyTab === 'tasks' ? 'active' : ''}" onclick="state.dailyTab='tasks';render()">Tasks</button>
      <button class="tab-btn ${state.dailyTab === 'habits' ? 'active' : ''}" onclick="state.dailyTab='habits';render()">Habits</button>
    </div>
    <div id="dailyContent"></div>
  `;
  const container = document.getElementById('dailyContent');
  if (state.dailyTab === 'tasks') {
    renderTasksTab(container);
  } else {
    renderHabitsTab(container);
  }
}

// ---------- TASKS TAB ----------

let _taskFilterCat = 'all';

function renderTasksTab(el) {
  const cats = ['all', ...Object.keys(TASK_CATS)];
  const incomplete = state.tasks
    .filter(t => !t.completed)
    .filter(t => _taskFilterCat === 'all' || t.category === _taskFilterCat)
    .sort((a, b) => {
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return b.createdAt - a.createdAt;
    });
  const completed = state.tasks
    .filter(t => t.completed)
    .filter(t => _taskFilterCat === 'all' || t.category === _taskFilterCat)
    .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));

  el.innerHTML = `
    <div class="stagger">
      <div class="card animate-in">
        <form onsubmit="addTaskInline(event)" style="display:flex;gap:8px;align-items:center">
          <input type="text" class="form-input" id="inlineTaskInput" placeholder="Add a task..." style="flex:1;margin:0">
          <button type="submit" class="action-btn primary" style="white-space:nowrap;padding:10px 16px">Add</button>
        </form>
      </div>
      <div class="filter-chips animate-in">
        ${cats.map(c => {
          const info = c === 'all' ? { emoji: '', label: 'All' } : TASK_CATS[c];
          return `<button class="chip ${_taskFilterCat === c ? 'active' : ''}" onclick="setTaskFilter('${c}')">${c === 'all' ? 'All' : info.emoji + ' ' + info.label}</button>`;
        }).join('')}
      </div>
      <div class="animate-in">
        ${incomplete.length === 0 && completed.length === 0 ? `
          <div class="empty-state">
            <div class="icon">&#9745;</div>
            <div class="title">No tasks yet</div>
            <div class="desc">Add your first task above</div>
          </div>
        ` : ''}
        ${incomplete.map(t => renderTaskItem(t)).join('')}
        ${completed.length > 0 ? `
          <div style="font-size:.75rem;font-weight:600;color:var(--text-muted);padding:12px 0 6px;text-transform:uppercase;letter-spacing:.04em">Completed (${completed.length})</div>
          ${completed.map(t => renderTaskItem(t)).join('')}
        ` : ''}
      </div>
    </div>
  `;
}

function renderTaskItem(t) {
  const cat = TASK_CATS[t.category] || TASK_CATS.other;
  const today = getToday();
  const overdue = t.dueDate && !t.completed && t.dueDate < today;
  return `
    <div class="task-item" onclick="openTaskDetail('${t.id}')">
      <button class="task-check ${t.completed ? 'done' : ''}" onclick="event.stopPropagation();toggleTask('${t.id}')" style="${t.completed ? 'background:var(--primary);border-color:var(--primary)' : ''}">
        ${t.completed ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
      </button>
      <div style="flex:1;min-width:0">
        <div class="task-text ${t.completed ? 'done' : ''}">${escapeHtml(t.title)}</div>
        <div class="task-meta">
          <span class="chip" style="background:${cat.color}18;color:${cat.color};font-size:.65rem">${cat.emoji} ${cat.label}</span>
          ${t.dueDate ? `<span style="font-size:.7rem;color:${overdue ? 'var(--danger)' : 'var(--text-muted)'}">${overdue ? 'Overdue: ' : ''}${formatDate(t.dueDate)}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

function addTaskInline(e) {
  e.preventDefault();
  const input = document.getElementById('inlineTaskInput');
  const title = input.value.trim();
  if (!title) return;
  state.tasks.push({
    id: generateId(),
    title,
    completed: false,
    dueDate: '',
    category: 'personal',
    createdAt: Date.now(),
    completedAt: null
  });
  saveTasks();
  input.value = '';
  render();
  showToast('Task added');
}

function toggleTask(id) {
  const t = state.tasks.find(x => x.id === id);
  if (!t) return;
  t.completed = !t.completed;
  t.completedAt = t.completed ? Date.now() : null;
  saveTasks();
  render();
}

function setTaskFilter(cat) {
  _taskFilterCat = cat;
  render();
}

function openTaskDetail(id) {
  const t = state.tasks.find(x => x.id === id);
  if (!t) return;
  const catOptions = Object.entries(TASK_CATS).map(([k, v]) =>
    `<option value="${k}" ${t.category === k ? 'selected' : ''}>${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Edit Task</div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="editTaskTitle" value="${escapeHtml(t.title)}">
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="editTaskCat">${catOptions}</select>
    </div>
    <div class="form-group">
      <label class="form-label">Due Date</label>
      <input type="date" class="form-input" id="editTaskDue" value="${t.dueDate || ''}">
    </div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="submit-btn" style="flex:1" onclick="saveTaskEdit('${id}')">Save</button>
      <button class="submit-btn danger" style="flex:1" onclick="deleteTask('${id}')">Delete</button>
    </div>
  `);
}

function saveTaskEdit(id) {
  const t = state.tasks.find(x => x.id === id);
  if (!t) return;
  t.title = document.getElementById('editTaskTitle').value.trim() || t.title;
  t.category = document.getElementById('editTaskCat').value;
  t.dueDate = document.getElementById('editTaskDue').value || '';
  saveTasks();
  closeModal();
  render();
  showToast('Task updated');
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveTasks();
  closeModal();
  render();
  showToast('Task deleted');
}

// ---------- HABITS TAB ----------

function renderHabitsTab(el) {
  const dateStr = state.selectedDate;
  const activeHabits = state.habits.filter(h => h.active && isHabitDueOnDate(h, dateStr));
  const completedCount = activeHabits.filter(h => {
    const entry = state.habitEntries[dateStr] && state.habitEntries[dateStr][h.id];
    return entry && isHabitComplete(h.id, entry.value);
  }).length;

  el.innerHTML = `
    <div class="stagger">
      ${activeHabits.length > 0 ? `
        <div class="card animate-in">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:.85rem;color:var(--text-secondary)">${completedCount} of ${activeHabits.length} done</span>
            <span style="font-size:.85rem;font-weight:700;color:${completedCount === activeHabits.length ? 'var(--success)' : 'var(--primary)'}">${activeHabits.length > 0 ? Math.round((completedCount / activeHabits.length) * 100) : 0}%</span>
          </div>
          <div class="budget-bar" style="height:8px;border-radius:4px;margin-top:6px">
            <div class="budget-fill" style="width:${activeHabits.length > 0 ? Math.round((completedCount / activeHabits.length) * 100) : 0}%;background:${completedCount === activeHabits.length ? 'var(--success)' : 'var(--primary)'};border-radius:4px;transition:width .3s"></div>
          </div>
        </div>
      ` : ''}
      <div class="animate-in">
        ${activeHabits.length === 0 ? `
          <div class="empty-state">
            <div class="icon">&#128170;</div>
            <div class="title">No habits for this day</div>
            <div class="desc">Tap "Manage Habits" to create some</div>
          </div>
        ` : activeHabits.map(h => renderHabitItem(h, dateStr)).join('')}
      </div>
      <button class="submit-btn animate-in" style="background:var(--bg-card);color:var(--primary);border:2px solid var(--primary)" onclick="openManageHabits()">Manage Habits</button>
    </div>
  `;
}

function renderHabitItem(h, dateStr) {
  const entry = state.habitEntries[dateStr] && state.habitEntries[dateStr][h.id];
  const value = entry ? entry.value : (h.type === 'boolean' ? false : 0);
  const done = isHabitComplete(h.id, value);
  const streak = getHabitStreak(h.id);
  const cat = HABIT_CATS[h.category] || HABIT_CATS.other;

  let actionHtml = '';
  if (h.type === 'boolean') {
    actionHtml = `
      <button class="habit-toggle ${done ? 'done' : ''}" onclick="toggleHabitBool('${h.id}','${dateStr}')" style="${done ? 'background:var(--success);border-color:var(--success)' : ''}">
        ${done ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
      </button>
    `;
  } else {
    const unit = h.type === 'duration' ? 'min' : (h.unit || '');
    actionHtml = `
      <div class="habit-number-input" style="display:flex;align-items:center;gap:4px">
        <input type="number" class="form-input" style="width:60px;text-align:center;padding:6px 4px;font-size:.85rem;margin:0"
          value="${typeof value === 'number' && value > 0 ? value : ''}" min="0" step="any"
          placeholder="0"
          onchange="updateHabitNumeric('${h.id}','${dateStr}',this.value)"
          onclick="event.stopPropagation()">
        <span style="font-size:.7rem;color:var(--text-muted);white-space:nowrap">/ ${h.target}${unit ? ' ' + unit : ''}</span>
      </div>
    `;
  }

  return `
    <div class="habit-item">
      <div class="habit-info">
        <div class="habit-name">
          <span style="font-size:.75rem;margin-right:4px" title="${cat.label}">${cat.emoji}</span>
          ${escapeHtml(h.name)}
        </div>
        <div class="habit-streak" style="font-size:.7rem;color:var(--text-muted)">
          ${streak.current > 0 ? '<span style="color:var(--warning)">&#128293;</span> ' + streak.current + 'd' : ''}
          ${streak.best > 0 ? ' &middot; Best: ' + streak.best + 'd' : ''}
        </div>
      </div>
      <div class="habit-action">
        ${actionHtml}
      </div>
    </div>
  `;
}

function toggleHabitBool(habitId, dateStr) {
  if (!state.habitEntries[dateStr]) state.habitEntries[dateStr] = {};
  const current = state.habitEntries[dateStr][habitId];
  const newVal = !(current && current.value === true);
  state.habitEntries[dateStr][habitId] = { value: newVal, ts: Date.now() };
  saveHabitEntries();
  render();
}

function updateHabitNumeric(habitId, dateStr, val) {
  if (!state.habitEntries[dateStr]) state.habitEntries[dateStr] = {};
  const num = parseFloat(val) || 0;
  state.habitEntries[dateStr][habitId] = { value: num, ts: Date.now() };
  saveHabitEntries();
  render();
}

function openManageHabits() {
  const active = state.habits.filter(h => h.active);
  const archived = state.habits.filter(h => !h.active);
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Manage Habits</div>
    <button class="submit-btn" style="margin-bottom:16px" onclick="closeModal();openAddHabit()">+ New Habit</button>
    ${active.length > 0 ? `
      <div style="font-size:.75rem;font-weight:600;color:var(--text-muted);padding:8px 0;text-transform:uppercase;letter-spacing:.04em">Active</div>
      ${active.map(h => {
        const cat = HABIT_CATS[h.category] || HABIT_CATS.other;
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
            <div>
              <div style="font-size:.85rem;font-weight:600">${cat.emoji} ${escapeHtml(h.name)}</div>
              <div style="font-size:.7rem;color:var(--text-muted)">${h.type}${h.type !== 'boolean' ? ' &middot; Target: ' + h.target + (h.unit ? ' ' + h.unit : '') : ''}</div>
            </div>
            <div style="display:flex;gap:6px">
              <button class="action-btn outline" style="font-size:.7rem;padding:4px 8px" onclick="closeModal();openEditHabit('${h.id}')">Edit</button>
              <button class="action-btn outline" style="font-size:.7rem;padding:4px 8px;color:var(--warning)" onclick="archiveHabit('${h.id}')">Archive</button>
            </div>
          </div>
        `;
      }).join('')}
    ` : ''}
    ${archived.length > 0 ? `
      <div style="font-size:.75rem;font-weight:600;color:var(--text-muted);padding:12px 0 8px;text-transform:uppercase;letter-spacing:.04em">Archived</div>
      ${archived.map(h => {
        const cat = HABIT_CATS[h.category] || HABIT_CATS.other;
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
            <div style="opacity:.6">
              <div style="font-size:.85rem;font-weight:600">${cat.emoji} ${escapeHtml(h.name)}</div>
            </div>
            <div style="display:flex;gap:6px">
              <button class="action-btn outline" style="font-size:.7rem;padding:4px 8px;color:var(--success)" onclick="restoreHabit('${h.id}')">Restore</button>
              <button class="action-btn outline" style="font-size:.7rem;padding:4px 8px;color:var(--danger)" onclick="deleteHabit('${h.id}')">Delete</button>
            </div>
          </div>
        `;
      }).join('')}
    ` : ''}
  `);
}

function openAddHabit() {
  const catOptions = Object.entries(HABIT_CATS).map(([k, v]) =>
    `<option value="${k}">${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">New Habit</div>
    <div class="form-group">
      <label class="form-label">Name</label>
      <input type="text" class="form-input" id="habitName" placeholder="e.g., Drink water">
    </div>
    <div class="form-group">
      <label class="form-label">Type</label>
      <select class="form-input" id="habitType" onchange="onHabitTypeChange()">
        <option value="boolean">Yes / No</option>
        <option value="numeric">Numeric</option>
        <option value="duration">Duration (minutes)</option>
      </select>
    </div>
    <div class="form-group" id="habitTargetGroup" style="display:none">
      <label class="form-label">Target</label>
      <div style="display:flex;gap:8px">
        <input type="number" class="form-input" id="habitTarget" placeholder="0" min="0" step="any" style="flex:1">
        <input type="text" class="form-input" id="habitUnit" placeholder="unit" style="flex:1">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="habitCat">${catOptions}</select>
    </div>
    <div class="form-group">
      <label class="form-label">Frequency</label>
      <select class="form-input" id="habitFreq">
        <option value="daily">Every day</option>
        <option value="weekdays">Weekdays (Mon-Fri)</option>
        <option value="weekends">Weekends</option>
        <option value="custom">Custom</option>
      </select>
    </div>
    <div class="form-group" id="habitCustomDays" style="display:none">
      <label class="form-label">Days</label>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d, i) =>
          `<button type="button" class="chip" data-day="${i}" onclick="this.classList.toggle('active')">${d}</button>`
        ).join('')}
      </div>
    </div>
    <button class="submit-btn" style="margin-top:12px" onclick="saveNewHabit()">Create Habit</button>
  `);
  document.getElementById('habitFreq').addEventListener('change', function() {
    document.getElementById('habitCustomDays').style.display = this.value === 'custom' ? '' : 'none';
  });
}

function onHabitTypeChange() {
  const type = document.getElementById('habitType').value;
  const group = document.getElementById('habitTargetGroup');
  if (group) group.style.display = type === 'boolean' ? 'none' : '';
  if (type === 'duration') {
    const unitEl = document.getElementById('habitUnit');
    if (unitEl) unitEl.value = 'min';
  }
}

function getFrequencyValue() {
  const freq = document.getElementById('habitFreq').value;
  if (freq === 'daily') return 'daily';
  if (freq === 'weekdays') return [1, 2, 3, 4, 5];
  if (freq === 'weekends') return [0, 6];
  // custom
  const days = [];
  document.querySelectorAll('#habitCustomDays .chip.active').forEach(c => {
    days.push(parseInt(c.dataset.day));
  });
  return days.length > 0 ? days : 'daily';
}

function saveNewHabit() {
  const name = document.getElementById('habitName').value.trim();
  if (!name) { showToast('Enter a habit name'); return; }
  const type = document.getElementById('habitType').value;
  const target = type === 'boolean' ? 1 : (parseFloat(document.getElementById('habitTarget').value) || 1);
  const unit = type === 'boolean' ? '' : (document.getElementById('habitUnit').value.trim() || '');
  const category = document.getElementById('habitCat').value;
  const frequency = getFrequencyValue();

  state.habits.push({
    id: generateId(),
    name,
    type,
    target,
    unit,
    frequency,
    category,
    active: true,
    createdAt: Date.now()
  });
  saveHabits();
  closeModal();
  render();
  showToast('Habit created');
}

function openEditHabit(id) {
  const h = state.habits.find(x => x.id === id);
  if (!h) return;
  const catOptions = Object.entries(HABIT_CATS).map(([k, v]) =>
    `<option value="${k}" ${h.category === k ? 'selected' : ''}>${v.emoji} ${v.label}</option>`
  ).join('');
  const isCustom = Array.isArray(h.frequency) && !(
    (h.frequency.length === 5 && h.frequency.join() === '1,2,3,4,5') ||
    (h.frequency.length === 2 && h.frequency.join() === '0,6')
  );
  let freqVal = 'daily';
  if (Array.isArray(h.frequency)) {
    if (h.frequency.length === 5 && h.frequency.join() === '1,2,3,4,5') freqVal = 'weekdays';
    else if (h.frequency.length === 2 && h.frequency.join() === '0,6') freqVal = 'weekends';
    else freqVal = 'custom';
  }

  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Edit Habit</div>
    <div class="form-group">
      <label class="form-label">Name</label>
      <input type="text" class="form-input" id="habitName" value="${escapeHtml(h.name)}">
    </div>
    <div class="form-group">
      <label class="form-label">Type</label>
      <select class="form-input" id="habitType" onchange="onHabitTypeChange()">
        <option value="boolean" ${h.type === 'boolean' ? 'selected' : ''}>Yes / No</option>
        <option value="numeric" ${h.type === 'numeric' ? 'selected' : ''}>Numeric</option>
        <option value="duration" ${h.type === 'duration' ? 'selected' : ''}>Duration (minutes)</option>
      </select>
    </div>
    <div class="form-group" id="habitTargetGroup" style="${h.type === 'boolean' ? 'display:none' : ''}">
      <label class="form-label">Target</label>
      <div style="display:flex;gap:8px">
        <input type="number" class="form-input" id="habitTarget" value="${h.target}" min="0" step="any" style="flex:1">
        <input type="text" class="form-input" id="habitUnit" value="${escapeHtml(h.unit || '')}" placeholder="unit" style="flex:1">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="habitCat">${catOptions}</select>
    </div>
    <div class="form-group">
      <label class="form-label">Frequency</label>
      <select class="form-input" id="habitFreq" onchange="document.getElementById('habitCustomDays').style.display=this.value==='custom'?'':'none'">
        <option value="daily" ${freqVal === 'daily' ? 'selected' : ''}>Every day</option>
        <option value="weekdays" ${freqVal === 'weekdays' ? 'selected' : ''}>Weekdays (Mon-Fri)</option>
        <option value="weekends" ${freqVal === 'weekends' ? 'selected' : ''}>Weekends</option>
        <option value="custom" ${freqVal === 'custom' ? 'selected' : ''}>Custom</option>
      </select>
    </div>
    <div class="form-group" id="habitCustomDays" style="${freqVal === 'custom' ? '' : 'display:none'}">
      <label class="form-label">Days</label>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d, i) =>
          `<button type="button" class="chip ${Array.isArray(h.frequency) && h.frequency.includes(i) ? 'active' : ''}" data-day="${i}" onclick="this.classList.toggle('active')">${d}</button>`
        ).join('')}
      </div>
    </div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="submit-btn" style="flex:1" onclick="saveHabitEdit('${id}')">Save</button>
      <button class="submit-btn danger" style="flex:1" onclick="deleteHabit('${id}')">Delete</button>
    </div>
  `);
}

function saveHabitEdit(id) {
  const h = state.habits.find(x => x.id === id);
  if (!h) return;
  h.name = document.getElementById('habitName').value.trim() || h.name;
  h.type = document.getElementById('habitType').value;
  h.target = h.type === 'boolean' ? 1 : (parseFloat(document.getElementById('habitTarget').value) || 1);
  h.unit = h.type === 'boolean' ? '' : (document.getElementById('habitUnit').value.trim() || '');
  h.category = document.getElementById('habitCat').value;
  h.frequency = getFrequencyValue();
  saveHabits();
  closeModal();
  render();
  showToast('Habit updated');
}

function archiveHabit(id) {
  const h = state.habits.find(x => x.id === id);
  if (h) { h.active = false; saveHabits(); }
  closeModal();
  render();
  showToast('Habit archived');
}

function restoreHabit(id) {
  const h = state.habits.find(x => x.id === id);
  if (h) { h.active = true; saveHabits(); }
  closeModal();
  render();
  showToast('Habit restored');
}

function deleteHabit(id) {
  state.habits = state.habits.filter(h => h.id !== id);
  saveHabits();
  closeModal();
  render();
  showToast('Habit deleted');
}

// ============================================
// 3. GOALS PAGE
// ============================================

let _goalFilter = 'all';

function renderGoalsPage(el) {
  const filters = ['all', 'active', 'completed'];
  let goals = state.goals;
  if (_goalFilter === 'active') goals = goals.filter(g => g.status === 'active');
  else if (_goalFilter === 'completed') goals = goals.filter(g => g.status === 'completed');

  el.innerHTML = `
    <div class="stagger">
      <button class="submit-btn animate-in" onclick="openAddGoal()">+ New Goal</button>
      <div class="filter-chips animate-in">
        ${filters.map(f => `<button class="chip ${_goalFilter === f ? 'active' : ''}" onclick="setGoalFilter('${f}')">${f.charAt(0).toUpperCase() + f.slice(1)}</button>`).join('')}
      </div>
      <div class="animate-in">
        ${goals.length === 0 ? `
          <div class="empty-state">
            <div class="icon">&#127919;</div>
            <div class="title">No goals yet</div>
            <div class="desc">Set your first goal to start tracking progress</div>
          </div>
        ` : goals.map(g => {
          const pct = g.targetValue > 0 ? Math.min(100, Math.round((g.currentValue / g.targetValue) * 100)) : 0;
          const cat = GOAL_CATS[g.category] || GOAL_CATS.other;
          return `
            <div class="goal-card card" onclick="openGoalDetail('${g.id}')" style="${g.status === 'completed' ? 'opacity:.7' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px">
                <div style="font-size:.95rem;font-weight:700;flex:1">${escapeHtml(g.title)}</div>
                <span class="chip" style="background:${cat.color}18;color:${cat.color};font-size:.65rem;white-space:nowrap;margin-left:8px">${cat.emoji} ${cat.label}</span>
              </div>
              ${g.description ? `<p style="font-size:.8rem;color:var(--text-secondary);margin-bottom:8px">${escapeHtml(truncateText(g.description, 80))}</p>` : ''}
              <div class="goal-progress">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                  <span style="font-size:.75rem;color:var(--text-secondary)">${g.currentValue}${g.unit ? ' ' + g.unit : ''} / ${g.targetValue}${g.unit ? ' ' + g.unit : ''}</span>
                  <span style="font-size:.8rem;font-weight:700;color:${pct >= 100 ? 'var(--success)' : 'var(--primary)'}">${pct}%</span>
                </div>
                <div class="budget-bar" style="height:8px;border-radius:4px">
                  <div class="budget-fill" style="width:${pct}%;background:${pct >= 100 ? 'var(--success)' : cat.color};border-radius:4px;transition:width .3s"></div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function setGoalFilter(f) {
  _goalFilter = f;
  render();
}

function openAddGoal() {
  const catOptions = Object.entries(GOAL_CATS).map(([k, v]) =>
    `<option value="${k}">${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">New Goal</div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="goalTitle" placeholder="e.g., Run a marathon">
    </div>
    <div class="form-group">
      <label class="form-label">Description (optional)</label>
      <textarea class="form-input" id="goalDesc" rows="2" placeholder="Why is this important?"></textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="goalCat">${catOptions}</select>
    </div>
    <div class="form-group">
      <label class="form-label">Target</label>
      <div style="display:flex;gap:8px">
        <input type="number" class="form-input" id="goalTarget" placeholder="100" min="0" step="any" style="flex:1">
        <input type="text" class="form-input" id="goalUnit" placeholder="unit (km, pages...)" style="flex:1">
      </div>
    </div>
    <button class="submit-btn" style="margin-top:12px" onclick="saveNewGoal()">Create Goal</button>
  `);
}

function saveNewGoal() {
  const title = document.getElementById('goalTitle').value.trim();
  if (!title) { showToast('Enter a goal title'); return; }
  state.goals.push({
    id: generateId(),
    title,
    description: document.getElementById('goalDesc').value.trim(),
    category: document.getElementById('goalCat').value,
    targetValue: parseFloat(document.getElementById('goalTarget').value) || 100,
    currentValue: 0,
    unit: document.getElementById('goalUnit').value.trim(),
    status: 'active',
    createdAt: Date.now()
  });
  saveGoals();
  closeModal();
  render();
  showToast('Goal created');
}

function openGoalDetail(id) {
  const g = state.goals.find(x => x.id === id);
  if (!g) return;
  const pct = g.targetValue > 0 ? Math.min(100, Math.round((g.currentValue / g.targetValue) * 100)) : 0;
  const cat = GOAL_CATS[g.category] || GOAL_CATS.other;
  const catOptions = Object.entries(GOAL_CATS).map(([k, v]) =>
    `<option value="${k}" ${g.category === k ? 'selected' : ''}>${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">${escapeHtml(g.title)}</div>
    ${g.description ? `<p style="font-size:.85rem;color:var(--text-secondary);margin-bottom:12px">${escapeHtml(g.description)}</p>` : ''}
    <div class="goal-progress" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <span style="font-size:.8rem;color:var(--text-secondary)">${g.currentValue}${g.unit ? ' ' + g.unit : ''} / ${g.targetValue}${g.unit ? ' ' + g.unit : ''}</span>
        <span style="font-size:.9rem;font-weight:700;color:${pct >= 100 ? 'var(--success)' : 'var(--primary)'}">${pct}%</span>
      </div>
      <div class="budget-bar" style="height:10px;border-radius:5px">
        <div class="budget-fill" style="width:${pct}%;background:${pct >= 100 ? 'var(--success)' : cat.color};border-radius:5px;transition:width .3s"></div>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Update Progress</label>
      <input type="number" class="form-input" id="goalProgress" value="${g.currentValue}" min="0" step="any">
    </div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="goalEditTitle" value="${escapeHtml(g.title)}">
    </div>
    <div class="form-group">
      <label class="form-label">Description</label>
      <textarea class="form-input" id="goalEditDesc" rows="2">${escapeHtml(g.description)}</textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="goalEditCat">${catOptions}</select>
    </div>
    <div class="form-group">
      <label class="form-label">Target</label>
      <div style="display:flex;gap:8px">
        <input type="number" class="form-input" id="goalEditTarget" value="${g.targetValue}" min="0" step="any" style="flex:1">
        <input type="text" class="form-input" id="goalEditUnit" value="${escapeHtml(g.unit || '')}" placeholder="unit" style="flex:1">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Status</label>
      <select class="form-input" id="goalEditStatus">
        <option value="active" ${g.status === 'active' ? 'selected' : ''}>Active</option>
        <option value="completed" ${g.status === 'completed' ? 'selected' : ''}>Completed</option>
      </select>
    </div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="submit-btn" style="flex:1" onclick="saveGoalEdit('${id}')">Save</button>
      <button class="submit-btn danger" style="flex:1" onclick="deleteGoal('${id}')">Delete</button>
    </div>
  `);
}

function saveGoalEdit(id) {
  const g = state.goals.find(x => x.id === id);
  if (!g) return;
  g.currentValue = parseFloat(document.getElementById('goalProgress').value) || 0;
  g.title = document.getElementById('goalEditTitle').value.trim() || g.title;
  g.description = document.getElementById('goalEditDesc').value.trim();
  g.category = document.getElementById('goalEditCat').value;
  g.targetValue = parseFloat(document.getElementById('goalEditTarget').value) || g.targetValue;
  g.unit = document.getElementById('goalEditUnit').value.trim();
  g.status = document.getElementById('goalEditStatus').value;
  saveGoals();
  closeModal();
  render();
  showToast('Goal updated');
}

function deleteGoal(id) {
  state.goals = state.goals.filter(g => g.id !== id);
  saveGoals();
  closeModal();
  render();
  showToast('Goal deleted');
}

// ============================================
// 4. NOTES PAGE
// ============================================

let _noteSearch = '';
let _noteCatFilter = 'all';

function renderNotesPage(el) {
  const cats = ['all', ...Object.keys(NOTE_CATS)];
  let notes = state.notes.slice();
  if (_noteCatFilter !== 'all') notes = notes.filter(n => n.category === _noteCatFilter);
  if (_noteSearch) {
    const q = _noteSearch.toLowerCase();
    notes = notes.filter(n =>
      (n.title || '').toLowerCase().includes(q) ||
      (n.content || '').toLowerCase().includes(q)
    );
  }
  // Pinned first, then by date
  notes.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt);

  el.innerHTML = `
    <div class="stagger">
      <button class="submit-btn animate-in" onclick="openAddNote()">+ New Note</button>
      <div class="search-bar animate-in">
        <input type="text" class="search-input" id="noteSearchInput" placeholder="Search notes..." value="${escapeHtml(_noteSearch)}" oninput="noteSearchChanged(this.value)">
      </div>
      <div class="filter-chips animate-in">
        ${cats.map(c => {
          const info = c === 'all' ? { emoji: '', label: 'All' } : NOTE_CATS[c];
          return `<button class="chip ${_noteCatFilter === c ? 'active' : ''}" onclick="setNoteCatFilter('${c}')">${c === 'all' ? 'All' : info.emoji + ' ' + info.label}</button>`;
        }).join('')}
      </div>
      <div class="animate-in">
        ${notes.length === 0 ? `
          <div class="empty-state">
            <div class="icon">&#128221;</div>
            <div class="title">${_noteSearch ? 'No notes found' : 'No notes yet'}</div>
            <div class="desc">${_noteSearch ? 'Try a different search' : 'Create your first note'}</div>
          </div>
        ` : notes.map(n => {
          const cat = NOTE_CATS[n.category] || NOTE_CATS.other;
          return `
            <div class="note-card card ${n.pinned ? 'pinned' : ''}" onclick="openNoteDetail('${n.id}')">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div style="flex:1;min-width:0">
                  <div style="font-size:.9rem;font-weight:700;margin-bottom:4px;display:flex;align-items:center;gap:4px">
                    ${n.pinned ? '<span class="note-pin" style="color:var(--warning);font-size:.75rem">&#128204;</span>' : ''}
                    ${escapeHtml(n.title || 'Untitled')}
                  </div>
                  <div class="note-content-preview" style="font-size:.8rem;color:var(--text-secondary);margin-bottom:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(truncateText(n.content, 100))}</div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <span class="chip" style="background:${cat.color}18;color:${cat.color};font-size:.65rem">${cat.emoji} ${cat.label}</span>
                    <span style="font-size:.7rem;color:var(--text-muted)">${formatDate(new Date(n.updatedAt).toISOString().split('T')[0])}</span>
                  </div>
                </div>
                <button class="action-btn outline" style="font-size:.75rem;padding:4px 8px;margin-left:8px;flex-shrink:0" onclick="event.stopPropagation();toggleNotePin('${n.id}')">${n.pinned ? 'Unpin' : 'Pin'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function noteSearchChanged(val) {
  _noteSearch = val;
  render();
}

function setNoteCatFilter(cat) {
  _noteCatFilter = cat;
  render();
}

function toggleNotePin(id) {
  const n = state.notes.find(x => x.id === id);
  if (n) {
    n.pinned = !n.pinned;
    n.updatedAt = Date.now();
    saveNotes();
    render();
  }
}

function openAddNote() {
  const catOptions = Object.entries(NOTE_CATS).map(([k, v]) =>
    `<option value="${k}">${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">New Note</div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="noteTitle" placeholder="Note title">
    </div>
    <div class="form-group">
      <label class="form-label">Content</label>
      <textarea class="form-input" id="noteContent" rows="6" placeholder="Write your note..."></textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="noteCat">${catOptions}</select>
    </div>
    <button class="submit-btn" style="margin-top:12px" onclick="saveNewNote()">Save Note</button>
  `);
}

function saveNewNote() {
  const title = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteContent').value.trim();
  if (!title && !content) { showToast('Enter a title or content'); return; }
  state.notes.push({
    id: generateId(),
    title: title || 'Untitled',
    content,
    category: document.getElementById('noteCat').value,
    pinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  saveNotes();
  closeModal();
  render();
  showToast('Note saved');
}

function openNoteDetail(id) {
  const n = state.notes.find(x => x.id === id);
  if (!n) return;
  const catOptions = Object.entries(NOTE_CATS).map(([k, v]) =>
    `<option value="${k}" ${n.category === k ? 'selected' : ''}>${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Edit Note</div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="noteEditTitle" value="${escapeHtml(n.title)}">
    </div>
    <div class="form-group">
      <label class="form-label">Content</label>
      <textarea class="form-input" id="noteEditContent" rows="8">${escapeHtml(n.content)}</textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="noteEditCat">${catOptions}</select>
    </div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="submit-btn" style="flex:1" onclick="saveNoteEdit('${id}')">Save</button>
      <button class="submit-btn danger" style="flex:1" onclick="deleteNote('${id}')">Delete</button>
    </div>
  `);
}

function saveNoteEdit(id) {
  const n = state.notes.find(x => x.id === id);
  if (!n) return;
  n.title = document.getElementById('noteEditTitle').value.trim() || 'Untitled';
  n.content = document.getElementById('noteEditContent').value.trim();
  n.category = document.getElementById('noteEditCat').value;
  n.updatedAt = Date.now();
  saveNotes();
  closeModal();
  render();
  showToast('Note updated');
}

function deleteNote(id) {
  state.notes = state.notes.filter(n => n.id !== id);
  saveNotes();
  closeModal();
  render();
  showToast('Note deleted');
}

// ============================================
// 5. JOURNAL PAGE
// ============================================

let _journalMonth = new Date().getMonth();
let _journalYear = new Date().getFullYear();

function renderJournalPage(el) {
  const today = getToday();
  const hasEntryToday = state.journalEntries.some(j => j.date === today);

  // Calendar data
  const firstDay = new Date(_journalYear, _journalMonth, 1).getDay();
  const daysInMonth = new Date(_journalYear, _journalMonth + 1, 0).getDate();
  const monthLabel = new Date(_journalYear, _journalMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Dates with entries in this month
  const entryDates = new Set();
  state.journalEntries.forEach(j => {
    const d = new Date(j.date + 'T00:00:00');
    if (d.getMonth() === _journalMonth && d.getFullYear() === _journalYear) {
      entryDates.add(j.date);
    }
  });

  // Entries for this month, sorted newest first
  const monthEntries = state.journalEntries
    .filter(j => {
      const d = new Date(j.date + 'T00:00:00');
      return d.getMonth() === _journalMonth && d.getFullYear() === _journalYear;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  // Build calendar grid
  let calendarCells = '';
  // Day of week headers
  const dayHeaders = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  calendarCells += dayHeaders.map(d =>
    `<div style="text-align:center;font-size:.65rem;font-weight:600;color:var(--text-muted);padding:4px 0">${d}</div>`
  ).join('');
  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    calendarCells += '<div></div>';
  }
  // Day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = `${_journalYear}-${String(_journalMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const hasEntry = entryDates.has(ds);
    const isToday = ds === today;
    calendarCells += `
      <div style="text-align:center;padding:4px 0;cursor:${hasEntry ? 'pointer' : 'default'}"
        ${hasEntry ? `onclick="openJournalEntry('${ds}')"` : ''}>
        <div style="font-size:.75rem;font-weight:${isToday ? '800' : '500'};color:${isToday ? 'var(--primary)' : 'var(--text)'};${isToday ? 'text-decoration:underline' : ''}">${d}</div>
        ${hasEntry ? '<div style="width:5px;height:5px;background:var(--primary);border-radius:50%;margin:2px auto 0"></div>' : ''}
      </div>
    `;
  }

  el.innerHTML = `
    <div class="stagger">
      <button class="submit-btn animate-in" onclick="${hasEntryToday ? `openJournalEntry('${today}')` : 'openAddJournal()'}">${hasEntryToday ? 'View Today\'s Entry' : '+ Write Today\'s Entry'}</button>

      <div class="card animate-in">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <button class="action-btn outline" style="font-size:.85rem;padding:4px 10px" onclick="changeJournalMonth(-1)">&lsaquo;</button>
          <span style="font-size:.9rem;font-weight:700">${monthLabel}</span>
          <button class="action-btn outline" style="font-size:.85rem;padding:4px 10px" onclick="changeJournalMonth(1)">&rsaquo;</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">
          ${calendarCells}
        </div>
      </div>

      <div class="animate-in">
        ${monthEntries.length === 0 ? `
          <div class="empty-state">
            <div class="icon">&#128214;</div>
            <div class="title">No entries this month</div>
            <div class="desc">Start journaling to see your entries here</div>
          </div>
        ` : monthEntries.map(j => {
          const mood = MOODS.find(m => m.emoji === j.mood) || MOODS[2];
          return `
            <div class="journal-entry card" onclick="openJournalEntryById('${j.id}')">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div style="flex:1;min-width:0">
                  <div style="font-size:.75rem;color:var(--text-muted);margin-bottom:2px">${formatDateFull(j.date)}</div>
                  <div style="font-size:.9rem;font-weight:700;margin-bottom:4px">${escapeHtml(j.title || 'Journal Entry')}</div>
                  <div style="font-size:.8rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(truncateText(j.content, 100))}</div>
                </div>
                <div class="mood-selector" style="font-size:1.3rem;flex-shrink:0;margin-left:8px" title="${mood.label}">${j.mood}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function changeJournalMonth(delta) {
  _journalMonth += delta;
  if (_journalMonth > 11) { _journalMonth = 0; _journalYear++; }
  if (_journalMonth < 0) { _journalMonth = 11; _journalYear--; }
  render();
}

function openJournalEntry(dateStr) {
  const entry = state.journalEntries.find(j => j.date === dateStr);
  if (entry) openJournalEntryById(entry.id);
}

function openAddJournal() {
  const today = getToday();
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Journal Entry</div>
    <p style="font-size:.8rem;color:var(--text-secondary);margin-bottom:12px">${formatDateFull(today)}</p>
    <div class="form-group">
      <label class="form-label">How are you feeling?</label>
      <div class="mood-selector" style="display:flex;gap:8px;justify-content:center">
        ${MOODS.map((m, i) =>
          `<button type="button" class="mood-option ${i === 0 ? 'active' : ''}" data-mood="${m.emoji}" onclick="selectMood(this)" style="font-size:1.5rem;padding:8px;border-radius:12px;border:2px solid transparent;background:none;cursor:pointer">${m.emoji}</button>`
        ).join('')}
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Title (optional)</label>
      <input type="text" class="form-input" id="journalTitle" placeholder="Give this day a title...">
    </div>
    <div class="form-group">
      <label class="form-label">How was your day?</label>
      <textarea class="form-input" id="journalContent" rows="6" placeholder="Write about your day, thoughts, feelings..."></textarea>
    </div>
    <button class="submit-btn" style="margin-top:12px" onclick="saveNewJournal()">Save Entry</button>
  `);
}

function selectMood(btn) {
  btn.parentElement.querySelectorAll('.mood-option').forEach(b => {
    b.classList.remove('active');
    b.style.borderColor = 'transparent';
  });
  btn.classList.add('active');
  const mood = MOODS.find(m => m.emoji === btn.dataset.mood);
  btn.style.borderColor = mood ? mood.color : 'var(--primary)';
}

function saveNewJournal() {
  const content = document.getElementById('journalContent').value.trim();
  if (!content) { showToast('Write something first'); return; }
  const today = getToday();
  const moodBtn = document.querySelector('.mood-option.active');
  const mood = moodBtn ? moodBtn.dataset.mood : MOODS[2].emoji;
  const title = document.getElementById('journalTitle').value.trim();

  // Check if entry for today already exists
  const existing = state.journalEntries.find(j => j.date === today);
  if (existing) {
    existing.title = title;
    existing.content = content;
    existing.mood = mood;
    existing.updatedAt = Date.now();
  } else {
    state.journalEntries.push({
      id: generateId(),
      date: today,
      title,
      content,
      mood,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
  }
  saveJournal();
  closeModal();
  render();
  showToast('Journal saved');
}

function openJournalEntryById(id) {
  const j = state.journalEntries.find(x => x.id === id);
  if (!j) return;
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">${escapeHtml(j.title || 'Journal Entry')}</div>
    <p style="font-size:.8rem;color:var(--text-secondary);margin-bottom:12px">${formatDateFull(j.date)}</p>
    <div class="form-group">
      <label class="form-label">Mood</label>
      <div class="mood-selector" style="display:flex;gap:8px;justify-content:center">
        ${MOODS.map(m =>
          `<button type="button" class="mood-option ${j.mood === m.emoji ? 'active' : ''}" data-mood="${m.emoji}" onclick="selectMood(this)" style="font-size:1.5rem;padding:8px;border-radius:12px;border:2px solid ${j.mood === m.emoji ? m.color : 'transparent'};background:none;cursor:pointer">${m.emoji}</button>`
        ).join('')}
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="journalEditTitle" value="${escapeHtml(j.title || '')}">
    </div>
    <div class="form-group">
      <label class="form-label">Content</label>
      <textarea class="form-input" id="journalEditContent" rows="8">${escapeHtml(j.content)}</textarea>
    </div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="submit-btn" style="flex:1" onclick="saveJournalEdit('${id}')">Save</button>
      <button class="submit-btn danger" style="flex:1" onclick="deleteJournalEntry('${id}')">Delete</button>
    </div>
  `);
}

function saveJournalEdit(id) {
  const j = state.journalEntries.find(x => x.id === id);
  if (!j) return;
  j.title = document.getElementById('journalEditTitle').value.trim();
  j.content = document.getElementById('journalEditContent').value.trim();
  const moodBtn = document.querySelector('.mood-option.active');
  if (moodBtn) j.mood = moodBtn.dataset.mood;
  j.updatedAt = Date.now();
  saveJournal();
  closeModal();
  render();
  showToast('Entry updated');
}

function deleteJournalEntry(id) {
  state.journalEntries = state.journalEntries.filter(j => j.id !== id);
  saveJournal();
  closeModal();
  render();
  showToast('Entry deleted');
}

// ============================================
// 6. WEEKLY REVIEW PAGE
// ============================================

function renderReviewPage(el) {
  const today = getToday();
  const week = getWeekRange(today);
  const weekDates = getDatesInRange(week.start, week.end);
  const existingReview = state.weeklyReviews.find(r => r.weekStart === week.start);

  // Weekly stats
  const weekTasks = state.tasks.filter(t => t.completed && t.completedAt &&
    weekDates.includes(new Date(t.completedAt).toISOString().split('T')[0])
  ).length;

  const activeHabits = state.habits.filter(h => h.active);
  let totalHabitSlots = 0;
  let completedHabitSlots = 0;
  weekDates.forEach(ds => {
    activeHabits.forEach(h => {
      if (isHabitDueOnDate(h, ds)) {
        totalHabitSlots++;
        const entry = state.habitEntries[ds] && state.habitEntries[ds][h.id];
        if (entry && isHabitComplete(h.id, entry.value)) completedHabitSlots++;
      }
    });
  });
  const habitPct = totalHabitSlots > 0 ? Math.round((completedHabitSlots / totalHabitSlots) * 100) : 0;

  const weekExpenses = state.expenses.filter(e => {
    return e.type === 'expense' && weekDates.includes(e.date);
  });
  const weekSpent = weekExpenses.reduce((s, e) => s + e.amount, 0);

  const goalsProgress = state.goals.filter(g => g.status === 'active').map(g => {
    const pct = g.targetValue > 0 ? Math.min(100, Math.round((g.currentValue / g.targetValue) * 100)) : 0;
    return { title: g.title, pct };
  });

  // Past reviews
  const pastReviews = state.weeklyReviews
    .filter(r => r.weekStart !== week.start)
    .sort((a, b) => b.weekStart.localeCompare(a.weekStart));

  el.innerHTML = `
    <div class="stagger">
      <div class="card animate-in">
        <div style="font-size:.8rem;color:var(--text-secondary);margin-bottom:8px">Week of ${formatDate(week.start)} - ${formatDate(week.end)}</div>
        <div class="stat-grid">
          <div class="stat-item">
            <div class="stat-value">${weekTasks}</div>
            <div class="stat-label">Tasks Done</div>
          </div>
          <div class="stat-item">
            <div class="stat-value" style="color:${habitPct >= 80 ? 'var(--success)' : habitPct >= 50 ? 'var(--warning)' : 'var(--danger)'}">${habitPct}%</div>
            <div class="stat-label">Habits</div>
          </div>
          <div class="stat-item">
            <div class="stat-value" style="color:var(--danger)">${formatMoney(weekSpent)}</div>
            <div class="stat-label">Spent</div>
          </div>
        </div>
        ${goalsProgress.length > 0 ? `
          <div style="margin-top:12px">
            <div style="font-size:.75rem;font-weight:600;color:var(--text-muted);margin-bottom:8px">ACTIVE GOALS</div>
            ${goalsProgress.map(g => `
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                <span style="font-size:.75rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(g.title)}</span>
                <span style="font-size:.7rem;font-weight:700;color:var(--primary);white-space:nowrap">${g.pct}%</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="card animate-in">
        <div class="card-title">Weekly Reflection</div>
        <div class="review-prompt" style="margin-bottom:12px">
          <label class="form-label">What went well this week?</label>
          <textarea class="review-textarea form-input" id="reviewWentWell" rows="3" placeholder="Wins, accomplishments, positive moments...">${escapeHtml(existingReview ? existingReview.wentWell : '')}</textarea>
        </div>
        <div class="review-prompt" style="margin-bottom:12px">
          <label class="form-label">What didn't go well?</label>
          <textarea class="review-textarea form-input" id="reviewDidNotGoWell" rows="3" placeholder="Challenges, setbacks, things to improve...">${escapeHtml(existingReview ? existingReview.didNotGoWell : '')}</textarea>
        </div>
        <div class="review-prompt" style="margin-bottom:12px">
          <label class="form-label">What can you improve?</label>
          <textarea class="review-textarea form-input" id="reviewImprovements" rows="3" placeholder="Specific actions and changes...">${escapeHtml(existingReview ? existingReview.improvements : '')}</textarea>
        </div>
        <div class="review-prompt" style="margin-bottom:12px">
          <label class="form-label">Next week focus</label>
          <textarea class="review-textarea form-input" id="reviewNextWeek" rows="3" placeholder="Top priorities for next week...">${escapeHtml(existingReview ? existingReview.nextWeekFocus : '')}</textarea>
        </div>
        <button class="submit-btn" onclick="saveWeeklyReview('${week.start}','${week.end}')">${existingReview ? 'Update Review' : 'Save Review'}</button>
      </div>

      ${pastReviews.length > 0 ? `
        <div class="animate-in">
          <div style="font-size:.85rem;font-weight:700;margin-bottom:10px">Past Reviews</div>
          ${pastReviews.map(r => `
            <div class="card" style="cursor:pointer" onclick="openPastReview('${r.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <div>
                  <div style="font-size:.85rem;font-weight:600">${formatDate(r.weekStart)} - ${formatDate(r.weekEnd)}</div>
                  <div style="font-size:.75rem;color:var(--text-muted)">${r.wentWell ? truncateText(r.wentWell, 50) : 'No notes'}</div>
                </div>
                <span style="color:var(--text-muted);font-size:.9rem">&rsaquo;</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function saveWeeklyReview(weekStart, weekEnd) {
  const wentWell = document.getElementById('reviewWentWell').value.trim();
  const didNotGoWell = document.getElementById('reviewDidNotGoWell').value.trim();
  const improvements = document.getElementById('reviewImprovements').value.trim();
  const nextWeekFocus = document.getElementById('reviewNextWeek').value.trim();

  if (!wentWell && !didNotGoWell && !improvements && !nextWeekFocus) {
    showToast('Write at least one reflection');
    return;
  }

  const existing = state.weeklyReviews.find(r => r.weekStart === weekStart);
  if (existing) {
    existing.wentWell = wentWell;
    existing.didNotGoWell = didNotGoWell;
    existing.improvements = improvements;
    existing.nextWeekFocus = nextWeekFocus;
  } else {
    state.weeklyReviews.push({
      id: generateId(),
      weekStart,
      weekEnd,
      wentWell,
      didNotGoWell,
      improvements,
      nextWeekFocus,
      createdAt: Date.now()
    });
  }
  saveReviews();
  render();
  showToast('Review saved');
}

function openPastReview(id) {
  const r = state.weeklyReviews.find(x => x.id === id);
  if (!r) return;
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">${formatDate(r.weekStart)} - ${formatDate(r.weekEnd)}</div>
    ${r.wentWell ? `
      <div style="margin-bottom:14px">
        <div style="font-size:.75rem;font-weight:600;color:var(--success);margin-bottom:4px">What went well</div>
        <p style="font-size:.85rem;color:var(--text-secondary);white-space:pre-wrap">${escapeHtml(r.wentWell)}</p>
      </div>
    ` : ''}
    ${r.didNotGoWell ? `
      <div style="margin-bottom:14px">
        <div style="font-size:.75rem;font-weight:600;color:var(--danger);margin-bottom:4px">What didn't go well</div>
        <p style="font-size:.85rem;color:var(--text-secondary);white-space:pre-wrap">${escapeHtml(r.didNotGoWell)}</p>
      </div>
    ` : ''}
    ${r.improvements ? `
      <div style="margin-bottom:14px">
        <div style="font-size:.75rem;font-weight:600;color:var(--warning);margin-bottom:4px">Improvements</div>
        <p style="font-size:.85rem;color:var(--text-secondary);white-space:pre-wrap">${escapeHtml(r.improvements)}</p>
      </div>
    ` : ''}
    ${r.nextWeekFocus ? `
      <div style="margin-bottom:14px">
        <div style="font-size:.75rem;font-weight:600;color:var(--primary);margin-bottom:4px">Next week focus</div>
        <p style="font-size:.85rem;color:var(--text-secondary);white-space:pre-wrap">${escapeHtml(r.nextWeekFocus)}</p>
      </div>
    ` : ''}
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="submit-btn" style="flex:1;background:var(--bg-input);color:var(--text)" onclick="closeModal()">Close</button>
      <button class="submit-btn danger" style="flex:1" onclick="deleteReview('${id}')">Delete</button>
    </div>
  `);
}

function deleteReview(id) {
  state.weeklyReviews = state.weeklyReviews.filter(r => r.id !== id);
  saveReviews();
  closeModal();
  render();
  showToast('Review deleted');
}

// ============================================
// 7. QUICK ADD FUNCTIONS
// ============================================

function quickAddTask() {
  const catOptions = Object.entries(TASK_CATS).map(([k, v]) =>
    `<option value="${k}">${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Quick Add Task</div>
    <div class="form-group">
      <label class="form-label">Task</label>
      <input type="text" class="form-input" id="quickTaskTitle" placeholder="What do you need to do?">
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="quickTaskCat">${catOptions}</select>
    </div>
    <div class="form-group">
      <label class="form-label">Due Date (optional)</label>
      <input type="date" class="form-input" id="quickTaskDue">
    </div>
    <button class="submit-btn" style="margin-top:12px" onclick="saveQuickTask()">Add Task</button>
  `);
}

function saveQuickTask() {
  const title = document.getElementById('quickTaskTitle').value.trim();
  if (!title) { showToast('Enter a task'); return; }
  state.tasks.push({
    id: generateId(),
    title,
    completed: false,
    dueDate: document.getElementById('quickTaskDue').value || '',
    category: document.getElementById('quickTaskCat').value,
    createdAt: Date.now(),
    completedAt: null
  });
  saveTasks();
  closeModal();
  render();
  showToast('Task added');
}

function quickAddNote() {
  const catOptions = Object.entries(NOTE_CATS).map(([k, v]) =>
    `<option value="${k}">${v.emoji} ${v.label}</option>`
  ).join('');
  openModal(`
    <div class="modal-handle"></div>
    <div class="modal-title">Quick Add Note</div>
    <div class="form-group">
      <label class="form-label">Title</label>
      <input type="text" class="form-input" id="quickNoteTitle" placeholder="Note title">
    </div>
    <div class="form-group">
      <label class="form-label">Content</label>
      <textarea class="form-input" id="quickNoteContent" rows="4" placeholder="Write your note..."></textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-input" id="quickNoteCat">${catOptions}</select>
    </div>
    <button class="submit-btn" style="margin-top:12px" onclick="saveQuickNote()">Save Note</button>
  `);
}

function saveQuickNote() {
  const title = document.getElementById('quickNoteTitle').value.trim();
  const content = document.getElementById('quickNoteContent').value.trim();
  if (!title && !content) { showToast('Enter a title or content'); return; }
  state.notes.push({
    id: generateId(),
    title: title || 'Untitled',
    content,
    category: document.getElementById('quickNoteCat').value,
    pinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  saveNotes();
  closeModal();
  render();
  showToast('Note saved');
}

function quickAddJournal() {
  openAddJournal();
}

// ===== APP INIT =====
// All modules now loaded — safe to render
render();
