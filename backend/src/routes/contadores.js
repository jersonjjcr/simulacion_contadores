import express from 'express';
import {
  crearContador,
  listarContadores,
  obtenerLectura,
  simularConsumo,
  obtenerHistorial,
  eliminarContador,
  obtenerEstadisticas
} from '../controllers/contadorController.js';

const router = express.Router();

/**
 * @route   POST /contadores
 * @desc    Crear un nuevo contador
 * @body    { tipo: "agua" | "gas" }
 */
router.post('/', crearContador);

/**
 * @route   GET /contadores
 * @desc    Listar todos los contadores
 */
router.get('/', listarContadores);

/**
 * @route   GET /contadores/estadisticas
 * @desc    Obtener estadísticas generales
 */
router.get('/estadisticas', obtenerEstadisticas);

/**
 * @route   GET /contadores/:id/lectura
 * @desc    Obtener lectura actual de un contador
 */
router.get('/:id/lectura', obtenerLectura);

/**
 * @route   POST /contadores/:id/simular
 * @desc    Simular consumo manual
 * @body    { consumo: number }
 */
router.post('/:id/simular', simularConsumo);

/**
 * @route   GET /contadores/:id/historial
 * @desc    Obtener historial de consumos
 */
router.get('/:id/historial', obtenerHistorial);

/**
 * @route   DELETE /contadores/:id
 * @desc    Eliminar un contador
 */
router.delete('/:id', eliminarContador);

export default router;
