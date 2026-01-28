# CanchasBack - API Backend

Backend en Node.js + TypeScript + Express para gestión de canchas y afiliados con SQL Server.

## 🚀 Instalación

```bash
npm install
```

## ⚙️ Configuración

1. Edita el archivo `.env` con tus credenciales de SQL Server:

```env
PORT=3000
DB_SERVER=localhost
DB_DATABASE=canchas
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_PORT=1433
DB_ENCRYPT=true
DB_TRUST_SERVER_CERTIFICATE=true
```

## 🏃 Ejecutar

### Modo desarrollo (con nodemon)
```bash
npm run dev
```

### Compilar TypeScript
```bash
npm run build
```

### Modo producción
```bash
npm start
```

## 📡 Endpoints API

### Afiliados
- `GET /api/afiliados` - Obtener todos los afiliados
- `GET /api/afiliados/:id` - Obtener un afiliado por ID
- `POST /api/afiliados` - Crear nuevo afiliado
- `PUT /api/afiliados/:id` - Actualizar afiliado
- `DELETE /api/afiliados/:id` - Eliminar afiliado

### Canchas
- `GET /api/canchas` - Obtener todas las canchas
- `GET /api/canchas/:id` - Obtener una cancha por ID
- `POST /api/canchas` - Crear nueva cancha
- `PUT /api/canchas/:id` - Actualizar cancha
- `DELETE /api/canchas/:id` - Eliminar cancha

## 📝 Ejemplo de uso

### Crear afiliado
```json
POST /api/afiliados
{
  "nombre": "Juan",
  "apellido1": "Pérez",
  "apellido2": "González",
  "rut": "12.345.678-9",
  "fecha_inicio": "2026-01-07",
  "telefono": "+56912345678",
  "correo": "juan@example.com",
  "cuenta_banco": "1234567890"
}
```

### Crear cancha
```json
POST /api/canchas
{
  "nombre": "Cancha Futbol 1",
  "hora_inicio": "08:00",
  "hora_termino": "10:00",
  "afiliado": 1
}
```

## 🗄️ Base de Datos

Asegúrate de tener SQL Server instalado y la base de datos `canchas` creada con las tablas `afiliados` y `canchas`.
