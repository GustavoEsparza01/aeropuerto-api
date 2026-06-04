// ================================================================
//  index.js  —  Punto de entrada de la aplicación
//  Materia  : Aplicaciones con Base de Datos
//  Profesor : Jesus Alejandro Flores Hernandez
//  Equipo   : Mauricio Castillo / Gustavo Morales
// ================================================================

import express from 'express';
import cors    from 'cors';

// Importar las rutas de vuelos
import vuelosRoutes from './src/routes/vuelos.routes.js';

// Crear la instancia de Express
const app  = express();
const PORT = 3000;

// ── Middlewares ─────────────────────────────────────────────────
app.use(cors());          // Permite peticiones desde otros orígenes
app.use(express.json());  // Parsear el cuerpo de las peticiones en JSON

// ── Rutas ───────────────────────────────────────────────────────
app.use('/api', vuelosRoutes);

// Ruta raíz — confirma que el servidor está activo
app.get('/', (req, res) => {
    res.json({
        mensaje   : 'Bienvenido a la API del Aeropuerto',
        version   : '1.0.0',
        endpoints : 'http://localhost:3000/api/vuelos'
    });
});

// Manejador de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

// ── Iniciar el servidor ─────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
