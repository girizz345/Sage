// ── Storage prefixes ──────────────────────────────────────
const STORAGE_PREFIX  = 'tasks:';
const INCOME_PREFIX   = 'income:';
const EXPENSE_PREFIX  = 'expense:';
const BILL_PREFIX     = 'bill:';
const GOAL_PREFIX     = 'goal:';
const REMINDER_PREFIX = 'reminder:';

// ── Currencies ────────────────────────────────────────────
const CURRENCIES = {
  USD: { symbol: '$' },
  INR: { symbol: '₹' },
  EUR: { symbol: '€' },
  GBP: { symbol: '£' },
};

// ── Settings helpers ──────────────────────────────────────
function loadSettings() {
  try { return JSON.parse(localStorage.getItem('settings:config')) || {}; } catch { return {}; }
}
function saveSettings(cfg) {
  localStorage.setItem('settings:config', JSON.stringify(cfg));
}

// ── Task DOM refs ─────────────────────────────────────────
const taskForm         = document.getElementById('taskForm');
const resetFormBtn     = document.getElementById('resetFormBtn');
const taskList         = document.getElementById('taskList');
const taskSummary      = document.getElementById('taskSummary');
const greeting         = document.getElementById('greeting');
const urgentCountElm   = document.getElementById('urgentCount');
const dueTodayCountElm = document.getElementById('dueTodayCount');
const totalCountElm    = document.getElementById('totalCount');
const topTasksElm      = document.getElementById('topTasks');
const toggleFormBtn    = document.getElementById('toggleFormBtn');
const formBody         = document.getElementById('formBody');
const formToggleLabel  = document.getElementById('formToggleLabel');
const goalLinkRow      = document.getElementById('goalLinkRow');
const taskGoalSelect   = document.getElementById('taskGoal');

// ── Finance DOM refs ──────────────────────────────────────
const tabBtns             = document.querySelectorAll('.tab-btn');
const snapIncomeEl        = document.getElementById('snapIncome');
const snapSpentEl         = document.getElementById('snapSpent');
const snapSavedEl         = document.getElementById('snapSaved');
const snapRateEl          = document.getElementById('snapRate');
const breakdownChartEl    = document.getElementById('breakdownChart');
const finBillListEl       = document.getElementById('finBillList');
const toggleIncomeBtnEl   = document.getElementById('toggleIncomeBtn');
const incomeFormBodyEl    = document.getElementById('incomeFormBody');
const incomeFormEl        = document.getElementById('incomeForm');
const resetIncomeBtnEl    = document.getElementById('resetIncomeBtn');
const incomeListEl        = document.getElementById('incomeList');
const toggleExpenseBtnEl  = document.getElementById('toggleExpenseBtn');
const expenseFormBodyEl   = document.getElementById('expenseFormBody');
const expenseFormEl       = document.getElementById('expenseForm');
const resetExpenseBtnEl   = document.getElementById('resetExpenseBtn');
const expenseListEl       = document.getElementById('expenseList');
const toggleBillBtnEl     = document.getElementById('toggleBillBtn');
const billFormBodyEl      = document.getElementById('billFormBody');
const billFormEl          = document.getElementById('billForm');
const resetBillBtnEl      = document.getElementById('resetBillBtn');
const billListEl          = document.getElementById('billList');
const briefingSavingsRateEl = document.getElementById('briefingSavingsRate');
const briefingBillsEl     = document.getElementById('briefingBills');

// ── Calendar DOM refs ─────────────────────────────────────
const calendarGridEl   = document.getElementById('calendarGrid');
const calMonthLabelEl  = document.getElementById('calMonthLabel');
const calPrevBtnEl     = document.getElementById('calPrevBtn');
const calNextBtnEl     = document.getElementById('calNextBtn');

// ── Goals DOM refs ────────────────────────────────────────
const goalFormEl          = document.getElementById('goalForm');
const toggleGoalBtnEl     = document.getElementById('toggleGoalBtn');
const goalFormBodyEl      = document.getElementById('goalFormBody');
const resetGoalBtnEl      = document.getElementById('resetGoalBtn');
const goalListEl          = document.getElementById('goalList');
const goalSummaryEl       = document.getElementById('goalSummary');
const goalOverviewListEl  = document.getElementById('goalOverviewList');
const comingUpListEl      = document.getElementById('comingUpList');
const weeklyPlanViewEl    = document.getElementById('weeklyPlanView');
const genPlanBtnEl        = document.getElementById('genPlanBtn');
const briefingComingUpEl  = document.getElementById('briefingComingUp');
const briefingGoalWatchEl = document.getElementById('briefingGoalWatch');

// ── Reminders DOM refs ────────────────────────────────────
const reminderFormEl      = document.getElementById('reminderForm');
const toggleReminderBtnEl = document.getElementById('toggleReminderBtn');
const reminderFormBodyEl  = document.getElementById('reminderFormBody');
const resetReminderBtnEl  = document.getElementById('resetReminderBtn');
const reminderListEl      = document.getElementById('reminderList');
const reminderSummaryEl   = document.getElementById('reminderSummary');

// ── Settings DOM refs ─────────────────────────────────────
const settingsContentEl        = document.getElementById('settingsContent');
const hudMainEl                = document.querySelector('.hud-main');
const saveSettingsBtnEl        = document.getElementById('saveSettingsBtn');
const settingOpenAIKeyEl       = document.getElementById('settingOpenAIKey');
const settingAnthropicKeyEl    = document.getElementById('settingAnthropicKey');
const settingGroqKeyEl         = document.getElementById('settingGroqKey');
const settingGeminiKeyEl       = document.getElementById('settingGeminiKey');
const settingPreferredAIEl     = document.getElementById('settingPreferredAI');
const settingNameEl            = document.getElementById('settingName');
const apiStatusLabelEl         = document.getElementById('apiStatusLabel');
const currencyBtns             = document.querySelectorAll('.currency-btn');
const settingDefaultPriorityEl = document.getElementById('settingDefaultPriority');
const settingTaskSortEl        = document.getElementById('settingTaskSort');
const settingShowCompletedEl   = document.getElementById('settingShowCompleted');
const settingOverdueDaysEl     = document.getElementById('settingOverdueDays');
const settingMonthlyBudgetEl   = document.getElementById('settingMonthlyBudget');
const settingSpendingAlertEl   = document.getElementById('settingSpendingAlert');
const settingDefaultExpCatEl   = document.getElementById('settingDefaultExpCat');
const settingGoalTrackingEl    = document.getElementById('settingGoalTracking');
const settingGoalRiskEl        = document.getElementById('settingGoalRisk');
const settingWeekStartEl       = document.getElementById('settingWeekStart');
const settingGoogleClientIdEl  = document.getElementById('settingGoogleClientId');
const settingTuyaAccessIdEl    = document.getElementById('settingTuyaAccessId');
const settingTuyaSecretEl      = document.getElementById('settingTuyaSecret');
const settingTuyaEndpointEl    = document.getElementById('settingTuyaEndpoint');
const settingVoiceEl           = document.getElementById('settingVoice');
const settingSpeechRateEl      = document.getElementById('settingSpeechRate');
const settingTTSProviderEl     = document.getElementById('settingTTSProvider');
const settingTTSVoiceEl        = document.getElementById('settingTTSVoice');
const settingTTSModelEl        = document.getElementById('settingTTSModel');
const settingClapDetectEl      = document.getElementById('settingClapDetect');
const settingClapSensitivityEl = document.getElementById('settingClapSensitivity');

// ── State ─────────────────────────────────────────────────
let tasks         = [];
let editingTaskId = null;
let greetingTyped = false;
let calendarDate  = new Date();

// ── Generic helpers ───────────────────────────────────────
function typewriteText(el, text, speed = 36) {
  el.textContent = '';
  let i = 0;
  const tick = () => { el.textContent += text[i++]; if (i < text.length) setTimeout(tick, speed); };
  tick();
}

function genId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function formatCurrency(n) {
  const cfg = loadSettings();
  const cur = CURRENCIES[cfg.currency] || CURRENCIES.USD;
  const num = parseFloat(n) || 0;
  return cur.symbol + num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function sameMonth(dateStr, refDate) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.getFullYear() === refDate.getFullYear() && d.getMonth() === refDate.getMonth();
}

function todayKey(date) {
  return new Date(date).toISOString().slice(0, 10);
}

function makeDateStr(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function getTodayStr() {
  const t = new Date();
  return makeDateStr(t.getFullYear(), t.getMonth(), t.getDate());
}

// ── Task form toggle ──────────────────────────────────────
function openForm() {
  formBody.classList.add('open');
  toggleFormBtn.textContent = '−';
  populateGoalSelect();
}

function closeForm() {
  formBody.classList.remove('open');
  toggleFormBtn.textContent = '+';
  formToggleLabel.textContent = 'NEW_TASK';
}

// ── Finance form toggle helpers ───────────────────────────
function toggleFormBody(bodyEl, btnEl) {
  const isOpen = bodyEl.classList.contains('open');
  bodyEl.classList.toggle('open', !isOpen);
  btnEl.textContent = isOpen ? '+' : '−';
}

function closeFormBody(bodyEl, btnEl) {
  bodyEl.classList.remove('open');
  btnEl.textContent = '+';
}

// ── Task logic ────────────────────────────────────────────
function isOverdue(task) {
  if (!task.dueDate || task.status === 'complete') return false;
  return todayKey(task.dueDate) < todayKey(new Date());
}

function isDueToday(task) {
  if (!task.dueDate || task.status === 'complete') return false;
  return todayKey(task.dueDate) === todayKey(new Date());
}

function sortTasks(taskArray) {
  return [...taskArray].sort((a, b) => {
    if (a.status !== b.status) return a.status === 'complete' ? 1 : -1;
    const aOverdue = isOverdue(a), bOverdue = isOverdue(b);
    if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;
    const aToday = isDueToday(a), bToday = isDueToday(b);
    if (aToday !== bToday) return aToday ? -1 : 1;
    const order = { Urgent: 0, Normal: 1, Low: 2 };
    if (order[a.priority] !== order[b.priority]) return order[a.priority] - order[b.priority];
    return new Date(a.createdAt) - new Date(b.createdAt);
  });
}

function loadTasks() {
  tasks = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(STORAGE_PREFIX)) {
      try { tasks.push(JSON.parse(localStorage.getItem(key))); } catch (e) {}
    }
  }
  tasks = sortTasks(tasks);
}

function saveTask(task) {
  localStorage.setItem(`${STORAGE_PREFIX}${task.id}`, JSON.stringify(task));
}

function deleteTask(id) {
  localStorage.removeItem(`${STORAGE_PREFIX}${id}`);
  tasks = tasks.filter(t => t.id !== id);
}

function createTaskFromForm() {
  const title = taskForm.title.value.trim();
  if (!title) return null;
  return {
    id: editingTaskId || `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    description: taskForm.description.value.trim(),
    dueDate:  taskForm.dueDate.value || null,
    time:     document.getElementById('taskTime')?.value || null,
    venue:    document.getElementById('taskVenue')?.value.trim() || null,
    priority: taskForm.priority.value,
    status:   'pending',
    goalId:   taskGoalSelect ? (taskGoalSelect.value || null) : null,
    createdAt: editingTaskId
      ? tasks.find(t => t.id === editingTaskId)?.createdAt || new Date().toISOString()
      : new Date().toISOString(),
  };
}

function populateGoalSelect() {
  if (!taskGoalSelect || !goalLinkRow) return;
  const goals = loadGoals().filter(g => g.currentValue < g.targetValue);
  taskGoalSelect.innerHTML = '<option value="">— unlinked —</option>';
  goals.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = `${g.title} (${g.currentValue}/${g.targetValue} ${g.unit})`;
    taskGoalSelect.appendChild(opt);
  });
  goalLinkRow.style.display = goals.length > 0 ? '' : 'none';
}

function populateForm(task) {
  taskForm.title.value       = task.title;
  taskForm.description.value = task.description || '';
  taskForm.dueDate.value     = task.dueDate || '';
  taskForm.priority.value    = task.priority;
  const timeEl  = document.getElementById('taskTime');
  const venueEl = document.getElementById('taskVenue');
  if (timeEl)  timeEl.value  = task.time  || '';
  if (venueEl) venueEl.value = task.venue || '';
  editingTaskId = task.id;
  taskForm.querySelector('button[type=submit]').textContent = '[ UPDATE TASK ]';
  formToggleLabel.textContent = 'EDIT_TASK';
  openForm();
  if (taskGoalSelect && task.goalId) taskGoalSelect.value = task.goalId;
}

function resetForm() {
  taskForm.reset();
  editingTaskId = null;
  taskForm.querySelector('button[type=submit]').textContent = '[ SAVE TASK ]';
  if (taskGoalSelect) taskGoalSelect.value = '';
  const cfg = loadSettings();
  if (cfg.defaultPriority) taskForm.priority.value = cfg.defaultPriority;
}

function updateTaskStatus(id, status) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.status = status;
  saveTask(task);

  // Increment linked goal when task is completed
  if (status === 'complete' && task.goalId) {
    const goals = loadGoals();
    const goal  = goals.find(g => g.id === task.goalId);
    if (goal && goal.currentValue < goal.targetValue) {
      goal.currentValue = Math.min(goal.targetValue, goal.currentValue + 1);
      saveGoal(goal);
      const activeTab = document.querySelector('.tab-btn.tab-active')?.dataset.tab;
      if (activeTab === 'goals') renderGoalsView();
    }
  }
}

function renderTaskList() {
  loadTasks();
  const goals = loadGoals();
  const cfg = loadSettings();

  // Apply show-completed filter
  let displayTasks = cfg.showCompleted === 'no'
    ? tasks.filter(t => t.status !== 'complete')
    : tasks;

  // Apply sort-by setting on top of existing sort
  if (cfg.taskSort === 'dueDate') {
    displayTasks = [...displayTasks].sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });
  } else if (cfg.taskSort === 'priority') {
    const ord = { Urgent: 0, Normal: 1, Low: 2 };
    displayTasks = [...displayTasks].sort((a, b) => (ord[a.priority] || 1) - (ord[b.priority] || 1));
  }

  taskList.innerHTML = '';
  displayTasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-card ${task.status === 'complete' ? 'complete' : ''}`;
    item.draggable = true;
    item.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/taskId', task.id);
      e.dataTransfer.effectAllowed = 'move';
      setTimeout(() => { item.style.opacity = '0.45'; }, 0);
    });
    item.addEventListener('dragend', () => { item.style.opacity = ''; });

    const header = document.createElement('div');
    header.className = 'task-card-header';

    const titleRow = document.createElement('div');
    titleRow.className = 'task-card-title';

    const titleText = document.createElement('h3');
    titleText.className = 'task-title' + (task.status === 'complete' ? ' task-title--done' : '');
    titleText.textContent = task.title;
    titleText.title = task.status === 'complete' ? 'Click to mark pending' : 'Click to mark complete';
    titleText.style.cursor = 'pointer';
    titleText.addEventListener('click', () => {
      updateTaskStatus(task.id, task.status === 'complete' ? 'pending' : 'complete');
      renderTaskList();
      buildBriefing();
      renderCalendar();
    });
    titleRow.appendChild(titleText);

    const badge = document.createElement('span');
    badge.className = `badge ${task.priority.toLowerCase()}`;
    badge.textContent = task.priority;
    header.appendChild(titleRow);
    header.appendChild(badge);

    const meta = document.createElement('div');
    meta.className = 'task-meta';

    if (task.dueDate) {
      const due = document.createElement('span');
      due.className = 'due-chip';
      due.textContent = `Due ${task.dueDate}`;
      if (isOverdue(task)) due.classList.add('badge', 'overdue');
      else if (isDueToday(task)) due.classList.add('badge', 'today');
      meta.appendChild(due);
    }

    if (task.time) {
      const timeChip = document.createElement('span');
      timeChip.className = 'task-time-chip';
      // Convert 24h to 12h display
      const [h, m] = task.time.split(':').map(Number);
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12  = h % 12 || 12;
      timeChip.textContent = `${h12}:${String(m).padStart(2,'0')} ${ampm}`;
      meta.appendChild(timeChip);
    }

    if (task.venue) {
      const venueChip = document.createElement('span');
      venueChip.className = 'task-venue-chip';
      venueChip.textContent = `@ ${task.venue}`;
      meta.appendChild(venueChip);
    }

    if (task.goalId) {
      const linkedGoal = goals.find(g => g.id === task.goalId);
      if (linkedGoal) {
        const tag = document.createElement('span');
        tag.className = 'task-goal-tag';
        tag.textContent = `◎ ${linkedGoal.title}`;
        meta.appendChild(tag);
      }
    }

    const created = document.createElement('span');
    created.textContent = `Added ${new Date(task.createdAt).toLocaleDateString()}`;
    meta.appendChild(created);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => populateForm(task));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      deleteTask(task.id);
      renderTaskList();
      buildBriefing();
      renderCalendar();
      if (editingTaskId === task.id) resetForm();
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    item.appendChild(header);
    if (task.description) {
      const desc = document.createElement('p');
      desc.className = 'task-description';
      desc.textContent = task.description;
      item.appendChild(desc);
    }
    item.appendChild(meta);
    item.appendChild(actions);
    taskList.appendChild(item);
  });

  taskSummary.textContent = `${displayTasks.length} task${displayTasks.length === 1 ? '' : 's'}`;
}

// ── Briefing ──────────────────────────────────────────────
function buildBriefing() {
  const cfg  = loadSettings();
  const name = cfg.displayName || 'Sir';
  const urgentCount   = tasks.filter(t => t.priority === 'Urgent' && t.status === 'pending').length;
  const dueTodayCount = tasks.filter(t => isDueToday(t) && t.status === 'pending').length;
  const pending       = tasks.filter(t => t.status === 'pending');

  const greetingStr = `Good morning ${name} — ${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}`;
  if (!greetingTyped) { typewriteText(greeting, greetingStr); greetingTyped = true; }
  else greeting.textContent = greetingStr;

  urgentCountElm.textContent   = urgentCount;
  dueTodayCountElm.textContent = dueTodayCount;
  totalCountElm.textContent    = tasks.length;

  topTasksElm.innerHTML = '';
  if (pending.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No pending tasks.';
    topTasksElm.appendChild(li);
  } else {
    pending.slice(0, 3).forEach(task => {
      const li = document.createElement('li');
      const statusLabel = isOverdue(task) ? 'Overdue' : isDueToday(task) ? 'Today' : task.priority;

      const chips = [];
      if (task.dueDate) {
        const d = new Date(task.dueDate + 'T00:00:00');
        chips.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
      }
      if (task.time) {
        const [h, m] = task.time.split(':').map(Number);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12  = h % 12 || 12;
        chips.push(`${h12}:${String(m).padStart(2,'0')} ${ampm}`);
      }
      if (task.venue) chips.push(task.venue);

      const chipsHtml = chips.map(c => `<span class="brief-chip">${c}</span>`).join('');
      li.innerHTML = `<div class="brief-task-row"><strong>${task.title}</strong> <span class="brief-status-tag brief-status--${statusLabel.toLowerCase()}">${statusLabel}</span></div>${chipsHtml ? `<div class="brief-task-meta">${chipsHtml}</div>` : ''}`;
      topTasksElm.appendChild(li);
    });
  }

  updateBriefingFinance();
  updateBriefingGoals();
}

function renderBriefing() {
  loadTasks();
  renderTaskList();
  buildBriefing();
}

// ── Calendar ──────────────────────────────────────────────
function renderCalendar() {
  const year  = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const todayDateStr = getTodayStr();

  calMonthLabelEl.textContent = calendarDate.toLocaleDateString('en-US', {
    month: 'long', year: 'numeric'
  }).toUpperCase();

  calendarGridEl.innerHTML = '';
  ['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach(d => {
    const h = document.createElement('div');
    h.className = 'cal-day-header';
    h.textContent = d;
    calendarGridEl.appendChild(h);
  });

  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const e = document.createElement('div');
    e.className = 'cal-day cal-day--empty';
    calendarGridEl.appendChild(e);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const ds = makeDateStr(year, month, day);
    const cell = document.createElement('div');
    cell.className = 'cal-day' + (ds === todayDateStr ? ' cal-today' : '');
    cell.dataset.date = ds;

    const num = document.createElement('span');
    num.className = 'cal-day-num';
    num.textContent = day;
    cell.appendChild(num);

    // Task chips for tasks due on this date
    tasks.filter(t => t.dueDate === ds && t.status !== 'complete').forEach(task => {
      const chip = document.createElement('div');
      const mod  = task.priority === 'Urgent' ? ' cal-chip--urgent'
        : task.priority === 'Low' ? ' cal-chip--low' : '';
      chip.className = `cal-chip${mod}`;
      chip.textContent = task.title;
      chip.draggable = true;
      chip.title = task.title;
      chip.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/taskId', task.id);
        e.dataTransfer.effectAllowed = 'move';
      });
      cell.appendChild(chip);
    });

    // Reminder chips for reminders on this date
    getRemindersForCalDate(ds).forEach(rem => {
      const chip = document.createElement('div');
      chip.className = `cal-chip cal-chip--reminder rem-type--${rem.type.toLowerCase()}`;
      chip.textContent = rem.title;
      chip.title = `${rem.title} [${rem.type}]`;
      cell.appendChild(chip);
    });

    // Drop zone
    cell.addEventListener('dragover', e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      cell.classList.add('cal-drag-over');
    });
    cell.addEventListener('dragleave', e => {
      if (!cell.contains(e.relatedTarget)) cell.classList.remove('cal-drag-over');
    });
    cell.addEventListener('drop', e => {
      e.preventDefault();
      cell.classList.remove('cal-drag-over');
      const taskId = e.dataTransfer.getData('text/taskId');
      if (!taskId) return;
      const task = tasks.find(t => t.id === taskId);
      if (!task) return;
      task.dueDate = ds;
      saveTask(task);
      loadTasks();
      renderCalendar();
      renderTaskList();
      buildBriefing();
    });

    calendarGridEl.appendChild(cell);
  }
}

// ── Finance data layer ────────────────────────────────────
function loadIncome() {
  const result = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(INCOME_PREFIX)) {
      try { result.push(JSON.parse(localStorage.getItem(key))); } catch (e) {}
    }
  }
  return result.sort((a, b) => new Date(b.date) - new Date(a.date));
}
function saveIncome(entry) { localStorage.setItem(`${INCOME_PREFIX}${entry.id}`, JSON.stringify(entry)); }
function deleteIncome(id)  { localStorage.removeItem(`${INCOME_PREFIX}${id}`); }

function loadExpenses() {
  const result = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(EXPENSE_PREFIX)) {
      try { result.push(JSON.parse(localStorage.getItem(key))); } catch (e) {}
    }
  }
  return result.sort((a, b) => new Date(b.date) - new Date(a.date));
}
function saveExpense(entry) { localStorage.setItem(`${EXPENSE_PREFIX}${entry.id}`, JSON.stringify(entry)); }
function deleteExpense(id)  { localStorage.removeItem(`${EXPENSE_PREFIX}${id}`); }

