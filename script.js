// ==================== STATE MANAGEMENT ====================

const appState = {
    currentDate: new Date(2026, 0, 9), // January 9, 2026
    habits: [],
    weeklyTodos: [],
    completedDays: {}, // { 'YYYY-MM-DD': { habitId: true } }
    selectedColor: '#f0b0d4',
    darkMode: false,
};

// Load data from localStorage
function loadAppData() {
    const saved = localStorage.getItem('habitixData');
    if (saved) {
        const data = JSON.parse(saved);
        appState.habits = data.habits || [];
        appState.weeklyTodos = data.weeklyTodos || [];
        appState.completedDays = data.completedDays || {};
    }

    const darkModeSaved = localStorage.getItem('habitixDarkMode');
    if (darkModeSaved) {
        appState.darkMode = JSON.parse(darkModeSaved);
        updateTheme();
    }
}

// Save data to localStorage
function saveAppData() {
    const data = {
        habits: appState.habits,
        weeklyTodos: appState.weeklyTodos,
        completedDays: appState.completedDays,
    };
    localStorage.setItem('habitixData', JSON.stringify(data));
    localStorage.setItem('habitixDarkMode', JSON.stringify(appState.darkMode));
}

// ==================== THEME MANAGEMENT ====================

function updateTheme() {
    const html = document.documentElement;
    if (appState.darkMode) {
        html.setAttribute('data-theme', 'dark');
    } else {
        html.removeAttribute('data-theme');
    }
}

// ==================== DATE UTILITIES ====================

function getDaysInMonth(date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

function getFirstDayOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
}

