import express from 'express';
import Database from 'better-sqlite3';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const db = new Database('workouts.db');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Inicializar base de datos
db.exec(`
  CREATE TABLE IF NOT EXISTS workouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise TEXT NOT NULL,
    sets INTEGER NOT NULL,
    reps INTEGER NOT NULL,
    weight REAL NOT NULL,
    day_number INTEGER NOT NULL,
    week_number INTEGER NOT NULL,
    date TEXT NOT NULL,
    volume REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS workout_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    days_per_week INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS plan_exercises (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    plan_id INTEGER NOT NULL,
    day_number INTEGER NOT NULL,
    exercise TEXT NOT NULL,
    target_sets INTEGER NOT NULL,
    target_reps INTEGER NOT NULL,
    order_index INTEGER NOT NULL,
    FOREIGN KEY (plan_id) REFERENCES workout_plans(id)
  );
`);

// Calcular progresión basada en ciencia
function calculateProgression(lastWorkout) {
  const { sets, reps, weight, exercise } = lastWorkout;
  
  // Obtener historial del ejercicio
  const history = db.prepare(`
    SELECT * FROM workouts 
    WHERE exercise = ? 
    ORDER BY date DESC 
    LIMIT 4
  `).all(exercise);
  
  const suggestions = [];
  
  // 1. Sobrecarga progresiva lineal (recomendado)
  if (reps >= 6 && reps <= 12) {
    const increment = weight >= 100 ? 5 : 2.5;
    suggestions.push({
      type: 'Aumentar Peso',
      sets: sets,
      reps: reps,
      weight: parseFloat((weight + increment).toFixed(1)),
      reason: 'Sobrecarga progresiva lineal - ideal para fuerza',
      priority: 1
    });
  }
  
  // 2. Double progression (aumentar reps primero)
  if (reps < 15 && reps >= 8) {
    suggestions.push({
      type: 'Aumentar Reps',
      sets: sets,
      reps: reps + 2,
      weight: weight,
      reason: 'Double progression - mayor tiempo bajo tensión',
      priority: 2
    });
  }
  
  // 3. Aumentar volumen (añadir serie)
  if (sets < 5 && reps <= 10) {
    suggestions.push({
      type: 'Añadir Serie',
      sets: sets + 1,
      reps: reps,
      weight: weight,
      reason: 'Aumento de volumen total - mejor para hipertrofia',
      priority: 3
    });
  }
  
  // 4. Deload inteligente (si hay progreso constante)
  if (history.length >= 3) {
    const hasConsistentProgress = history.every((w, i) => 
      i === 0 || w.weight <= history[i-1].weight
    );
    
    if (hasConsistentProgress && history.length >= 6) {
      suggestions.push({
        type: 'Deload',
        sets: sets,
        reps: reps,
        weight: parseFloat((weight * 0.7).toFixed(1)),
        reason: 'Semana de recuperación - crucial para adaptación',
        priority: 4
      });
    }
  }
  
  // 5. Mantener (si hay dolor o fatiga)
  suggestions.push({
    type: 'Mantener',
    sets: sets,
    reps: reps,
    weight: weight,
    reason: 'Consolidar adaptaciones actuales',
    priority: 5
  });
  
  return suggestions.sort((a, b) => a.priority - b.priority);
}

// Obtener semana actual
function getCurrentWeek() {
  const firstWorkout = db.prepare('SELECT MIN(date) as first_date FROM workouts').get();
  if (!firstWorkout || !firstWorkout.first_date) return 1;
  
  const firstDate = new Date(firstWorkout.first_date);
  const today = new Date();
  const diffTime = Math.abs(today - firstDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 7) + 1;
}

// ENDPOINTS

// Obtener todos los entrenamientos
app.get('/api/workouts', (req, res) => {
  const workouts = db.prepare('SELECT * FROM workouts ORDER BY date DESC').all();
  res.json(workouts);
});

// Obtener entrenamientos de la semana actual
app.get('/api/workouts/current-week', (req, res) => {
  const currentWeek = getCurrentWeek();
  const workouts = db.prepare(`
    SELECT * FROM workouts 
    WHERE week_number = ? 
    ORDER BY day_number, created_at
  `).all(currentWeek);
  res.json({ week: currentWeek, workouts });
});