function loadBills() {
  const result = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(BILL_PREFIX)) {
      try { result.push(JSON.parse(localStorage.getItem(key))); } catch (e) {}
    }
  }
  return result.sort((a, b) => a.dueDay - b.dueDay);
}
function saveBill(bill) { localStorage.setItem(`${BILL_PREFIX}${bill.id}`, JSON.stringify(bill)); }
function deleteBill(id) { localStorage.removeItem(`${BILL_PREFIX}${id}`); }

// ── Finance computed ──────────────────────────────────────
function getMonthFinanceData(refDate) {
  const income    = loadIncome().filter(e => sameMonth(e.date, refDate));
  const expenses  = loadExpenses().filter(e => sameMonth(e.date, refDate));
  const totalIncome   = income.reduce((s, e) => s + parseFloat(e.amount), 0);
  const totalExpenses = expenses.reduce((s, e) => s + parseFloat(e.amount), 0);
  const saved = totalIncome - totalExpenses;
  const rate  = totalIncome > 0 ? (saved / totalIncome * 100) : 0;
  const byCategory = {};
  expenses.forEach(e => { byCategory[e.category] = (byCategory[e.category] || 0) + parseFloat(e.amount); });
  return { income, expenses, totalIncome, totalExpenses, saved, rate, byCategory };
}

function getDaysUntilDue(bill) {
  const today = new Date();
  const todayDay = today.getDate();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  return bill.dueDay >= todayDay
    ? bill.dueDay - todayDay
    : (daysInMonth - todayDay) + bill.dueDay;
}

function getBillsDueSoon(days = 3) {
  return loadBills().filter(b => b.active !== false && getDaysUntilDue(b) <= days);
}

// ── Finance rendering ─────────────────────────────────────
function renderMonthlySnapshot() {
  const now = new Date();
  const { totalIncome, totalExpenses, saved, rate } = getMonthFinanceData(now);
  snapIncomeEl.textContent = formatCurrency(totalIncome);
  snapSpentEl.textContent  = formatCurrency(totalExpenses);
  snapSavedEl.textContent  = formatCurrency(saved);
  snapRateEl.textContent   = totalIncome > 0 ? `${rate.toFixed(1)}%` : '—';
  snapRateEl.className     = 'snap-rate-val ' +
    (totalIncome === 0 ? '' : rate >= 20 ? 'rate-good' : rate >= 10 ? 'rate-ok' : 'rate-warn');
}

function renderSpendBreakdown() {
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const { byCategory, totalExpenses } = getMonthFinanceData(now);
  const { byCategory: lastByCat }     = getMonthFinanceData(lastMonth);
  breakdownChartEl.innerHTML = '';
  const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 0) {
    breakdownChartEl.innerHTML = '<p class="no-data">No expenses logged this month</p>';
    return;
  }
  const topCat = sorted[0][0];
  sorted.forEach(([cat, amt]) => {
    const pct     = totalExpenses > 0 ? (amt / totalExpenses * 100) : 0;
    const lastAmt = lastByCat[cat] || 0;
    const grew    = lastAmt > 0 && ((amt - lastAmt) / lastAmt * 100) > 20;
    const isTop   = cat === topCat;
    const row     = document.createElement('div');
    row.className = 'bar-row';
    const lbl = document.createElement('span');
    lbl.className = 'bar-label';
    lbl.textContent = cat + (grew ? ' ↑' : '');
    if (isTop) lbl.style.color = 'var(--accent-cyan)';
    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill  = document.createElement('div');
    fill.className = `bar-fill${isTop ? ' bar-top' : ''}`;
    fill.style.width = `${pct}%`;
    track.appendChild(fill);
    const pctLbl = document.createElement('span');
    pctLbl.className = 'bar-pct';
    pctLbl.textContent = `${pct.toFixed(0)}%`;
    row.appendChild(lbl);
    row.appendChild(track);
    row.appendChild(pctLbl);
    breakdownChartEl.appendChild(row);
  });
}

function renderFinBillList() {
  const bills = loadBills().filter(b => b.active !== false);
  finBillListEl.innerHTML = '';
  if (bills.length === 0) { finBillListEl.innerHTML = '<li class="no-data">No bills added yet</li>'; return; }
  bills.forEach(bill => {
    const days = getDaysUntilDue(bill);
    const chipClass = days === 0 ? 'urgent' : days <= 3 ? 'warn' : '';
    const chipText  = days === 0 ? 'TODAY' : `IN ${days}D`;
    const li = document.createElement('li');
    li.className = 'fin-bill-item';
    li.innerHTML = `
      <div class="fin-bill-info">
        <span class="fin-bill-name">${bill.name}</span>
        <span class="fin-bill-amt">${formatCurrency(bill.amount)} · day ${bill.dueDay}</span>
      </div>
      ${chipClass ? `<span class="bill-due-chip ${chipClass}">${chipText}</span>` : ''}
    `;
    finBillListEl.appendChild(li);
  });
}

function renderIncomeList() {
  const income = loadIncome();
  incomeListEl.innerHTML = '';
  if (income.length === 0) { incomeListEl.innerHTML = '<li class="no-data">No income logged</li>'; return; }
  income.slice(0, 12).forEach(entry => {
    const li = document.createElement('li');
    li.className = 'fin-item';
    li.innerHTML = `
      <div class="fin-item-info">
        <span class="fin-item-title">${entry.source}</span>
        <span class="fin-item-meta">${entry.type} · ${entry.date}</span>
      </div>
      <span class="fin-item-amount income">${formatCurrency(entry.amount)}</span>
      <button class="fin-item-del" title="Delete">×</button>
    `;
    li.querySelector('.fin-item-del').addEventListener('click', () => {
      deleteIncome(entry.id);
      renderIncomeList();
      renderMonthlySnapshot();
      updateBriefingFinance();
    });
    incomeListEl.appendChild(li);
  });
}

function renderExpenseList() {
  const expenses = loadExpenses();
  expenseListEl.innerHTML = '';
  if (expenses.length === 0) { expenseListEl.innerHTML = '<li class="no-data">No expenses logged</li>'; return; }
  expenses.slice(0, 12).forEach(entry => {
    const li = document.createElement('li');
    li.className = 'fin-item';
    li.innerHTML = `
      <div class="fin-item-info">
        <span class="fin-item-title">${entry.title}</span>
        <span class="fin-item-meta">${entry.category} · ${entry.date}</span>
      </div>
      <span class="fin-item-amount expense">${formatCurrency(entry.amount)}</span>
      <button class="fin-item-del" title="Delete">×</button>
    `;
    li.querySelector('.fin-item-del').addEventListener('click', () => {
      deleteExpense(entry.id);
      renderExpenseList();
      renderMonthlySnapshot();
      renderSpendBreakdown();
      updateBriefingFinance();
    });
    expenseListEl.appendChild(li);
  });
}

function renderBillList() {
  const bills = loadBills();
  billListEl.innerHTML = '';
  if (bills.length === 0) { billListEl.innerHTML = '<li class="no-data">No bills added</li>'; return; }
  bills.forEach(bill => {
    const days = getDaysUntilDue(bill);
    const chipClass = days === 0 ? 'urgent' : days <= 3 ? 'warn' : '';
    const li = document.createElement('li');
    li.className = 'fin-item';
    li.innerHTML = `
      <div class="fin-item-info">
        <span class="fin-item-title">${bill.name}</span>
        <span class="fin-item-meta">Day ${bill.dueDay} · ${days === 0 ? 'due today' : `${days}d away`}</span>
      </div>
      ${chipClass ? `<span class="bill-due-chip ${chipClass}">${days === 0 ? 'TODAY' : `${days}D`}</span>` : ''}
      <span class="fin-item-amount">${formatCurrency(bill.amount)}</span>
      <button class="fin-item-del" title="Delete">×</button>
    `;
    li.querySelector('.fin-item-del').addEventListener('click', () => {
      deleteBill(bill.id);
      renderBillList();
      renderFinBillList();
      updateBriefingFinance();
    });
    billListEl.appendChild(li);
  });
}

function renderFinanceView() {
  renderMonthlySnapshot();
  renderSpendBreakdown();
  renderFinBillList();
  renderIncomeList();
  renderExpenseList();
  renderBillList();
}

// ── Briefing finance section ──────────────────────────────
function updateBriefingFinance() {
  const now = new Date();
  const { totalIncome, rate } = getMonthFinanceData(now);
  const dueSoon = getBillsDueSoon(3);

  if (briefingSavingsRateEl) {
    briefingSavingsRateEl.textContent = totalIncome > 0 ? `${rate.toFixed(1)}%` : '—';
    briefingSavingsRateEl.className = 'fin-brief-val ' +
      (totalIncome === 0 ? '' : rate >= 20 ? 'rate-good' : rate >= 10 ? 'rate-ok' : 'rate-warn');
  }

  if (briefingBillsEl) {
    briefingBillsEl.innerHTML = '';
    dueSoon.forEach(bill => {
      const days = getDaysUntilDue(bill);
      const row  = document.createElement('div');
      row.className = 'briefing-bill-row';
      row.innerHTML = `
        <span class="briefing-bill-name">${bill.name}</span>
        <span class="bill-due-chip ${days === 0 ? 'urgent' : 'warn'}">${days === 0 ? 'TODAY' : `${days}D`}</span>
      `;
      briefingBillsEl.appendChild(row);
    });
  }
}

// ── Goals data layer ──────────────────────────────────────
function loadGoals() {
  const result = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(GOAL_PREFIX)) {
      try { result.push(JSON.parse(localStorage.getItem(key))); } catch (e) {}
    }
  }
  return result.sort((a, b) => new Date(a.targetDate) - new Date(b.targetDate));
}
function saveGoal(goal)  { localStorage.setItem(`${GOAL_PREFIX}${goal.id}`, JSON.stringify(goal)); }
function deleteGoal(id)  { localStorage.removeItem(`${GOAL_PREFIX}${id}`); }

// ── Reminders data layer ──────────────────────────────────
function loadReminders() {
  const result = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(REMINDER_PREFIX)) {
      try { result.push(JSON.parse(localStorage.getItem(key))); } catch (e) {}
    }
  }
  return result.sort((a, b) => new Date(a.date) - new Date(b.date));
}
function saveReminder(rem)  { localStorage.setItem(`${REMINDER_PREFIX}${rem.id}`, JSON.stringify(rem)); }
function deleteReminder(id) { localStorage.removeItem(`${REMINDER_PREFIX}${id}`); }

// ── Goal logic ────────────────────────────────────────────
function getGoalStatus(goal) {
  const pct = goal.targetValue > 0 ? goal.currentValue / goal.targetValue : 0;
  if (pct >= 1) return { label: 'COMPLETE', cls: 'status--done', pct: 1, daysLeft: 0 };

  const now        = new Date();
  const targetDate = new Date(goal.targetDate + 'T00:00:00');
  const createdAt  = goal.createdAt ? new Date(goal.createdAt) : now;
  const daysLeft   = Math.max(0, Math.round((targetDate - now) / 86400000));
  const totalMs    = targetDate - createdAt;
  const elapsedMs  = now - createdAt;
  const timeRatio  = totalMs > 0 ? Math.max(0, Math.min(elapsedMs / totalMs, 1)) : 0;

  if (timeRatio < 0.01) return { label: 'STARTING', cls: '', pct, daysLeft };

  const progressRatio = pct / timeRatio;
  let label, cls;
  if (progressRatio >= 0.85)      { label = 'ON TRACK'; cls = 'status--good'; }
  else if (progressRatio >= 0.55) { label = 'BEHIND';   cls = 'status--ok';   }
  else                            { label = 'AT RISK';  cls = 'status--warn';  }

  return { label, cls, pct, daysLeft, progressRatio, timeRatio };
}

function getGoalPaceText(goal) {
  const status    = getGoalStatus(goal);
  const remaining = goal.targetValue - goal.currentValue;
  if (status.label === 'COMPLETE') return 'Goal complete!';
  if (status.daysLeft <= 0)        return 'Deadline passed';
  if (status.label === 'STARTING') return `${remaining} ${goal.unit} to reach target`;

  const createdAt   = goal.createdAt ? new Date(goal.createdAt) : new Date();
  const daysElapsed = Math.max(1, (new Date() - createdAt) / 86400000);
  const dailyRate   = goal.currentValue / daysElapsed;

  if (dailyRate <= 0) {
    const needed = (remaining / status.daysLeft).toFixed(1);
    return `Need ${needed} ${goal.unit}/day · ${status.daysLeft}d left`;
  }

  const daysToComplete = remaining / dailyRate;
  if (daysToComplete <= status.daysLeft) {
    return `On pace · ~${Math.round(daysToComplete)}d to finish · ${status.daysLeft}d left`;
  }
  const overBy = Math.round(daysToComplete - status.daysLeft);
  return `${Math.round(daysToComplete)}d at current rate · ${overBy}d over deadline`;
}

function getMostAtRiskGoal() {
  const goals = loadGoals().filter(g => g.currentValue < g.targetValue);
  if (goals.length === 0) return null;
  const riskOrder = { 'AT RISK': 0, 'BEHIND': 1, 'ON TRACK': 2, 'STARTING': 3, 'COMPLETE': 4 };
  return goals.sort((a, b) => {
    const sa = getGoalStatus(a);
    const sb = getGoalStatus(b);
    const diff = (riskOrder[sa.label] ?? 4) - (riskOrder[sb.label] ?? 4);
    if (diff !== 0) return diff;
    return (sa.daysLeft || 9999) - (sb.daysLeft || 9999);
  })[0] || null;
}

// ── Reminder logic ────────────────────────────────────────
function getNextReminderDate(rem) {
  const base  = new Date(rem.date + 'T00:00:00');
  if (!rem.recurring || rem.recurring === 'none') return base;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let next = new Date(base);
  while (next < today) {
    if      (rem.recurring === 'weekly')  next.setDate(next.getDate() + 7);
    else if (rem.recurring === 'monthly') next.setMonth(next.getMonth() + 1);
    else if (rem.recurring === 'yearly')  next.setFullYear(next.getFullYear() + 1);
    else break;
  }
  return next;
}

function getDaysUntilReminder(rem) {
  const next  = getNextReminderDate(rem);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((next - today) / 86400000);
}

function getRemindersForCalDate(ds) {
  return loadReminders().filter(rem => {
    const next = getNextReminderDate(rem);
    return makeDateStr(next.getFullYear(), next.getMonth(), next.getDate()) === ds;
  });
}

// ── Aggregated upcoming items (reminders + bills) ─────────
function getUpcomingItems(days) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const items = [];

  loadReminders().forEach(rem => {
    const next = getNextReminderDate(rem);
    const d    = Math.round((next - today) / 86400000);
    if (d >= 0 && d <= days) {
      items.push({
        id:       rem.id,
        title:    rem.title,
        type:     rem.type,
        kind:     'reminder',
        daysUntil: d,
        dateStr:  makeDateStr(next.getFullYear(), next.getMonth(), next.getDate()),
      });
    }
  });

  loadBills().filter(b => b.active !== false).forEach(bill => {
    const d = getDaysUntilDue(bill);
    if (d >= 0 && d <= days) {
      const bd = new Date(today);
      bd.setDate(today.getDate() + d);
      items.push({
        id:       bill.id,
        title:    bill.name,
        type:     'Bill',
        kind:     'bill',
        daysUntil: d,
        dateStr:  makeDateStr(bd.getFullYear(), bd.getMonth(), bd.getDate()),
        amount:   bill.amount,
      });
    }
  });

  return items.sort((a, b) => a.daysUntil - b.daysUntil);
}

// ── Goal rendering ────────────────────────────────────────
function renderGoalOverview() {
  const goals = loadGoals();
  goalOverviewListEl.innerHTML = '';
  if (goals.length === 0) {
    goalOverviewListEl.innerHTML = '<p class="no-data">No goals set yet.</p>';
    return;
  }
  goals.forEach(goal => {
    const status  = getGoalStatus(goal);
    const fillPct = Math.round(status.pct * 100);
    const fillColor = status.cls === 'status--good' ? 'var(--accent-green)'
      : status.cls === 'status--ok'   ? 'var(--accent-yellow)'
      : status.cls === 'status--warn' ? 'var(--accent-red)'
      : status.cls === 'status--done' ? 'var(--accent-cyan)'
      : 'rgba(0,212,255,0.4)';

    const row = document.createElement('div');
    row.className = 'goal-mini-row';
    row.innerHTML = `
      <div class="goal-mini-header">
        <span class="goal-mini-title">${goal.title}</span>
        <div class="goal-mini-right">
          <span class="goal-mini-pct">${fillPct}%</span>
          ${status.cls ? `<span class="goal-status-pill ${status.cls}">${status.label}</span>` : ''}
        </div>
      </div>
      <div class="goal-progress-track">
        <div class="goal-progress-fill" style="width:${fillPct}%;background:${fillColor}"></div>
      </div>
    `;
    goalOverviewListEl.appendChild(row);
  });
}

function renderGoalList() {
  const goals = loadGoals();
  goalListEl.innerHTML = '';
  if (goals.length === 0) {
    goalListEl.innerHTML = '<p class="no-data">No goals yet.</p>';
    goalSummaryEl.textContent = '';
    return;
  }
  goalSummaryEl.textContent = `${goals.length} goal${goals.length === 1 ? '' : 's'}`;

  goals.forEach(goal => {
    const status   = getGoalStatus(goal);
    const paceText = getGoalPaceText(goal);
    const fillPct  = Math.round(status.pct * 100);
    const catKey   = goal.category.toLowerCase();
    const fillColor = status.cls === 'status--good' ? 'var(--accent-green)'
      : status.cls === 'status--ok'   ? 'var(--accent-yellow)'
      : status.cls === 'status--warn' ? 'var(--accent-red)'
      : status.cls === 'status--done' ? 'var(--accent-cyan)'
      : 'rgba(0,212,255,0.4)';

    const card = document.createElement('div');
    card.className = 'goal-card';

    // Header
    const hdr = document.createElement('div');
    hdr.className = 'goal-card-header';
    hdr.innerHTML = `
      <span class="goal-card-title">${goal.title}</span>
      <span class="goal-cat-badge goal-cat--${catKey}">${goal.category.toUpperCase()}</span>
    `;
    card.appendChild(hdr);

    // Progress bar
    const progRow = document.createElement('div');
    progRow.className = 'goal-progress-row';
    progRow.innerHTML = `
      <div class="goal-progress-track-wide">
        <div class="goal-progress-fill-wide" style="width:${fillPct}%;background:${fillColor}"></div>
      </div>
      <span class="goal-pct-label">${fillPct}%</span>
      ${status.cls ? `<span class="goal-status-pill ${status.cls}">${status.label}</span>` : ''}
    `;
    card.appendChild(progRow);

    // Pace row
    const paceRow = document.createElement('div');
    paceRow.className = 'goal-pace-row';
    paceRow.innerHTML = `
      <span class="goal-pace-text">${paceText}</span>
      <span class="goal-values-text">${goal.currentValue} / ${goal.targetValue} ${goal.unit}</span>
    `;
    card.appendChild(paceRow);

    // Increment row
    const incRow = document.createElement('div');
    incRow.className = 'goal-increment-row';

    const decBtn = document.createElement('button');
    decBtn.className = 'goal-count-btn';
    decBtn.textContent = '−';
    decBtn.title = 'Decrease';
    decBtn.addEventListener('click', () => {
      goal.currentValue = Math.max(0, goal.currentValue - 1);
      saveGoal(goal);
      renderGoalList();
      renderGoalOverview();
      updateBriefingGoals();
    });

    const countDisplay = document.createElement('span');
    countDisplay.className = 'goal-count-display';
    countDisplay.textContent = `Progress: ${goal.currentValue} ${goal.unit}`;

    const incBtn = document.createElement('button');
    incBtn.className = 'goal-count-btn';
    incBtn.textContent = '+';
    incBtn.title = 'Increase';
    incBtn.addEventListener('click', () => {
      goal.currentValue = Math.min(goal.targetValue, goal.currentValue + 1);
      saveGoal(goal);
      renderGoalList();
      renderGoalOverview();
      updateBriefingGoals();
    });

    const cardBtns = document.createElement('div');
    cardBtns.className = 'goal-card-btns';
    const delBtn = document.createElement('button');
    delBtn.className = 'goal-del';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      deleteGoal(goal.id);
      renderGoalList();
      renderGoalOverview();
      updateBriefingGoals();
      populateGoalSelect();
    });
    cardBtns.appendChild(delBtn);

    incRow.appendChild(decBtn);
    incRow.appendChild(countDisplay);
    incRow.appendChild(incBtn);
    incRow.appendChild(cardBtns);
    card.appendChild(incRow);

    // Target date note
    if (goal.targetDate) {
      const note = document.createElement('div');
      note.className = 'goal-pace-text';
      note.style.color = 'var(--text-dim)';
      note.textContent = `Target: ${goal.targetDate}${status.daysLeft > 0 ? ` · ${status.daysLeft}d left` : ''}`;
      card.appendChild(note);
    }

    goalListEl.appendChild(card);
  });
}

// ── Reminder rendering ────────────────────────────────────
function renderReminderList() {
  const reminders = loadReminders();
  reminderListEl.innerHTML = '';
  if (reminders.length === 0) {
    reminderListEl.innerHTML = '<p class="no-data">No reminders set.</p>';
    if (reminderSummaryEl) reminderSummaryEl.textContent = '';
    return;
  }
  if (reminderSummaryEl) reminderSummaryEl.textContent = `${reminders.length} reminder${reminders.length === 1 ? '' : 's'}`;

  reminders.forEach(rem => {
    const days = getDaysUntilReminder(rem);
    const next = getNextReminderDate(rem);
    const nextStr = next.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

    let countdownCls = 'rem-countdown--normal';
    let countdownTxt = `${days}d`;
    if (days === 0)      { countdownCls = 'rem-countdown--today'; countdownTxt = 'TODAY'; }
    else if (days <= 3)  { countdownCls = 'rem-countdown--soon'; }

    const item = document.createElement('div');
    item.className = 'reminder-item';
    item.innerHTML = `
      <div class="reminder-info">
        <span class="reminder-title">${rem.title}</span>
        <span class="reminder-meta">${nextStr}${rem.recurring !== 'none' ? ` · ${rem.recurring}` : ''}</span>
      </div>
      <span class="reminder-type-chip rem-type--${rem.type.toLowerCase()}">${rem.type.toUpperCase()}</span>
      ${days <= 7 ? `<span class="rem-countdown ${countdownCls}">${countdownTxt}</span>` : ''}
      <button class="reminder-del" title="Delete">×</button>
    `;
    item.querySelector('.reminder-del').addEventListener('click', () => {
      deleteReminder(rem.id);
      renderReminderList();
      renderComingUpList();
      updateBriefingGoals();
      renderCalendar();
    });
    reminderListEl.appendChild(item);
  });
}

// ── Coming Up list (goals left panel) ────────────────────
function renderComingUpList() {
  const items = getUpcomingItems(7);
  comingUpListEl.innerHTML = '';
  if (items.length === 0) {
    comingUpListEl.innerHTML = '<p class="no-data">Nothing in the next 7 days.</p>';
    return;
  }
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'coming-up-item';
    const chipCls = item.daysUntil === 0 ? 'rem-countdown--today'
      : item.daysUntil <= 3 ? 'rem-countdown--soon' : 'rem-countdown--normal';
    const chipTxt = item.daysUntil === 0 ? 'TODAY' : `${item.daysUntil}D`;
    const typeLabel = item.kind === 'bill'
      ? `${item.type} · ${formatCurrency(item.amount)}`
      : item.type;
    el.innerHTML = `
      <span class="coming-up-chip rem-countdown ${chipCls}">${chipTxt}</span>
      <span class="coming-up-title">${item.title}</span>
      <span style="font-size:.52rem;color:var(--text-dim);flex-shrink:0">${typeLabel.toUpperCase()}</span>
    `;
    comingUpListEl.appendChild(el);
  });
}

