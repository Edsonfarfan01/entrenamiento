# 💪 TrainFlow Pro - Aplicación de Seguimiento de Entrenamiento

Aplicación web completa con backend Node.js y base de datos SQLite para seguimiento científico de entrenamientos.

## 🎯 Características

### Sistema de Progresión Científica
- **Sobrecarga progresiva lineal**: Incrementos automáticos de 2.5-5kg
- **Double progression**: Aumentar reps antes de peso
- **Volumen óptimo**: Sugerencias de series adicionales
- **Deload inteligente**: Semanas de recuperación cada 6 sesiones
- **Mantener**: Opción de consolidar adaptaciones

### Planificación Semanal
- Organización por días (Día 1-6)
- Registro múltiple de ejercicios por día
- Vista completa del plan semanal
- Historial por semana y día

### Análisis y Estadísticas
- Volumen total levantado
- Progreso por ejercicio (peso inicial vs actual)
- Gráficas de progresión
- Número de sesiones completadas

## 🚀 Instalación

### Requisitos
- Node.js 18+ instalado
- npm o yarn

### Pasos

1. **Instalar dependencias**
```bash
cd workout-app
npm install
```

2. **Iniciar servidor**
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## 📱 Uso desde iPhone

### Opción 1: Acceso Local (misma red WiFi)
1. Encuentra tu IP local: `ip addr show` (Linux)
2. En tu iPhone, abre Safari y ve a: `http://TU_IP:3000`
3. Añade a pantalla de inicio para uso como app

### Opción 2: Desplegar en Internet (Recomendado)

#### Usando Railway (Gratis)
1. Crea cuenta en [railway.app](https://railway.app)
2. Instala Railway CLI:
```bash
npm install -g @railway/cli
```
3. Deploya:
```bash
railway login
railway init
railway up
```

#### Usando Render (Gratis)
1. Crea cuenta en [render.com](https://render.com)
2. Crea nuevo "Web Service"
3. Conecta este repositorio
4. Build Command: `npm install`
5. Start Command: `npm start`

#### Usando Vercel (Gratis)
```bash
npm install -g vercel
vercel
```

## 🏋️ Cómo Usar la App

### 1. Registrar Entrenamientos
- Selecciona el **Día** (1-6)
- Elige el **Ejercicio**
- Ingresa **Series**, **Reps** y **Peso**
- El sistema mostrará la **sugerencia** basada en tu último entrenamiento
- Click en **"Guardar Entrenamiento"**

### 2. Ver Sugerencias
La app calcula automáticamente la progresión óptima basada en:
- Tu último entrenamiento del ejercicio
- Historial de 4 semanas
- Principios de sobrecarga progresiva
- Necesidad de deload

### 3. Plan Semanal
- Tab **"Plan Semanal"** muestra tu rutina completa
- Organizado por días
- Muestra todos los ejercicios de cada día

### 4. Historial
- Ver todos tus entrenamientos pasados
- Agrupados por ejercicio
- Últimas 5 sesiones de cada ejercicio

### 5. Estadísticas
- Volumen total levantado
- Progreso por ejercicio
- Porcentaje de mejora
- Número de entrenamientos

## 📊 Base de Datos

La app usa SQLite (archivo `workouts.db`) que se crea automáticamente al iniciar.

### Tablas:
- **workouts**: Todos los entrenamientos registrados
- **workout_plans**: Planes de entrenamiento (para futuras features)
- **plan_exercises**: Ejercicios del plan (para futuras features)

## 🔧 Desarrollo

### Estructura del Proyecto
```
workout-app/
├── server.js          # Backend Node.js + Express
├── workouts.db        # Base de datos SQLite (se crea auto)
├── package.json       # Dependencias
└── public/
    ├── index.html     # Frontend HTML
    ├── styles.css     # Estilos modernos
    └── app.js         # Lógica JavaScript
```

### API Endpoints

#### GET `/api/workouts`
Obtener todos los entrenamientos

#### GET `/api/workouts/current-week`
Obtener entrenamientos de la semana actual

#### GET `/api/workouts/latest/:exercise`
Obtener último entrenamiento y sugerencias para un ejercicio

#### POST `/api/workouts`
Guardar nuevo entrenamiento
```json
{
  "exercise": "Bench Press",
  "sets": 3,
  "reps": 10,
  "weight": 50,
  "dayNumber": 1
}
```

#### GET `/api/stats`
Obtener estadísticas generales y por ejercicio

#### DELETE `/api/workouts/:id`
Eliminar un entrenamiento

## 🎨 Personalización

### Añadir Ejercicios
Edita `public/index.html` línea ~40 y añade opciones al `<select id="exercise">`:
```html
<option value="Tu Ejercicio">Tu Ejercicio</option>
```

### Cambiar Colores
Edita `public/styles.css` variables CSS al inicio:
```css
:root {
    --primary: #FF6B35;
    --secondary: #F7931E;
    --accent: #00D9FF;
    /* ... */
}
```

## 📈 Ciencia detrás de la Progresión

### 1. Sobrecarga Progresiva
Incremento gradual de carga para forzar adaptación muscular.
- **Pesos <100kg**: +2.5kg
- **Pesos ≥100kg**: +5kg

### 2. Double Progression
Aumentar repeticiones antes de peso cuando estás en:
- Rango 8-15 reps (hipertrofia)
- +2 reps por sesión hasta llegar a 15

### 3. Aumento de Volumen
Añadir series cuando:
- Tienes <5 series
- Reps ≤10
- Necesitas más volumen total

### 4. Deload (Descarga)
Semana de recuperación cada 6 sesiones:
- 70% del peso actual
- Mismas series y reps
- Permite adaptación y previene sobreentrenamiento

## 🐛 Troubleshooting

### Puerto 3000 ocupado
Cambia el puerto en `server.js`:
```javascript
const PORT = process.env.PORT || 3001; // Cambia a 3001 o el que prefieras
```

### Error de CORS
Si accedes desde IP diferente, el backend ya tiene CORS habilitado.

### Base de datos no se crea
Verifica permisos de escritura en el directorio:
```bash
chmod 755 workout-app/
```

## 📝 Próximas Funcionalidades

- [ ] Gráficas de progreso visual
- [ ] Exportar datos a CSV/Excel
- [ ] Templates de rutinas predefinidas
- [ ] Notificaciones push
- [ ] Calculadora de 1RM
- [ ] Timer de descanso entre series
- [ ] Modo oscuro/claro
- [ ] Múltiples usuarios

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Siéntete libre de:
- Reportar bugs
- Sugerir nuevas características
- Mejorar la documentación
- Enviar pull requests

## 📄 Licencia

MIT License - Libre para uso personal y comercial

---

¿Preguntas o problemas? Abre un issue en el repositorio.
