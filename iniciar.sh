#!/bin/bash

# Script para iniciar TrainFlow Pro
# Uso: bash iniciar.sh

echo "=================================="
echo "🏋️  Iniciando TrainFlow Pro..."
echo "=================================="
echo ""

# Verificar si está instalado
if [ ! -d "node_modules" ]; then
    echo "❌ Las dependencias no están instaladas"
    echo ""
    echo "Por favor ejecuta primero:"
    echo "  bash instalar.sh"
    echo ""
    exit 1
fi

# Obtener IP local
IP_LOCAL=$(hostname -I | awk '{print $1}')

echo "✅ Servidor iniciándose..."
echo ""
echo "📱 Accede desde tu PC:"
echo "   http://localhost:3000"
echo ""
echo "📱 Accede desde tu iPhone (misma WiFi):"
echo "   http://$IP_LOCAL:3000"
echo ""
echo "⚠️  Mantén esta terminal abierta mientras uses la app"
echo "⚠️  Para detener: presiona Ctrl + C"
echo ""
echo "=================================="
echo ""

# Iniciar servidor
npm start
