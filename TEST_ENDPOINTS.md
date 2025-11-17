# Pruebas de Endpoints - AgroSegure Lite

Esta guía proporciona comandos curl para probar todos los endpoints del backend.

## Requisitos

- Backend corriendo en `http://localhost:3000`
- curl instalado
- jq instalado (opcional, para formatear JSON)

## Variables de Entorno

```bash
export API_URL="http://localhost:3000"
export TOKEN=""  # Se llenará después del login
```

## 1. Health Check

```bash
# Verificar que el servidor está corriendo
curl -X GET $API_URL/health | jq

# Respuesta esperada:
# {
#   "status": "healthy",
#   "service": "agrosegure-lite-backend",
#   "version": "1.0.0",
#   "timestamp": "...",
#   "database": "connected",
#   "redis": "connected"
# }
```

## 2. Autenticación

### Registrar Usuario

```bash
curl -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User"
  }' | jq

# Respuesta esperada:
# {
#   "success": true,
#   "message": "Usuario registrado exitosamente",
#   "user": { ... }
# }
```

### Login

```bash
# Login y guardar token
RESPONSE=$(curl -s -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }')

echo $RESPONSE | jq

# Extraer y guardar token
export TOKEN=$(echo $RESPONSE | jq -r '.token')
echo "Token guardado: $TOKEN"
```

### Obtener Perfil

```bash
curl -X GET $API_URL/auth/me \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar Perfil

```bash
curl -X PUT $API_URL/auth/profile \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User Updated"
  }' | jq
```

### Actualizar Módulos Activos

```bash
curl -X PUT $API_URL/auth/modules \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "modules": ["watch", "crop", "livestock"]
  }' | jq
```

### Logout

```bash
curl -X POST $API_URL/auth/logout \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 3. Cámaras

### Listar Cámaras

```bash
curl -X GET $API_URL/camera \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Registrar Cámara

```bash
curl -X POST $API_URL/camera \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Cámara Principal",
    "type": "rtsp",
    "url": "rtsp://192.168.1.100:554/stream",
    "location": {
      "lat": -34.603722,
      "lon": -58.381592,
      "description": "Entrada principal"
    }
  }' | jq

# Guardar ID de la cámara
export CAMERA_ID=1
```

### Obtener Cámara

```bash
curl -X GET $API_URL/camera/$CAMERA_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar Cámara

```bash
curl -X PUT $API_URL/camera/$CAMERA_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "online",
    "name": "Cámara Principal Actualizada"
  }' | jq
```

### Capturar Frame

```bash
curl -X POST $API_URL/camera/$CAMERA_ID/capture-frame \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Capturar Video

```bash
curl -X POST $API_URL/camera/$CAMERA_ID/capture-video \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Eliminar Cámara

```bash
curl -X DELETE $API_URL/camera/$CAMERA_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 4. Sensores

### Listar Sensores

```bash
curl -X GET $API_URL/sensors \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Registrar Sensor

```bash
curl -X POST $API_URL/sensors \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sensor PIR 1",
    "type": "motion",
    "camera_id": 1,
    "config": {
      "sensitivity": "high",
      "detection_zone": "full"
    }
  }' | jq

export SENSOR_ID=1
```

### Obtener Sensor

```bash
curl -X GET $API_URL/sensors/$SENSOR_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Obtener Eventos del Sensor

```bash
curl -X GET "$API_URL/sensors/$SENSOR_ID/events?limit=10" \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar Sensor

```bash
curl -X PUT $API_URL/sensors/$SENSOR_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "active"
  }' | jq
```

### Eliminar Sensor

```bash
curl -X DELETE $API_URL/sensors/$SENSOR_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 5. IA

### Listar Detecciones

```bash
curl -X GET "$API_URL/ai/detections?limit=20" \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Obtener Detección

```bash
curl -X GET $API_URL/ai/detections/1 \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Solicitar Verificación

```bash
curl -X POST $API_URL/ai/verify \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "camera_id": 1,
    "sensor_id": 1
  }' | jq
```

### Estadísticas de IA

```bash
curl -X GET $API_URL/ai/stats \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 6. Cultivos

### Listar Cultivos

```bash
curl -X GET $API_URL/crop \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Registrar Cultivo

```bash
curl -X POST $API_URL/crop \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Maíz Lote 1",
    "type": "maize",
    "area": 10.5,
    "planting_date": "2024-09-01",
    "harvest_date": "2025-03-01",
    "notes": "Variedad híbrida resistente a sequía"
  }' | jq

export CROP_ID=1
```

### Obtener Cultivo

```bash
curl -X GET $API_URL/crop/$CROP_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar Cultivo

```bash
curl -X PUT $API_URL/crop/$CROP_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "growing",
    "notes": "Crecimiento normal, riego programado"
  }' | jq
```

### Eliminar Cultivo

```bash
curl -X DELETE $API_URL/crop/$CROP_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 7. Ganado

### Listar Ganado

```bash
curl -X GET $API_URL/livestock \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Registrar Animal

