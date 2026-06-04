// ================================================================
//  src/db/database.js  —  Módulo de conexión a la base de datos
//  Abre (o crea) el archivo aeropuerto.db en esta misma carpeta.
// ================================================================

import Database        from 'better-sqlite3';
import { fileURLToPath } from 'url';
import path              from 'path';

// Obtener la ruta absoluta del directorio actual (necesario en ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Ruta completa al archivo de la base de datos
const DB_PATH = path.join(__dirname, 'aeropuerto.db');

// Crear o abrir la conexión
const db = new Database(DB_PATH);

// Activar WAL para mejor rendimiento en lectura/escritura
db.pragma('journal_mode = WAL');

export default db;