function formatDate(date) {
    const options = { month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function getDateKey(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function parseDateKey(key) {
    const [year, month, day] = key.split('-').map(Number);
    return { year, month: month - 1, day };
}

// ==================== HABIT MANAGEMENT ====================

function addHabit(name, color) {
    if (!name.trim()) return;

    const habit = {
        id: Date.now(),
        name: name.trim(),
        color: color || appState.selectedColor,
        createdAt: new Date().toISOString(),
    };

    appState.habits.push(habit);
    saveAppData();
    renderHabits();
}

function removeHabit(habitId) {
    appState.habits = appState.habits.filter(h => h.id !== habitId);

    // Remove all completed data for this habit
    Object.keys(appState.completedDays).forEach(dateKey => {
        delete appState.completedDays[dateKey][habitId];
        if (Object.keys(appState.completedDays[dateKey]).length === 0) {
            delete appState.completedDays[dateKey];
        }
    });

    saveAppData();
    renderHabits();
}

function toggleHabitDay(habitId, year, month, day) {
    const dateKey = getDateKey(year, month, day);

    if (!appState.completedDays[dateKey]) {
        appState.completedDays[dateKey] = {};
    }

    if (appState.completedDays[dateKey][habitId]) {
        delete appState.completedDays[dateKey][habitId];
    } else {
        appState.completedDays[dateKey][habitId] = true;
    }

    saveAppData();
    renderHabits();
    updateStats();
}

function isHabitCompleted(habitId, year, month, day) {
    const dateKey = getDateKey(year, month, day);
    return appState.completedDays[dateKey]?.hasOwnProperty(habitId) || false;
}

// ==================== WEEKLY TODO MANAGEMENT ====================

function addWeeklyTodo(text) {
    if (!text.trim()) return;

    const todo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
    };

    appState.weeklyTodos.push(todo);
    saveAppData();
    renderWeeklyTodos();
}

function removeWeeklyTodo(todoId) {
    appState.weeklyTodos = appState.weeklyTodos.filter(t => t.id !== todoId);
    saveAppData();
    renderWeeklyTodos();
}

function toggleWeeklyTodo(todoId) {
    const todo = appState.weeklyTodos.find(t => t.id === todoId);
    if (todo) {
        todo.completed = !todo.completed;
        saveAppData();
        renderWeeklyTodos();
    }
}

// ==================== RENDERING ====================

function renderHabits() {
    const habitsList = document.getElementById('habitsList');
    const emptyState = document.getElementById('emptyState');

    if (appState.habits.length === 0) {
        habitsList.innerHTML = '';
        emptyState.style.display = 'flex';
        return;
    }

    emptyState.style.display = 'none';

    const daysInMonth = getDaysInMonth(appState.currentDate);
    const year = appState.currentDate.getFullYear();
    const month = appState.currentDate.getMonth();

    habitsList.innerHTML = appState.habits.map(habit => {
        let gridHTML = '';
        for (let day = 1; day <= daysInMonth; day++) {
            const isCompleted = isHabitCompleted(habit.id, year, month, day);
            const classes = `habit-day ${isCompleted ? 'completed' : ''}`;
            gridHTML += `
                <button class="${classes}" 
                    style="border-color: ${habit.color}; background-color: ${isCompleted ? habit.color : 'var(--bg-primary)'}"
                    onclick="toggleHabitDay(${habit.id}, ${year}, ${month}, ${day})"
                    title="Day ${day}">
                    ${isCompleted ? '' : day}
                </button>
            `;
        }

        return `
            <div class="habit-item" style="border-left-color: ${habit.color}">
                <div class="habit-header">
                    <span class="habit-name">${habit.name}</span>
                    <button class="btn-remove" onclick="removeHabit(${habit.id})">×</button>
                </div>
                <div class="habit-grid">
                    ${gridHTML}
                </div>
            </div>
        `;
    }).join('');
}

function renderWeeklyTodos() {
    const todoList = document.getElementById('weeklyTodoList');
    const emptyState = document.getElementById('emptyTodoState');

    if (appState.weeklyTodos.length === 0) {
        todoList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    todoList.innerHTML = appState.weeklyTodos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <button class="todo-checkbox ${todo.completed ? 'checked' : ''}" 
                onclick="toggleWeeklyTodo(${todo.id})">
                ${todo.completed ? '✓' : ''}
            </button>
            <span class="todo-text">${todo.text}</span>
            <button class="todo-remove" onclick="removeWeeklyTodo(${todo.id})">×</button>
        </div>
    `).join('');
}

function renderWeeklyGrid() {
    const weeklyGrid = document.getElementById('weeklyGrid');
    const today = new Date();
    const year = appState.currentDate.getFullYear();
    const month = appState.currentDate.getMonth();

    // Get the week (Monday to Sunday)
    const currentDate = new Date(today);
    const day = currentDate.getDay();
    const diff = currentDate.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
    const weekStart = new Date(currentDate.setDate(diff));

    let gridHTML = '';
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + i);
        
        const dateYear = date.getFullYear();
        const dateMonth = date.getMonth();
        const dateDay = date.getDate();
        
        // Count completed habits for this day
        const dateKey = getDateKey(dateYear, dateMonth, dateDay);
        const completedCount = Object.keys(appState.completedDays[dateKey] || {}).length;
        const totalHabits = appState.habits.length;
        const percentage = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

        gridHTML += `
            <div class="day-box">
                <div class="day-name">${days[i]}</div>
                <div class="day-number">${dateDay}</div>
                <div class="day-completion">${completedCount}/${totalHabits}</div>
            </div>
        `;
    }

    weeklyGrid.innerHTML = gridHTML;
    updateWeeklyProgressBar();
}

function updateWeeklyProgressBar() {
    const today = new Date();
    let totalTasks = 0;
    let completedTasks = 0;

    // Get the week
    const currentDate = new Date(today);
    const day = currentDate.getDay();
    const diff = currentDate.getDate() - day + (day === 0 ? -6 : 1);
    const weekStart = new Date(currentDate.setDate(diff));

    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + i);
        
        const dateYear = date.getFullYear();
        const dateMonth = date.getMonth();
        const dateDay = date.getDate();
        
        const dateKey = getDateKey(dateYear, dateMonth, dateDay);
        const completedCount = Object.keys(appState.completedDays[dateKey] || {}).length;
        
        totalTasks += appState.habits.length;
        completedTasks += completedCount;
    }

    const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    const progressBar = document.getElementById('weeklyProgressBar');
    const progressText = document.getElementById('weeklyProgressText');

    if (progressBar) {
        progressBar.style.width = percentage + '%';
    }
    if (progressText) {
        progressText.textContent = percentage + '%';
    }
}

// ==================== STATS UPDATES ====================

function updateStats() {
    updateStreakCounter();
    updateCompletedToday();
    updateMonthProgress();
    updateBloomIndicator();
    updateChartBars();
    updateWeeklyProgressBar();
}

function updateStreakCounter() {
    const today = new Date();
    let streak = 0;
    let checkDate = new Date(today);

    // Check backwards from today
    for (let i = 0; i < 365; i++) {
        const year = checkDate.getFullYear();
        const month = checkDate.getMonth();
        const day = checkDate.getDate();
        
        const dateKey = getDateKey(year, month, day);
        const dayCompleted = appState.completedDays[dateKey];
        
        if (!dayCompleted || Object.keys(dayCompleted).length === 0) {
            break;
        }

        // Check if all habits are completed
        const allCompleted = appState.habits.every(h => dayCompleted.hasOwnProperty(h.id));
        if (allCompleted) {
            streak++;
        } else {
            break;
        }

        checkDate.setDate(checkDate.getDate() - 1);
    }

    document.getElementById('streakCount').textContent = streak;
}

function updateCompletedToday() {
    const today = new Date();
    const dateKey = getDateKey(today.getFullYear(), today.getMonth(), today.getDate());
    const completedCount = Object.keys(appState.completedDays[dateKey] || {}).length;
    const totalHabits = appState.habits.length;

    document.getElementById('completedToday').textContent = `${completedCount}/${totalHabits || 0}`;
}

function updateMonthProgress() {
    const daysInMonth = getDaysInMonth(appState.currentDate);
    const year = appState.currentDate.getFullYear();
    const month = appState.currentDate.getMonth();

    let completedDays = 0;

    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = getDateKey(year, month, day);
        const dayCompleted = appState.completedDays[dateKey];

        if (dayCompleted && appState.habits.every(h => dayCompleted.hasOwnProperty(h.id))) {
            completedDays++;
        }
    }

    const percentage = daysInMonth > 0 ? Math.round((completedDays / daysInMonth) * 100) : 0;
    document.getElementById('monthProgress').textContent = percentage + '%';
}

function updateBloomIndicator() {
    const daysInMonth = getDaysInMonth(appState.currentDate);
    const year = appState.currentDate.getFullYear();
    const month = appState.currentDate.getMonth();

    let completedDays = 0;

    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = getDateKey(year, month, day);
        const dayCompleted = appState.completedDays[dateKey];

        if (dayCompleted && appState.habits.every(h => dayCompleted.hasOwnProperty(h.id))) {
            completedDays++;
        }
    }

    // Update bloom petals (8 petals = each represents a portion of the month)
    const petalsToBloom = Math.round((completedDays / daysInMonth) * 8);
    const petals = document.querySelectorAll('.petal');

    petals.forEach((petal, index) => {
        petal.classList.remove('bloomed');
        if (index < petalsToBloom) {
            petal.style.fill = '#c8e6c9';
            petal.style.opacity = '1';
            setTimeout(() => {
                petal.classList.add('bloomed');
            }, index * 50);
        } else {
            petal.style.fill = '#c8e6c9';
            petal.style.opacity = '0.3';
        }
    });

    document.getElementById('bloomText').textContent = `${completedDays} of ${daysInMonth} days completed`;
}

function updateChartBars() {
    const chartBars = document.getElementById('chartBars');
    const daysInMonth = getDaysInMonth(appState.currentDate);
    const year = appState.currentDate.getFullYear();
    const month = appState.currentDate.getMonth();

    if (appState.habits.length === 0) {
        chartBars.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">No habits to display</p>';
        return;
    }

    chartBars.innerHTML = appState.habits.map(habit => {
        let completedCount = 0;

        for (let day = 1; day <= daysInMonth; day++) {
            const dateKey = getDateKey(year, month, day);
            if (appState.completedDays[dateKey]?.hasOwnProperty(habit.id)) {
                completedCount++;
            }
        }

        const percentage = daysInMonth > 0 ? Math.round((completedCount / daysInMonth) * 100) : 0;

        return `
            <div class="chart-bar">
                <div class="bar-label">${habit.name}</div>
                <div class="bar-container">
                    <div class="bar-fill" style="width: ${percentage}%; background: linear-gradient(90deg, ${habit.color}, ${habit.color}dd);">
                        <span class="bar-text">${percentage}%</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', () => {
    // Load saved data
    loadAppData();

    // Update current date display
    document.getElementById('currentDate').textContent = formatDate(appState.currentDate);

    // Month navigation
    document.getElementById('prevMonth').addEventListener('click', () => {
        appState.currentDate.setMonth(appState.currentDate.getMonth() - 1);
        document.getElementById('currentDate').textContent = formatDate(appState.currentDate);
        renderHabits();
        updateStats();
    });

    document.getElementById('nextMonth').addEventListener('click', () => {
        appState.currentDate.setMonth(appState.currentDate.getMonth() + 1);
        document.getElementById('currentDate').textContent = formatDate(appState.currentDate);
        renderHabits();
        updateStats();
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', () => {
        appState.darkMode = !appState.darkMode;
        updateTheme();
        saveAppData();
    });

    // Add habit button
    document.getElementById('addHabitBtn').addEventListener('click', () => {
        document.getElementById('addHabitModal').classList.add('active');
        document.getElementById('habitName').focus();
    });

    // Color picker in modal
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            appState.selectedColor = btn.dataset.color;
        });
    });

    // Confirm habit
    document.getElementById('confirmHabit').addEventListener('click', () => {
        const habitName = document.getElementById('habitName').value;
        addHabit(habitName, appState.selectedColor);
        document.getElementById('habitName').value = '';
        document.getElementById('addHabitModal').classList.remove('active');
        updateStats();
    });

    // Close modal
    document.getElementById('closeModal').addEventListener('click', () => {
        document.getElementById('addHabitModal').classList.remove('active');
    });

    // Add todo
    document.getElementById('addTodoBtn').addEventListener('click', () => {
        const input = prompt('Add a to-do for this week:');
        if (input) {
            addWeeklyTodo(input);
        }
    });

    // Initial renders
    renderHabits();
    renderWeeklyTodos();
    renderWeeklyGrid();
    updateStats();

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Press Escape to close modal
        if (e.key === 'Escape') {
            document.getElementById('addHabitModal').classList.remove('active');
        }
        // Press Enter to confirm habit
        if (e.key === 'Enter' && document.getElementById('addHabitModal').classList.contains('active')) {
            document.getElementById('confirmHabit').click();
        }
    });
});

// Update weekly stats every hour
setInterval(() => {
    const now = new Date();
    const lastUpdate = new Date(now.getTime() - now.getTime() % 3600000);
    updateStats();
    renderWeeklyGrid();
}, 60000); // Update every minute to keep data fresh
