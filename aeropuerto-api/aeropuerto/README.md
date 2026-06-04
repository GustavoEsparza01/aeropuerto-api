# API REST — Sistema de Aeropuerto

## Información del Proyecto

| Campo        | Detalle                                  |
|--------------|------------------------------------------|
| **Materia**  | Aplicaciones con Base de Datos           |
| **Profesor** | Jesus Alejandro Flores Hernandez         |
| **Equipo**   | Ver sección de integrantes               |
| **Fecha**    | 01-06-2026                               |

---

## Integrantes del Equipo

| Nombre completo                        | Matrícula | Carrera                         | Rol en el proyecto          |
|----------------------------------------|-----------|---------------------------------|-----------------------------|
| Mauricio Santiago Castillo Dominguez   | 190895    | Ingeniería en Sistemas          | Backend / Base de datos      |
| Gustavo Adolfo Morales Esparza         | 220292    | Ingeniería en Sistemas          | Backend / Documentación      |

---

## Descripción

API REST desarrollada con **Node.js** y **Express** usando módulos ES6.  
Permite realizar operaciones CRUD completas sobre una tabla de **vuelos** de un aeropuerto.

La base de datos se almacena en un archivo SQLite (`src/db/aeropuerto.db`) mediante  
la librería **Better-SQLite3**, sin necesidad de instalar un servidor de base de datos adicional.

---

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/usuario/aeropuerto-api.git
cd aeropuerto-api

# 2. Instalar dependencias
npm install

# 3. Crear la base de datos y la tabla
npm run createdb

# 4. Poblar la base de datos con datos de prueba
npm run seed

# 5. Iniciar el servidor (modo desarrollo con recarga automática)
npm run dev

# 5b. Iniciar el servidor (modo producción)
npm start
```

El servidor corre en: `http://localhost:3000`

---

## Estructura de la Base de Datos

### Tabla `vuelos`

| Campo            | Tipo    | Restricción        | Descripción                              |
|------------------|---------|--------------------|------------------------------------------|
| `id`             | INTEGER | PRIMARY KEY AUTO   | Identificador único (autoincremental)    |
| `numero_vuelo`   | TEXT    | NOT NULL, UNIQUE   | Clave del vuelo (ej. AM101)              |
| `aerolinea`      | TEXT    | NOT NULL           | Nombre de la aerolínea                   |
| `origen`         | TEXT    | NOT NULL           | Ciudad o aeropuerto de origen            |
| `destino`        | TEXT    | NOT NULL           | Ciudad o aeropuerto de destino           |
| `fecha_salida`   | TEXT    | NOT NULL           | Fecha de salida (formato YYYY-MM-DD)     |
| `hora_salida`    | TEXT    | NOT NULL           | Hora de salida (formato HH:MM)           |
| `hora_llegada`   | TEXT    | NOT NULL           | Hora estimada de llegada (HH:MM)         |
| `capacidad`      | INTEGER | NOT NULL           | Número de asientos disponibles           |
| `activo`         | INTEGER | DEFAULT 1          | Estado del vuelo: 1 = activo, 0 = cancelado |
| `created_at`     | TEXT    | DEFAULT datetime   | Fecha y hora de creación del registro    |
| `updated_at`     | TEXT    | DEFAULT datetime   | Fecha y hora de última modificación      |

---

## Sentencias SQL

### Crear la tabla

```sql
CREATE TABLE IF NOT EXISTS vuelos (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_vuelo  TEXT    NOT NULL UNIQUE,
    aerolinea     TEXT    NOT NULL,
    origen        TEXT    NOT NULL,
    destino       TEXT    NOT NULL,
    fecha_salida  TEXT    NOT NULL,
    hora_salida   TEXT    NOT NULL,
    hora_llegada  TEXT    NOT NULL,
    capacidad     INTEGER NOT NULL,
    activo        INTEGER NOT NULL DEFAULT 1,
    created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
);
```

### Insertar datos de ejemplo

```sql
INSERT INTO vuelos (numero_vuelo, aerolinea, origen, destino, fecha_salida, hora_salida, hora_llegada, capacidad, activo)
VALUES
    ('AM101',  'Aeroméxico',   'Ciudad de México', 'Cancún',           '2026-06-10', '08:00', '10:15', 180, 1),
    ('VB205',  'VivaAerobus',  'Monterrey',        'Guadalajara',      '2026-06-10', '09:30', '11:00', 150, 1),
    ('Y4310',  'Volaris',      'Guadalajara',      'Tijuana',          '2026-06-11', '07:00', '09:20', 174, 1),
    ('AM450',  'Aeroméxico',   'Ciudad de México', 'Los Ángeles',      '2026-06-11', '13:00', '16:30', 220, 1),
    ('VB512',  'VivaAerobus',  'Cancún',           'Ciudad de México', '2026-06-12', '06:45', '09:00', 150, 0),
    ('Y4620',  'Volaris',      'Villahermosa',     'Ciudad de México', '2026-06-12', '10:15', '11:45', 140, 1),
    ('AM789',  'Aeroméxico',   'Ciudad de México', 'Miami',            '2026-06-13', '15:00', '19:45', 250, 1),
    ('VB830',  'VivaAerobus',  'Monterrey',        'Cancún',           '2026-06-13', '11:00', '13:30', 150, 1),
    ('Y4901',  'Volaris',      'Guadalajara',      'Ciudad de México', '2026-06-14', '08:30', '09:50', 174, 0),
    ('AM999',  'Aeroméxico',   'Ciudad de México', 'Nueva York',       '2026-06-15', '23:00', '07:30', 280, 1);
```

---

## Endpoints de la API

Base URL: `http://localhost:3000/api`