// ── Briefing: Coming Up + Goal Watch ─────────────────────
function updateBriefingGoals() {
  // Coming Up (next 3 days in briefing)
  if (briefingComingUpEl) {
    const items = getUpcomingItems(3);
    briefingComingUpEl.innerHTML = '';
    if (items.length > 0) {
      const title = document.createElement('h3');
      title.className = 'sub-title';
      title.textContent = 'COMING UP';
      briefingComingUpEl.appendChild(title);
      items.slice(0, 4).forEach(item => {
        const row = document.createElement('div');
        row.className = 'brief-coming-row';
        const chipCls = item.daysUntil === 0 ? 'rem-countdown--today'
          : 'rem-countdown--soon';
        const chipTxt = item.daysUntil === 0 ? 'TODAY' : `${item.daysUntil}D`;
        row.innerHTML = `
          <span class="brief-coming-name">${item.title}</span>
          <span class="rem-countdown ${chipCls}">${chipTxt}</span>
        `;
        briefingComingUpEl.appendChild(row);
      });
    }
  }

  // Goal Watch (most at-risk goal)
  if (briefingGoalWatchEl) {
    const goal = getMostAtRiskGoal();
    briefingGoalWatchEl.innerHTML = '';
    if (goal) {
      const status  = getGoalStatus(goal);
      const fillPct = Math.round(status.pct * 100);
      const fillColor = status.cls === 'status--warn' ? 'var(--accent-red)'
        : status.cls === 'status--ok' ? 'var(--accent-yellow)' : 'var(--accent-green)';
      briefingGoalWatchEl.innerHTML = `
        <h3 class="sub-title">GOAL WATCH</h3>
        <div class="goal-watch-item">
          <div class="goal-watch-header">
            <span class="goal-watch-title">${goal.title}</span>
            <span class="goal-status-pill ${status.cls}">${status.label}</span>
          </div>
          <div class="goal-watch-bar">
            <div class="goal-progress-fill" style="width:${fillPct}%;background:${fillColor}"></div>
          </div>
          <span style="font-size:.56rem;color:var(--text-dim)">${goal.currentValue}/${goal.targetValue} ${goal.unit} · ${fillPct}%</span>
        </div>
      `;
    }
  }
}

// ── Weekly plan ───────────────────────────────────────────
function generateWeeklyPlan() {
  loadTasks();
  const goals     = loadGoals().filter(g => g.currentValue < g.targetValue);
  const upcoming  = getUpcomingItems(7);
  const pending   = tasks.filter(t => t.status === 'pending');
  const urgent    = pending.filter(t => t.priority === 'Urgent' || isOverdue(t));
  const normal    = pending.filter(t => t.priority === 'Normal' && !isOverdue(t));
  const low       = pending.filter(t => t.priority === 'Low');

  const riskOrder = { 'AT RISK': 0, 'BEHIND': 1, 'ON TRACK': 2, 'STARTING': 3 };
  const goalsByRisk = [...goals].sort((a, b) => {
    const sa = getGoalStatus(a);
    const sb = getGoalStatus(b);
    return (riskOrder[sa.label] ?? 3) - (riskOrder[sb.label] ?? 3);
  });

  const today = new Date();
  const dow   = today.getDay(); // 0=Sun
  const daysToMon = dow === 0 ? 1 : dow === 1 ? 0 : 8 - dow;
  const monday = new Date(today);
  monday.setDate(today.getDate() + (dow === 1 ? 0 : daysToMon));

  const dayNames = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'];
  let uIdx = 0, nIdx = 0, lIdx = 0;

  const days = dayNames.map((dayName, i) => {
    const dayDate = new Date(monday);
    dayDate.setDate(monday.getDate() + i);
    const ds = makeDateStr(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
    const isWeekend = i >= 5;
    const actions   = [];

    // Reminders/bills due this day
    upcoming.filter(r => r.dateStr === ds).forEach(r => {
      const label = r.kind === 'bill' ? `${formatCurrency(r.amount)} due` : r.type;
      actions.push(`⚠ ${r.title} [${label.toUpperCase()}]`);
    });

    // Tasks
    if (!isWeekend) {
      if (uIdx < urgent.length) { actions.push(`→ ${urgent[uIdx].title} [URGENT]`); uIdx++; }
      if (nIdx < normal.length) { actions.push(`→ ${normal[nIdx].title}`); nIdx++; }
    } else {
      if (lIdx < low.length)    { actions.push(`→ ${low[lIdx].title} [BACKLOG]`); lIdx++; }
    }

    // Goal actions
    const dayGoals = goalsByRisk.slice(0, isWeekend ? 1 : 2);
    dayGoals.forEach(g => {
      const remaining = g.targetValue - g.currentValue;
      const status    = getGoalStatus(g);
      const daysLeft  = Math.max(1, status.daysLeft || 1);
      const daily     = remaining / daysLeft;
      const action    = daily >= 1
        ? `◎ ${g.title}: ${daily.toFixed(1)} ${g.unit}/day needed`
        : `◎ ${g.title}: steady pace · ${remaining} ${g.unit} remaining`;
      actions.push(action);
    });

    if (actions.length === 0) {
      actions.push(isWeekend ? '◎ Review · rest · plan ahead' : '◎ Clear backlog & prep tasks');
    }

    return { day: dayName, dateStr: ds, actions };
  });

  const plan = { generatedAt: new Date().toISOString(), days };
  localStorage.setItem('weeklyPlan', JSON.stringify(plan));
  return plan;
}

function renderWeeklyPlan() {
  const saved = localStorage.getItem('weeklyPlan');
  weeklyPlanViewEl.innerHTML = '';
  if (!saved) {
    weeklyPlanViewEl.innerHTML = '<p class="no-data">Press [ GEN ] to build your week.</p>';
    return;
  }
  const plan = JSON.parse(saved);
  const todayStr = getTodayStr();

  const meta = document.createElement('p');
  meta.className = 'plan-meta';
  meta.textContent = `Generated ${new Date(plan.generatedAt).toLocaleDateString()}`;
  weeklyPlanViewEl.appendChild(meta);

  plan.days.forEach(day => {
    const block = document.createElement('div');
    block.className = `plan-day-block${day.dateStr === todayStr ? ' plan-today' : ''}`;
    const lbl = document.createElement('div');
    lbl.className = 'plan-day-label';
    lbl.textContent = day.day + (day.dateStr === todayStr ? ' ← TODAY' : '');
    block.appendChild(lbl);
    day.actions.forEach(action => {
      const line = document.createElement('div');
      line.className = 'plan-action-line';
      line.textContent = action;
      block.appendChild(line);
    });
    weeklyPlanViewEl.appendChild(block);
  });
}

// ── Goals view (called when GOALS tab active) ─────────────
function renderGoalsView() {
  renderGoalOverview();
  renderGoalList();
  renderReminderList();
  renderComingUpList();
  renderWeeklyPlan();
}

// ── Settings page ─────────────────────────────────────────
function populateSettingsPage() {
  const cfg = loadSettings();
  settingNameEl.value          = cfg.displayName  || '';
  settingOpenAIKeyEl.value     = cfg.openaiKey    || '';
  settingAnthropicKeyEl.value  = cfg.anthropicKey || '';
  if (settingGroqKeyEl)      settingGroqKeyEl.value      = cfg.groqKey      || '';
  if (settingGeminiKeyEl)    settingGeminiKeyEl.value    = cfg.geminiKey    || '';
  if (settingPreferredAIEl)  settingPreferredAIEl.value  = cfg.preferredAI  || 'auto';
  const activeCur = cfg.currency || 'USD';
  currencyBtns.forEach(btn => {
    btn.classList.toggle('currency-active', btn.dataset.currency === activeCur);
  });
  if (apiStatusLabelEl) {
    const hasKey = !!(cfg.openaiKey || cfg.anthropicKey || cfg.groqKey || cfg.geminiKey);
    const providers = [cfg.anthropicKey && 'Claude', cfg.groqKey && 'Groq', cfg.geminiKey && 'Gemini', cfg.openaiKey && 'GPT'].filter(Boolean);
    apiStatusLabelEl.textContent = hasKey ? `Active: ${providers.join(', ')}` : 'No keys configured';
    apiStatusLabelEl.style.color = hasKey ? 'var(--accent-cyan)' : '';
  }
  if (settingDefaultPriorityEl) settingDefaultPriorityEl.value = cfg.defaultPriority  || 'Normal';
  if (settingTaskSortEl)        settingTaskSortEl.value        = cfg.taskSort          || 'created';
  if (settingShowCompletedEl)   settingShowCompletedEl.value   = cfg.showCompleted     || 'yes';
  if (settingOverdueDaysEl)     settingOverdueDaysEl.value     = cfg.overdueDays       || '3';
  if (settingMonthlyBudgetEl)   settingMonthlyBudgetEl.value   = cfg.monthlyBudget     || '';
  if (settingSpendingAlertEl)   settingSpendingAlertEl.value   = cfg.spendingAlert     || '40';
  if (settingDefaultExpCatEl)   settingDefaultExpCatEl.value   = cfg.defaultExpCat     || 'Food';
  if (settingGoalTrackingEl)    settingGoalTrackingEl.value    = cfg.goalTracking      || 'manual';
  if (settingGoalRiskEl)        settingGoalRiskEl.value        = cfg.goalRisk          || '50';
  if (settingWeekStartEl)       settingWeekStartEl.value       = cfg.weekStart         || '1';
  if (settingGoogleClientIdEl)  settingGoogleClientIdEl.value  = cfg.googleClientId   || '';
  if (settingTuyaAccessIdEl)    settingTuyaAccessIdEl.value    = cfg.tuyaAccessId      || '';
  if (settingTuyaSecretEl)      settingTuyaSecretEl.value      = cfg.tuyaSecret        || '';
  if (settingTuyaEndpointEl)    settingTuyaEndpointEl.value    = cfg.tuyaEndpoint      || 'https://openapi.tuyain.com';
  updateGmailStatusUI(cfg);

  // Voice settings
  if (settingTTSProviderEl)     settingTTSProviderEl.value     = cfg.ttsProvider        || 'auto';
  if (settingTTSVoiceEl)        settingTTSVoiceEl.value        = cfg.ttsVoice           || 'onyx';
  if (settingTTSModelEl)        settingTTSModelEl.value        = cfg.ttsModel           || 'tts-1-hd';
  if (settingSpeechRateEl)      settingSpeechRateEl.value      = cfg.speechRate         || '1';
  if (settingClapDetectEl)      settingClapDetectEl.value      = cfg.clapDetect         || 'no';
  if (settingClapSensitivityEl) settingClapSensitivityEl.value = cfg.clapSensitivity    || '0.15';
  if (settingVoiceEl) {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    settingVoiceEl.innerHTML = '<option value="auto">Auto (best English)</option>';
    voices.filter(v => v.lang.startsWith('en')).forEach(v => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.name === cfg.voiceName) opt.selected = true;
      settingVoiceEl.appendChild(opt);
    });
  }
}

// ── Tab switching ─────────────────────────────────────────
function switchTab(tab) {
  tabBtns.forEach(btn => btn.classList.toggle('tab-active', btn.dataset.tab === tab));

  const isSettings = tab === 'settings';
  hudMainEl.classList.toggle('hidden', isSettings);
  settingsContentEl.classList.toggle('hidden', !isSettings);

  if (isSettings) { populateSettingsPage(); return; }

  ['tasks','finance','goals','home'].forEach(t => {
    const lEl = document.getElementById(`${t}LeftContent`);
    const rEl = document.getElementById(`${t}RightContent`);
    if (lEl) lEl.classList.toggle('hidden', t !== tab);
    if (rEl) rEl.classList.toggle('hidden', t !== tab);
  });

  // Workspace center: calendar for tasks/finance/goals, device grid for home
  const calWs  = document.getElementById('calendarWorkspace');
  const homeWs = document.getElementById('homeWorkspace');
  if (calWs)  calWs.classList.toggle('hidden',  tab === 'home');
  if (homeWs) homeWs.classList.toggle('hidden', tab !== 'home');

  if (tab === 'finance') renderFinanceView();
  if (tab === 'goals')   renderGoalsView();
  if (tab === 'home')    renderHomeView();

  // Show/hide workspace mode bar
  const wsModeBar = document.getElementById('wsModeBar');
  if (wsModeBar) {
    const showBar = tab === 'tasks' || tab === 'finance' || tab === 'goals';
    wsModeBar.classList.toggle('hidden', !showBar);
    if (!showBar) {
      // hide all workspace panels when on home/settings
      document.querySelectorAll('.ws-panel').forEach(p => p.classList.add('hidden'));
      const cal = document.getElementById('calendarWorkspace');
      if (cal && tab !== 'home') cal.classList.remove('hidden');
    } else {
      // re-apply current workspace mode
      const cal = document.getElementById('calendarWorkspace');
      if (cal) cal.classList.toggle('hidden', activeWorkspace !== 'calendar');
      document.querySelectorAll('.ws-panel').forEach(p => {
        p.classList.toggle('hidden', p.id !== `${activeWorkspace}Workspace`);
      });
    }
  }
}

// ── Event listeners ───────────────────────────────────────

// Task form
taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const task = createTaskFromForm();
  if (!task) return;
  tasks = tasks.filter(t => t.id !== task.id);
  tasks.push(task);
  saveTask(task);
  resetForm();
  closeForm();
  renderBriefing();
  renderCalendar();
});

toggleFormBtn.addEventListener('click', () => {
  formBody.classList.contains('open') ? (closeForm(), resetForm()) : openForm();
});

// Task list collapse
const toggleTaskListBtn = document.getElementById('toggleTaskListBtn');
const taskListBody      = document.getElementById('taskListBody');
if (toggleTaskListBtn && taskListBody) {
  toggleTaskListBtn.addEventListener('click', () => {
    const isOpen = taskListBody.classList.contains('open');
    taskListBody.classList.toggle('open', !isOpen);
    toggleTaskListBtn.textContent = isOpen ? '+' : '−';
  });
}

resetFormBtn.addEventListener('click', () => { resetForm(); closeForm(); });

// Tabs
tabBtns.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

// Calendar navigation
calPrevBtnEl.addEventListener('click', () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
  renderCalendar();
});
calNextBtnEl.addEventListener('click', () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
  renderCalendar();
});

// Income form
incomeFormEl.addEventListener('submit', e => {
  e.preventDefault();
  saveIncome({
    id:     genId('inc'),
    source: document.getElementById('incSource').value.trim(),
    amount: parseFloat(document.getElementById('incAmount').value),
    date:   document.getElementById('incDate').value,
    type:   document.getElementById('incType').value,
  });
  incomeFormEl.reset();
  closeFormBody(incomeFormBodyEl, toggleIncomeBtnEl);
  renderIncomeList();
  renderMonthlySnapshot();
  updateBriefingFinance();
});
resetIncomeBtnEl.addEventListener('click', () => { incomeFormEl.reset(); closeFormBody(incomeFormBodyEl, toggleIncomeBtnEl); });
toggleIncomeBtnEl.addEventListener('click', () => toggleFormBody(incomeFormBodyEl, toggleIncomeBtnEl));

// Expense form
expenseFormEl.addEventListener('submit', e => {
  e.preventDefault();
  saveExpense({
    id:       genId('exp'),
    title:    document.getElementById('expTitle').value.trim(),
    amount:   parseFloat(document.getElementById('expAmount').value),
    date:     document.getElementById('expDate').value,
    category: document.getElementById('expCat').value,
  });
  expenseFormEl.reset();
  closeFormBody(expenseFormBodyEl, toggleExpenseBtnEl);
  renderExpenseList();
  renderMonthlySnapshot();
  renderSpendBreakdown();
  updateBriefingFinance();
});
resetExpenseBtnEl.addEventListener('click', () => { expenseFormEl.reset(); closeFormBody(expenseFormBodyEl, toggleExpenseBtnEl); });
toggleExpenseBtnEl.addEventListener('click', () => toggleFormBody(expenseFormBodyEl, toggleExpenseBtnEl));

// Bill form
billFormEl.addEventListener('submit', e => {
  e.preventDefault();
  saveBill({
    id:     genId('bill'),
    name:   document.getElementById('billName').value.trim(),
    amount: parseFloat(document.getElementById('billAmount').value),
    dueDay: parseInt(document.getElementById('billDay').value, 10),
    active: true,
  });
  billFormEl.reset();
  closeFormBody(billFormBodyEl, toggleBillBtnEl);
  renderBillList();
  renderFinBillList();
  updateBriefingFinance();
  updateBriefingGoals();
});
resetBillBtnEl.addEventListener('click', () => { billFormEl.reset(); closeFormBody(billFormBodyEl, toggleBillBtnEl); });
toggleBillBtnEl.addEventListener('click', () => toggleFormBody(billFormBodyEl, toggleBillBtnEl));

// Goal form
goalFormEl.addEventListener('submit', e => {
  e.preventDefault();
  saveGoal({
    id:           genId('goal'),
    title:        document.getElementById('goalTitle').value.trim(),
    targetValue:  parseFloat(document.getElementById('goalTarget').value),
    currentValue: 0,
    unit:         document.getElementById('goalUnit').value.trim(),
    category:     document.getElementById('goalCat').value,
    targetDate:   document.getElementById('goalDate').value,
    createdAt:    new Date().toISOString(),
  });
  goalFormEl.reset();
  closeFormBody(goalFormBodyEl, toggleGoalBtnEl);
  renderGoalList();
  renderGoalOverview();
  updateBriefingGoals();
  populateGoalSelect();
});
resetGoalBtnEl.addEventListener('click', () => { goalFormEl.reset(); closeFormBody(goalFormBodyEl, toggleGoalBtnEl); });
toggleGoalBtnEl.addEventListener('click', () => toggleFormBody(goalFormBodyEl, toggleGoalBtnEl));

// Reminder form
reminderFormEl.addEventListener('submit', e => {
  e.preventDefault();
  saveReminder({
    id:        genId('rem'),
    title:     document.getElementById('reminderTitle').value.trim(),
    date:      document.getElementById('reminderDate').value,
    type:      document.getElementById('reminderType').value,
    recurring: document.getElementById('reminderRecurring').value,
  });
  reminderFormEl.reset();
  closeFormBody(reminderFormBodyEl, toggleReminderBtnEl);
  renderReminderList();
  renderComingUpList();
  updateBriefingGoals();
  renderCalendar();
});
resetReminderBtnEl.addEventListener('click', () => { reminderFormEl.reset(); closeFormBody(reminderFormBodyEl, toggleReminderBtnEl); });
toggleReminderBtnEl.addEventListener('click', () => toggleFormBody(reminderFormBodyEl, toggleReminderBtnEl));

// Generate weekly plan
genPlanBtnEl.addEventListener('click', () => {
  generateWeeklyPlan();
  renderWeeklyPlan();
});

// Settings currency selection
currencyBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currencyBtns.forEach(b => b.classList.remove('currency-active'));
    btn.classList.add('currency-active');
  });
});

// Save settings
saveSettingsBtnEl.addEventListener('click', () => {
  const activeCurBtn = document.querySelector('.currency-btn.currency-active');
  const cfg = {
    currency:        activeCurBtn ? activeCurBtn.dataset.currency : 'USD',
    openaiKey:       settingOpenAIKeyEl.value.trim(),
    anthropicKey:    settingAnthropicKeyEl.value.trim(),
    groqKey:         settingGroqKeyEl     ? settingGroqKeyEl.value.trim()     : '',
    geminiKey:       settingGeminiKeyEl   ? settingGeminiKeyEl.value.trim()   : '',
    preferredAI:     settingPreferredAIEl ? settingPreferredAIEl.value        : 'auto',
    displayName:     settingNameEl.value.trim(),
    defaultPriority: settingDefaultPriorityEl ? settingDefaultPriorityEl.value : 'Normal',
    taskSort:        settingTaskSortEl        ? settingTaskSortEl.value        : 'created',
    showCompleted:   settingShowCompletedEl   ? settingShowCompletedEl.value   : 'yes',
    overdueDays:     settingOverdueDaysEl     ? settingOverdueDaysEl.value     : '3',
    monthlyBudget:   settingMonthlyBudgetEl   ? settingMonthlyBudgetEl.value   : '',
    spendingAlert:   settingSpendingAlertEl   ? settingSpendingAlertEl.value   : '40',
    defaultExpCat:   settingDefaultExpCatEl   ? settingDefaultExpCatEl.value   : 'Food',
    goalTracking:    settingGoalTrackingEl     ? settingGoalTrackingEl.value    : 'manual',
    goalRisk:        settingGoalRiskEl         ? settingGoalRiskEl.value        : '50',
    weekStart:       settingWeekStartEl        ? settingWeekStartEl.value       : '1',
    googleClientId:  settingGoogleClientIdEl   ? settingGoogleClientIdEl.value.trim()  : '',
    tuyaAccessId:    settingTuyaAccessIdEl     ? settingTuyaAccessIdEl.value.trim()    : '',
    tuyaSecret:      settingTuyaSecretEl       ? settingTuyaSecretEl.value.trim()      : '',
    tuyaEndpoint:    settingTuyaEndpointEl     ? settingTuyaEndpointEl.value           : 'https://openapi.tuyain.com',
    ttsProvider:     settingTTSProviderEl      ? settingTTSProviderEl.value            : 'auto',
    ttsVoice:        settingTTSVoiceEl        ? settingTTSVoiceEl.value               : 'onyx',
    ttsModel:        settingTTSModelEl        ? settingTTSModelEl.value               : 'tts-1-hd',
    voiceName:       settingVoiceEl           ? settingVoiceEl.value                  : 'auto',
    speechRate:      settingSpeechRateEl      ? settingSpeechRateEl.value             : '1',
    clapDetect:      settingClapDetectEl      ? settingClapDetectEl.value             : 'no',
    clapSensitivity: settingClapSensitivityEl ? settingClapSensitivityEl.value        : '0.12',
    // preserve existing OAuth tokens
    gmailAccessToken: loadSettings().gmailAccessToken || '',
    gmailConnected:   loadSettings().gmailConnected   || false,
  };
  saveSettings(cfg);
  greetingTyped = false;
  switchTab('tasks');
  renderBriefing();
  renderCalendar();
});

// ── Init ──────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  renderBriefing();
  renderCalendar();
  initPhase4();
  initBankSync();
  initHomeTab();
  initVoice();
  initMinimap();
});

// ══════════════════════════════════════════════════════════
//  PHASE 4 — SAGE AI LAYER
// ══════════════════════════════════════════════════════════

// ── Config ────────────────────────────────────────────────
const SAGE_MODEL      = 'claude-sonnet-4-6';
const SAGE_MAX_TOKENS = 1024;

// ── Session state ─────────────────────────────────────────
let chatHistory  = [];
let chatExpanded = false;

