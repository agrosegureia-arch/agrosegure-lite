# Guía de Migración - AgroSegure v2 a AgroSegure Lite

Esta guía explica cómo se migró la arquitectura de microservicios original a la versión simplificada para Raspberry Pi.

## Cambios Principales

### 1. Arquitectura

**Antes (v2):**
- 11 microservicios independientes
- API Gateway (puerto 8080)
- Eureka Discovery Service
- Comunicación entre servicios vía HTTP/Eureka
- RabbitMQ para mensajería
- Múltiples bases de datos

**Después (Lite):**
- 1 backend unificado (Node.js)
- Sin API Gateway
- Sin Service Discovery
- Comunicación interna directa
- Redis para pub/sub
- 1 base de datos PostgreSQL

### 2. Consolidación de Servicios

| Servicio Original | Puerto | Nuevo Módulo | Ruta |
|-------------------|--------|--------------|------|
| auth-service | 3011 | auth | /auth |
| camera-service | 3003 | camera | /camera |
| sensor-service | 3004 | sensors | /sensors |
| ai-service | 3005 | ai | /ai |
| weather-service | 3006 | weather | /weather |
| crop-service | 3007 | crop | /crop |
| livestock-service | 3008 | livestock | /livestock |
| notification-service | 3009 | notifications | /notifications |
| action-service | 3010 | actions | /actions |
| api-gateway | 8080 | ❌ Eliminado | - |
| discovery-service | 8761 | ❌ Eliminado | - |

### 3. Cambios en URLs

**Antes:**
```
http://api-gateway:8080/auth/login
http://api-gateway:8080/camera/list
http://api-gateway:8080/sensors/events
```

**Después:**
```
http://localhost:3000/auth/login
http://localhost:3000/camera
http://localhost:3000/sensors/events
```

### 4. Base de Datos

**Antes:**
- Múltiples esquemas/bases de datos
- Cada servicio con su propia conexión

**Después:**
- Una sola base de datos PostgreSQL
- Todas las tablas en un esquema unificado
- Pool de conexiones compartido

### 5. Autenticación

**Sin cambios significativos:**
- JWT sigue siendo el mecanismo
- Tokens almacenados en PostgreSQL
- Middleware de autenticación centralizado

### 6. Frontend

**Cambios:**
- Variable de entorno: `VITE_API_GATEWAY_URL` → `VITE_API_URL`
- URL base: `http://localhost:8080` → `http://localhost:3000`
- Sin cambios en componentes React
- Sin cambios en lógica de negocio

## Proceso de Migración Paso a Paso

### Fase 1: Preparación

1. **Crear estructura del nuevo proyecto**
   ```bash
   mkdir -p agrosegure-lite/{backend,frontend,docker}
   ```

2. **Crear estructura del backend**
   ```bash
   cd agrosegure-lite/backend
   mkdir -p src/{modules,core}/{auth,camera,ai,sensors,crop,livestock,notifications,weather,actions}
   mkdir -p src/core/{config,db,utils}
   ```

### Fase 2: Backend Unificado

1. **Copiar código de cada servicio**
   - Extraer rutas Express de cada microservicio
   - Convertir en módulos exportables
   - Eliminar código de Eureka/Discovery

2. **Centralizar configuración**
   - Crear `src/core/config/index.js`
   - Consolidar variables de entorno
   - Unificar configuración de bases de datos

3. **Crear servidor principal**
   - `server.js` que importa todos los módulos
   - Montar rutas con prefijos
   - Middleware centralizado

4. **Adaptar conexiones**
   - Pool de PostgreSQL compartido
   - Cliente Redis compartido
   - Eliminar llamadas HTTP entre servicios

### Fase 3: Frontend

1. **Copiar frontend original**
   ```bash
   cp -r ../agrosegure-v2/frontend/* agrosegure-lite/frontend/
   ```

2. **Actualizar configuración de API**
   - Modificar `src/services/api.ts`
   - Cambiar URL base
   - Mantener estructura de endpoints

3. **Actualizar variables de entorno**
   ```bash
   echo "VITE_API_URL=http://localhost:3000" > frontend/.env
   ```

### Fase 4: Docker

1. **Crear Dockerfile para backend**
   - Imagen base: `node:18-alpine`
   - Instalar dependencias
   - Copiar código fuente

2. **Crear Dockerfile para frontend**
   - Build multi-stage
   - Builder: Node.js
   - Runtime: Nginx

3. **Crear docker-compose.yml**
   - PostgreSQL
   - Redis
   - Backend
   - Frontend

### Fase 5: Pruebas

1. **Pruebas locales**
   ```bash
   docker-compose build
   docker-compose up
   ```

2. **Verificar endpoints**
   - Health check: `GET /health`
   - Login: `POST /auth/login`
   - Listar cámaras: `GET /camera`