| Método   | Endpoint           | Descripción                                    |
|----------|--------------------|------------------------------------------------|
| `GET`    | `/vuelos`          | Obtener lista de todos los vuelos              |
| `GET`    | `/vuelos/:id`      | Obtener un vuelo por su ID                     |
| `POST`   | `/vuelos`          | Registrar un nuevo vuelo                       |
| `PUT`    | `/vuelos/:id`      | Actualizar todos los datos de un vuelo         |
| `PATCH`  | `/vuelos/:id`      | Actualizar datos parciales de un vuelo         |
| `DELETE` | `/vuelos/:id`      | Eliminar un vuelo                              |

---

## Ejemplos de uso (Postman)

### Obtener todos los vuelos (GET)
```
GET http://localhost:3000/api/vuelos
```

**Respuesta:**
```json
{
  "total": 10,
  "datos": [
    {
      "id": 1,
      "numero_vuelo": "AM101",
      "aerolinea": "Aeroméxico",
      "origen": "Ciudad de México",
      "destino": "Cancún",
      "fecha_salida": "2026-06-10",
      "hora_salida": "08:00",
      "hora_llegada": "10:15",
      "capacidad": 180,
      "activo": 1,
      "created_at": "2026-06-01 12:00:00",
      "updated_at": "2026-06-01 12:00:00"
    }
  ]
}
```

---

### Obtener un vuelo por ID (GET)
```
GET http://localhost:3000/api/vuelos/1
```

**Respuesta exitosa (200):**
```json
{
  "id": 1,
  "numero_vuelo": "AM101",
  "aerolinea": "Aeroméxico",
  "origen": "Ciudad de México",
  "destino": "Cancún",
  "fecha_salida": "2026-06-10",
  "hora_salida": "08:00",
  "hora_llegada": "10:15",
  "capacidad": 180,
  "activo": 1
}
```

**Respuesta si no existe (404):**
```json
{
  "error": "No se encontró el vuelo con id 99"
}
```

---

### Registrar un vuelo (POST)
```
POST http://localhost:3000/api/vuelos
Content-Type: application/json
```

**Body:**
```json
{
  "numero_vuelo": "AM550",
  "aerolinea": "Aeroméxico",
  "origen": "Villahermosa",
  "destino": "Monterrey",
  "fecha_salida": "2026-06-20",
  "hora_salida": "14:00",
  "hora_llegada": "16:30",
  "capacidad": 160
}
```

**Respuesta exitosa (201):**
```json
{
  "mensaje": "Vuelo creado correctamente",
  "datos": {
    "id": 11,
    "numero_vuelo": "AM550",
    "aerolinea": "Aeroméxico",
    "origen": "Villahermosa",
    "destino": "Monterrey",
    "fecha_salida": "2026-06-20",
    "hora_salida": "14:00",
    "hora_llegada": "16:30",
    "capacidad": 160,
    "activo": 1
  }
}
```

---

### Actualizar completamente un vuelo (PUT)
```
PUT http://localhost:3000/api/vuelos/1
Content-Type: application/json
```

**Body (todos los campos obligatorios):**
```json
{
  "numero_vuelo": "AM101",
  "aerolinea": "Aeroméxico Connect",
  "origen": "Ciudad de México",
  "destino": "Cancún",
  "fecha_salida": "2026-06-10",
  "hora_salida": "09:00",
  "hora_llegada": "11:15",
  "capacidad": 200,
  "activo": 1
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Vuelo actualizado correctamente",
  "datos": { ... }
}
```

---

### Actualizar parcialmente un vuelo (PATCH)
```
PATCH http://localhost:3000/api/vuelos/5
Content-Type: application/json
```

**Body (solo los campos a modificar):**
```json
{
  "activo": 0,
  "hora_salida": "07:30"
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Vuelo actualizado parcialmente",
  "datos": { ... }
}
```

---

### Eliminar un vuelo (DELETE)
```
DELETE http://localhost:3000/api/vuelos/3
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Vuelo eliminado correctamente",
  "datos": { ... }
}
```

---

##  Estructura del proyecto

```
aeropuerto-api/
├── index.js                              ← Punto de entrada, configuración Express
├── package.json                          ← Dependencias y scripts npm
├── .gitignore                            ← Archivos excluidos de Git
├── README.md                             ← Este archivo
├── scripts/
│   ├── createDatabase.js                 ← Crea la tabla en SQLite
│   └── seed.js                           ← Puebla la BD con datos de prueba
└── src/
    ├── db/
    │   ├── database.js                   ← Módulo de conexión a SQLite
    │   └── aeropuerto.db                 ← Archivo de base de datos (generado)
    ├── routes/
    │   └── vuelos.routes.js              ← Definición de rutas
    └── controllers/
        └── vuelos.controller.js          ← Lógica del CRUD
```

---

## Tecnologías utilizadas

| Tecnología       | Versión  | Uso                                      |
|------------------|----------|------------------------------------------|
| Node.js          | v18+     | Entorno de ejecución                     |
| Express          | v4       | Framework para crear la API REST         |
| Better-SQLite3   | v9       | Conexión y manejo de base de datos SQLite|
| SQLite           | —        | Motor de base de datos                   |
| ES Modules (ESM) | —        | Módulos modernos (`import/export`)       |
| CORS             | v2       | Permite peticiones desde otros orígenes  |

---

## Scripts disponibles

| Comando            | Descripción                                    |
|--------------------|------------------------------------------------|
| `npm start`        | Inicia el servidor en modo producción          |
| `npm run dev`      | Inicia con `--watch` (recarga al guardar)      |
| `npm run createdb` | Crea la base de datos y la tabla vuelos        |
| `npm run seed`     | Limpia y llena la BD con 10 vuelos de prueba   |
