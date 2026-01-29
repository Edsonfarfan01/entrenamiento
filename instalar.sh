#!/bin/bash

# Script de instalación automática para TrainFlow Pro
# Uso: bash instalar.sh

echo "=================================="
echo "🏋️  TrainFlow Pro - Instalación"
echo "=================================="
echo ""

# Verificar Node.js
echo "1️⃣  Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo ""
    echo "Por favor instala Node.js primero:"
    echo ""
    echo "Ubuntu/Debian:"
    echo "  sudo apt update && sudo apt install nodejs npm -y"
    echo ""
    echo "Fedora:"
    echo "  sudo dnf install nodejs npm -y"
    echo ""
    echo "Arch:"
    echo "  sudo pacman -S nodejs npm"
    echo ""
    exit 1
else
    NODE_VERSION=$(node --version)
    NPM_VERSION=$(npm --version)
    echo "✅ Node.js $NODE_VERSION instalado"
    echo "✅ npm $NPM_VERSION instalado"
fi

echo ""
echo "2️⃣  Instalando dependencias..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi

echo ""
echo "=================================="
echo "✅ ¡Instalación completa!"
echo "=================================="
echo ""
echo "Para iniciar la aplicación, ejecuta:"
echo "  npm start"
echo ""
echo "Luego abre en tu navegador:"
echo "  http://localhost:3000"
echo ""
echo "Para usar desde tu iPhone (misma WiFi):"
echo "1. Encuentra tu IP:"
echo "   hostname -I"
echo "2. En Safari del iPhone abre:"
echo "   http://TU_IP:3000"
echo ""
echo "¡A entrenar! 💪"
