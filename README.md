# ShipNow API

API inicial para la gestión de **productos** y **usuarios**, construida con Node.js, Express y MongoDB/Mongoose. La aplicación aplica una arquitectura de tres capas:

```text
HTTP → Routes → Controllers → Services → Repositories → Models → MongoDB
```

## Requisitos

- Node.js 20 o superior.
- npm.
- MongoDB local o una instancia accesible (por ejemplo, MongoDB Atlas).

## Instalación y ejecución

1. Instalá las dependencias:

   ```bash
   npm install
   ```

2. Copiá `.env.example` a `.env` y completá las variables:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/shipnow
   NODE_ENV=development
   ```

3. Iniciá la API:

   ```bash
   npm run dev
   ```

   Para producción: `npm start`.

La API estará disponible en `http://localhost:3000` (o en el puerto configurado). Si falta una variable requerida o la conexión a MongoDB falla, el proceso termina con un mensaje descriptivo. **No subas `.env` a GitHub**; el archivo está excluido mediante `.gitignore`.

## Variables de entorno

| Variable | Uso |
|---|---|
| `PORT` | Puerto HTTP (entero entre 1 y 65535). |
| `MONGODB_URI` | URI de conexión a MongoDB. |
| `NODE_ENV` | `development`, `production` o `test`. |

La lectura y validación se centraliza en `src/config/env.config.js`. El resto de la aplicación consume el objeto `env`, nunca `process.env`.

## Endpoints

Todas las respuestas son JSON.

### Productos — `/api/products`

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Lista productos activos. Admite `page`, `limit`, `status` y `search`. |
| GET | `/:id` | Obtiene un producto por ID. |
| POST | `/` | Crea un producto. |
| PUT | `/:id` | Actualiza un producto. |
| DELETE | `/:id` | Eliminación lógica (`isActive: false`). |

Ejemplo de creación:

```json
{
  "name": "Auriculares inalámbricos",
  "description": "Auriculares Bluetooth",
  "price": 59999.9,
  "stock": 12
}
```

El estado inicial se determina a partir del stock: `AVAILABLE` si hay unidades y `OUT_OF_STOCK` si no hay. Al actualizar el stock, el Service mantiene el estado sincronizado.

### Usuarios — `/api/users`

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Lista usuarios activos (sin contraseñas). |
| GET | `/:id` | Obtiene un usuario por ID (sin contraseña). |
| POST | `/` | Crea un usuario. |
| PUT | `/:id` | Actualiza datos del usuario. |
| DELETE | `/:id` | Eliminación lógica. |

Ejemplo de creación:

```json
{
  "firstName": "Ana",
  "lastName": "Pérez",
  "email": "ana@example.com",
  "password": "una-clave-segura",
  "role": "USER"
}
```

La contraseña se almacena con hash bcrypt y nunca se devuelve en las respuestas. El rol predeterminado es `USER`. En esta primera versión no se implementa autenticación/autorización: el campo `role` es parte del dominio, no un mecanismo de seguridad.

### Utilidades

- `GET /api/health`: estado básico de la API.
- Las rutas inexistentes responden `404`.
- Los errores se normalizan mediante el middleware central.

## Decisiones de arquitectura

- **Controller:** traduce HTTP a llamadas de Service y decide el status code. No importa Mongoose ni conoce modelos.
- **Service:** aplica reglas de negocio y validaciones: stock/estado, normalización de email, rol predeterminado y hash de contraseña.
- **Repository:** encapsula Mongoose. Centraliza filtros por defecto, proyecciones seguras, paginación y operaciones de persistencia.
- **Model:** define únicamente el esquema, índices y restricciones de datos.
- **Config:** valida las variables al importar la configuración. Si falta `MONGODB_URI`, `PORT` o `NODE_ENV`, la aplicación no arranca.
- **Constants:** define estados y roles inmutables con `Object.freeze`, evitando strings mágicos en el dominio.

## Estructura

```text
src/
├── app.js
├── server.js
├── config/
│   ├── database.js
│   └── env.config.js
├── constants/
│   └── index.js
├── controllers/
│   ├── product.controller.js
│   └── user.controller.js
├── middlewares/
│   ├── error.middleware.js
│   └── not-found.middleware.js
├── models/
│   ├── product.model.js
│   └── user.model.js
├── repositories/
│   ├── product.repository.js
│   └── user.repository.js
├── routes/
│   ├── index.js
│   ├── product.routes.js
│   └── user.routes.js
├── services/
│   ├── product.service.js
│   └── user.service.js
└── utils/
    ├── async-handler.js
    ├── http-error.js
    └── validators.js
```

## Pruebas manuales rápidas

Con la API iniciada, podés probar:

```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/products
curl http://localhost:3000/api/users
```

Para crear un producto o usuario, enviá un `POST` con `Content-Type: application/json` y el JSON de ejemplo de esta documentación.
