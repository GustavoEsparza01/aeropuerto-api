// ================================================================
//  scripts/createDatabase.js  —  Crea la tabla vuelos en SQLite
//
//  Uso : node scripts/createDatabase.js
//  ó   : npm run createdb
//
//  Usa IF NOT EXISTS, por lo que es seguro ejecutarlo varias veces.
// ================================================================

import db from '../src/db/database.js';

// ── Sentencia SQL para crear la tabla vuelos ─────────────────────
const SQL_CREAR_TABLA = `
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
`;

// Ejecutar la sentencia
db.exec(SQL_CREAR_TABLA);

console.log('Base de datos creada correctamente.');
console.log('Tabla "vuelos" lista para usarse.');