// ── Phase 4 DOM refs ──────────────────────────────────────
const alertsStripEl             = document.getElementById('alertsStrip');
const sageInputEl               = document.getElementById('sageInput');
const sageSendBtnEl             = document.getElementById('sageSendBtn');
const sageChatToggleBtnEl       = document.getElementById('sageChatToggleBtn');
const sageChatPanelEl           = document.getElementById('sageChatPanel');
const sageChatMessagesEl        = document.getElementById('sageChatMessages');
const sageSuggestionsSectionEl  = document.getElementById('sageSuggestionsSection');
const exportDataBtnEl           = document.getElementById('exportDataBtn');

// ── Context builder ───────────────────────────────────────
function buildSageContext() {
  const now = new Date();
  const fin = getMonthFinanceData(now);
  return {
    date:     now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    user:     loadSettings().displayName || 'User',
    currency: (CURRENCIES[loadSettings().currency || 'USD'] || CURRENCIES.USD).symbol,
    tasks: tasks.map(t => ({
      title:      t.title,
      priority:   t.priority,
      status:     t.status,
      dueDate:    t.dueDate || null,
      isOverdue:  isOverdue(t),
      isDueToday: isDueToday(t),
      goalId:     t.goalId || null,
    })),
    finances: {
      totalIncome:    fin.totalIncome,
      totalExpenses:  fin.totalExpenses,
      saved:          fin.saved,
      savingsRatePct: fin.rate.toFixed(1),
      byCategory:     fin.byCategory,
      billsDueSoon: loadBills()
        .filter(b => b.active !== false)
        .map(b => ({ name: b.name, amount: b.amount, daysUntilDue: getDaysUntilDue(b) }))
        .filter(b => b.daysUntilDue <= 7),
    },
    goals: loadGoals().map(g => {
      const s = getGoalStatus(g);
      return { title: g.title, category: g.category, current: g.currentValue, target: g.targetValue, unit: g.unit, targetDate: g.targetDate, status: s.label, pct: Math.round(s.pct * 100), daysLeft: s.daysLeft, pace: getGoalPaceText(g) };
    }),
    reminders: loadReminders()
      .map(r => ({ title: r.title, type: r.type, daysUntil: getDaysUntilReminder(r), recurring: r.recurring }))
      .filter(r => r.daysUntil <= 14),
  };
}

// ── Anthropic (Claude) ────────────────────────────────────
async function callAnthropicAPI(messages, systemPrompt) {
  const cfg = loadSettings();
  if (!cfg.anthropicKey) return null;
  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key':                        cfg.anthropicKey,
        'anthropic-version':                '2023-06-01',
        'anthropic-dangerous-allow-browser': 'true',
        'content-type':                     'application/json',
      },
      body: JSON.stringify({ model: SAGE_MODEL, max_tokens: SAGE_MAX_TOKENS, system: systemPrompt, messages }),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      return `[API error ${resp.status}: ${err.error?.message || resp.statusText}]`;
    }
    const data = await resp.json();
    return data.content?.[0]?.text || null;
  } catch (e) {
    return `[Network error: ${e.message}]`;
  }
}

// ── OpenAI (GPT) ──────────────────────────────────────────
async function callOpenAIAPI(messages, systemPrompt) {
  const cfg = loadSettings();
  if (!cfg.openaiKey) return null;
  try {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${cfg.openaiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        max_tokens: SAGE_MAX_TOKENS,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      }),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data.choices?.[0]?.message?.content || null;
  } catch { return null; }
}

// ── Groq — OpenAI-compatible endpoint, fast inference ─────
async function callGroqAPI(messages, systemPrompt) {
  const cfg = loadSettings();
  if (!cfg.groqKey) return null;
  try {
    const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${cfg.groqKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: SAGE_MAX_TOKENS,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      }),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data.choices?.[0]?.message?.content || null;
  } catch { return null; }
}

// ── Gemini (Google) ───────────────────────────────────────
async function callGeminiAPI(messages, systemPrompt) {
  const cfg = loadSettings();
  if (!cfg.geminiKey) return null;
  try {
    // Convert chat history to Gemini format
    const contents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${cfg.geminiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { maxOutputTokens: SAGE_MAX_TOKENS },
        }),
      }
    );
    if (!resp.ok) return null;
    const data = await resp.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch { return null; }
}

// ── AI router — preferred provider first, then cascade ────
async function callSageAI(messages, systemPrompt) {
  const cfg = loadSettings();
  const pref = cfg.preferredAI || 'auto';

  // Build ordered list of providers to try
  const all = [
    { id: 'anthropic', fn: callAnthropicAPI, has: !!cfg.anthropicKey },
    { id: 'groq',      fn: callGroqAPI,      has: !!cfg.groqKey      },
    { id: 'gemini',    fn: callGeminiAPI,    has: !!cfg.geminiKey    },
    { id: 'openai',    fn: callOpenAIAPI,    has: !!cfg.openaiKey    },
  ];

  let ordered;
  if (pref === 'auto') {
    ordered = all.filter(p => p.has);
  } else {
    const preferred = all.find(p => p.id === pref && p.has);
    const rest      = all.filter(p => p.id !== pref && p.has);
    ordered = preferred ? [preferred, ...rest] : rest;
  }

  let lastError = null;
  for (const provider of ordered) {
    const result = await provider.fn(messages, systemPrompt);
    if (result && !result.startsWith('[API error') && !result.startsWith('[Network')) {
      return result;
    }
    if (result) lastError = result;
  }
  return lastError || '[No AI provider configured. Add an API key in Settings.]';
}

// ── Chat system prompt ────────────────────────────────────
function buildChatSystemPrompt() {
  const ctx = buildSageContext();
  return `You are Sage, an intelligent personal assistant embedded in a productivity HUD. You have full access to the user's tasks, finance, goals, and reminders. Answer accurately and concisely — like a trusted advisor, not a cheerleader. Max 200 words unless the user asks for detail.

If asked to take an action (add a task, create a reminder, etc.), explain that you can't modify data directly, and tell them which tab/form to use.

Current date: ${ctx.date}
User: ${ctx.user}

USER DATA:
${JSON.stringify(ctx, null, 2)}`;
}

// ── Chat: append message ──────────────────────────────────
function appendChatMessage(role, content, isLoading = false) {
  const msg = document.createElement('div');
  msg.className = `sage-msg sage-msg--${role === 'user' ? 'user' : 'sage'}${isLoading ? ' sage-msg--loading' : ''}`;

  const roleEl = document.createElement('span');
  roleEl.className = 'sage-msg-role';
  roleEl.textContent = role === 'user' ? 'YOU' : 'SAGE';

  const contentEl = document.createElement('div');
  contentEl.className = 'sage-msg-content';
  contentEl.textContent = isLoading ? '· · ·' : content;

  msg.appendChild(roleEl);
  msg.appendChild(contentEl);
  sageChatMessagesEl.appendChild(msg);
  sageChatMessagesEl.scrollTop = sageChatMessagesEl.scrollHeight;
  return msg;
}

// ── Chat: toggle panel ────────────────────────────────────
function toggleSageChatPanel() {
  chatExpanded = !chatExpanded;
  sageChatPanelEl.classList.toggle('hidden', !chatExpanded);
  sageChatToggleBtnEl.classList.toggle('open', chatExpanded);
  sageChatToggleBtnEl.textContent = chatExpanded ? '↓' : '↑';
  if (chatExpanded) sageChatMessagesEl.scrollTop = sageChatMessagesEl.scrollHeight;
}

// ── Chat: rule-based fallback ─────────────────────────────
function ruleBasedSageResponse(text) {
  const q = text.toLowerCase().trim();
  loadTasks();
  const name = loadSettings().displayName || 'sir';

  // ── Conversational / personality (checked FIRST) ─────────
  if (/^(hi|hey|hello|good morning|good evening|good afternoon|sup|yo)\b/.test(q)) {
    const hour = new Date().getHours();
    const tod  = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    return `${tod}, ${name}. Systems online. What can I do for you?`;
  }

  if (/how are you|how('re| are) you doing|you okay|you good/.test(q)) {
    return `All systems operational, ${name}. Ready to assist.`;
  }

  if (/who are you|what are you|introduce yourself/.test(q)) {
    return `I'm Sage — your personal command interface. I manage your tasks, track your finances, monitor your goals, and control your smart home. Add an Anthropic API key in Settings to unlock full AI reasoning.`;
  }

  if (/what can you do|your capabilities|what do you do|help me|how.*help/.test(q)) {
    return `Here's what I can do:\n· Tasks — add, track, prioritise, mark complete\n· Finance — log income/expenses, track budgets, sync bank alerts\n· Goals — set targets, track progress, flag at-risk goals\n· Smart Home — control Smartlife/Tuya devices by voice\n· Calendar — see everything at a glance\n\nFor full AI responses, add your Anthropic key in Settings → AI API Keys.`;
  }

  if (/thank you|thanks|good job|well done|nice/.test(q)) {
    return `Always at your service, ${name}.`;
  }

  if (/\bsorry\b|my bad|apolog/.test(q)) {
    return `No need to apologise. What would you like me to help with?`;
  }

  if (/^(ok|okay|got it|understood|sure|fine|alright)$/.test(q)) {
    return `Standing by.`;
  }

  if (/bye|goodbye|see you|shut down|go to sleep/.test(q)) {
    return `Understood. I'll be here when you need me, ${name}.`;
  }

  // ── Data queries (only match clear intent) ───────────────

  if (/focus|priorit|what.*today|today.*task|should i.*work|overdue|urgent/.test(q)) {
    const items = [...tasks.filter(t => isOverdue(t)), ...tasks.filter(t => isDueToday(t)), ...tasks.filter(t => t.priority === 'Urgent' && t.status === 'pending')];
    const unique = [...new Map(items.map(t => [t.id, t])).values()].filter(t => t.status === 'pending').slice(0, 3);
    if (unique.length === 0) return 'No urgent items right now. Good time to make progress on a goal.';
    return `Top priorities:\n${unique.map((t, i) => `${i+1}. ${t.title} [${isOverdue(t) ? 'OVERDUE' : t.priority}]`).join('\n')}`;
  }

  if (/task|to.?do|pending|complete/.test(q)) {
    const pending  = tasks.filter(t => t.status === 'pending').length;
    const done     = tasks.filter(t => t.status === 'complete').length;
    const overdue  = tasks.filter(t => isOverdue(t)).length;
    return `You have ${pending} pending task${pending !== 1 ? 's' : ''}${overdue ? ` (${overdue} overdue)` : ''} and ${done} completed.`;
  }

  if (/spend|financ|money|budget|income|expens|saving|how much/.test(q)) {
    const fin = getMonthFinanceData(new Date());
    const cats = Object.entries(fin.byCategory).sort((a,b) => b[1]-a[1]);
    const top  = cats[0];
    return `This month: Income ${formatCurrency(fin.totalIncome)}, Spent ${formatCurrency(fin.totalExpenses)}, Saved ${formatCurrency(fin.saved)} (${fin.rate.toFixed(1)}%).${top ? `\nTop spend: ${top[0]} at ${formatCurrency(top[1])}.` : ''}`;
  }

  if (/goal|target|progress|track/.test(q)) {
    const goals = loadGoals();
    if (goals.length === 0) return 'No goals set yet. Head to the Goals tab to add one.';
    const risk = goals.filter(g => getGoalStatus(g).label === 'AT RISK');
    if (risk.length > 0) return `${risk.length} goal(s) at risk: ${risk.map(g => g.title).join(', ')}.`;
    return `${goals.length} active goal(s), ${goals.filter(g => getGoalStatus(g).label === 'ON TRACK').length} on track.`;
  }

  if (/bill|due|remind|upcoming|calendar|schedule/.test(q)) {
    const items = getUpcomingItems(7);
    if (items.length === 0) return 'Nothing due in the next 7 days.';
    return `Coming up:\n${items.slice(0,4).map(i => `· ${i.title} — ${i.daysUntil === 0 ? 'TODAY' : `in ${i.daysUntil}d`}`).join('\n')}`;
  }

  if (/summar|overview|briefing|month|this week/.test(q)) {
    const fin   = getMonthFinanceData(new Date());
    const goals = loadGoals();
    return `Monthly snapshot:\n· ${tasks.filter(t=>t.status==='complete').length} tasks done, ${tasks.filter(t=>t.status==='pending').length} pending\n· Saved ${formatCurrency(fin.saved)} (${fin.rate.toFixed(1)}%)\n· ${goals.length} goals tracked\n· ${getUpcomingItems(7).length} upcoming items`;
  }

  if (/export|download.*data|backup/.test(q)) {
    exportAllData();
    return 'Data exported. Check your downloads folder.';
  }

  if (/stress|overwhelm|overload|too much/.test(q)) {
    const overdue   = tasks.filter(t => isOverdue(t)).length;
    const urgent    = tasks.filter(t => t.priority === 'Urgent' && t.status === 'pending').length;
    const riskGoals = loadGoals().filter(g => getGoalStatus(g).label === 'AT RISK').length;
    if (overdue >= 3 || urgent >= 3 || riskGoals >= 2)
      return `Load is heavy: ${overdue} overdue, ${urgent} urgent, ${riskGoals} at-risk goals. Consider dropping low-priority items.`;
    return 'Load looks manageable. Stay focused on your top 3.';
  }

  // ── Catch-all ─────────────────────────────────────────────
  return `I didn't quite catch that, ${name}. For full AI conversation, add your Anthropic API key in Settings → AI API Keys.\n\nOr try asking me:\n· "What should I focus on today?"\n· "How are my finances this month?"\n· "What's coming up this week?"`;
}

// ── Chat: send ────────────────────────────────────────────
async function sendSageMessage() {
  const text = sageInputEl.value.trim();
  if (!text) return;
  sageInputEl.value = '';
  sageSendBtnEl.disabled = true;

  if (!chatExpanded) toggleSageChatPanel();
  appendChatMessage('user', text);
  chatHistory.push({ role: 'user', content: text });
  if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

  const cfg = loadSettings();
  const hasKey = !!(cfg.anthropicKey || cfg.groqKey || cfg.geminiKey || cfg.openaiKey);

  if (!hasKey) {
    const fallbackReply = ruleBasedSageResponse(text);
    appendChatMessage('assistant', fallbackReply);
    sageSendBtnEl.disabled = false;
    sageSay(fallbackReply, () => { wakeWordCooldown = false; setTimeout(initWakeWord, 300); });
    return;
  }

  const loadingMsg = appendChatMessage('assistant', '', true);
  const system = buildChatSystemPrompt();
  const response = await callSageAI(chatHistory, system);
  loadingMsg.remove();

  const reply = (response && !response.startsWith('[')) ? response : ruleBasedSageResponse(text);
  appendChatMessage('assistant', reply);
  chatHistory.push({ role: 'assistant', content: reply });
  sageSendBtnEl.disabled = false;
  // Resume wake word only after Sage finishes speaking the response
  sageSay(reply, () => { wakeWordCooldown = false; setTimeout(initWakeWord, 300); });
}

// ── Alerts ────────────────────────────────────────────────
function getAlertDismissals() {
  try { return JSON.parse(localStorage.getItem(`alerts:dismissed:${getTodayStr()}`)) || []; } catch { return []; }
}

function saveAlertDismissal(id) {
  const d = getAlertDismissals(); d.push(id);
  localStorage.setItem(`alerts:dismissed:${getTodayStr()}`, JSON.stringify(d));
}

function generateAlerts() {
  const dismissed = getAlertDismissals();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const alerts = [];

  // Overdue 3+ days
  tasks.forEach(task => {
    if (task.status !== 'pending' || !task.dueDate) return;
    const d = Math.round((today - new Date(task.dueDate + 'T00:00:00')) / 86400000);
    if (d >= 3) alerts.push({ id: `task_ov_${task.id}`, type: 'warn', text: `"${task.title}" overdue by ${d} days. Still relevant?` });
  });

  // Spending spike > 40%
  const now = new Date();
  const { byCategory } = getMonthFinanceData(now);
  const { byCategory: lastCat } = getMonthFinanceData(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  Object.entries(byCategory).forEach(([cat, amt]) => {
    const last = lastCat[cat] || 0;
    if (last > 0 && (amt - last) / last > 0.4) {
      const pct = Math.round((amt - last) / last * 100);
      alerts.push({ id: `spend_${cat.toLowerCase()}_${getTodayStr().slice(0,7)}`, type: 'warn', text: `${cat} spend is ${pct}% above last month (${formatCurrency(amt)} vs ${formatCurrency(last)}).` });
    }
  });

  // Bills due today or tomorrow
  loadBills().filter(b => b.active !== false).forEach(bill => {
    const d = getDaysUntilDue(bill);
    if (d === 0) alerts.push({ id: `bill_today_${bill.id}`, type: 'danger', text: `${bill.name} is due TODAY — ${formatCurrency(bill.amount)}.` });
    else if (d === 1) alerts.push({ id: `bill_tmrw_${bill.id}`, type: 'warn', text: `${bill.name} is due tomorrow — ${formatCurrency(bill.amount)}.` });
  });

  // Goals at risk
  loadGoals().forEach(goal => {
    if (goal.currentValue >= goal.targetValue) return;
    if (getGoalStatus(goal).label === 'AT RISK') {
      alerts.push({ id: `goal_risk_${goal.id}`, type: 'danger', text: `Goal "${goal.title}" at risk — ${getGoalPaceText(goal)}.` });
    }
  });

  return alerts.filter(a => !dismissed.includes(a.id));
}

function renderAlerts() {
  if (!alertsStripEl) return;
  const alerts = generateAlerts();
  alertsStripEl.innerHTML = '';
  alertsStripEl.classList.toggle('hidden', alerts.length === 0);
  alerts.forEach(alert => {
    const item = document.createElement('div');
    item.className = `alert-item${alert.type === 'danger' ? ' alert--danger' : ''}`;
    const icon = document.createElement('span');
    icon.className = 'alert-icon';
    icon.textContent = alert.type === 'danger' ? '⚠' : '·';
    const textEl = document.createElement('span');
    textEl.className = 'alert-text';
    textEl.textContent = alert.text;
    const dismiss = document.createElement('button');
    dismiss.className = 'alert-dismiss';
    dismiss.textContent = '×';
    dismiss.addEventListener('click', () => { saveAlertDismissal(alert.id); renderAlerts(); });
    item.appendChild(icon); item.appendChild(textEl); item.appendChild(dismiss);
    alertsStripEl.appendChild(item);
  });
}

// ── Suggestions ───────────────────────────────────────────
function getSuggestionDismissals() {
  try { return JSON.parse(localStorage.getItem(`suggestions:dismissed:${getTodayStr()}`)) || []; } catch { return []; }
}

function saveSuggestionDismissal(id) {
  const d = getSuggestionDismissals(); d.push(id);
  localStorage.setItem(`suggestions:dismissed:${getTodayStr()}`, JSON.stringify(d));
}

function generateRuleBasedSuggestions() {
  const dismissed = getSuggestionDismissals();
  const suggestions = [];
  const pending = tasks.filter(t => t.status === 'pending');
  const low = pending.filter(t => t.priority === 'Low');
  const fin = getMonthFinanceData(new Date());

  if (low.length >= 4)
    suggestions.push({ id: 'sugg_low', text: `You have ${low.length} low-priority tasks. Consider dropping a few to sharpen focus.` });

  const stuck = loadGoals().filter(g => {
    if (!g.createdAt) return false;
    return Math.round((new Date() - new Date(g.createdAt)) / 86400000) > 7 && g.currentValue === 0;
  });
  if (stuck.length > 0)
    suggestions.push({ id: `sugg_stuck_${stuck[0].id}`, text: `"${stuck[0].title}" has no progress yet. What's one small step for today?` });

  if (fin.totalIncome > 0 && fin.rate >= 25)
    suggestions.push({ id: `sugg_save_${getTodayStr().slice(0,7)}`, text: `Strong ${fin.rate.toFixed(0)}% savings rate this month. Consider allocating the surplus to a goal.` });

  const overdueCount = tasks.filter(t => isOverdue(t)).length;
  if (overdueCount >= 5)
    suggestions.push({ id: `sugg_ov_${getTodayStr()}`, text: `${overdueCount} overdue tasks. A 20-minute triage session could clear your backlog.` });

  const noGoals = loadGoals().length === 0 && tasks.length >= 5;
  if (noGoals)
    suggestions.push({ id: 'sugg_no_goals', text: 'You have tasks but no goals set. Add a goal in the Goals tab to give your tasks direction.' });

  return suggestions.filter(s => !dismissed.includes(s.id)).slice(0, 3);
}

function renderSuggestions() {
  if (!sageSuggestionsSectionEl) return;
  const suggestions = generateRuleBasedSuggestions();
  sageSuggestionsSectionEl.innerHTML = '';
  sageSuggestionsSectionEl.classList.toggle('hidden', suggestions.length === 0);
  if (suggestions.length === 0) return;

  const title = document.createElement('div');
  title.className = 'sage-sugg-title';
  title.textContent = 'SAGE SUGGESTS';
  sageSuggestionsSectionEl.appendChild(title);

  suggestions.forEach(sugg => {
    const item = document.createElement('div');
    item.className = 'sage-suggestion-item';
    const textEl = document.createElement('span');
    textEl.className = 'sage-suggestion-text';
    textEl.textContent = sugg.text;
    const dis = document.createElement('button');
    dis.className = 'sage-suggestion-dismiss';
    dis.textContent = '×';
    dis.addEventListener('click', () => { saveSuggestionDismissal(sugg.id); renderSuggestions(); });
    item.appendChild(textEl);
    item.appendChild(dis);
    sageSuggestionsSectionEl.appendChild(item);
  });
}

// ── AI Morning Briefing ───────────────────────────────────
function renderAIBriefing(text) {
  const card = document.getElementById('briefingCard');
  if (!card) return;
  let el = card.querySelector('.ai-briefing-content');
  if (!el) { el = document.createElement('div'); el.className = 'ai-briefing-content'; card.appendChild(el); }
  el.textContent = text;
}

async function generateAIBriefing() {
  const cfg = loadSettings();
  if (!cfg.anthropicKey && !cfg.openaiKey) return;
  const card = document.getElementById('briefingCard');
  if (!card) return;

  const loading = document.createElement('div');
  loading.className = 'ai-briefing-loading';
  loading.textContent = 'SAGE GENERATING BRIEFING...';
  card.appendChild(loading);

  const ctx = buildSageContext();
  const system = `You are Sage, an AI personal assistant. Generate a concise morning briefing using EXACTLY this format — fill brackets with real data, no extra commentary, no markdown, no asterisks:

TODAY'S FOCUS
  1. [top urgent/overdue task or most important pending task]
  2. [second task]
  3. [third task, or "Nothing else urgent" if fewer than 3 pending]

COMING UP
  · [reminder or bill due in 1-3 days, or "Nothing due soon"]

FINANCES
  · [savings rate + whether on track or needs attention]

GOALS
  · [most at-risk goal + one specific daily action]

SAGE SAYS
  · [one sharp observation — max 1 sentence, no motivational fluff]

Max 160 words total. No extra lines.`;

  const result = await callSageAI(
    [{ role: 'user', content: `User: ${ctx.user}. Date: ${ctx.date}. Data: ${JSON.stringify(ctx)}` }],
    system
  );
  loading.remove();
  if (result && !result.startsWith('[API error') && !result.startsWith('[Network')) {
    renderAIBriefing(result);
  }
}

// ── Data export ───────────────────────────────────────────
function exportAllData() {
  const cfg = loadSettings();
  const data = {
    exportedAt:  new Date().toISOString(),
    tasks:       loadTasks(),
    income:      loadIncome(),
    expenses:    loadExpenses(),
    bills:       loadBills(),
    goals:       loadGoals(),
    reminders:   loadReminders(),
    weeklyPlan:  (() => { try { return JSON.parse(localStorage.getItem('weeklyPlan')); } catch { return null; } })(),
    settings:    { currency: cfg.currency, displayName: cfg.displayName },
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `sage-export-${getTodayStr()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ── Phase 4 event listeners ───────────────────────────────
sageSendBtnEl.addEventListener('click', sendSageMessage);
sageInputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendSageMessage(); }
});
sageChatToggleBtnEl.addEventListener('click', toggleSageChatPanel);
if (exportDataBtnEl) exportDataBtnEl.addEventListener('click', exportAllData);

// ── Phase 4 init ──────────────────────────────────────────
function initPhase4() {
  loadTasks();
  renderAlerts();
  renderSuggestions();
  setTimeout(generateAIBriefing, 600);
}

// ══════════════════════════════════════════════════════════
//  PHASE 5 — BANK MONITORING (Gmail + CSV)
// ══════════════════════════════════════════════════════════

const BANK_SYNC_KEY = 'bank:sync';

function loadBankSync() {
  try { return JSON.parse(localStorage.getItem(BANK_SYNC_KEY)) || { processedIds: [], lastSync: null }; }
  catch { return { processedIds: [], lastSync: null }; }
}
function saveBankSync(data) { localStorage.setItem(BANK_SYNC_KEY, JSON.stringify(data)); }

// ── Gmail status UI ───────────────────────────────────────
function updateGmailStatusUI(cfg) {
  const labelEl = document.getElementById('gmailStatusLabel');
  const btnEl   = document.getElementById('gmailConnectBtn');
  const aboutEl = document.getElementById('bankSyncStatusLabel');
  if (!labelEl) return;
  if (cfg && cfg.gmailConnected) {
    const sync = loadBankSync();
    const timeStr = sync.lastSync
      ? new Date(sync.lastSync).toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })
      : 'never';
    labelEl.textContent = `Connected · synced ${timeStr}`;
    labelEl.classList.add('connected');
    if (btnEl) { btnEl.textContent = '[ DISCONNECT ]'; btnEl.classList.add('connected'); }
    if (aboutEl) aboutEl.textContent = 'Gmail sync active (IDFC First Bank)';
  } else {
    labelEl.textContent = 'Not connected';
    labelEl.classList.remove('connected');
    if (btnEl) { btnEl.textContent = '[ CONNECT GMAIL ]'; btnEl.classList.remove('connected'); }
    if (aboutEl) aboutEl.textContent = 'Manual + Gmail sync (not connected)';
  }
}

// ── Google OAuth ──────────────────────────────────────────
let gmailTokenClient = null;

function initGmailOAuth() {
  const cfg = loadSettings();
  if (!cfg.googleClientId) return;
  if (typeof google === 'undefined' || !google.accounts) {
    setTimeout(initGmailOAuth, 1000);
    return;
  }
  gmailTokenClient = google.accounts.oauth2.initTokenClient({
    client_id: cfg.googleClientId,
    scope: 'https://www.googleapis.com/auth/gmail.readonly',
    callback: async (tokenResponse) => {
      if (tokenResponse.error) { alert('Gmail auth failed: ' + tokenResponse.error); return; }
      const c = loadSettings();
      c.gmailAccessToken = tokenResponse.access_token;
      c.gmailConnected   = true;
      saveSettings(c);
      updateGmailStatusUI(c);
      await syncBankEmails();
    }
  });
}

function connectGmail() {
  const cfg = loadSettings();
  if (cfg.gmailConnected) {
    const c = loadSettings();
    c.gmailConnected   = false;
    c.gmailAccessToken = '';
    saveSettings(c);
    updateGmailStatusUI(c);
    return;
  }
  if (!gmailTokenClient) {
    if (!cfg.googleClientId) { alert('Please enter your Google Client ID in Settings first.'); return; }
    initGmailOAuth();
    setTimeout(connectGmail, 1200);
    return;
  }
  gmailTokenClient.requestAccessToken();
}

// ── IDFC email parser ─────────────────────────────────────
function parseIdfcEmail(body) {
  const debitMatch  = body.match(/debited.*?(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d*)/i);
  const creditMatch = body.match(/credited.*?(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d*)/i);
  if (!debitMatch && !creditMatch) return null;

  const isDebit = !!debitMatch;
  const amountStr = isDebit ? debitMatch[1] : creditMatch[1];
  const amount = parseFloat(amountStr.replace(/,/g, ''));
  if (isNaN(amount) || amount <= 0) return null;

  const merchantMatch = body.match(/(?:at|to|for)\s+([A-Z0-9][A-Z0-9 .\-&]{2,30}?)(?:\s+on|\s+via|\s+ref|\.|\n|$)/i);
  const merchant = merchantMatch ? merchantMatch[1].trim() : (isDebit ? 'DEBIT' : 'CREDIT');

  const dateMatch = body.match(/(\d{2})[\/\-](\w{2,3})[\/\-](\d{4})/);
  let date = new Date().toISOString().slice(0, 10);
  if (dateMatch) {
    try {
      const d = new Date(`${dateMatch[1]} ${dateMatch[2]} ${dateMatch[3]}`);
      if (!isNaN(d)) date = d.toISOString().slice(0, 10);
    } catch {}
  }

  return { type: isDebit ? 'debit' : 'credit', amount, merchant, date };
}

// ── Gmail email sync ──────────────────────────────────────
async function syncBankEmails() {
  const cfg = loadSettings();
  if (!cfg.gmailConnected || !cfg.gmailAccessToken) return;

  const sync = loadBankSync();
  const newDebits = [];

  try {
    const listRes = await fetch(
      'https://gmail.googleapis.com/gmail/v1/users/me/messages?q=from:alerts%40idfcfirstbank.com+OR+from:noreply%40idfcfirstbank.com&maxResults=25',
      { headers: { Authorization: `Bearer ${cfg.gmailAccessToken}` } }
    );
    if (!listRes.ok) {
      if (listRes.status === 401) {
        const c = loadSettings(); c.gmailConnected = false; c.gmailAccessToken = '';
        saveSettings(c); updateGmailStatusUI(c);
      }
      return;
    }
    const listData = await listRes.json();
    const messages = listData.messages || [];

    for (const msg of messages) {
      if (sync.processedIds.includes(msg.id)) continue;

      const msgRes = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=full`,
        { headers: { Authorization: `Bearer ${cfg.gmailAccessToken}` } }
      );
      if (!msgRes.ok) continue;
      const msgData = await msgRes.json();

      // Decode body
      let body = '';
      const parts = msgData.payload.parts || [msgData.payload];
      for (const part of parts) {
        if (part.mimeType === 'text/plain' && part.body && part.body.data) {
          body += atob(part.body.data.replace(/-/g, '+').replace(/_/g, '/'));
        }
      }
      if (!body && msgData.payload.body && msgData.payload.body.data) {
        body = atob(msgData.payload.body.data.replace(/-/g, '+').replace(/_/g, '/'));
      }

      const parsed = parseIdfcEmail(body);
      if (parsed) {
        const id = `idfc_${msg.id}`;
        if (parsed.type === 'debit') {
          const exp = { id, title: parsed.merchant, amount: parsed.amount, date: parsed.date, category: 'Other', source: 'gmail' };
          localStorage.setItem(EXPENSE_PREFIX + id, JSON.stringify(exp));
          newDebits.push(parsed);
        } else {
          const inc = { id, source: `IDFC Credit: ${parsed.merchant}`, amount: parsed.amount, date: parsed.date, type: 'Other' };
          localStorage.setItem(INCOME_PREFIX + id, JSON.stringify(inc));
        }
      }
      sync.processedIds.push(msg.id);
    }

    sync.lastSync = new Date().toISOString();
    saveBankSync(sync);
    updateGmailStatusUI(cfg);

    // Fire alerts for new debits
    if (newDebits.length > 0) {
      addBankDebitAlerts(newDebits);
      renderAlerts();
    }
  } catch (err) {
    console.warn('Gmail sync error:', err);
  }
}

