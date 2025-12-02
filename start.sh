#!/bin/bash

# Script de inicio para Smart Closet
echo "🚀 Iniciando Smart Closet..."
echo ""
echo "📍 Directorio: $(pwd)"
echo ""

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo "⚠️  Instalando dependencias..."
    npm install
fi

echo ""
echo "✨ Abriendo Smart Closet en el navegador..."
echo "📱 URL: http://localhost:3000"
echo ""
echo "💡 Para detener la aplicación, presiona Ctrl+C"
echo ""

# Iniciar la aplicación
npm start