```bash
curl -X POST $API_URL/livestock \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tag_id": "COW-001",
    "type": "cattle",
    "breed": "Holstein",
    "birth_date": "2022-03-15",
    "weight": 450.5,
    "health_status": "healthy",
    "notes": "Vaca lechera, producción alta"
  }' | jq

export ANIMAL_ID=1
```

### Obtener Animal

```bash
curl -X GET $API_URL/livestock/$ANIMAL_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar Animal

```bash
curl -X PUT $API_URL/livestock/$ANIMAL_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "weight": 465.0,
    "health_status": "healthy",
    "notes": "Control veterinario OK"
  }' | jq
```

### Eliminar Animal

```bash
curl -X DELETE $API_URL/livestock/$ANIMAL_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 8. Notificaciones

### Listar Notificaciones

```bash
curl -X GET "$API_URL/notifications?limit=20" \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Listar Solo No Leídas

```bash
curl -X GET "$API_URL/notifications?unread=true" \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Crear Notificación

```bash
curl -X POST $API_URL/notifications \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "alert",
    "title": "Detección de Movimiento",
    "message": "Se detectó movimiento en la cámara principal"
  }' | jq

export NOTIFICATION_ID=1
```

### Marcar como Leída

```bash
curl -X PUT $API_URL/notifications/$NOTIFICATION_ID/read \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Marcar Todas como Leídas

```bash
curl -X PUT $API_URL/notifications/read-all \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Eliminar Notificación

```bash
curl -X DELETE $API_URL/notifications/$NOTIFICATION_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 9. Clima

### Obtener Clima Actual

```bash
curl -X GET "$API_URL/weather?lat=-34.603722&lon=-58.381592" \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Obtener Pronóstico

```bash
curl -X GET "$API_URL/weather/forecast?lat=-34.603722&lon=-58.381592" \
  -H "Authorization: Bearer $TOKEN" | jq
```

## 10. Acciones

### Listar Acciones

```bash
curl -X GET $API_URL/actions \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Listar Acciones Pendientes

```bash
curl -X GET "$API_URL/actions?status=pending" \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Crear Acción

```bash
curl -X POST $API_URL/actions \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "alarm",
    "trigger_event": {
      "sensor_id": 1,
      "detection_type": "hostile"
    }
  }' | jq

export ACTION_ID=1
```

### Obtener Acción

```bash
curl -X GET $API_URL/actions/$ACTION_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar Estado de Acción

```bash
curl -X PUT $API_URL/actions/$ACTION_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "executed"
  }' | jq
```

### Eliminar Acción

```bash
curl -X DELETE $API_URL/actions/$ACTION_ID \
  -H "Authorization: Bearer $TOKEN" | jq
```

## Script de Prueba Completo

```bash
#!/bin/bash

# Configuración
API_URL="http://localhost:3000"

echo "=== Test 1: Health Check ==="
curl -s -X GET $API_URL/health | jq

echo -e "\n=== Test 2: Registro ==="
curl -s -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User"
  }' | jq

echo -e "\n=== Test 3: Login ==="
RESPONSE=$(curl -s -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }')
echo $RESPONSE | jq
TOKEN=$(echo $RESPONSE | jq -r '.token')

echo -e "\n=== Test 4: Obtener Perfil ==="
curl -s -X GET $API_URL/auth/me \
  -H "Authorization: Bearer $TOKEN" | jq

echo -e "\n=== Test 5: Listar Cámaras ==="
curl -s -X GET $API_URL/camera \
  -H "Authorization: Bearer $TOKEN" | jq

echo -e "\n=== Test 6: Registrar Cámara ==="
curl -s -X POST $API_URL/camera \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Cámara Test",
    "type": "rtsp"
  }' | jq

echo -e "\n=== Test 7: Listar Sensores ==="
curl -s -X GET $API_URL/sensors \
  -H "Authorization: Bearer $TOKEN" | jq

echo -e "\n=== Test 8: Estadísticas IA ==="
curl -s -X GET $API_URL/ai/stats \
  -H "Authorization: Bearer $TOKEN" | jq

echo -e "\n✅ Pruebas completadas"
```

## Notas

- Todos los endpoints requieren autenticación excepto `/health`, `/auth/register` y `/auth/login`
- El token JWT expira en 24 horas por defecto
- Los IDs de recursos pueden variar según el orden de creación
- Algunos endpoints devuelven datos mock si no hay configuración real (ej: clima)

## Troubleshooting

### Error 401 (Unauthorized)
- Verificar que el token esté correctamente configurado
- Verificar que el token no haya expirado
- Hacer login nuevamente

### Error 404 (Not Found)
- Verificar que el endpoint sea correcto
- Verificar que el recurso exista (ID válido)

### Error 500 (Internal Server Error)
- Revisar logs del backend: `docker-compose logs backend`
- Verificar conexión a PostgreSQL y Redis
- Verificar que la base de datos esté inicializada