function addBankDebitAlerts(debits) {
  const today = getTodayStr();
  const key = `alerts:dismissed:${today}`;
  const dismissed = JSON.parse(localStorage.getItem(key) || '[]');

  if (debits.length >= 3) {
    const alertId = `bank_bulk_${today}`;
    if (!dismissed.includes(alertId)) {
      // stored as temp session alert — render directly
    }
  }
}

// ── CSV Import ────────────────────────────────────────────
function parseIdfcCsv(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];

  const rows = [];
  // Skip header row(s) — find the row with "Date" or "Value Date"
  let startIdx = 0;
  for (let i = 0; i < Math.min(5, lines.length); i++) {
    if (/date/i.test(lines[i]) && /debit|credit/i.test(lines[i])) { startIdx = i + 1; break; }
  }

  for (let i = startIdx; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
    if (cols.length < 4) continue;

    // IDFC format: Date, Value Date, Description, Debit, Credit, Balance
    const rawDate    = cols[0] || cols[1];
    const description = cols[2] || cols[1] || 'Transaction';
    const debitStr   = cols[3] || '';
    const creditStr  = cols[4] || '';

    const debit  = parseFloat(debitStr.replace(/,/g, ''))  || 0;
    const credit = parseFloat(creditStr.replace(/,/g, '')) || 0;
    if (debit === 0 && credit === 0) continue;

    // Parse date
    let date = new Date().toISOString().slice(0, 10);
    const dm = rawDate.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
    if (dm) {
      const yr = dm[3].length === 2 ? '20' + dm[3] : dm[3];
      date = `${yr}-${dm[2].padStart(2,'0')}-${dm[1].padStart(2,'0')}`;
    }

    rows.push({ date, description, debit, credit });
  }
  return rows;
}

function showCsvPreview(rows) {
  const container = document.getElementById('csvPreviewContainer');
  if (!container) return;
  if (rows.length === 0) { container.innerHTML = '<p class="settings-note" style="color:var(--accent-orange)">No valid rows found. Check CSV format.</p>'; return; }

  const preview = rows.slice(0, 10);
  let html = `<table class="csv-preview-table"><thead><tr><th>DATE</th><th>DESCRIPTION</th><th>DEBIT</th><th>CREDIT</th></tr></thead><tbody>`;
  preview.forEach(r => {
    html += `<tr><td>${r.date}</td><td>${r.description.substring(0,30)}</td><td>${r.debit > 0 ? r.debit.toFixed(2) : ''}</td><td>${r.credit > 0 ? r.credit.toFixed(2) : ''}</td></tr>`;
  });
  html += `</tbody></table>`;
  if (rows.length > 10) html += `<p class="settings-note">${rows.length} total rows — showing first 10</p>`;
  html += `<button class="hud-btn hud-btn--accent csv-confirm-btn" id="csvConfirmBtn">[ IMPORT ${rows.length} ROWS ]</button>`;
  container.innerHTML = html;

  document.getElementById('csvConfirmBtn').addEventListener('click', () => {
    importCsvRows(rows);
    container.innerHTML = `<p class="settings-note" style="color:var(--accent-green)">✓ Imported ${rows.length} transactions</p>`;
  });
}

function importCsvRows(rows) {
  rows.forEach(row => {
    const id = `csv_${row.date}_${Math.random().toString(36).slice(2,8)}`;
    if (row.debit > 0) {
      const exp = { id, title: row.description.substring(0, 40), amount: row.debit, date: row.date, category: 'Other', source: 'csv' };
      localStorage.setItem(EXPENSE_PREFIX + id, JSON.stringify(exp));
    } else if (row.credit > 0) {
      const inc = { id, source: row.description.substring(0, 40), amount: row.credit, date: row.date, type: 'Other' };
      localStorage.setItem(INCOME_PREFIX + id, JSON.stringify(inc));
    }
  });
  renderFinanceView();
}

// ── Bank sync init ────────────────────────────────────────
function initBankSync() {
  const cfg = loadSettings();
  updateGmailStatusUI(cfg);
  if (cfg.gmailConnected && cfg.gmailAccessToken) {
    initGmailOAuth();
    setTimeout(syncBankEmails, 2000);
  }

  // CSV form toggle
  const toggleCsvBtn = document.getElementById('toggleCsvBtn');
  const csvFormBody  = document.getElementById('csvFormBody');
  if (toggleCsvBtn && csvFormBody) {
    toggleCsvBtn.addEventListener('click', () => toggleFormBody(csvFormBody, toggleCsvBtn));
  }

  // CSV import button
  const csvImportBtn = document.getElementById('csvImportBtn');
  const csvFileInput = document.getElementById('csvFileInput');
  if (csvImportBtn && csvFileInput) {
    csvImportBtn.addEventListener('click', () => {
      const file = csvFileInput.files[0];
      if (!file) { alert('Please select a CSV file first.'); return; }
      const reader = new FileReader();
      reader.onload = e => { const rows = parseIdfcCsv(e.target.result); showCsvPreview(rows); };
      reader.readAsText(file);
    });
  }

  // Gmail connect button
  const gmailBtn = document.getElementById('gmailConnectBtn');
  if (gmailBtn) gmailBtn.addEventListener('click', connectGmail);
}

// ══════════════════════════════════════════════════════════
//  PHASE 5 — SMART HOME (Tuya / Smartlife)
// ══════════════════════════════════════════════════════════

const HOME_PREFIX = 'home:device:';
let tuyaToken    = null;
let tuyaTokenExp = 0;
let homeRefreshInterval = null;

function loadHomeDevices() {
  const devices = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(HOME_PREFIX)) {
      try { devices.push(JSON.parse(localStorage.getItem(key))); } catch {}
    }
  }
  return devices;
}
function saveHomeDevice(d) { localStorage.setItem(HOME_PREFIX + d.id, JSON.stringify(d)); }
function deleteHomeDevice(id) { localStorage.removeItem(HOME_PREFIX + id); }

// ── Tuya HMAC-SHA256 signing ──────────────────────────────
async function hmacSha256Hex(key, msg) {
  const enc  = new TextEncoder();
  const k    = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig  = await crypto.subtle.sign('HMAC', k, enc.encode(msg));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2,'0')).join('');
}

async function getTuyaToken() {
  const cfg = loadSettings();
  if (!cfg.tuyaAccessId || !cfg.tuyaSecret) return null;
  if (tuyaToken && Date.now() < tuyaTokenExp) return tuyaToken;

  const accessId = cfg.tuyaAccessId;
  const secret   = cfg.tuyaSecret;
  const endpoint = cfg.tuyaEndpoint || 'https://openapi.tuyain.com';
  const endpointHost = endpoint.replace(/^https?:\/\//, '');
  const ts       = Date.now().toString();
  const nonce    = Math.random().toString(36).slice(2);
  const path     = '/v1.0/token?grant_type=1';

  const emptyContentHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
  const stringToSign = `GET\n${emptyContentHash}\n\n${path}`;
  const strToSign = accessId + ts + nonce + stringToSign;
  const sign = (await hmacSha256Hex(secret, strToSign)).toUpperCase();

  try {
    const res = await fetch(`/api/tuya${path}`, {
      headers: {
        'client_id': accessId,
        't': ts,
        'sign_method': 'HMAC-SHA256',
        'sign': sign,
        'nonce': nonce,
        'x-tuya-endpoint': endpointHost,
      }
    });
    const data = await res.json();
    if (data.success && data.result) {
      tuyaToken    = data.result.access_token;
      tuyaTokenExp = Date.now() + (data.result.expire_time || 7200) * 1000 - 60000;
      return tuyaToken;
    }
  } catch (err) {
    console.warn('Tuya token error:', err);
  }
  return null;
}

async function tuyaRequest(method, path, body) {
  const cfg   = loadSettings();
  const token = await getTuyaToken();
  if (!token) return null;

  const accessId = cfg.tuyaAccessId;
  const secret   = cfg.tuyaSecret;
  const endpoint = cfg.tuyaEndpoint || 'https://openapi.tuyain.com';
  const endpointHost = endpoint.replace(/^https?:\/\//, '');
  const ts       = Date.now().toString();
  const nonce    = Math.random().toString(36).slice(2);
  const bodyStr  = body ? JSON.stringify(body) : '';

  const contentHash = bodyStr
    ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(bodyStr)))).map(b => b.toString(16).padStart(2,'0')).join('')
    : 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

  const strToSign = `${method}\n${contentHash}\n\n${path}`;
  const signStr   = accessId + token + ts + nonce + strToSign;
  const sign      = (await hmacSha256Hex(secret, signStr)).toUpperCase();

  try {
    const res = await fetch(`/api/tuya${path}`, {
      method,
      headers: {
        'client_id': accessId,
        'access_token': token,
        't': ts,
        'sign_method': 'HMAC-SHA256',
        'sign': sign,
        'nonce': nonce,
        'Content-Type': 'application/json',
        'x-tuya-endpoint': endpointHost,
      },
      body: bodyStr || undefined,
    });
    return await res.json();
  } catch (err) {
    console.warn('Tuya request error:', err);
    return null;
  }
}

async function fetchTuyaDevices() {
  const syncEl = document.getElementById('tuyaSyncStatus');
  if (syncEl) syncEl.textContent = 'Syncing...';

  // Tuya caps each page at ~20 devices regardless of page_size — follow
  // last_row_key/has_more until every device has been fetched.
  let allDevices = [];
  let lastRowKey = '';
  let hasMore    = true;
  let guard      = 0;

  while (hasMore && guard < 50) {
    guard++;
    const res = await tuyaRequest('GET', `/v1.0/iot-01/associated-users/devices?last_row_key=${encodeURIComponent(lastRowKey)}&page_size=50`);
    if (!res || !res.success) {
      if (syncEl) { syncEl.textContent = 'Sync failed — check credentials'; syncEl.classList.remove('connected'); }
      return;
    }
    const pageDevices = (res.result && res.result.devices) || [];
    allDevices = allDevices.concat(pageDevices);
    hasMore    = !!(res.result && res.result.has_more);
    lastRowKey = (res.result && res.result.last_row_key) || '';
    if (!lastRowKey) break;
  }

  allDevices.forEach(d => {
    const type       = guessTuyaDeviceType(d.name, d.product_name || '');
    const switchCode = guessSwitchCode(d.status);
    const existing   = loadHomeDevices().find(x => x.tuyaDeviceId === d.id);

    // Read real on/off state from the status array Tuya returns during sync.
    // Fallback to existing state (so manual overrides survive re-sync), then
    // 'unknown' only if there's truly nothing to go on.
    let state;
    if (!d.online) {
      state = 'offline';
    } else {
      const sw = d.status ? d.status.find(s => s.code === switchCode) : null;
      if (sw != null) {
        state = sw.value ? 'on' : 'off';
      } else {
        state = existing ? existing.state : 'unknown';
      }
    }

    const dev = {
      id: existing ? existing.id : 'tuya_' + d.id,
      name: d.name,
      room: existing ? existing.room : 'Home',
      type,
      tuyaDeviceId: d.id,
      switchCode,
      state,
      // Preserve activation; new devices start inactive so the user picks only
      // the ones they want to control (avoids Tuya quota errors).
      active: existing ? (existing.active !== false ? true : false) : false,
    };
    saveHomeDevice(dev);
  });

  if (syncEl) { syncEl.textContent = `${allDevices.length} devices synced`; syncEl.classList.add('connected'); }
  renderHomeView();
}

function guessTuyaDeviceType(name, product) {
  const combined = (name + ' ' + product).toLowerCase();
  if (/light|lamp|bulb|led/.test(combined)) return 'light';
  if (/fan|ceiling/.test(combined))         return 'fan';
  if (/ac|air|condition/.test(combined))    return 'ac';
  if (/tv|screen|display/.test(combined))   return 'tv';
  return 'plug';
}

// Different Tuya device categories expose different boolean power codes
// (lights: switch_led, sockets: switch_1, simple switches: switch, etc).
// Picking the wrong one fails with "command or value not support".
function guessSwitchCode(statusArr) {
  if (!statusArr || statusArr.length === 0) return 'switch';
  const codes = statusArr.map(s => s.code);
  const priority = ['switch_led', 'switch_1', 'switch', 'switch_breaker', 'switch_main'];
  for (const p of priority) if (codes.includes(p)) return p;
  const anySwitch = statusArr.find(s => /^switch/.test(s.code) && typeof s.value === 'boolean');
  return anySwitch ? anySwitch.code : 'switch';
}

const DEVICE_ICONS = { light: '💡', fan: '🌀', ac: '❄️', tv: '📺', plug: '🔌' };

async function getTuyaDeviceStatus(tuyaDeviceId, switchCode) {
  const res = await tuyaRequest('GET', `/v1.0/devices/${tuyaDeviceId}/status`);
  if (!res || !res.success) return null;
  const statusArr = res.result || [];
  const sw = switchCode
    ? statusArr.find(s => s.code === switchCode)
    : statusArr.find(s => /^switch/.test(s.code) && typeof s.value === 'boolean');
  return sw ? (sw.value ? 'on' : 'off') : null;
}

async function controlTuyaDevice(tuyaDeviceId, commands) {
  return tuyaRequest('POST', `/v1.0/devices/${tuyaDeviceId}/commands`, { commands });
}

async function toggleDevice(device) {
  if (!device.tuyaDeviceId) return;

  // Find the toggle button so we can show pending/error state.
  const btn = document.querySelector(`.device-toggle[data-id="${device.id}"]`);
  if (btn) { btn.disabled = true; btn.textContent = '...'; }

  // State is unknown (first sync, device may have been unreachable) —
  // fetch the real current state before deciding which direction to toggle.
  if (device.state === 'unknown') {
    const live = await getTuyaDeviceStatus(device.tuyaDeviceId, device.switchCode);
    if (live) { device.state = live; saveHomeDevice(device); }
  }

  const newState = device.state === 'on' ? false : true;
  const code = device.switchCode || 'switch';
  let res = await controlTuyaDevice(device.tuyaDeviceId, [{ code, value: newState }]);

  // Retry with all common switch codes when the stored one is rejected.
  if (res && !res.success && (res.code === 2008 || res.code === 2012)) {
    for (const altCode of ['switch_led', 'switch_1', 'switch', 'switch_breaker', 'switch_main']) {
      if (altCode === code) continue;
      res = await controlTuyaDevice(device.tuyaDeviceId, [{ code: altCode, value: newState }]);
      if (res && res.success) { device.switchCode = altCode; break; }
    }
  }

  if (res && res.success) {
    device.state = newState ? 'on' : 'off';
    saveHomeDevice(device);
    renderHomeView();
  } else {
    // Re-enable button and flash red so the user sees the failure.
    if (btn) {
      btn.disabled = false;
      btn.textContent = device.state === 'on' ? 'ON' : 'OFF';
      btn.classList.add('device-toggle--error');
      setTimeout(() => btn.classList.remove('device-toggle--error'), 2000);
    }
    const reason = !res ? 'no response (token expired? try re-syncing)'
      : res.msg ? res.msg
      : `code ${res.code}`;
    console.warn(`Toggle failed for ${device.name}: ${reason}`, res);
    const syncEl = document.getElementById('tuyaSyncStatus');
    if (syncEl) { syncEl.textContent = `⚠ ${device.name}: ${reason}`; syncEl.classList.remove('connected'); }
  }
}

