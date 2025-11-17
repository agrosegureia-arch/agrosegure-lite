# AgroSegure Lite

**Backend unificado para Raspberry Pi 4**

Este proyecto consolida la arquitectura de microservicios original de AgroSegure en una solución simplificada y optimizada para ejecutarse en Raspberry Pi 4.

## Características

- **Backend Unificado**: Todos los servicios consolidados en un único servidor Node.js
- **Frontend Optimizado**: Interfaz web adaptada para usar el backend local
- **Arquitectura Simple**: Sin Eureka, sin API Gateway, sin complejidad innecesaria
- **Docker Ready**: Contenedores listos para despliegue
- **Raspberry Pi Compatible**: Optimizado para hardware ARM

## Estructura del Proyecto

```
agrosegure-lite/
├── backend/              # Backend unificado Node.js
│   ├── src/
│   │   ├── modules/      # Módulos funcionales
│   │   │   ├── auth/     # Autenticación
│   │   │   ├── camera/   # Cámaras
│   │   │   ├── sensors/  # Sensores
│   │   │   ├── ai/       # IA
│   │   │   ├── crop/     # Cultivos
│   │   │   ├── livestock/# Ganado
│   │   │   ├── notifications/ # Notificaciones
│   │   │   ├── weather/  # Clima
│   │   │   └── actions/  # Acciones/Alarmas
│   │   └── core/         # Configuración y utilidades
│   │       ├── config/   # Configuración
│   │       ├── db/       # Bases de datos
│   │       └── utils/    # Utilidades
│   ├── server.js         # Servidor principal
│   ├── package.json
│   └── Dockerfile
├── frontend/             # Frontend React + Vite
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
└── docker-compose.yml    # Orquestación de contenedores

```

## Módulos Consolidados

| Servicio Original | Estado | Ubicación en Backend Unificado |
|-------------------|--------|-------------------------------|
| auth-service | ✅ Fusionado | `/auth` |
| camera-service | ✅ Fusionado | `/camera` |
| sensor-service | ✅ Fusionado | `/sensors` |
| ai-service | ✅ Fusionado | `/ai` |
| weather-service | ✅ Fusionado | `/weather` |
| crop-service | ✅ Fusionado | `/crop` |
| livestock-service | ✅ Fusionado | `/livestock` |
| notification-service | ✅ Fusionado | `/notifications` |
| action-service | ✅ Fusionado | `/actions` |
| api-gateway | ❌ Eliminado | N/A |
| discovery-service | ❌ Eliminado | N/A |

## Requisitos

### Para desarrollo local:
- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- Docker y Docker Compose (opcional)

### Para Raspberry Pi 4:
- Raspberry Pi 4 (4GB RAM mínimo recomendado)
- Raspberry Pi OS (64-bit)
- Docker y Docker Compose

## Instalación y Uso

### Opción 1: Con Docker (Recomendado)

```bash
# Clonar o copiar el proyecto
cd agrosegure-lite

# Construir y levantar todos los servicios
docker compose build
docker compose up -d

# Ver logs
docker compose logs -f

# Detener servicios
docker compose down
```

Los servicios estarán disponibles en:
- **Backend**: http://localhost:3000
- **Frontend**: http://localhost:5173
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

### Opción 2: Desarrollo Local (Sin Docker)

#### Backend:

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# Iniciar servidor
npm start

