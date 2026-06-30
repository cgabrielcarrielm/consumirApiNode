# Sistema JWT con React y Node.js

Aplicacion completa con dos proyectos independientes:

- `backend`: API REST con Node.js, Express y JWT.
- `frontend`: interfaz React que consume la API por HTTP en formato JSON.

## Usuarios de prueba

| Email | Password |
| --- | --- |
| `admin@example.com` | `123456` |
| `estudiante@example.com` | `password` |

## Ejecutar backend

```bash
cd backend
npm install
npm run dev
```

El backend queda en `http://localhost:4000`.

## Ejecutar frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend queda en `http://localhost:5173`.

## Endpoints

### `POST /login`

Body:

```json
{
  "email": "admin@example.com",
  "password": "123456"
}
```

Respuesta exitosa:

```json
{
  "message": "Inicio de sesion exitoso.",
  "token": "jwt_generado",
  "user": {
    "id": 1,
    "name": "Administrador",
    "email": "admin@example.com"
  }
}
```

### `GET /protected`

Headers:

```http
Authorization: Bearer jwt_generado
```

Este endpoint responde solamente cuando el JWT es valido.

## Codigos HTTP principales

- `400`: faltan campos obligatorios.
- `401`: password incorrecto, token no enviado o token invalido.
- `404`: usuario o ruta no encontrada.
- `500`: error interno del servidor.
