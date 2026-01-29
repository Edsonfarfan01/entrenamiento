# 📱 GUÍA PASO A PASO - INSTALACIÓN COMPLETA
## Para personas sin experiencia en programación

---

## 📋 ANTES DE EMPEZAR

Necesitas tener instalado en tu PC Linux:
- **Node.js** (un programa que hace funcionar la aplicación)
- **npm** (viene incluido con Node.js)

---

## 🔧 PASO 1: INSTALAR NODE.JS (si no lo tienes)

### En Ubuntu/Debian:
Abre la terminal (Ctrl + Alt + T) y ejecuta estos comandos uno por uno:

```bash
# Actualizar el sistema
sudo apt update

# Instalar Node.js
sudo apt install nodejs npm -y

# Verificar que se instaló correctamente
node --version
npm --version
```

Deberías ver algo como: `v18.x.x` y `9.x.x`

### En Fedora/RHEL:
```bash
sudo dnf install nodejs npm -y
node --version
npm --version
```

### En Arch Linux:
```bash
sudo pacman -S nodejs npm
node --version
npm --version
```

---

## 📥 PASO 2: DESCARGAR LA APLICACIÓN

1. **Descarga la carpeta `workout-app`** que te compartí
2. Guárdala en un lugar fácil de encontrar, por ejemplo:
   - En tu carpeta de Descargas
   - O en tu Escritorio
   - O en Documentos

---

## 🚀 PASO 3: INSTALAR LA APLICACIÓN

### 3.1 Abrir la terminal en la carpeta

**Opción A - Desde el explorador de archivos:**
1. Abre el explorador de archivos
2. Navega hasta la carpeta `workout-app`
3. Click derecho dentro de la carpeta
4. Selecciona "Abrir en terminal" o "Open in Terminal"

**Opción B - Desde la terminal:**
```bash
# Si está en Descargas:
cd ~/Descargas/workout-app

# Si está en Escritorio:
cd ~/Escritorio/workout-app

# Si está en Documentos:
cd ~/Documentos/workout-app
```

### 3.2 Instalar dependencias

Copia y pega este comando en la terminal:

```bash
npm install
```

⏳ **Esto tardará 1-2 minutos.** Verás muchas líneas de texto. ¡Es normal!

Cuando termine, verás algo como:
```
added 50 packages in 45s
```

---

## ▶️ PASO 4: INICIAR LA APLICACIÓN

En la misma terminal, ejecuta:

```bash
npm start
```

✅ **Si todo salió bien, verás:**
```
🚀 Servidor corriendo en http://localhost:3000
📊 Base de datos SQLite inicializada
```

🎉 **¡La aplicación ya está funcionando!**

---

## 🌐 PASO 5: ABRIR EN EL NAVEGADOR

1. Abre tu navegador web (Firefox, Chrome, etc.)
2. En la barra de direcciones escribe:
   ```
   http://localhost:3000
   ```
3. Presiona Enter

📱 **¡Deberías ver la aplicación TrainFlow Pro!**

---

## 💪 CÓMO USAR LA APLICACIÓN

### Registrar un entrenamiento:

1. **Selecciona el día** (Día 1, Día 2, etc.)

2. **Escribe el ejercicio** (puedes escribir lo que quieras):
   - Ejemplos: "Bench Press", "Press de Banca", "Sentadillas"
   - También verás sugerencias mientras escribes

3. **Ingresa los datos:**
   - Series: ¿cuántas series hiciste? (ej: 3)
   - Reps: ¿cuántas repeticiones por serie? (ej: 10)
   - Peso: ¿cuántos kilos levantaste? (ej: 50)

4. **Click en "GUARDAR ENTRENAMIENTO"**

### Ver sugerencias:

- Cuando selecciones un ejercicio que ya hiciste antes
- La app te mostrará automáticamente qué hacer en la próxima sesión
- Puedes hacer click en "Aplicar Sugerencia" para usar esos valores

### Ver tu plan semanal:

