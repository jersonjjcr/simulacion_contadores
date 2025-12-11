import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import contadorRoutes from './src/routes/contadores.js';
import contadorService from './src/services/contadorService.js';

const app = express();
const PORT = process.env.PORT || 3000;

// ================================
// MIDDLEWARES
// ================================

// Habilitar CORS para permitir peticiones desde el frontend
app.use(cors());

// Parser de JSON
app.use(express.json());

// Logger simple de peticiones
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ================================
// RUTAS
// ================================

// Ruta de salud del servidor
app.get('/', (req, res) => {
  res.json({
    message: '🚀 API Simulador de Contadores',
    version: '1.0.0',
    endpoints: {
      contadores: '/contadores',
      estadisticas: '/contadores/estadisticas'
    }
  });
});

// Rutas de contadores
app.use('/contadores', contadorRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada'
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor'
  });
});

// ================================
// CRON JOB - SIMULACIÓN AUTOMÁTICA
// ================================

/**
 * Cron job que se ejecuta cada 10 minutos
 * Simula consumo aleatorio en todos los contadores
 */
cron.schedule('*/10 * * * *', () => {
  console.log('\n⏰ Ejecutando simulación automática...');
  try {
    contadorService.simularConsumoAutomatico();
  } catch (error) {
    console.error('❌ Error en simulación automática:', error.message);
  }
});

// ================================
// INICIAR SERVIDOR
// ================================

app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║   🚀 SERVIDOR INICIADO EXITOSAMENTE   ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log(`📡 Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`🔄 Simulación automática: Activa (cada 10 minutos)`);
  console.log(`📊 Endpoints disponibles:`);
  console.log(`   - POST   /contadores`);
  console.log(`   - GET    /contadores`);
  console.log(`   - GET    /contadores/:id/lectura`);
  console.log(`   - POST   /contadores/:id/simular`);
  console.log(`   - GET    /contadores/:id/historial`);
  console.log(`   - DELETE /contadores/:id`);
  console.log(`   - GET    /contadores/estadisticas`);
  console.log('\n✅ Presiona Ctrl+C para detener el servidor\n');
});

// Manejo de cierre graceful
process.on('SIGINT', () => {
  console.log('\n👋 Cerrando servidor...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Cerrando servidor...');
  process.exit(0);
});
