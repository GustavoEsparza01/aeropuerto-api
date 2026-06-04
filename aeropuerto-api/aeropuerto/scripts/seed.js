// ================================================================
//  scripts/seed.js  —  Limpia la tabla e inserta datos de prueba
//
//  Uso : node scripts/seed.js
//  ó   : npm run seed
//
//  AVISO: elimina todos los registros existentes antes de insertar.
// ================================================================

import db from '../src/db/database.js';

// ── 1. Crear la tabla si todavía no existe ───────────────────────
db.exec(`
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
`);

// ── 2. Limpiar datos existentes ──────────────────────────────────
db.exec('DELETE FROM vuelos;');
db.exec("DELETE FROM sqlite_sequence WHERE name = 'vuelos';");
console.log('Tabla "vuelos" limpiada correctamente.');

// ── 3. Datos de ejemplo ──────────────────────────────────────────
const vuelos = [
    {
        numero_vuelo : 'AM101',
        aerolinea    : 'Aeroméxico',
        origen       : 'Ciudad de México',
        destino      : 'Cancún',
        fecha_salida : '2026-06-10',
        hora_salida  : '08:00',
        hora_llegada : '10:15',
        capacidad    : 180,
        activo       : 1
    },
    {
        numero_vuelo : 'VB205',
        aerolinea    : 'VivaAerobus',
        origen       : 'Monterrey',
        destino      : 'Guadalajara',
        fecha_salida : '2026-06-10',
        hora_salida  : '09:30',
        hora_llegada : '11:00',
        capacidad    : 150,
        activo       : 1
    },
    {
        numero_vuelo : 'Y4310',
        aerolinea    : 'Volaris',
        origen       : 'Guadalajara',
        destino      : 'Tijuana',
        fecha_salida : '2026-06-11',
        hora_salida  : '07:00',
        hora_llegada : '09:20',
        capacidad    : 174,
        activo       : 1
    },
    {
        numero_vuelo : 'AM450',
        aerolinea    : 'Aeroméxico',
        origen       : 'Ciudad de México',
        destino      : 'Los Ángeles',
        fecha_salida : '2026-06-11',
        hora_salida  : '13:00',
        hora_llegada : '16:30',
        capacidad    : 220,
        activo       : 1
    },
    {
        numero_vuelo : 'VB512',
        aerolinea    : 'VivaAerobus',
        origen       : 'Cancún',
        destino      : 'Ciudad de México',
        fecha_salida : '2026-06-12',
        hora_salida  : '06:45',
        hora_llegada : '09:00',
        capacidad    : 150,
        activo       : 0
    },
    {
        numero_vuelo : 'Y4620',
        aerolinea    : 'Volaris',
        origen       : 'Villahermosa',
        destino      : 'Ciudad de México',
        fecha_salida : '2026-06-12',
        hora_salida  : '10:15',
        hora_llegada : '11:45',
        capacidad    : 140,
        activo       : 1
    },
    {
        numero_vuelo : 'AM789',
        aerolinea    : 'Aeroméxico',
        origen       : 'Ciudad de México',
        destino      : 'Miami',
        fecha_salida : '2026-06-13',
        hora_salida  : '15:00',
        hora_llegada : '19:45',
        capacidad    : 250,
        activo       : 1
    },
    {
        numero_vuelo : 'VB830',
        aerolinea    : 'VivaAerobus',
        origen       : 'Monterrey',
        destino      : 'Cancún',
        fecha_salida : '2026-06-13',
        hora_salida  : '11:00',
        hora_llegada : '13:30',
        capacidad    : 150,
        activo       : 1
    },
    {
        numero_vuelo : 'Y4901',
        aerolinea    : 'Volaris',
        origen       : 'Guadalajara',
        destino      : 'Ciudad de México',
        fecha_salida : '2026-06-14',
        hora_salida  : '08:30',
        hora_llegada : '09:50',
        capacidad    : 174,
        activo       : 0
    },
    {
        numero_vuelo : 'AM999',
        aerolinea    : 'Aeroméxico',
        origen       : 'Ciudad de México',
        destino      : 'Nueva York',
        fecha_salida : '2026-06-15',
        hora_salida  : '23:00',
        hora_llegada : '07:30',
        capacidad    : 280,
        activo       : 1
    }
];

// ── 4. Insertar con transacción ──────────────────────────────────
const insertar = db.prepare(`
    INSERT INTO vuelos
        (numero_vuelo, aerolinea, origen, destino,
         fecha_salida, hora_salida, hora_llegada, capacidad, activo)
    VALUES
        (@numero_vuelo, @aerolinea, @origen, @destino,
         @fecha_salida, @hora_salida, @hora_llegada, @capacidad, @activo)
`);

// Envolver todos los inserts en una sola transacción
const insertarTodos = db.transaction((datos) => {
    for (const vuelo of datos) {
        insertar.run(vuelo);
    }
});

insertarTodos(vuelos);

console.log(`Se insertaron ${vuelos.length} vuelos de prueba correctamente.`);
