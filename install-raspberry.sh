#!/bin/bash

# Script de instalación para Raspberry Pi 4
# AgroSegure Lite

set -e

echo "=========================================="
echo "  AgroSegure Lite - Instalación"
echo "  Raspberry Pi 4"
echo "=========================================="
echo ""

# Verificar que se ejecuta en Raspberry Pi
if ! grep -q "Raspberry Pi" /proc/cpuinfo; then
    echo "⚠️  Advertencia: Este script está diseñado para Raspberry Pi"
    read -p "¿Desea continuar de todos modos? (s/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Ss]$ ]]; then
        exit 1
    fi
fi

# Actualizar sistema
echo "📦 Actualizando sistema..."
sudo apt update
sudo apt upgrade -y

# Instalar Docker si no está instalado
if ! command -v docker &> /dev/null; then
    echo "🐳 Instalando Docker..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sudo sh get-docker.sh
    rm get-docker.sh
    
    # Agregar usuario al grupo docker
    sudo usermod -aG docker $USER
    echo "✅ Docker instalado"
else
    echo "✅ Docker ya está instalado"
fi

# Instalar Docker Compose si no está instalado
if ! command -v docker-compose &> /dev/null; then
    echo "🐳 Instalando Docker Compose..."
    sudo apt install -y docker-compose
    echo "✅ Docker Compose instalado"
else
    echo "✅ Docker Compose ya está instalado"
fi

# Crear directorio de proyecto si no existe
PROJECT_DIR="/home/$USER/agrosegure-lite"
if [ ! -d "$PROJECT_DIR" ]; then
    echo "📁 Creando directorio de proyecto..."
    mkdir -p "$PROJECT_DIR"
fi

# Copiar archivos si estamos en otro directorio
if [ "$PWD" != "$PROJECT_DIR" ]; then
    echo "📋 Copiando archivos al directorio de proyecto..."
    cp -r * "$PROJECT_DIR/"
    cd "$PROJECT_DIR"
fi

# Configurar variables de entorno
echo "⚙️  Configurando variables de entorno..."

# Backend .env
if [ ! -f "backend/.env" ]; then
    cat > backend/.env << EOF
PORT=3000
NODE_ENV=production

# JWT
JWT_SECRET=$(openssl rand -hex 32)
JWT_EXPIRATION=24h

# PostgreSQL
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_DB=agrosegure
POSTGRES_USER=agrosegure
POSTGRES_PASSWORD=$(openssl rand -hex 16)

# Redis
REDIS_HOST=redis
REDIS_PORT=6379

# Media
MEDIA_PATH=/app/media

# Weather API (opcional)
WEATHER_API_KEY=
EOF
    echo "✅ Archivo backend/.env creado"
fi

# Frontend .env
if [ ! -f "frontend/.env" ]; then
    cat > frontend/.env << EOF
VITE_API_URL=http://localhost:3000
EOF
    echo "✅ Archivo frontend/.env creado"
fi

# Construir imágenes Docker
echo "🏗️  Construyendo imágenes Docker..."
docker-compose build

# Levantar servicios
echo "🚀 Iniciando servicios..."
docker-compose up -d

# Esperar a que los servicios estén listos
echo "⏳ Esperando a que los servicios estén listos..."
sleep 10

# Verificar estado
echo ""
echo "📊 Estado de los servicios:"
docker-compose ps

# Obtener IP del Raspberry Pi
IP_ADDRESS=$(hostname -I | awk '{print $1}')

echo ""
echo "=========================================="
echo "  ✅ Instalación completada"
echo "=========================================="
echo ""
echo "Servicios disponibles:"
echo "  - Backend:  http://localhost:3000"
echo "  - Frontend: http://localhost:5173"
echo "  - Desde red local: http://$IP_ADDRESS:5173"
echo ""
echo "Comandos útiles:"
echo "  - Ver logs:      docker-compose logs -f"
echo "  - Reiniciar:     docker-compose restart"
echo "  - Detener:       docker-compose down"
echo "  - Estado:        docker-compose ps"
echo ""
echo "Para configurar inicio automático:"
echo "  sudo systemctl enable docker"
echo ""
echo "⚠️  Nota: Si instalaste Docker por primera vez,"
echo "   necesitas cerrar sesión y volver a entrar para"
echo "   usar Docker sin sudo."
echo ""