# O en modo desarrollo
npm run dev
```

#### Frontend:

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

## Endpoints Principales

### Autenticación
- `POST /auth/register` - Registrar usuario
- `POST /auth/login` - Iniciar sesión
- `POST /auth/logout` - Cerrar sesión
- `GET /auth/me` - Obtener perfil
- `PUT /auth/profile` - Actualizar perfil
- `PUT /auth/modules` - Actualizar módulos activos

### Cámaras
- `GET /camera` - Listar cámaras
- `POST /camera` - Registrar cámara
- `GET /camera/:id` - Obtener cámara
- `PUT /camera/:id` - Actualizar cámara
- `DELETE /camera/:id` - Eliminar cámara
- `POST /camera/:id/capture-frame` - Capturar imagen
- `POST /camera/:id/capture-video` - Capturar video

### Sensores
- `GET /sensors` - Listar sensores
- `POST /sensors` - Registrar sensor
- `GET /sensors/:id` - Obtener sensor
- `GET /sensors/:id/events` - Obtener eventos
- `PUT /sensors/:id` - Actualizar sensor
- `DELETE /sensors/:id` - Eliminar sensor

### IA
- `GET /ai/detections` - Listar detecciones
- `GET /ai/detections/:id` - Obtener detección
- `POST /ai/verify` - Solicitar verificación
- `GET /ai/stats` - Estadísticas

### Cultivos
- `GET /crop` - Listar cultivos
- `POST /crop` - Registrar cultivo
- `GET /crop/:id` - Obtener cultivo
- `PUT /crop/:id` - Actualizar cultivo
- `DELETE /crop/:id` - Eliminar cultivo

### Ganado
- `GET /livestock` - Listar ganado
- `POST /livestock` - Registrar animal
- `GET /livestock/:id` - Obtener animal
- `PUT /livestock/:id` - Actualizar animal
- `DELETE /livestock/:id` - Eliminar animal

### Notificaciones
- `GET /notifications` - Listar notificaciones
- `POST /notifications` - Crear notificación
- `PUT /notifications/:id/read` - Marcar como leída
- `PUT /notifications/read-all` - Marcar todas como leídas
- `DELETE /notifications/:id` - Eliminar notificación

### Clima
- `GET /weather?lat=X&lon=Y` - Clima actual
- `GET /weather/forecast?lat=X&lon=Y` - Pronóstico

### Acciones
- `GET /actions` - Listar acciones
- `POST /actions` - Crear acción
- `GET /actions/:id` - Obtener acción
- `PUT /actions/:id` - Actualizar acción
- `DELETE /actions/:id` - Eliminar acción

### Sistema
- `GET /health` - Estado del sistema
- `GET /` - Información de la API

## Despliegue en Raspberry Pi

### 1. Preparar Raspberry Pi

```bash
# Actualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Instalar Docker Compose
sudo apt install docker-compose -y

# Agregar usuario al grupo docker
sudo usermod -aG docker $USER
```

### 2. Copiar proyecto al Raspberry

```bash
# Desde tu laptop
scp -r agrosegure-lite pi@raspberrypi:/home/pi/
```

### 3. Construir y ejecutar

```bash
# En el Raspberry Pi
cd /home/pi/agrosegure-lite

# Construir imágenes
docker compose build

# Levantar servicios
docker compose up -d

# Verificar estado
docker compose ps
```

### 4. Configurar inicio automático

```bash
# Crear servicio systemd
sudo nano /etc/systemd/system/agrosegure.service
```

Contenido:
```ini
[Unit]
Description=AgroSegure Lite
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/home/pi/agrosegure-lite
ExecStart=/usr/bin/docker compose up -d
ExecStop=/usr/bin/docker compose down
TimeoutStartSec=0

[Install]
WantedBy=multi-user.target
```

Habilitar:
```bash
sudo systemctl enable agrosegure
sudo systemctl start agrosegure
```

## Configuración de Red

Para acceder desde otros dispositivos en la red local:

```bash
# Obtener IP del Raspberry Pi
hostname -I

# Acceder desde navegador
http://[IP_RASPBERRY]:5173
```

Para usar un dominio local:
```bash
# Editar /etc/hosts en el Raspberry Pi
sudo nano /etc/hosts

# Agregar:
127.0.0.1 agrosegure.local
```

## Variables de Entorno

### Backend (.env)

```env
PORT=3000
NODE_ENV=production

# JWT
JWT_SECRET=tu-secret-key-segura
JWT_EXPIRATION=24h

# PostgreSQL
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_DB=agrosegure
POSTGRES_USER=agrosegure
POSTGRES_PASSWORD=tu-password-segura

# Redis
REDIS_HOST=redis
REDIS_PORT=6379

# Media
MEDIA_PATH=/app/media

# Weather API (opcional)
WEATHER_API_KEY=tu-api-key
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
```

## Mantenimiento

### Ver logs
```bash
docker compose logs -f backend
docker compose logs -f frontend
```

### Reiniciar servicios
```bash
docker compose restart backend
docker compose restart frontend
```

### Actualizar código
```bash
git pull
docker compose build
docker compose up -d
```

### Backup de base de datos
```bash
docker compose exec postgres pg_dump -U agrosegure agrosegure > backup.sql
```

### Restaurar base de datos
```bash
cat backup.sql | docker compose exec -T postgres psql -U agrosegure agrosegure
```

## Diferencias con la Versión Original

| Aspecto | Original | Lite |
|---------|----------|------|
| Servicios | 11 microservicios | 1 backend unificado |
| API Gateway | Sí (puerto 8080) | No (directo al backend) |
| Service Discovery | Eureka | No |
| Puertos | 11+ puertos | 2 puertos (3000, 5173) |
| Complejidad | Alta | Baja |
| RAM requerida | 4GB+ | 2GB+ |
| Tiempo de inicio | ~2 minutos | ~30 segundos |

## Licencia

MIT

## Soporte

Para reportar problemas o solicitar funcionalidades, crear un issue en el repositorio.