- Click en la pestaña "📅 Plan Semanal"
- Verás todos tus ejercicios organizados por día

### Ver historial:

- Click en "📊 Historial"
- Verás todos tus entrenamientos anteriores

### Ver estadísticas:

- Click en "📈 Estadísticas"
- Verás tu progreso, volumen total, mejoras por ejercicio

---

## 🛑 PARA CERRAR LA APLICACIÓN

Cuando termines de usarla:

1. Ve a la terminal donde está corriendo
2. Presiona `Ctrl + C`
3. La aplicación se detendrá

---

## 🔄 PARA VOLVER A ABRIRLA

Cada vez que quieras usar la app:

1. Abre la terminal
2. Ve a la carpeta: `cd ~/ruta/a/workout-app`
3. Ejecuta: `npm start`
4. Abre el navegador: `http://localhost:3000`

---

## 📱 PASO 6: USAR DESDE TU IPHONE (OPCIONAL)

Si quieres usar la app desde tu iPhone, hay 2 opciones:

### OPCIÓN A: En la misma red WiFi (más fácil)

1. **En tu PC Linux, encuentra tu dirección IP:**
   ```bash
   hostname -I
   ```
   Te dará algo como: `192.168.1.105`

2. **Asegúrate que la app esté corriendo** (`npm start`)

3. **En tu iPhone:**
   - Conéctate a la misma red WiFi que tu PC
   - Abre Safari
   - En la barra de direcciones escribe: `http://192.168.1.105:3000`
     (usa la IP que obtuviste en el paso 1)

4. **Para instalarla como app:**
   - Toca el botón de compartir (cuadrado con flecha hacia arriba)
   - Selecciona "Añadir a pantalla de inicio"
   - Elige un nombre
   - ¡Listo! Aparecerá como una app en tu iPhone

⚠️ **Nota:** Tu PC debe estar encendida y la app corriendo para usarla desde el iPhone.

### OPCIÓN B: Publicar en internet (gratis)

Para poder usar la app desde cualquier lugar sin que tu PC esté encendida:

1. **Ve a: https://railway.app**
2. Crea una cuenta (gratis, con GitHub)
3. Click en "New Project"
4. Selecciona "Deploy from GitHub repo"
5. Sube tu carpeta `workout-app`
6. Railway te dará una URL pública (ej: `tu-app.railway.app`)
7. Usa esa URL desde cualquier dispositivo

---

## ❓ PROBLEMAS COMUNES

### "npm: command not found"
- Necesitas instalar Node.js (ver Paso 1)

### "Puerto 3000 ocupado"
- Otro programa está usando ese puerto
- Cierra otras aplicaciones y vuelve a intentar
- O cambia el puerto en `server.js` línea 16 a otro número (ej: 3001)

### "Cannot find module"
- Ve a la carpeta correcta
- Ejecuta `npm install` de nuevo

### La app no abre en el navegador
- Verifica que `npm start` esté corriendo sin errores
- Asegúrate de escribir correctamente: `http://localhost:3000`

### No se guardan los entrenamientos
- Verifica que tienes permisos de escritura en la carpeta
- La base de datos se crea automáticamente como `workouts.db`

---

## 📞 ¿NECESITAS MÁS AYUDA?

Si algo no funciona:

1. Verifica que hayas seguido todos los pasos en orden
2. Lee los mensajes de error en la terminal
3. Asegúrate que Node.js esté instalado: `node --version`
4. Intenta cerrar y volver a abrir la terminal

---

## 🎉 ¡ESO ES TODO!

Ya tienes tu aplicación de entrenamiento funcionando.

**Características que tiene:**
✅ Escribe tus propios ejercicios
✅ Organiza por días (1-6)
✅ Sugerencias automáticas de progresión
✅ Historial completo
✅ Estadísticas y gráficas
✅ Se guarda todo automáticamente
✅ Funciona sin internet (una vez instalada)

**¡A entrenar con ciencia! 💪**