// ── HOME tab render ───────────────────────────────────────
function renderHomeView() {
  const devices = loadHomeDevices();
  renderDeviceGrid(devices);
  renderRoomList(devices);
  renderDeviceList(devices);
  const summaryEl = document.getElementById('deviceSummary');
  if (summaryEl) summaryEl.textContent = `${devices.length} device${devices.length !== 1 ? 's' : ''}`;
}

// Render pinned device cards at the top of the home workspace.
function renderDeviceGrid(devices) {
  const grid = document.getElementById('homePinnedGrid');
  if (!grid) return;
  const pinned = devices.filter(d => d.active !== false);
  grid.innerHTML = '';
  if (pinned.length === 0) return;
  pinned.forEach(device => {
    const card = document.createElement('div');
    card.className = `device-card${device.state === 'on' ? ' device-on' : ''}`;
    const icon  = DEVICE_ICONS[device.type] || '🔌';
    const isOn  = device.state === 'on';
    const stateText = device.state === 'offline' ? 'OFFLINE' : isOn ? 'ON' : 'OFF';
    card.innerHTML = `
      <div class="device-card-top">
        <span class="device-icon">${icon}</span>
        <div class="device-info">
          <div class="device-name">${device.name}</div>
          <div class="device-room-badge">${device.room}</div>
        </div>
        <button class="device-card-unpin" data-id="${device.id}" title="Remove from dashboard">×</button>
      </div>
      <button class="device-toggle${isOn ? ' device-toggle--on' : ''}" data-id="${device.id}">${stateText}</button>
    `;
    card.querySelector('.device-toggle').addEventListener('click', () => {
      if (device.state === 'offline') return;
      toggleDevice(device);
    });
    card.querySelector('.device-card-unpin').addEventListener('click', () => {
      const fresh = loadHomeDevices().find(d => d.id === device.id) || device;
      fresh.active = false;
      saveHomeDevice(fresh);
      renderHomeView();
    });
    grid.appendChild(card);
  });
}

// Render the full device list in the main area. Clicking a row pins the device.
function renderDeviceList(devices) {
  const pool = document.getElementById('homeDevicePool');
  if (!pool) return;
  const query = (document.getElementById('homeDeviceSearch')?.value || '').toLowerCase().trim();
  const filtered = devices.filter(d => !query || d.name.toLowerCase().includes(query));
  pool.innerHTML = '';
  if (filtered.length === 0) {
    pool.innerHTML = '<p class="settings-note" style="padding:12px 0;">No devices found. Sync first.</p>';
    return;
  }
  filtered.forEach(device => {
    const isPinned = device.active !== false;
    const row = document.createElement('div');
    row.className = `home-pool-row${isPinned ? ' home-pool-row--pinned' : ''}`;
    const icon = DEVICE_ICONS[device.type] || '🔌';
    const stateLabel = device.state === 'offline' ? 'OFFLINE'
      : device.state === 'on' ? 'ON'
      : device.state === 'unknown' ? '—'
      : 'OFF';
    row.innerHTML = `
      <span class="home-pool-icon">${icon}</span>
      <span class="home-pool-name">${device.name}</span>
      <span class="home-pool-state home-pool-state--${device.state || 'off'}">${stateLabel}</span>
      <span class="home-pool-pin">${isPinned ? '✓' : '+'}</span>
    `;
    row.addEventListener('click', () => {
      const fresh = loadHomeDevices().find(d => d.id === device.id) || device;
      fresh.active = !isPinned;
      saveHomeDevice(fresh);
      renderHomeView();
    });
    pool.appendChild(row);
  });
}

function renderRoomList(devices) {
  const listEl = document.getElementById('homeRoomList');
  if (!listEl) return;
  const rooms = {};
  devices.forEach(d => { rooms[d.room] = (rooms[d.room] || 0) + 1; });
  listEl.innerHTML = '';
  if (Object.keys(rooms).length === 0) {
    listEl.innerHTML = '<p class="settings-note">No rooms yet</p>';
    return;
  }
  Object.entries(rooms).forEach(([room, count]) => {
    const card = document.createElement('div');
    card.className = 'home-room-card';
    card.innerHTML = `<span class="home-room-name">${room.toUpperCase()}</span><span class="home-room-count">${count} device${count !== 1 ? 's' : ''}</span>`;
    listEl.appendChild(card);
  });
}

function renderDeviceList(devices) {
  const listEl = document.getElementById('deviceList');
  if (!listEl) return;
  listEl.innerHTML = '';
  if (devices.length === 0) { listEl.innerHTML = '<p class="settings-note">No devices — click SYNC DEVICES</p>'; return; }

  const query = (document.getElementById('deviceSearch')?.value || '').toLowerCase().trim();

  // Sort: active devices first, then inactive; filter by search query
  const sorted = [...devices]
    .filter(d => !query || d.name.toLowerCase().includes(query))
    .sort((a, b) => (b.active !== false ? 1 : 0) - (a.active !== false ? 1 : 0));
  sorted.forEach(device => {
    const isActive = device.active !== false;
    const item = document.createElement('div');
    item.className = 'device-list-item' + (isActive ? '' : ' device-list-item--inactive');
    item.innerHTML = `
      <span>${DEVICE_ICONS[device.type] || '🔌'}</span>
      <span class="device-list-name">${device.name}</span>
      <button class="device-list-activate${isActive ? ' device-list-activate--on' : ''}" data-id="${device.id}" title="${isActive ? 'Remove from dashboard' : 'Add to dashboard'}">${isActive ? '✓' : '+'}</button>
      <button class="device-list-del" data-id="${device.id}" title="Remove">×</button>
    `;
    item.querySelector('.device-list-activate').addEventListener('click', () => {
      // Re-load from storage to avoid stale reference after multiple clicks.
      const fresh = loadHomeDevices().find(d => d.id === device.id) || device;
      fresh.active = isActive ? false : true;
      saveHomeDevice(fresh);
      renderHomeView();
    });
    item.querySelector('.device-list-del').addEventListener('click', () => {
      deleteHomeDevice(device.id);
      renderHomeView();
    });
    listEl.appendChild(item);
  });
}

// ── Device form ───────────────────────────────────────────
function initHomeTab() {
  const toggleDeviceFormBtn = document.getElementById('toggleDeviceFormBtn');
  const deviceFormBody      = document.getElementById('deviceFormBody');
  const deviceForm          = document.getElementById('deviceForm');
  const resetDeviceFormBtn  = document.getElementById('resetDeviceFormBtn');
  const tuyaSyncBtn         = document.getElementById('tuyaSyncBtn');
  const homeDeviceSearchEl  = document.getElementById('homeDeviceSearch');
  if (homeDeviceSearchEl) {
    homeDeviceSearchEl.addEventListener('input', () => renderDeviceList(loadHomeDevices()));
  }

  if (toggleDeviceFormBtn && deviceFormBody) {
    toggleDeviceFormBtn.addEventListener('click', () => toggleFormBody(deviceFormBody, toggleDeviceFormBtn));
  }
  if (resetDeviceFormBtn && deviceFormBody && toggleDeviceFormBtn) {
    resetDeviceFormBtn.addEventListener('click', () => { deviceForm.reset(); closeFormBody(deviceFormBody, toggleDeviceFormBtn); });
  }
  if (deviceForm) {
    deviceForm.addEventListener('submit', e => {
      e.preventDefault();
      const dev = {
        id: 'dev_' + Date.now(),
        name:        document.getElementById('deviceName').value.trim(),
        room:        document.getElementById('deviceRoom').value.trim(),
        type:        document.getElementById('deviceType').value,
        tuyaDeviceId: document.getElementById('deviceTuyaId').value.trim(),
        state: 'unknown',
      };
      saveHomeDevice(dev);
      deviceForm.reset();
      closeFormBody(deviceFormBody, toggleDeviceFormBtn);
      renderHomeView();
    });
  }
  if (tuyaSyncBtn) {
    tuyaSyncBtn.addEventListener('click', async () => {
      const cfg = loadSettings();
      if (!cfg.tuyaAccessId || !cfg.tuyaSecret) {
        alert('Please enter your Tuya Access ID and Secret in Settings first.');
        return;
      }
      await fetchTuyaDevices();
    });
  }

  // Auto-refresh device states every 30s when HOME tab is active
  if (homeRefreshInterval) clearInterval(homeRefreshInterval);
  homeRefreshInterval = setInterval(async () => {
    const active = document.querySelector('.tab-btn.tab-active');
    if (active && active.dataset.tab === 'home') {
      const devices = loadHomeDevices();
      for (const d of devices) {
        if (d.tuyaDeviceId && d.active !== false) {
          const state = await getTuyaDeviceStatus(d.tuyaDeviceId, d.switchCode);
          if (state) { d.state = state; saveHomeDevice(d); }
        }
      }
      renderHomeView();
    }
  }, 30000);
}

// ══════════════════════════════════════════════════════════
//  VOICE — TTS + STT + CLAP DETECTION
// ══════════════════════════════════════════════════════════

let sageMuted = false;
let clapStream = null;
let clapCtx = null;
let wakeWordRec = null;
let wakeWordCooldown = false;

// ── Pick the best available voice (JARVIS-like) ───────────
function getBestVoice() {
  const voices = window.speechSynthesis.getVoices();
  // Priority: Microsoft Neural (Edge) > Google UK Male (Chrome) > any UK/US male
  const priority = [
    'Microsoft Ryan Online (Natural)',
    'Microsoft Ryan',
    'Microsoft Mark Online (Natural)',
    'Microsoft Mark',
    'Microsoft David Online (Natural)',
    'Microsoft David',
    'Google UK English Male',
    'Alex',                    // macOS
    'Daniel',                  // macOS UK
  ];
  for (const name of priority) {
    const v = voices.find(v => v.name.startsWith(name));
    if (v) return v;
  }
  return voices.find(v => v.lang === 'en-GB') ||
         voices.find(v => v.lang === 'en-US') ||
         voices.find(v => v.lang.startsWith('en')) || null;
}

function setChimpActive(on) {
  const chimp = document.querySelector('.hud-chimp');
  if (chimp) chimp.classList.toggle('sage-active', on);
}

// ── OpenAI Neural TTS ─────────────────────────────────────
async function callOpenAITTS(text, cfg) {
  const resp = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${cfg.openaiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: cfg.ttsModel || 'tts-1-hd',
      voice: cfg.ttsVoice || 'onyx',
      input: text,
      speed: Math.min(4, Math.max(0.25, parseFloat(cfg.speechRate || '1'))),
    }),
  });
  if (!resp.ok) throw new Error(`OpenAI TTS ${resp.status}`);
  const blob = await resp.blob();
  return URL.createObjectURL(blob);
}

// ── Text-to-speech (onDone fires after speaking finishes) ─
function sageSay(text, onDone) {
  if (sageMuted) { if (onDone) onDone(); return; }

  const cfg = loadSettings();
  const useOpenAI = cfg.openaiKey && cfg.ttsProvider !== 'browser';

  if (useOpenAI) {
    setChimpActive(true);
    callOpenAITTS(text, cfg)
      .then(url => {
        const audio = new Audio(url);
        audio.onended = () => {
          setChimpActive(false);
          URL.revokeObjectURL(url);
          if (onDone) onDone();
        };
        audio.onerror = () => {
          setChimpActive(false);
          URL.revokeObjectURL(url);
          if (onDone) onDone();
        };
        audio.play().catch(() => {
          setChimpActive(false);
          if (onDone) onDone();
        });
      })
      .catch(() => {
        // Fallback to browser TTS on any error
        setChimpActive(false);
        sageSayBrowser(text, cfg, onDone);
      });
    return;
  }

  sageSayBrowser(text, cfg, onDone);
}

function sageSayBrowser(text, cfg, onDone) {
  if (!window.speechSynthesis) { if (onDone) onDone(); return; }
  window.speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(text);
  u.rate  = parseFloat(cfg.speechRate || '1');
  u.pitch = 0.9;
  u.lang  = 'en-GB';

  const voices = window.speechSynthesis.getVoices();
  if (cfg.voiceName && cfg.voiceName !== 'auto') {
    u.voice = voices.find(v => v.name === cfg.voiceName) || getBestVoice();
  } else {
    u.voice = getBestVoice();
  }

  u.onstart = () => setChimpActive(true);
  u.onend   = () => { setChimpActive(false); if (onDone) onDone(); };
  u.onerror = () => { setChimpActive(false); if (onDone) onDone(); };
  window.speechSynthesis.speak(u);
}

// ── STT (one-shot command listener) ──────────────────────
function startListening() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { appendChatMessage('system', 'Speech recognition not supported in this browser.'); return; }

  if (wakeWordRec) { try { wakeWordRec.stop(); } catch(e) {} wakeWordRec = null; }

  const rec = new SR();
  rec.lang = 'en-IN';
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  const micBtn = document.getElementById('sageMicBtn');
  if (micBtn) micBtn.classList.add('listening');

  let commandSent = false;

  rec.onresult = e => {
    commandSent = true;
    const transcript = e.results[0][0].transcript;
    const inputEl = document.getElementById('sageInput');
    if (inputEl) inputEl.value = transcript;
    sendSageMessage();
  };
  rec.onerror = e => {
    if (micBtn) micBtn.classList.remove('listening');
    if (e.error !== 'aborted') {
      wakeWordCooldown = false;
      setTimeout(initWakeWord, 800);
    }
  };
  rec.onend = () => {
    if (micBtn) micBtn.classList.remove('listening');
    // If no command was captured (timeout/silence), go back to wake word immediately
    if (!commandSent) {
      wakeWordCooldown = false;
      setTimeout(initWakeWord, 500);
    }
    // If command was sent, wake word restarts after Sage finishes speaking
    // (handled via sageSay onDone callback in sendSageMessage)
  };
  rec.start();
}

// ── Wake word detection ("Sage") ──────────────────────────
function initWakeWord() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR || wakeWordRec || wakeWordCooldown) return;

  wakeWordRec = new SR();
  wakeWordRec.continuous    = true;
  wakeWordRec.interimResults = true;
  wakeWordRec.lang          = 'en-IN';
  wakeWordRec.maxAlternatives = 1;

  wakeWordRec.onresult = e => {
    if (wakeWordCooldown) return;
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript.toLowerCase().trim();
      if (t === 'sage' || t.endsWith('sage') || t.startsWith('sage') ||
          t.includes(' sage') || t === 'sag' || t === 'say') {
        wakeWordCooldown = true;
        const rec = wakeWordRec;
        wakeWordRec = null;
        try { rec.stop(); } catch(err) {}
        activateSage();
        return;
      }
    }
  };

  wakeWordRec.onerror = e => {
    wakeWordRec = null;
    if (e.error !== 'aborted' && e.error !== 'not-allowed') {
      setTimeout(initWakeWord, 1500);
    }
  };

  wakeWordRec.onend = () => {
    wakeWordRec = null;
    if (!wakeWordCooldown) setTimeout(initWakeWord, 1200);
  };

  try { wakeWordRec.start(); } catch(e) { wakeWordRec = null; }
}

// ── Clap detection ────────────────────────────────────────
function initClapDetection() {
  const cfg = loadSettings();
  if (cfg.clapDetect === 'no') return;
  if (clapStream) return; // already running

  navigator.mediaDevices.getUserMedia({ audio: true, video: false })
    .then(stream => {
      clapStream = stream;
      clapCtx = new AudioContext();
      // AudioContext starts suspended in many browsers — must resume it
      clapCtx.resume();
      const analyser = clapCtx.createAnalyser();
      analyser.fftSize = 256;
      clapCtx.createMediaStreamSource(stream).connect(analyser);
      const data = new Float32Array(analyser.fftSize);

      let lastClapTime = 0;
      let clapCount = 0;
      let inClap = false;
      const threshold = parseFloat(loadSettings().clapSensitivity || '0.12');

      function tick() {
        if (!clapCtx || clapCtx.state === 'closed') return;
        analyser.getFloatTimeDomainData(data);
        let peak = 0;
        for (let i = 0; i < data.length; i++) {
          const abs = Math.abs(data[i]);
          if (abs > peak) peak = abs;
        }

        const now = Date.now();

        if (peak > threshold && !inClap) {
          inClap = true;
          const gap = now - lastClapTime;
          // gap < 1000ms = second clap; no lower bound to catch fast double-claps
          if (gap < 1000 && gap > 0) {
            clapCount++;
            if (clapCount >= 2) {
              clapCount = 0;
              activateSage();
            }
          } else {
            clapCount = 1;
          }
          lastClapTime = now;
          // 300ms debounce so the clap's acoustic decay doesn't re-trigger
          setTimeout(() => { inClap = false; }, 300);
        }

        requestAnimationFrame(tick);
      }
      tick();
      updateMicAccessUI(true);
    })
    .catch(() => {
      updateMicAccessUI(false);
    });
}

function stopMicAccess() {
  if (wakeWordRec) { try { wakeWordRec.stop(); } catch(e) {} wakeWordRec = null; }
  if (clapStream) {
    clapStream.getTracks().forEach(t => t.stop());
    clapStream = null;
  }
  if (clapCtx) {
    clapCtx.close().catch(() => {});
    clapCtx = null;
  }
  updateMicAccessUI(false);
}

function updateMicAccessUI(active) {
  const btn    = document.getElementById('micAccessToggleBtn');
  const status = document.getElementById('micAccessStatus');
  if (btn)    btn.textContent = active ? '[ TURN OFF MIC ]' : '[ TURN ON MIC ]';
  if (status) {
    status.textContent = active ? 'Active' : 'Off';
    status.style.color = active ? 'var(--accent-green)' : 'var(--text-muted)';
  }
}

// ── Activate Sage (wake word / double-clap / mic button) ──
function activateSage() {
  const logo = document.querySelector('.hud-logo');
  if (logo) {
    logo.classList.add('sage-activated');
    setTimeout(() => logo.classList.remove('sage-activated'), 600);
  }

  const panelEl   = document.getElementById('sageChatPanel');
  const toggleBtn = document.getElementById('sageChatToggleBtn');
  if (panelEl && panelEl.classList.contains('hidden')) {
    panelEl.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = '↓';
    chatExpanded = true;
  }

  const name = loadSettings().displayName || 'sir';
  const greeting = `Hello ${name}, how can I help you?`;

  // Start listening ONLY after the greeting has fully finished speaking
  // so the mic doesn't pick up Sage's own voice
  sageSay(greeting, () => setTimeout(startListening, 300));
}

// ── Mute toggle ───────────────────────────────────────────
function toggleMute() {
  sageMuted = !sageMuted;
  const btn = document.getElementById('sageMuteBtn');
  if (btn) {
    btn.textContent = sageMuted ? 'OFF' : 'VOL';
    btn.classList.toggle('muted', sageMuted);
  }
  if (sageMuted) window.speechSynthesis && window.speechSynthesis.cancel();
}

// ── Init voice module ─────────────────────────────────────
function initVoice() {
  const micBtn  = document.getElementById('sageMicBtn');
  const muteBtn = document.getElementById('sageMuteBtn');

  if (micBtn)  micBtn.addEventListener('click', startListening);
  if (muteBtn) muteBtn.addEventListener('click', toggleMute);

  const micAccessToggleBtn = document.getElementById('micAccessToggleBtn');
  if (micAccessToggleBtn) {
    micAccessToggleBtn.addEventListener('click', () => {
      if (clapStream) {
        stopMicAccess();
      } else {
        initClapDetection();
      }
    });
  }

  // Populate voice dropdown once voices load
  if (window.speechSynthesis) {
    const populateVoices = () => {
      if (settingVoiceEl) {
        const voices = window.speechSynthesis.getVoices().filter(v => v.lang.startsWith('en'));
        const saved = loadSettings().voiceName || 'auto';
        settingVoiceEl.innerHTML = '<option value="auto">Auto (best English)</option>';
        voices.forEach(v => {
          const opt = document.createElement('option');
          opt.value = v.name;
          opt.textContent = `${v.name} (${v.lang})`;
          if (v.name === saved) opt.selected = true;
          settingVoiceEl.appendChild(opt);
        });
      }
    };
    window.speechSynthesis.onvoiceschanged = populateVoices;
    populateVoices();
  }

  initClapDetection();
  initWakeWord();
}

// ══════════════════════════════════════════════════════════
//  GTA-STYLE MINIMAP
// ══════════════════════════════════════════════════════════

