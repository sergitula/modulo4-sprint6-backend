# 🎬 Nodo Cine — Backend

Este es el backend de **Nodo Cine**, una API REST armada con **Node.js + Express** y **MongoDB** que da soporte a toda la plataforma. Se encarga de la autenticación con **JWT**, el control de acceso por roles y permisos (**RBAC**), el catálogo de películas (incluyendo sincronización con **TMDB**), los perfiles con su **watchlist** y la administración de usuarios.

---

## ✨ Qué incluye la API

- **Autenticación y Roles (RBAC):**
  - Registro e inicio de sesión con contraseñas hasheadas con `bcryptjs` y autenticación stateless mediante **JWT** (`Bearer token`).
  - Control de acceso granular con los middlewares `authenticateToken` y `hasPermission`, validando en base de datos los roles (`admin`, `editor`, `user`) y sus permisos asociados (`Role` / `Permission`).
- **Catálogo de Películas y Sync con TMDB:**
  - CRUD completo de películas en `/api/movies` protegido según permisos.
  - Sincronización automática desde la API de **TMDB** (`POST /api/movies/sync`) que normaliza géneros y hace cargas en lote con `bulkWrite` (con `upsert` por `externalId` para evitar duplicados).
- **Perfiles y Watchlist:**
  - CRUD de perfiles vinculados a la cuenta autenticada en `/api/profiles`, con soporte para perfiles infantiles (**ATP**).
  - Manejo de favoritos (**watchlist**) independiente por perfil para agregar o quitar películas.
- **Administración de Usuarios (`/api/users`):**
  - Endpoints exclusivos para `admin` para listar usuarios, consultar por ID, editar datos o cambiar roles y eliminar cuentas (siempre excluyendo el hash de la contraseña en las respuestas).
- **Configuración y Scripts:**
  - **CORS** configurable por entorno mediante `ALLOWED_ORIGINS` (acepta múltiples orígenes separados por coma).
  - Endpoint de verificación de estado en `GET /health`.
  - Scripts de seed para inicializar roles, permisos y usuarios de prueba.

---

## 🛠️ Stack técnico

- **Node.js** + **Express** (servidor HTTP y enrutamiento REST)
- **MongoDB** + **Mongoose** (base de datos NoSQL y modelado de esquemas)
- **JSON Web Token (`jsonwebtoken`)** (generación y verificación de tokens)
- **bcryptjs** (hashing de contraseñas)
- **CORS** (gestión de orígenes permitidos)
- **dotenv** (variables de entorno)
- **Nodemon** (recarga automática en desarrollo)

---

## 📁 Estructura del proyecto

El código de la API vive dentro de la carpeta `tp/`:

```text
tp/
└── src/
    ├── config/         # Conexión a MongoDB (database.js)
    ├── controllers/    # Controladores (authController, movieController, profileController, userController)
    ├── middleware/     # Autenticación JWT y validación de permisos (authMiddleware.js)
    ├── models/         # Esquemas de Mongoose (Movie, User, Role, Permission, Profile)
    ├── routes/         # Routers por recurso (index, authRouter, movieRouter, profileRouter, userRoutes)
    ├── scripts/        # Seeds iniciales (createRolesAndPermissions.js, seedUsers.js)
    ├── services/       # Lógica de negocio y sync con TMDB (authService, movieService, movieSyncService, profileService)
    └── app.js          # Punto de entrada de la aplicación Express
```

---

## ⚙️ Variables de entorno

Creá un archivo `.env` dentro de la carpeta `tp/` (podés tomar `.env.example` como base) y configurá las variables necesarias:

```env
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/nodocine
PORT=3001
JWT_SECRET=tu_clave_secreta_jwt
ALLOWED_ORIGINS=http://localhost:5173

TMDB_API_URL=https://api.themoviedb.org/3/movie/popular?language=es-ES
TMDB_ACCESS_TOKEN=tu_token_de_tmdb
```

> Para producción en Render, agregá la URL del frontend desplegado en `ALLOWED_ORIGINS` (si necesitás varios orígenes, separalos por coma).

---

## 🚀 Cómo levantarlo en local

1. **Clonar el repositorio y entrar a la carpeta de la API:**
   ```bash
   git clone https://github.com/sergitula/modulo4-sprint6-backend.git
   cd modulo4-sprint6-backend/tp
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Inicializar roles y permisos (primera vez):**
   ```bash
   node src/scripts/createRolesAndPermissions.js
   ```
   *(Opcional: podés correr `node src/scripts/seedUsers.js` para crear cuentas de prueba con rol `editor` y `admin`).*

4. **Correr el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Por defecto queda levantado en `http://localhost:3001` (para producción usá `npm start`).

---

## 📡 Endpoints principales

| Recurso | Rutas | Acceso |
| :--- | :--- | :--- |
| **Estado** | `GET /`, `GET /health` | Público |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login` | Público |
| **Películas** | `GET /api/movies`, `GET /api/movies/:id`, `POST /api/movies`, `PUT /api/movies/:id`, `DELETE /api/movies/:id`, `POST /api/movies/sync` | JWT + permiso según acción |
| **Perfiles** | `GET/POST /api/profiles`, `GET/PUT/DELETE /api/profiles/:id`, `POST/DELETE /api/profiles/:id/watchlist/:movieId` | JWT (usuario autenticado) |
| **Usuarios** | `GET /api/users`, `GET/PUT/DELETE /api/users/:id` | JWT + rol `admin` |

---

## 🔐 Roles y permisos

| Rol | Permisos asignados | Qué puede hacer en la API |
| :--- | :--- | :--- |
| **`user`** | `read:movies` | Consultar el catálogo y gestionar sus propios perfiles y **watchlist**. |
| **`editor`** | `read:movies`, `create:movies`, `update:movies` | Todo lo de `user`, más crear y editar películas. |
| **`admin`** | `read:movies`, `create:movies`, `update:movies`, `delete:movies` | Acceso total: eliminar películas, sincronizar catálogo con **TMDB** y gestionar usuarios en `/api/users`. |

---

## 🌐 Enlaces del proyecto

- **Backend (API en Render):** `https://modulo4-sprint6-backend.onrender.com`
- **Frontend (Producción):** `https://modulo4-sprint6-front-nodocine-sergio.netlify.app/`
- **Repositorio Frontend:** [modulo4-sprint6-fontend](https://github.com/sergitula/modulo4-sprint6-fontend)

---

## 📄 Créditos

Proyecto desarrollado para **Nodo Cine** utilizando información de películas provista por [TMDB](https://www.themoviedb.org/).
