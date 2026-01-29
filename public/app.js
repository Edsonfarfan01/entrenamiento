const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000/api' 
    : '/api';

let currentDay = 1;
let currentWeek = 1;

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', async () => {
    await loadCurrentWeek();
    await loadTodayWorkouts();
    await checkForSuggestion();
});

// Cargar semana actual
async function loadCurrentWeek() {
    try {
        const res = await fetch(`${API_URL}/workouts/current-week`);
        const data = await res.json();
        currentWeek = data.week;
        document.getElementById('weekIndicator').textContent = `Semana ${currentWeek}`;
    } catch (error) {
        console.error('Error loading week:', error);
    }
}

// Cambiar tabs
function switchTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tab).classList.add('active');
    
    if (tab === 'history') loadHistory();
    if (tab === 'stats') loadStats();
    if (tab === 'plan') loadWeeklyPlan();
}

// Seleccionar día
function selectDay(day) {
    currentDay = day;
    document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    loadTodayWorkouts();
    checkForSuggestion();
}

// Verificar si hay sugerencia para el ejercicio actual
async function checkForSuggestion() {
    const exercise = document.getElementById('exercise').value;
    const suggestionBox = document.getElementById('suggestionBox');
    const suggestionContent = document.getElementById('suggestionContent');
    
    try {
        const res = await fetch(`${API_URL}/workouts/latest/${encodeURIComponent(exercise)}`);
        const data = await res.json();
        
        if (data && data.suggestions && data.suggestions.length > 0) {
            const bestSuggestion = data.suggestions[0];
            
            suggestionContent.innerHTML = `
                <div class="suggestion-option">
                    <strong>${bestSuggestion.type}</strong>
                    <div class="suggestion-stats">
                        <div class="stat-item">
                            <div class="stat-label">Series</div>
                            <div class="stat-value">${bestSuggestion.sets}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Reps</div>
                            <div class="stat-value">${bestSuggestion.reps}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Peso</div>
                            <div class="stat-value">${bestSuggestion.weight}kg</div>
                        </div>
                    </div>
                    <p style="margin-top: 12px; color: var(--light); opacity: 0.9; font-size: 0.9rem;">
                        ${bestSuggestion.reason}
                    </p>
                    <button onclick="applySuggestion(${bestSuggestion.sets}, ${bestSuggestion.reps}, ${bestSuggestion.weight})" 
                            style="margin-top: 15px; padding: 10px 20px; background: var(--success); border: none; border-radius: 10px; color: white; font-weight: 600; cursor: pointer; width: 100%;">
                        Aplicar Sugerencia
                    </button>
                </div>
            `;
            suggestionBox.style.display = 'block';
        } else {
            suggestionBox.style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading suggestion:', error);
        suggestionBox.style.display = 'none';
    }
}

// Aplicar sugerencia
function applySuggestion(sets, reps, weight) {
    document.getElementById('sets').value = sets;
    document.getElementById('reps').value = reps;
    document.getElementById('weight').value = weight;
    
    // Animación de feedback
    const button = event.target;
    button.textContent = '✓ Aplicado!';
    button.style.background = 'var(--accent)';
    setTimeout(() => {
        button.textContent = 'Aplicar Sugerencia';
        button.style.background = 'var(--success)';
    }, 2000);
}

// Guardar entrenamiento
async function saveWorkout() {
    const exercise = document.getElementById('exercise').value;
    const sets = parseInt(document.getElementById('sets').value);
    const reps = parseInt(document.getElementById('reps').value);
    const weight = parseFloat(document.getElementById('weight').value);
    
    if (!sets || !reps || weight < 0) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    try {
        const res = await fetch(`${API_URL}/workouts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                exercise,
                sets,
                reps,
                weight,
                dayNumber: currentDay
            })
        });
        
        const data = await res.json();
        
        showNotification('✓ Entrenamiento guardado!', 'success');
        
        // Mostrar sugerencia para próxima sesión
        if (data.suggestions && data.suggestions.length > 0) {
            const nextSuggestion = data.suggestions[0];
            setTimeout(() => {
                showNotification(
                    `Próxima sesión: ${nextSuggestion.sets}×${nextSuggestion.reps} @ ${nextSuggestion.weight}kg`,
                    'info',
                    5000
                );
            }, 1500);
        }
        
        await loadTodayWorkouts();
        await checkForSuggestion();
        
    } catch (error) {
        console.error('Error saving workout:', error);
        showNotification('Error al guardar', 'error');
    }
}

// Cargar entrenamientos de hoy
async function loadTodayWorkouts() {
    const container = document.getElementById('todayWorkouts');
    
    try {
        const res = await fetch(`${API_URL}/workouts/current-week`);
        const data = await res.json();
        
        const todayWorkouts = data.workouts.filter(w => w.day_number === currentDay);
        
        if (todayWorkouts.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="empty-state">
                        <div class="empty-icon">💪</div>
                        <div>No hay entrenamientos para el Día ${currentDay}</div>
                    </div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = `
            <div class="card">
                <h2 class="section-title">Entrenamientos de Hoy (Día ${currentDay})</h2>
                ${todayWorkouts.map(w => `
                    <div class="workout-item">
                        <div class="workout-header">
                            <div class="workout-title">${w.exercise}</div>
                            <div class="workout-time">${new Date(w.date).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</div>
                        </div>
                        <div class="workout-stats">
                            <div class="workout-stat">
                                <div class="workout-stat-label">Series</div>
                                <div class="workout-stat-value">${w.sets}</div>
                            </div>
                            <div class="workout-stat">
                                <div class="workout-stat-label">Reps</div>
                                <div class="workout-stat-value">${w.reps}</div>
                            </div>
                            <div class="workout-stat">
                                <div class="workout-stat-label">Peso</div>
                                <div class="workout-stat-value">${w.weight}kg</div>
                            </div>
                            <div class="workout-stat">
                                <div class="workout-stat-label">Volumen</div>
                                <div class="workout-stat-value">${w.volume}kg</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Error loading today workouts:', error);
    }
}

// Cargar historial
async function loadHistory() {
    const container = document.getElementById('historyList');
    
    try {
        const res = await fetch(`${API_URL}/workouts`);
        const workouts = await res.json();
        
        if (workouts.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <div class="empty-state">
                        <div class="empty-icon">📋</div>
                        <div>No hay entrenamientos registrados</div>
                    </div>
                </div>
            `;
            return;
        }
        
        // Agrupar por ejercicio
        const grouped = {};
        workouts.forEach(w => {
            if (!grouped[w.exercise]) grouped[w.exercise] = [];
            grouped[w.exercise].push(w);
        });
        
        container.innerHTML = Object.entries(grouped).map(([exercise, items]) => {
            const latest = items[0];
            return `
                <div class="card">
                    <h3 class="section-title" style="font-size: 1.3rem;">${exercise}</h3>
                    <div style="margin-bottom: 15px; color: var(--light); opacity: 0.8;">
                        ${items.length} sesiones registradas
                    </div>
                    ${items.slice(0, 5).map(w => `
                        <div class="workout-item">
                            <div class="workout-header">
                                <div style="color: var(--light); font-size: 0.9rem;">
                                    Semana ${w.week_number} - Día ${w.day_number}
                                </div>
                                <div class="workout-time">
                                    ${new Date(w.date).toLocaleDateString('es')}
                                </div>
                            </div>
                            <div class="workout-stats">
                                <div class="workout-stat">
                                    <div class="workout-stat-label">Series</div>
                                    <div class="workout-stat-value">${w.sets}</div>
                                </div>
                                <div class="workout-stat">
                                    <div class="workout-stat-label">Reps</div>
                                    <div class="workout-stat-value">${w.reps}</div>
                                </div>
                                <div class="workout-stat">
                                    <div class="workout-stat-label">Peso</div>
                                    <div class="workout-stat-value">${w.weight}kg</div>
                                </div>
                                <div class="workout-stat">
                                    <div class="workout-stat-label">Volumen</div>
                                    <div class="workout-stat-value">${w.volume}kg</div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Error loading history:', error);
    }
}

// Cargar estadísticas
async function loadStats() {
    try {
        const res = await fetch(`${API_URL}/stats`);
        const stats = await res.json();
        
        document.getElementById('statsGrid').innerHTML = `
            <div class="stat-card">
                <div class="stat-card-label">Entrenamientos</div>
                <div class="stat-card-value">${stats.totalWorkouts}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">Ejercicios</div>
                <div class="stat-card-value">${stats.uniqueExercises}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">Volumen Total</div>
                <div class="stat-card-value">${Math.round(stats.totalVolume / 1000)}t</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">Promedio/Sesión</div>
                <div class="stat-card-value">${Math.round(stats.totalVolume / stats.totalWorkouts)}kg</div>
            </div>
        `;
        
        document.getElementById('exerciseProgress').innerHTML = stats.exerciseStats.map(ex => {
            const percentIncrease = ex.first_weight > 0 
                ? ((ex.progress / ex.first_weight) * 100).toFixed(1) 
                : 0;
            const progressPercent = Math.min(100, (ex.max_weight / (ex.first_weight * 2)) * 100);
            
            return `
                <div class="exercise-progress-item">
                    <div class="exercise-name">${ex.exercise}</div>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${progressPercent}%"></div>
                    </div>
                    <div class="progress-stats">
                        <div class="progress-start">
                            Inicio: ${ex.first_weight}kg
                        </div>
                        <div class="progress-current">
                            Actual: ${ex.max_weight}kg (+${ex.progress}kg / +${percentIncrease}%)
                        </div>
                    </div>
                    <div style="margin-top: 8px; font-size: 0.85rem; color: var(--light); opacity: 0.7;">
                        ${ex.sessions} sesiones completadas
                    </div>
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Cargar plan semanal
async function loadWeeklyPlan() {
    const container = document.getElementById('weeklyPlan');
    
    try {
        const res = await fetch(`${API_URL}/workouts`);
        const allWorkouts = await res.json();
        
        if (allWorkouts.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📅</div>
                    <div>Comienza a entrenar para ver tu plan</div>
                </div>
            `;
            return;
        }
        
        // Agrupar por semana y día
        const weeks = {};
        allWorkouts.forEach(w => {
            if (!weeks[w.week_number]) weeks[w.week_number] = {};
            if (!weeks[w.week_number][w.day_number]) weeks[w.week_number][w.day_number] = [];
            weeks[w.week_number][w.day_number].push(w);
        });
        
        // Mostrar última semana
        const lastWeek = Math.max(...Object.keys(weeks).map(Number));
        const weekData = weeks[lastWeek];
        
        container.innerHTML = `
            <div style="margin-bottom: 25px; color: var(--accent); font-weight: 600;">
                Semana ${lastWeek}
            </div>
            ${Object.entries(weekData).sort(([a], [b]) => a - b).map(([day, exercises]) => `
                <div class="plan-day">
                    <div class="plan-day-title">
                        🏋️ Día ${day}
                    </div>
                    ${exercises.map(ex => `
                        <div class="plan-exercise">
                            <div class="plan-exercise-name">${ex.exercise}</div>
                            <div class="plan-exercise-target">
                                ${ex.sets} × ${ex.reps} @ ${ex.weight}kg
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        `;
        
    } catch (error) {
        console.error('Error loading weekly plan:', error);
    }
}

// Mostrar notificación
function showNotification(message, type = 'success', duration = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--accent)'};
        color: white;
        border-radius: 12px;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// Event listeners
document.getElementById('exercise').addEventListener('input', checkForSuggestion);
document.getElementById('exercise').addEventListener('change', checkForSuggestion);