function initMinimap() {
  const container  = document.getElementById('minimap');
  const statusEl   = document.getElementById('minimapStatus');
  const closeBtn   = document.getElementById('minimapCloseBtn');
  if (!container) return;

  // Wait for Leaflet to load (it's deferred)
  const tryInit = () => {
    if (!window.L) { setTimeout(tryInit, 200); return; }
    startMap();
  };
  tryInit();

  function startMap() {
    const map = L.map('minimapCanvas', {
      zoomControl:       false,
      attributionControl: false,
      dragging:          false,
      scrollWheelZoom:   false,
      doubleClickZoom:   false,
      touchZoom:         false,
      keyboard:          false,
    });

    // Positron no-labels: clean roads, zero text baked in — filter pipeline inverts to dark + recolors to accent purple
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Belt-and-suspenders: set bg in JS so no white flash before tiles load
    map.getContainer().style.background = '#080412';

    map.setView([20.5937, 78.9629], 13); // default while locating

    let expanded = false;

    // GTA-style white triangle player marker with purple glow
    const playerIcon = L.divIcon({
      className: 'minimap-player',
      html: `<svg viewBox="0 0 14 18" xmlns="http://www.w3.org/2000/svg"
               style="width:14px;height:18px;display:block;filter:drop-shadow(0 0 5px rgba(200,85,255,1)) drop-shadow(0 0 2px #fff)">
               <polygon points="7,0 14,18 7,13 0,18" fill="#ffffff"/>
             </svg>`,
      iconSize:   [14, 18],
      iconAnchor: [7, 10],
    });
    let playerMarker = null;

    function placePlayer(lat, lng, label) {
      map.setView([lat, lng], 16);
      if (playerMarker) {
        playerMarker.setLatLng([lat, lng]);
      } else {
        playerMarker = L.marker([lat, lng], { icon: playerIcon }).addTo(map);
      }
      if (statusEl) statusEl.textContent = label;
    }

    // IP-based fallback when GPS unavailable (file:// or denied)
    async function ipLocationFallback() {
      if (statusEl) statusEl.textContent = 'IP LOCATE...';
      try {
        const r = await fetch('https://ip-api.com/json/?fields=lat,lon,city,status');
        const d = await r.json();
        if (d.status === 'success') {
          placePlayer(d.lat, d.lon, `IP: ${d.city || 'APPROX'}`);
        } else {
          if (statusEl) statusEl.textContent = 'NO SIGNAL';
        }
      } catch {
        if (statusEl) statusEl.textContent = 'NO SIGNAL';
      }
    }

    // Try GPS first, fall back to IP location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const { latitude: lat, longitude: lng, accuracy } = pos.coords;
          placePlayer(lat, lng, accuracy < 100 ? 'GPS LOCK' : 'GPS APPROX');

          // Live tracking
          navigator.geolocation.watchPosition(p => {
            const ll = [p.coords.latitude, p.coords.longitude];
            if (playerMarker) playerMarker.setLatLng(ll);
            if (!expanded) map.setView(ll);
          }, null, { enableHighAccuracy: true });
        },
        ipLocationFallback,           // GPS denied/failed → try IP
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      ipLocationFallback();
    }

    // ── Drag to reposition ────────────────────────────────
    let justDragged = false;
    (function initDrag() {
      let drag = null;

      // Restore saved position
      const saved = JSON.parse(localStorage.getItem('minimap:pos') || 'null');
      if (saved) {
        container.style.left   = saved.left + 'px';
        container.style.top    = saved.top  + 'px';
        container.style.bottom = 'auto';
      }

      function startDrag(clientX, clientY, target) {
        if (target.closest('.minimap-close')) return;
        if (expanded && !target.closest('.minimap-hud-overlay')) return;
        const rect = container.getBoundingClientRect();
        container.style.left   = rect.left + 'px';
        container.style.top    = rect.top  + 'px';
        container.style.bottom = 'auto';
        drag = { x: clientX, y: clientY, left: rect.left, top: rect.top, moved: false };
      }

      function moveDrag(clientX, clientY) {
        if (!drag) return;
        const dx = clientX - drag.x;
        const dy = clientY - drag.y;
        if (!drag.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
        drag.moved = true;
        container.style.cursor = 'grabbing';
        container.style.left = Math.max(0, Math.min(window.innerWidth  - container.offsetWidth,  drag.left + dx)) + 'px';
        container.style.top  = Math.max(0, Math.min(window.innerHeight - container.offsetHeight, drag.top  + dy)) + 'px';
      }

      function endDrag() {
        if (!drag) return;
        if (drag.moved) {
          justDragged = true;
          localStorage.setItem('minimap:pos', JSON.stringify({
            left: parseInt(container.style.left),
            top:  parseInt(container.style.top),
          }));
        }
        container.style.cursor = '';
        drag = null;
      }

      container.addEventListener('mousedown',  e => startDrag(e.clientX, e.clientY, e.target));
      document.addEventListener('mousemove',   e => moveDrag(e.clientX, e.clientY));
      document.addEventListener('mouseup',     () => endDrag());

      container.addEventListener('touchstart', e => {
        const t = e.touches[0];
        startDrag(t.clientX, t.clientY, e.target);
      }, { passive: false });
      document.addEventListener('touchmove', e => {
        if (!drag) return;
        moveDrag(e.touches[0].clientX, e.touches[0].clientY);
        e.preventDefault();
      }, { passive: false });
      document.addEventListener('touchend', () => endDrag());
    })();

    // ── Expand / collapse ──────────────────────────────────
    container.addEventListener('click', e => {
      if (justDragged) { justDragged = false; return; }
      if (e.target === closeBtn || closeBtn.contains(e.target)) return;
      if (!expanded) expand();
    });

    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      collapse();
    });

    function expand() {
      expanded = true;
      container.classList.replace('minimap--collapsed', 'minimap--expanded');
      map.dragging.enable();
      map.scrollWheelZoom.enable();
      map.doubleClickZoom.enable();
      setTimeout(() => map.invalidateSize(), 30);
    }

    function collapse() {
      expanded = false;
      container.classList.replace('minimap--expanded', 'minimap--collapsed');
      map.dragging.disable();
      map.scrollWheelZoom.disable();
      map.doubleClickZoom.disable();
      setTimeout(() => {
        map.invalidateSize();
        if (playerMarker) map.setView(playerMarker.getLatLng(), 16);
      }, 30);
    }
  }
}

// ══════════════════════════════════════════════════════════
//  WORKSPACE MODES — Timer / Habits / Notes / Mood
// ══════════════════════════════════════════════════════════

let activeWorkspace = 'calendar';

function switchWorkspace(mode) {
  activeWorkspace = mode;

  // Toggle mode buttons
  document.querySelectorAll('.ws-mode-btn').forEach(b => {
    b.classList.toggle('ws-mode-active', b.dataset.ws === mode);
  });

  // Show/hide calendar and ws panels
  const cal = document.getElementById('calendarWorkspace');
  if (cal) cal.classList.toggle('hidden', mode !== 'calendar');

  document.querySelectorAll('.ws-panel').forEach(p => {
    p.classList.toggle('hidden', p.id !== `${mode}Workspace`);
  });

  if (mode === 'sprint')  renderKanban();
  if (mode === 'session') renderSession();
  if (mode === 'notes')   renderNotesTabs();
  if (mode === 'mission') renderMissionControl();
}

// Workspace mode bar: only visible on non-home, non-settings tabs
function updateWsModeBarVisibility(tab) {
  const bar = document.getElementById('wsModeBar');
  if (!bar) return;
  const show = tab === 'tasks' || tab === 'finance' || tab === 'goals';
  bar.classList.toggle('hidden', !show);
  if (show && activeWorkspace !== 'calendar') {
    switchWorkspace(activeWorkspace);
  } else if (!show) {
    // hide all ws panels when switching to home/settings
    document.querySelectorAll('.ws-panel').forEach(p => p.classList.add('hidden'));
  }
}

// Wire mode buttons
document.querySelectorAll('.ws-mode-btn').forEach(btn => {
  btn.addEventListener('click', () => switchWorkspace(btn.dataset.ws));
});

// ── SPRINT BOARD (Kanban + Pipeline) ─────────────────────

const SPRINT_STAGES = ['todo', 'in-progress', 'review', 'done'];
const SPRINT_LABELS = { 'todo': 'TODO', 'in-progress': 'IN PROGRESS', 'review': 'REVIEW', 'done': 'DONE' };

let sprintView = 'kanban'; // 'kanban' | 'pipeline'

function getTaskStage(task) { return task.stage || 'todo'; }

function moveTaskStage(taskId, newStage) {
  loadTasks();
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;
  if (!task.stageHistory) task.stageHistory = [{ stage: 'todo', enteredAt: task.createdAt || Date.now() }];
  task.stage = newStage;
  task.stageHistory.push({ stage: newStage, enteredAt: Date.now() });
  if (newStage === 'done' && task.status !== 'complete') {
    task.status = 'complete';
    task.completedAt = Date.now();
  } else if (newStage !== 'done' && task.status === 'complete') {
    task.status = 'pending';
    delete task.completedAt;
  }
  localStorage.setItem(STORAGE_PREFIX + task.id, JSON.stringify(task));
  tasks = tasks.map(t => t.id === taskId ? task : t);
}

function computeCycleTimeDays(task) {
  if (!task.stageHistory || task.stageHistory.length === 0) return 0;
  const start = task.stageHistory[0].enteredAt;
  const end   = task.completedAt || Date.now();
  return Math.max(0, Math.round((end - start) / 86400000 * 10) / 10);
}

function computeSprintStats() {
  loadTasks();
  const active = tasks.filter(t => getTaskStage(t) !== 'done' && t.status !== 'complete');
  const done   = tasks.filter(t => getTaskStage(t) === 'done' || t.status === 'complete');

  const stageTimes = {};
  SPRINT_STAGES.forEach(s => {
    const inStage = tasks.filter(t => {
      if (!t.stageHistory) return false;
      const entry = [...t.stageHistory].reverse().find(h => h.stage === s);
      return !!entry;
    });
    if (inStage.length === 0) { stageTimes[s] = 0; return; }
    const avgMs = inStage.reduce((sum, t) => {
      const hist = t.stageHistory;
      const idx  = hist.findIndex(h => h.stage === s);
      const next = hist[idx + 1];
      const spent = next ? next.enteredAt - hist[idx].enteredAt : Date.now() - hist[idx].enteredAt;
      return sum + spent;
    }, 0) / inStage.length;
    stageTimes[s] = Math.round(avgMs / 86400000 * 10) / 10;
  });

  const bottleneck = SPRINT_STAGES.slice(0, -1).reduce((b, s) => stageTimes[s] > stageTimes[b] ? s : b, 'todo');
  const avgCycle = done.length > 0
    ? Math.round(done.reduce((s, t) => s + computeCycleTimeDays(t), 0) / done.length * 10) / 10
    : 0;

  return { inFlight: active.length, avgCycle, bottleneck: SPRINT_LABELS[bottleneck], stageTimes };
}

function renderKanban() {
  const boardEl = document.getElementById('sprintBoard');
  const statsEl = document.getElementById('sprintStats');
  if (!boardEl) return;

  loadTasks();
  const today = getTodayStr();

  const grouped = {};
  SPRINT_STAGES.forEach(s => { grouped[s] = []; });
  tasks.forEach(t => {
    t.stage = t.stage || 'todo';
    if (t.status === 'complete' && t.stage !== 'done') t.stage = 'done';
    if (grouped[t.stage]) grouped[t.stage].push(t);
    else grouped['todo'].push(t);
  });

  boardEl.innerHTML = '';
  SPRINT_STAGES.forEach(stage => {
    const col = document.createElement('div');
    col.className = 'sprint-col';
    col.dataset.stage = stage;

    // Header with + button
    const header = document.createElement('div');
    header.className = 'sprint-col-header';
    header.innerHTML = `
      <span class="sprint-col-title">${SPRINT_LABELS[stage]}</span>
      <span class="sprint-col-count">${grouped[stage].length}</span>
      <button class="sprint-add-btn" title="Add task to ${SPRINT_LABELS[stage]}">+</button>`;
    col.appendChild(header);

    // Inline quick-add form
    const addForm = document.createElement('div');
    addForm.className = 'sprint-add-form hidden';
    addForm.innerHTML = `
      <input class="sprint-add-input" placeholder="Task title…" />
      <div class="sprint-add-row">
        <select class="sprint-add-priority">
          <option value="Normal">Normal</option>
          <option value="Urgent">Urgent</option>
          <option value="Low">Low</option>
        </select>
        <input class="sprint-add-date" type="date" title="Due date (optional)" />
      </div>
      <div class="sprint-add-actions">
        <button class="hud-btn hud-btn--accent sprint-add-save">[ ADD ]</button>
        <button class="hud-btn sprint-add-cancel">[ CANCEL ]</button>
      </div>`;
    col.appendChild(addForm);

    // Toggle form open/close
    header.querySelector('.sprint-add-btn').addEventListener('click', () => {
      const isOpen = !addForm.classList.contains('hidden');
      // Close all other forms first
      boardEl.querySelectorAll('.sprint-add-form').forEach(f => f.classList.add('hidden'));
      if (!isOpen) {
        addForm.classList.remove('hidden');
        addForm.querySelector('.sprint-add-input').focus();
      }
    });

    addForm.querySelector('.sprint-add-cancel').addEventListener('click', () => {
      addForm.classList.add('hidden');
    });

    const saveNewTask = () => {
      const titleEl = addForm.querySelector('.sprint-add-input');
      const title   = titleEl.value.trim();
      if (!title) { titleEl.focus(); return; }
      const priority = addForm.querySelector('.sprint-add-priority').value;
      const dueDate  = addForm.querySelector('.sprint-add-date').value || '';
      const cfg      = loadSettings();

      const newTask = {
        id: genId('task'), title, description: '', priority,
        dueDate, taskTime: '', taskVenue: '', status: 'pending',
        stage, stageHistory: [{ stage, enteredAt: Date.now() }],
        createdAt: Date.now(), goalId: null,
      };
      if (stage === 'done') { newTask.status = 'complete'; newTask.completedAt = Date.now(); }
      localStorage.setItem(STORAGE_PREFIX + newTask.id, JSON.stringify(newTask));
      addForm.classList.add('hidden');
      titleEl.value = '';
      addForm.querySelector('.sprint-add-date').value = '';
      renderKanban();
      renderTaskList();
      updateBriefing();
    };

    addForm.querySelector('.sprint-add-save').addEventListener('click', saveNewTask);
    addForm.querySelector('.sprint-add-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') saveNewTask();
      if (e.key === 'Escape') addForm.classList.add('hidden');
    });

    const list = document.createElement('div');
    list.className = 'sprint-col-list';
    list.dataset.stage = stage;

    list.addEventListener('dragover', e => { e.preventDefault(); list.classList.add('sprint-drop-active'); });
    list.addEventListener('dragleave', () => list.classList.remove('sprint-drop-active'));
    list.addEventListener('drop', e => {
      e.preventDefault();
      list.classList.remove('sprint-drop-active');
      const taskId = e.dataTransfer.getData('text/plain');
      if (taskId) { moveTaskStage(taskId, stage); renderKanban(); renderTaskList(); }
    });

    grouped[stage].forEach(task => {
      const card = document.createElement('div');
      card.className = 'sprint-card';
      card.draggable = true;
      card.dataset.id = task.id;

      const hist = task.stageHistory;
      const stageEntry = hist ? [...hist].reverse().find(h => h.stage === stage) : null;
      const daysInStage = stageEntry
        ? Math.max(0, Math.round((Date.now() - stageEntry.enteredAt) / 86400000))
        : 0;

      const isOverdueTask = task.dueDate && task.dueDate < today && stage !== 'done';
      const isDueT = task.dueDate === today && stage !== 'done';

      card.innerHTML = `
        <div class="sprint-card-title">${task.title}</div>
        <div class="sprint-card-meta">
          <span class="sprint-card-priority sprint-priority-${(task.priority||'normal').toLowerCase()}">${task.priority || 'Normal'}</span>
          ${task.dueDate ? `<span class="sprint-card-due${isOverdueTask ? ' sprint-due-overdue' : isDueT ? ' sprint-due-today' : ''}">${isOverdueTask ? 'OVERDUE' : isDueT ? 'TODAY' : task.dueDate.slice(5)}</span>` : ''}
          <span class="sprint-card-days">${daysInStage}d</span>
        </div>`;

      card.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', task.id);
        card.classList.add('sprint-card-dragging');
      });
      card.addEventListener('dragend', () => card.classList.remove('sprint-card-dragging'));

      list.appendChild(card);
    });

    col.appendChild(list);
    boardEl.appendChild(col);
  });

  if (statsEl) {
    const s = computeSprintStats();
    statsEl.textContent = `IN FLIGHT: ${s.inFlight}  ·  AVG CYCLE: ${s.avgCycle}d  ·  BOTTLENECK: ${s.bottleneck} (${s.stageTimes[s.bottleneck.toLowerCase().replace(' ','-')]||0}d avg)`;
  }
}

function renderPipeline() {
  const pipeEl = document.getElementById('sprintPipeline');
  const statsEl = document.getElementById('sprintStats');
  if (!pipeEl) return;

  loadTasks();
  const grouped = {};
  SPRINT_STAGES.forEach(s => { grouped[s] = []; });
  tasks.forEach(t => {
    t.stage = t.stage || 'todo';
    if (t.status === 'complete' && t.stage !== 'done') t.stage = 'done';
    if (grouped[t.stage]) grouped[t.stage].push(t);
    else grouped['todo'].push(t);
  });

  const s = computeSprintStats();
  pipeEl.innerHTML = '';
  SPRINT_STAGES.forEach(stage => {
    const lane = document.createElement('div');
    lane.className = 'pipeline-lane';
    const count = grouped[stage].length;
    const avgT  = s.stageTimes[stage] || 0;
    lane.innerHTML = `
      <div class="pipeline-lane-header">
        <span class="pipeline-lane-title">${SPRINT_LABELS[stage]}</span>
        <span class="pipeline-lane-avg">${avgT}d avg</span>
      </div>
      <div class="pipeline-lane-bar-wrap">
        <div class="pipeline-lane-bar" style="width:${Math.min(100, count * 18 + 10)}%"></div>
      </div>
      <div class="pipeline-lane-tasks">
        ${grouped[stage].map(t => `<div class="pipeline-task-chip">${t.title}</div>`).join('')}
      </div>
      <div class="pipeline-lane-count">${count} task${count !== 1 ? 's' : ''}</div>`;
    pipeEl.appendChild(lane);
  });

  if (statsEl) {
    statsEl.textContent = `IN FLIGHT: ${s.inFlight}  ·  AVG CYCLE: ${s.avgCycle}d  ·  BOTTLENECK: ${s.bottleneck}`;
  }
}

function initSprint() {
  document.querySelectorAll('.sprint-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sprintView = btn.dataset.view;
      document.querySelectorAll('.sprint-view-btn').forEach(b => b.classList.toggle('sprint-view-active', b.dataset.view === sprintView));
      const board = document.getElementById('sprintBoard');
      const pipe  = document.getElementById('sprintPipeline');
      if (board) board.classList.toggle('hidden', sprintView !== 'kanban');
      if (pipe)  pipe.classList.toggle('hidden',  sprintView !== 'pipeline');
      if (sprintView === 'kanban') renderKanban();
      else renderPipeline();
    });
  });
  renderKanban();
}

// ── CODE SESSION TRACKER ──────────────────────────────────

const SESSION_PREFIX = 'sage:session:';
let sessionInterval  = null;

function loadSessions() {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(SESSION_PREFIX)) {
      try { out.push(JSON.parse(localStorage.getItem(k))); } catch {}
    }
  }
  return out.sort((a, b) => b.startTime - a.startTime);
}

function saveSession(sess) {
  localStorage.setItem(SESSION_PREFIX + sess.id, JSON.stringify(sess));
}

function getActiveSession() {
  try { return JSON.parse(sessionStorage.getItem('sage:activeSession')) || null; } catch { return null; }
}
function setActiveSession(sess) {
  if (sess) sessionStorage.setItem('sage:activeSession', JSON.stringify(sess));
  else sessionStorage.removeItem('sage:activeSession');
}

function formatElapsed(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function startSessionTimer() {
  const projEl = document.getElementById('sessionProject');
  const goalEl = document.getElementById('sessionGoal');
  const project = projEl?.value.trim();
  const goal    = goalEl?.value.trim();
  if (!project) { projEl?.focus(); return; }

  const sess = { id: `sess_${Date.now()}`, project, goal: goal || '', startTime: Date.now(), endTime: null, duration: null };
  setActiveSession(sess);

  document.getElementById('sessionInputs')?.classList.add('hidden');
  const liveEl = document.getElementById('sessionLive');
  liveEl?.classList.remove('hidden');
  document.getElementById('sessionLiveProject').textContent = project;
  document.getElementById('sessionLiveGoal').textContent    = goal || '';

  clearInterval(sessionInterval);
  sessionInterval = setInterval(() => {
    const active = getActiveSession();
    if (!active) { clearInterval(sessionInterval); return; }
    const elapsed = Date.now() - active.startTime;
    const el = document.getElementById('sessionLiveElapsed');
    if (el) el.textContent = formatElapsed(elapsed);
  }, 1000);
}

function endSessionTimer() {
  clearInterval(sessionInterval);
  const active = getActiveSession();
  if (!active) return;

  active.endTime  = Date.now();
  active.duration = active.endTime - active.startTime;
  saveSession(active);
  setActiveSession(null);

  document.getElementById('sessionLive')?.classList.add('hidden');
  document.getElementById('sessionInputs')?.classList.remove('hidden');
  const projEl = document.getElementById('sessionProject');
  if (projEl) projEl.value = '';
  const goalEl = document.getElementById('sessionGoal');
  if (goalEl) goalEl.value = '';

  renderSession();
}

function renderVelocity() {
  const el = document.getElementById('sessionVelocity');
  if (!el) return;

  const sessions = loadSessions().filter(s => s.endTime);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(makeDateStr(d.getFullYear(), d.getMonth(), d.getDate()));
  }

  const projectColors = {};
  const palette = ['var(--accent-cyan)','var(--accent-green)','var(--accent-yellow)','#a78bfa','#f472b6','#fb923c'];
  let colorIdx = 0;

  const maxHours = 12;
  const bars = days.map(day => {
    const daySessions = sessions.filter(s => {
      const d = new Date(s.startTime);
      return makeDateStr(d.getFullYear(), d.getMonth(), d.getDate()) === day;
    });
    const totalMs = daySessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    const hours   = Math.round(totalMs / 3600000 * 10) / 10;
    const widthPct = Math.min(100, (hours / maxHours) * 100);
    const dayLabel = ['SUN','MON','TUE','WED','THU','FRI','SAT'][new Date(day + 'T12:00:00').getDay()];
    const isToday  = day === getTodayStr();

    const projList = [...new Set(daySessions.map(s => s.project))];
    if (projList.length > 0) {
      projList.forEach(p => { if (!projectColors[p]) { projectColors[p] = palette[colorIdx++ % palette.length]; } });
    }
    const color = projList.length > 0 ? projectColors[projList[0]] : 'var(--border-dim)';

    return { day, dayLabel, hours, widthPct, color, isToday };
  });

  el.innerHTML = `
    <div class="velocity-title">7-DAY VELOCITY</div>
    <div class="velocity-bars">
      ${bars.map(b => `
        <div class="velocity-row">
          <span class="velocity-day${b.isToday ? ' velocity-today' : ''}">${b.dayLabel}</span>
          <div class="velocity-bar-track">
            <div class="velocity-bar-fill" style="width:${b.widthPct}%;background:${b.color}"></div>
          </div>
          <span class="velocity-hours">${b.hours > 0 ? b.hours + 'h' : '—'}</span>
        </div>`).join('')}
    </div>`;
}

function renderMeetingPrep() {
  const el = document.getElementById('sessionMeetingPrep');
  if (!el) return;

  loadTasks();
  const today = getTodayStr();
  const MEETING_WORDS = ['meeting','call','sync','review','demo','standup','stand-up','interview'];
  const meetings = tasks.filter(t =>
    t.status !== 'complete' &&
    t.dueDate === today &&
    MEETING_WORDS.some(w => t.title.toLowerCase().includes(w))
  );

  if (meetings.length === 0) { el.innerHTML = ''; return; }

  el.innerHTML = `
    <div class="meeting-prep-title">MEETING PREP</div>
    ${meetings.map(m => `
      <div class="meeting-prep-card" data-id="${m.id}">
        <div class="meeting-prep-info">
          <span class="meeting-prep-name">${m.title}</span>
          ${m.taskTime ? `<span class="meeting-prep-time">${m.taskTime}</span>` : ''}
        </div>
        <button class="hud-btn meeting-brief-btn" data-id="${m.id}">[ BRIEF ME ]</button>
        <div class="meeting-brief-output hidden" id="brief-${m.id}"></div>
      </div>`).join('')}`;

  el.querySelectorAll('.meeting-brief-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const taskId = btn.dataset.id;
      const task   = tasks.find(t => t.id === taskId);
      const output = document.getElementById(`brief-${taskId}`);
      if (!task || !output) return;
      btn.disabled = true;
      btn.textContent = '[ BRIEFING... ]';
      output.classList.remove('hidden');
      output.textContent = 'Generating brief...';

      const relatedTasks = tasks.filter(t => t.id !== taskId && t.status !== 'complete').slice(0, 5);
      const prompt = `You are SAGE, a professional AI assistant. Generate a concise 3-bullet meeting prep brief for: "${task.title}". Description: "${task.description || 'none'}". Other active tasks context: ${relatedTasks.map(t => t.title).join(', ') || 'none'}. Format: exactly 3 short bullet points covering: 1) key objective, 2) what to prepare, 3) potential discussion points. Be direct and professional.`;

      try {
        const cfg = loadSettings();
        let result = null;
        if (cfg.anthropicKey) {
          result = await callAnthropicAPI(prompt, cfg.anthropicKey);
        } else if (cfg.groqKey) {
          result = await callGroqAPI(prompt, cfg.groqKey);
        } else if (cfg.geminiKey) {
          result = await callGeminiAPI(prompt, cfg.geminiKey);
        } else if (cfg.openaiKey) {
          result = await callOpenAIAPI(prompt, cfg.openaiKey);
        }
        output.textContent = result || briefMeetingFallback(task, relatedTasks);
      } catch {
        output.textContent = briefMeetingFallback(task, relatedTasks);
      }
      btn.disabled = false;
      btn.textContent = '[ BRIEF ME ]';
    });
  });
}