// Obtener último entrenamiento por ejercicio
app.get('/api/workouts/latest/:exercise', (req, res) => {
  const workout = db.prepare(`
    SELECT * FROM workouts 
    WHERE exercise = ? 
    ORDER BY date DESC 
    LIMIT 1
  `).get(req.params.exercise);
  
  if (!workout) {
    return res.json(null);
  }
  
  const suggestions = calculateProgression(workout);
  res.json({ workout, suggestions });
});

// Guardar nuevo entrenamiento
app.post('/api/workouts', (req, res) => {
  const { exercise, sets, reps, weight, dayNumber } = req.body;
  
  if (!exercise || !sets || !reps || weight === undefined || !dayNumber) {
    return res.status(400).json({ error: 'Datos incompletos' });
  }
  
  const volume = sets * reps * weight;
  const currentWeek = getCurrentWeek();
  const date = new Date().toISOString();
  
  const stmt = db.prepare(`
    INSERT INTO workouts (exercise, sets, reps, weight, day_number, week_number, date, volume)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(exercise, sets, reps, weight, dayNumber, currentWeek, date, volume);
  
  const newWorkout = db.prepare('SELECT * FROM workouts WHERE id = ?').get(result.lastInsertRowid);
  const suggestions = calculateProgression(newWorkout);
  
  res.json({ workout: newWorkout, suggestions });
});

// Eliminar entrenamiento
app.delete('/api/workouts/:id', (req, res) => {
  const stmt = db.prepare('DELETE FROM workouts WHERE id = ?');
  stmt.run(req.params.id);
  res.json({ success: true });
});

// Obtener estadísticas
app.get('/api/stats', (req, res) => {
  const totalWorkouts = db.prepare('SELECT COUNT(*) as count FROM workouts').get().count;
  const totalVolume = db.prepare('SELECT SUM(volume) as total FROM workouts').get().total || 0;
  const uniqueExercises = db.prepare('SELECT COUNT(DISTINCT exercise) as count FROM workouts').get().count;
  
  const exerciseStats = db.prepare(`
    SELECT 
      exercise,
      COUNT(*) as sessions,
      MAX(weight) as max_weight,
      MIN(weight) as first_weight,
      MAX(weight) - MIN(weight) as progress
    FROM workouts
    GROUP BY exercise
    ORDER BY sessions DESC
  `).all();
  
  res.json({
    totalWorkouts,
    totalVolume: Math.round(totalVolume),
    uniqueExercises,
    exerciseStats
  });
});

// Obtener plan de entrenamiento
app.get('/api/plan', (req, res) => {
  const plan = db.prepare('SELECT * FROM workout_plans ORDER BY created_at DESC LIMIT 1').get();
  
  if (!plan) {
    return res.json(null);
  }
  
  const exercises = db.prepare(`
    SELECT * FROM plan_exercises 
    WHERE plan_id = ? 
    ORDER BY day_number, order_index
  `).all(plan.id);
  
  res.json({ ...plan, exercises });
});

// Crear plan de entrenamiento
app.post('/api/plan', (req, res) => {
  const { name, daysPerWeek, exercises } = req.body;
  
  const planStmt = db.prepare(`
    INSERT INTO workout_plans (name, days_per_week)
    VALUES (?, ?)
  `);
  
  const result = planStmt.run(name, daysPerWeek);
  const planId = result.lastInsertRowid;
  
  const exerciseStmt = db.prepare(`
    INSERT INTO plan_exercises (plan_id, day_number, exercise, target_sets, target_reps, order_index)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  exercises.forEach((ex, index) => {
    exerciseStmt.run(planId, ex.dayNumber, ex.exercise, ex.targetSets, ex.targetReps, index);
  });
  
  res.json({ success: true, planId });
});

// Obtener progresión sugerida para un día completo
app.get('/api/suggestions/day/:dayNumber', (req, res) => {
  const dayNumber = parseInt(req.params.dayNumber);
  const currentWeek = getCurrentWeek();
  
  // Obtener ejercicios del día anterior (semana pasada)
  const lastWeek = currentWeek - 1;
  const lastWeekWorkouts = db.prepare(`
    SELECT * FROM workouts 
    WHERE week_number = ? AND day_number = ?
    ORDER BY created_at
  `).all(lastWeek, dayNumber);
  
  if (lastWeekWorkouts.length === 0) {
    return res.json([]);
  }
  
  const suggestions = lastWeekWorkouts.map(workout => {
    const progressionSuggestions = calculateProgression(workout);
    return {
      exercise: workout.exercise,
      lastWorkout: workout,
      suggestions: progressionSuggestions
    };
  });
  
  res.json(suggestions);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Base de datos SQLite inicializada`);
});