3. **Pruebas de integración**
   - Registro de usuario
   - Login y obtención de token
   - CRUD de entidades

### Fase 6: Despliegue en Raspberry Pi

1. **Copiar proyecto**
   ```bash
   scp -r agrosegure-lite pi@raspberrypi:/home/pi/
   ```

2. **Ejecutar instalación**
   ```bash
   ssh pi@raspberrypi
   cd agrosegure-lite
   ./install-raspberry.sh
   ```

3. **Verificar funcionamiento**
   ```bash
   docker-compose ps
   docker-compose logs -f
   ```

## Código Migrado

### Ejemplo: Módulo de Autenticación

**Antes (auth-service/src/index.js):**
```javascript
const express = require('express');
const app = express();
const PORT = 3011;

// Registro en Eureka
const Eureka = require('eureka-js-client').Eureka;
const client = new Eureka({...});

app.post('/api/auth/login', async (req, res) => {
  // Lógica de login
});

app.listen(PORT);
```

**Después (backend/src/modules/auth/index.js):**
```javascript
const express = require('express');
const router = express.Router();

router.post('/login', async (req, res) => {
  // Misma lógica de login
});

module.exports = router;
```

**Uso en server.js:**
```javascript
app.use('/auth', require('./src/modules/auth'));
```

## Compatibilidad de APIs

Todos los endpoints mantienen la misma estructura de request/response:

**Login (sin cambios en payload):**
```json
POST /auth/login
{
  "username": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGc...",
  "user": { ... }
}
```

## Ventajas de la Migración

1. **Menor consumo de recursos**
   - RAM: 4GB → 2GB
   - CPU: Menos procesos concurrentes
   - Disco: Menos imágenes Docker

2. **Mayor velocidad**
   - Tiempo de inicio: 2 min → 30 seg
   - Latencia: Sin saltos entre servicios
   - Build: Menos imágenes que construir

3. **Menor complejidad**
   - Sin configuración de Eureka
   - Sin API Gateway
   - Sin gestión de múltiples puertos

4. **Más fácil de mantener**
   - Un solo codebase backend
   - Logs centralizados
   - Debugging simplificado

## Limitaciones

1. **Escalabilidad horizontal**
   - No se puede escalar servicios individualmente
   - Toda la carga va a un solo proceso

2. **Aislamiento**
   - Un error en un módulo puede afectar a todos
   - Sin aislamiento de recursos por servicio

3. **Despliegue**
   - No se puede desplegar módulos independientemente
   - Requiere reinicio completo para cambios

## Recomendaciones

### Para Desarrollo
- Usar `nodemon` para hot reload
- Mantener módulos independientes
- Escribir tests unitarios por módulo

### Para Producción
- Configurar logs estructurados
- Monitorear uso de recursos
- Implementar health checks
- Configurar backups automáticos

### Para Raspberry Pi
- Usar SSD en lugar de SD card
- Configurar swap si RAM < 4GB
- Monitorear temperatura
- Usar fuente de alimentación adecuada (3A+)

## Troubleshooting

### Backend no inicia
```bash
# Ver logs
docker-compose logs backend

# Verificar conexión a PostgreSQL
docker-compose exec postgres psql -U agrosegure -c "SELECT 1"

# Verificar conexión a Redis
docker-compose exec redis redis-cli ping
```

### Frontend no conecta al backend
```bash
# Verificar variable de entorno
cat frontend/.env

# Verificar que backend esté corriendo
curl http://localhost:3000/health

# Revisar logs del navegador
# Abrir DevTools → Console
```

### Problemas de permisos en Raspberry Pi
```bash
# Agregar usuario a grupo docker
sudo usermod -aG docker $USER

# Cerrar sesión y volver a entrar
logout
```

## Próximos Pasos

1. **Optimización de IA**
   - Integrar YOLOv8 nano
   - Optimizar inferencia para ARM
   - Implementar cache de resultados

2. **Conectividad de dispositivos**
   - Implementar auto-discovery de cámaras
   - Soporte para sensores vía MQTT
   - Integración con drones

3. **Interfaz de usuario**
   - Optimizar para pantallas táctiles
   - Modo offline
   - PWA para instalación

4. **Producto comercial**
   - Imagen SD preconfigurada
   - Wizard de configuración inicial
   - Portal de administración remota

## Soporte

Para preguntas sobre la migración:
- Revisar logs: `docker-compose logs -f`
- Verificar estado: `docker-compose ps`
- Consultar README.md principal

## Conclusión

La migración a AgroSegure Lite mantiene toda la funcionalidad del sistema original mientras reduce significativamente la complejidad y los requisitos de hardware, haciéndolo ideal para despliegue en Raspberry Pi 4.