function briefMeetingFallback(task, related) {
  return `• Objective: ${task.title}\n• Prepare: Review notes, confirm attendees, check related work\n• Context: ${related.length > 0 ? related.slice(0,2).map(t => t.title).join('; ') : 'No related active tasks'}`;
}

function renderSessionHistory() {
  const el = document.getElementById('sessionHistory');
  if (!el) return;

  const sessions = loadSessions().filter(s => s.endTime).slice(0, 8);
  if (sessions.length === 0) { el.innerHTML = '<div class="session-history-empty">No sessions yet. Start your first session above.</div>'; return; }

  el.innerHTML = `
    <div class="session-history-title">RECENT SESSIONS</div>
    ${sessions.map(s => {
      const d = new Date(s.startTime);
      const dateStr = makeDateStr(d.getFullYear(), d.getMonth(), d.getDate());
      const hrs  = Math.floor((s.duration || 0) / 3600000);
      const mins = Math.floor(((s.duration || 0) % 3600000) / 60000);
      const dur  = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
      return `<div class="session-hist-row">
        <span class="session-hist-project">${s.project}</span>
        <span class="session-hist-goal">${s.goal || ''}</span>
        <span class="session-hist-dur">${dur}</span>
        <span class="session-hist-date">${dateStr.slice(5)}</span>
      </div>`;
    }).join('')}`;
}

function renderSessionSummary() {
  const el = document.getElementById('sessionSummary');
  if (!el) return;

  const sessions = loadSessions().filter(s => s.endTime);
  const weekAgo  = Date.now() - 7 * 86400000;
  const thisWeek = sessions.filter(s => s.startTime >= weekAgo);
  const totalMs  = thisWeek.reduce((sum, s) => sum + (s.duration || 0), 0);
  const hrs  = Math.floor(totalMs / 3600000);
  const mins = Math.floor((totalMs % 3600000) / 60000);

  const projects = [...new Set(thisWeek.map(s => s.project))];

  const dayTotals = {};
  thisWeek.forEach(s => {
    const d = new Date(s.startTime);
    const key = d.getDay();
    dayTotals[key] = (dayTotals[key] || 0) + (s.duration || 0);
  });
  const dayNames = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
  const bestDay  = Object.entries(dayTotals).length > 0
    ? dayNames[parseInt(Object.entries(dayTotals).sort((a,b) => b[1]-a[1])[0][0])]
    : '—';

  el.textContent = `THIS WEEK: ${hrs}h ${mins}m  ·  ${projects.length} project${projects.length !== 1 ? 's' : ''}  ·  BEST DAY: ${bestDay}`;
}

function populateProjectDatalist() {
  const dl = document.getElementById('sessionProjectList');
  if (!dl) return;
  const projects = [...new Set(loadSessions().map(s => s.project).filter(Boolean))];
  dl.innerHTML = projects.map(p => `<option value="${p}"></option>`).join('');
}

function renderSession() {
  renderVelocity();
  renderMeetingPrep();
  renderSessionHistory();
  renderSessionSummary();
  populateProjectDatalist();

  const active = getActiveSession();
  if (active) {
    document.getElementById('sessionInputs')?.classList.add('hidden');
    const liveEl = document.getElementById('sessionLive');
    liveEl?.classList.remove('hidden');
    document.getElementById('sessionLiveProject').textContent = active.project;
    document.getElementById('sessionLiveGoal').textContent    = active.goal || '';
    clearInterval(sessionInterval);
    sessionInterval = setInterval(() => {
      const a = getActiveSession();
      if (!a) { clearInterval(sessionInterval); return; }
      const el = document.getElementById('sessionLiveElapsed');
      if (el) el.textContent = formatElapsed(Date.now() - a.startTime);
    }, 1000);
  }
}

function initSession() {
  document.getElementById('sessionStartBtn')?.addEventListener('click', startSessionTimer);
  document.getElementById('sessionEndBtn')?.addEventListener('click', endSessionTimer);
  renderSession();
}

// ── NOTES ─────────────────────────────────────────────────

const NOTES_KEY = 'notes:tabs';
let notesState = {
  tabs:        [],  // [{id, name}]
  activeTabId: null,
  previewMode: false,
};

function loadNotesState() {
  try {
    const s = JSON.parse(localStorage.getItem(NOTES_KEY));
    if (s && Array.isArray(s.tabs)) {
      notesState.tabs        = s.tabs;
      notesState.activeTabId = s.activeTabId || (s.tabs[0]?.id || null);
    }
  } catch {}
  if (notesState.tabs.length === 0) {
    const id = genId('note');
    notesState.tabs        = [{ id, name: 'Note 1' }];
    notesState.activeTabId = id;
  }
}

function saveNotesState() {
  localStorage.setItem(NOTES_KEY, JSON.stringify({
    tabs:        notesState.tabs,
    activeTabId: notesState.activeTabId,
  }));
}

function noteContentKey(id) { return `notes:content:${id}`; }
function loadNoteContent(id) { return localStorage.getItem(noteContentKey(id)) || ''; }
function saveNoteContent(id, text) { localStorage.setItem(noteContentKey(id), text); }
function deleteNoteContent(id) { localStorage.removeItem(noteContentKey(id)); }

function renderMarkdownLite(text) {
  return text
    .split('\n')
    .map(line => {
      if (/^# (.+)/.test(line))  return `<h2 class="md-h1">${line.slice(2)}</h2>`;
      if (/^## (.+)/.test(line)) return `<h3 class="md-h2">${line.slice(3)}</h3>`;
      if (/^- (.+)/.test(line))  return `<li class="md-li">${line.slice(2)}</li>`;
      return `<p class="md-p">${line
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.+?)`/g, '<code class="md-code">$1</code>')
        || '&nbsp;'}</p>`;
    })
    .join('');
}

let notesSaveTimer = null;
function onNotesInput() {
  const area = document.getElementById('notesArea');
  const statusEl = document.getElementById('notesSaveStatus');
  const countEl  = document.getElementById('notesWordCount');
  if (!area || !notesState.activeTabId) return;

  if (statusEl) statusEl.textContent = 'SAVING…';
  clearTimeout(notesSaveTimer);
  notesSaveTimer = setTimeout(() => {
    saveNoteContent(notesState.activeTabId, area.value);
    if (statusEl) statusEl.textContent = 'SAVED';
  }, 400);

  if (countEl) {
    const words = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
    countEl.textContent = `${words} word${words !== 1 ? 's' : ''}`;
  }

  if (notesState.previewMode) updateNotesPreview();
}

function updateNotesPreview() {
  const area    = document.getElementById('notesArea');
  const preview = document.getElementById('notesPreview');
  if (preview && area) preview.innerHTML = renderMarkdownLite(area.value);
}

function renderNotesTabs() {
  loadNotesState();
  const bar  = document.getElementById('notesTabBar');
  const area = document.getElementById('notesArea');
  if (!bar || !area) return;

  // Rebuild tab buttons before the + button
  bar.querySelectorAll('.notes-tab').forEach(b => b.remove());

  const addBtn = document.getElementById('notesAddTabBtn');
  notesState.tabs.forEach(tab => {
    const btn = document.createElement('button');
    btn.className = 'notes-tab' + (tab.id === notesState.activeTabId ? ' notes-tab-active' : '');
    btn.textContent = tab.name;
    btn.addEventListener('click', () => {
      notesState.activeTabId = tab.id;
      saveNotesState();
      renderNotesTabs();
    });
    btn.addEventListener('dblclick', () => {
      const newName = prompt('Rename note:', tab.name);
      if (newName) { tab.name = newName.trim().slice(0, 20); saveNotesState(); renderNotesTabs(); }
    });
    bar.insertBefore(btn, addBtn);
  });

  const content = notesState.activeTabId ? loadNoteContent(notesState.activeTabId) : '';
  area.value = content;

  const countEl = document.getElementById('notesWordCount');
  if (countEl) {
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    countEl.textContent = `${words} word${words !== 1 ? 's' : ''}`;
  }

  if (notesState.previewMode) updateNotesPreview();
}

function initNotes() {
  loadNotesState();

  document.getElementById('notesAddTabBtn')?.addEventListener('click', () => {
    const id   = genId('note');
    const name = `Note ${notesState.tabs.length + 1}`;
    notesState.tabs.push({ id, name });
    notesState.activeTabId = id;
    saveNotesState();
    renderNotesTabs();
  });

  document.getElementById('notesArea')?.addEventListener('input', onNotesInput);

  document.getElementById('notesCopyBtn')?.addEventListener('click', () => {
    const area = document.getElementById('notesArea');
    if (area) navigator.clipboard.writeText(area.value).catch(() => {});
    const s = document.getElementById('notesSaveStatus');
    if (s) { s.textContent = 'COPIED!'; setTimeout(() => s.textContent = 'SAVED', 1200); }
  });

  document.getElementById('notesDeleteBtn')?.addEventListener('click', () => {
    if (notesState.tabs.length <= 1) { alert('Cannot delete the last note.'); return; }
    if (!confirm('Delete this note?')) return;
    deleteNoteContent(notesState.activeTabId);
    notesState.tabs = notesState.tabs.filter(t => t.id !== notesState.activeTabId);
    notesState.activeTabId = notesState.tabs[0].id;
    saveNotesState();
    renderNotesTabs();
  });

  document.getElementById('notesViewToggle')?.addEventListener('click', () => {
    notesState.previewMode = !notesState.previewMode;
    const area    = document.getElementById('notesArea');
    const preview = document.getElementById('notesPreview');
    const btn     = document.getElementById('notesViewToggle');
    if (notesState.previewMode) {
      area?.classList.add('hidden');
      preview?.classList.remove('hidden');
      if (btn) btn.textContent = '[ EDIT ]';
      updateNotesPreview();
    } else {
      area?.classList.remove('hidden');
      preview?.classList.add('hidden');
      if (btn) btn.textContent = '[ PREVIEW ]';
    }
  });
}

// ── MISSION CONTROL ───────────────────────────────────────

function getMondayOfWeek() {
  const today = new Date();
  const dow = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function getWeekDayStrings() {
  const monday = getMondayOfWeek();
  const days = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(makeDateStr(d.getFullYear(), d.getMonth(), d.getDate()));
  }
  return days;
}

function computeMissionViability() {
  loadTasks();
  const today    = getTodayStr();
  const weekDays = getWeekDayStrings();
  const weekEnd  = weekDays[4];

  const overdue      = tasks.filter(t => t.status !== 'complete' && isOverdue(t));
  const thisWeek     = tasks.filter(t => t.status !== 'complete' && t.dueDate && t.dueDate >= today && t.dueDate <= weekEnd);
  const unscheduled  = tasks.filter(t => t.status !== 'complete' && !t.dueDate && t.priority === 'Urgent');
  const allDemand    = [...new Map([...overdue, ...thisWeek, ...unscheduled].map(t => [t.id, t])).values()];

  const sessions      = loadSessions().filter(s => s.duration);
  const avgHrsPerTask = sessions.length > 0
    ? (sessions.reduce((s, sess) => s + (sess.duration || 0), 0) / sessions.length / 3600000)
    : 1.5;

  const now           = new Date();
  const dowNow        = now.getDay();
  const hoursToday    = Math.max(0, (17 - now.getHours()));
  const remainingDays = dowNow === 0 ? 0 : Math.max(0, 5 - dowNow);
  const hoursLeft     = hoursToday + remainingDays * 8;

  const hoursNeeded   = allDemand.length * avgHrsPerTask;
  const viability     = hoursNeeded === 0 ? 100 : Math.min(100, Math.round((hoursLeft / hoursNeeded) * 100));

  let status;
  if (viability >= 75) status = 'GO';
  else if (viability >= 45) status = 'CAUTION';
  else status = 'NO-GO';

  return {
    viability, status, hoursLeft: Math.round(hoursLeft * 10) / 10,
    hoursNeeded: Math.round(hoursNeeded * 10) / 10,
    taskCount: allDemand.length, overdueCount: overdue.length
  };
}

function computeCriticalPath() {
  loadTasks();
  const today = getTodayStr();
  const weekDays = getWeekDayStrings();

  return tasks
    .filter(t => t.status !== 'complete')
    .map(t => {
      let score = 0;
      if (isOverdue(t))                              score += 12;
      if (t.priority === 'Urgent')                   score += 8;
      if (isDueToday(t))                             score += 6;
      if (t.dueDate && t.dueDate <= weekDays[4])     score += 4;
      if (t.stage === 'in-progress')                 score += 3;
      if (!t.dueDate && t.priority === 'Urgent')     score += 2;
      return { ...t, _score: score };
    })
    .sort((a, b) => b._score - a._score)
    .slice(0, 5);
}

function computeWeekCapacity() {
  loadTasks();
  const today    = getTodayStr();
  const weekDays = getWeekDayStrings();
  const DAY_LABELS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];

  return weekDays.map((ds, i) => {
    const dayTasks  = tasks.filter(t => t.dueDate === ds && t.status !== 'complete');
    const pastDone  = tasks.filter(t => t.dueDate === ds && t.status === 'complete');
    const capacity  = 8;
    const used      = dayTasks.length * 1.5;
    const pct       = Math.min(100, Math.round((used / capacity) * 100));
    const isPast    = ds < today;
    const isToday   = ds === today;
    const overload  = pct > 100;
    return { ds, label: DAY_LABELS[i], dayTasks, pastDone, pct, used, capacity, isPast, isToday, overload };
  });
}

function detectAnomalies() {
  loadTasks();
  const today    = getTodayStr();
  const weekDays = getWeekDayStrings();
  const anomalies = [];

  // Stuck in-progress
  tasks.forEach(t => {
    if (t.stage !== 'in-progress' || t.status === 'complete') return;
    const hist  = t.stageHistory;
    const entry = hist ? [...hist].reverse().find(h => h.stage === 'in-progress') : null;
    if (!entry) return;
    const days = Math.floor((Date.now() - entry.enteredAt) / 86400000);
    if (days >= 2) anomalies.push({ sev: 'warn', icon: '⚠', text: `"${t.title}" stuck IN PROGRESS for ${days} day${days !== 1 ? 's' : ''} — break it down or reassign` });
  });

  // Overdue accumulation
  const overdue = tasks.filter(t => isOverdue(t));
  if (overdue.length >= 3) anomalies.push({ sev: 'critical', icon: '🔴', text: `${overdue.length} overdue tasks creating drag — defer, delete, or do` });
  else if (overdue.length > 0) anomalies.push({ sev: 'warn', icon: '⚠', text: `${overdue.length} overdue task${overdue.length > 1 ? 's' : ''} — action required` });

  // Overloaded days
  computeWeekCapacity().forEach(day => {
    if (!day.isPast && day.pct > 100) anomalies.push({ sev: 'warn', icon: '⚠', text: `${day.label} overloaded at ${day.pct}% capacity (${day.dayTasks.length} tasks) — redistribute to lighter days` });
  });

  // Urgent with no due date
  const urgentNoDue = tasks.filter(t => t.priority === 'Urgent' && !t.dueDate && t.status !== 'complete');
  if (urgentNoDue.length > 0) anomalies.push({ sev: 'info', icon: '◉', text: `${urgentNoDue.length} URGENT task${urgentNoDue.length > 1 ? 's' : ''} with no due date — unscheduled urgency creates invisible pressure` });

  // Empty week
  const weekTaskCount = tasks.filter(t => t.status !== 'complete' && t.dueDate && weekDays.includes(t.dueDate)).length;
  if (weekTaskCount === 0 && tasks.filter(t => t.status !== 'complete').length > 0) {
    anomalies.push({ sev: 'info', icon: '◉', text: 'No tasks scheduled this week — assign due dates to pending work to activate mission planning' });
  }

  if (anomalies.length === 0) anomalies.push({ sev: 'ok', icon: '✓', text: 'All systems nominal — no anomalies detected' });

  return anomalies;
}

function renderMissionControl() {
  const mission  = computeMissionViability();
  const critical = computeCriticalPath();
  const capacity = computeWeekCapacity();
  const anomalies = detectAnomalies();

  // Launch status badge
  const badge = document.getElementById('missionStatusBadge');
  if (badge) {
    badge.textContent = mission.status;
    badge.className = 'mission-status-badge mission-status-' + mission.status.toLowerCase().replace('-','');
  }

  // Viability %
  const pctEl  = document.getElementById('missionViabilityPct');
  const barEl  = document.getElementById('missionViabilityBar');
  const detEl  = document.getElementById('missionViabilityDetail');
  if (pctEl) pctEl.textContent = mission.viability + '%';
  if (barEl) {
    barEl.style.width = mission.viability + '%';
    barEl.className = 'mission-viability-bar mission-bar-' + mission.status.toLowerCase().replace('-','');
  }
  if (detEl) detEl.textContent = `${mission.taskCount} tasks · ${mission.hoursNeeded}h demand · ${mission.hoursLeft}h available · ${mission.overdueCount} overdue`;

  // Critical path
  const cpEl = document.getElementById('missionCriticalPath');
  if (cpEl) {
    if (critical.length === 0) {
      cpEl.innerHTML = '<div class="mission-empty">No pending tasks</div>';
    } else {
      cpEl.innerHTML = critical.map((t, i) => {
        const tag = isOverdue(t) ? 'OVERDUE' : isDueToday(t) ? 'TODAY' : t.dueDate ? t.dueDate.slice(5) : 'NO DATE';
        const tagCls = isOverdue(t) ? 'cp-tag-critical' : isDueToday(t) ? 'cp-tag-today' : 'cp-tag-normal';
        return `<div class="cp-item">
          <span class="cp-rank">#${i + 1}</span>
          <span class="cp-title">${t.title}</span>
          <span class="cp-tag ${tagCls}">${tag}</span>
        </div>`;
      }).join('');
    }
  }

  // Capacity map
  const capEl = document.getElementById('missionCapacityMap');
  if (capEl) {
    capEl.innerHTML = capacity.map(day => `
      <div class="cap-row${day.isToday ? ' cap-today' : ''}${day.isPast ? ' cap-past' : ''}">
        <span class="cap-label">${day.label}</span>
        <div class="cap-bar-track">
          <div class="cap-bar-fill${day.overload ? ' cap-overload' : ''}" style="width:${Math.min(100, day.pct)}%"></div>
          ${day.overload ? '<div class="cap-overflow-marker"></div>' : ''}
        </div>
        <span class="cap-count">${day.dayTasks.length}t</span>
        <span class="cap-pct${day.overload ? ' cap-pct-overload' : ''}">${day.pct}%</span>
      </div>`).join('');
  }

  // Anomaly feed
  const anomEl = document.getElementById('missionAnomalyFeed');
  if (anomEl) {
    anomEl.innerHTML = anomalies.map(a => `
      <div class="anomaly-row anomaly-${a.sev}">
        <span class="anomaly-icon">${a.icon}</span>
        <span class="anomaly-text">${a.text}</span>
      </div>`).join('');
  }
}

async function triggerAIDebrief() {
  const btn     = document.getElementById('missionDebriefBtn');
  const panel   = document.getElementById('missionDebriefPanel');
  const content = document.getElementById('missionDebriefContent');
  if (!btn || !panel || !content) return;

  btn.disabled    = true;
  btn.textContent = '[ BRIEFING... ]';
  panel.classList.remove('hidden');
  content.textContent = 'Analyzing mission parameters...';

  const mission   = computeMissionViability();
  const critical  = computeCriticalPath();
  const anomalies = detectAnomalies();

  const prompt = `You are SAGE Mission Control AI. A working professional's week has been analyzed with these parameters:

MISSION VIABILITY: ${mission.viability}% (${mission.status})
HOURS AVAILABLE: ${mission.hoursLeft}h | HOURS NEEDED: ${mission.hoursNeeded}h
OVERDUE TASKS: ${mission.overdueCount} | TOTAL PENDING: ${mission.taskCount}

CRITICAL PATH (top priority tasks):
${critical.map((t, i) => `${i + 1}. "${t.title}" — ${t.priority} priority${t.dueDate ? `, due ${t.dueDate}` : ', no due date'}${isOverdue(t) ? ' [OVERDUE]' : ''}`).join('\n') || 'No tasks'}

ANOMALIES DETECTED:
${anomalies.map(a => `- ${a.text}`).join('\n')}

Give exactly 3 tactical recommendations to improve mission viability this week. Be specific, direct, and professional. Format as numbered list. No preamble.`;

  try {
    const cfg = loadSettings();
    let result = null;
    if (cfg.anthropicKey) result = await callAnthropicAPI(prompt, cfg.anthropicKey);
    else if (cfg.groqKey)  result = await callGroqAPI(prompt, cfg.groqKey);
    else if (cfg.geminiKey) result = await callGeminiAPI(prompt, cfg.geminiKey);
    else if (cfg.openaiKey) result = await callOpenAIAPI(prompt, cfg.openaiKey);

    if (!result) {
      result = missionDebriefFallback(mission, critical, anomalies);
    }
    content.textContent = result;
  } catch {
    content.textContent = missionDebriefFallback(mission, critical, anomalies);
  }

  btn.disabled    = false;
  btn.textContent = '[ AI DEBRIEF ]';
}

function missionDebriefFallback(mission, critical, anomalies) {
  const lines = [];
  if (mission.overdueCount > 0) lines.push(`1. Clear overdue backlog first — ${mission.overdueCount} overdue task${mission.overdueCount > 1 ? 's' : ''} are creating compounding drag. Schedule a 2-hour block today to close them.`);
  else lines.push(`1. Viability at ${mission.viability}% — ${mission.status === 'GO' ? 'week is achievable, maintain current pace' : 'reduce scope by deferring lowest-priority tasks to next week'}.`);
  if (critical.length > 0) lines.push(`2. Focus first on "${critical[0].title}" — it scores highest on the critical path. Block uninterrupted time before 11am.`);
  else lines.push(`2. No critical tasks found — add due dates to urgent work to activate mission planning.`);
  const overloadDay = computeWeekCapacity().find(d => !d.isPast && d.overload);
  if (overloadDay) lines.push(`3. ${overloadDay.label} is overloaded. Move ${Math.ceil(overloadDay.dayTasks.length * 0.3)} tasks to a lighter day to prevent bottleneck.`);
  else lines.push(`3. Capacity distribution looks balanced. Use lighter days for deep work on complex tasks.`);
  return lines.join('\n\n');
}

function initMissionControl() {
  document.getElementById('missionDebriefBtn')?.addEventListener('click', triggerAIDebrief);
  renderMissionControl();
}

// ── Init all workspace features (DOM already ready at script end) ─
initSprint();
initSession();
initNotes();
initMissionControl();
