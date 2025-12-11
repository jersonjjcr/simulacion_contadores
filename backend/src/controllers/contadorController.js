import contadorService from '../services/contadorService.js';

/**
 * Controlador de Contadores
 * Maneja las peticiones HTTP y delega la lógica al servicio
 */

/**
 * Crea un nuevo contador
 */
export const crearContador = async (req, res) => {
  try {
    const { tipo } = req.body;

    if (!tipo) {
      return res.status(400).json({
        error: 'El campo "tipo" es requerido'
      });
    }

    const contador = contadorService.crearContador(tipo);
    
    res.status(201).json({
      success: true,
      message: 'Contador creado exitosamente',
      data: contador
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Lista todos los contadores
 */
export const listarContadores = async (req, res) => {
  try {
    const contadores = contadorService.listarContadores();
    
    res.status(200).json({
      success: true,
      data: contadores,
      total: contadores.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Obtiene la lectura actual de un contador
 */
export const obtenerLectura = async (req, res) => {
  try {
    const { id } = req.params;
    const lectura = contadorService.obtenerLectura(id);
    
    res.status(200).json({
      success: true,
      data: lectura
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Simula un consumo manual
 */
export const simularConsumo = async (req, res) => {
  try {
    const { id } = req.params;
    const { consumo } = req.body;

    if (consumo === undefined) {
      return res.status(400).json({
        error: 'El campo "consumo" es requerido'
      });
    }

    const resultado = contadorService.simularConsumo(id, consumo);
    
    res.status(200).json({
      success: true,
      message: 'Consumo simulado exitosamente',
      data: resultado
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Obtiene el historial de consumos de un contador
 */
export const obtenerHistorial = async (req, res) => {
  try {
    const { id } = req.params;
    const historial = contadorService.obtenerHistorial(id);
    
    res.status(200).json({
      success: true,
      data: historial,
      total: historial.length
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Elimina un contador
 */
export const eliminarContador = async (req, res) => {
  try {
    const { id } = req.params;
    contadorService.eliminarContador(id);
    
    res.status(200).json({
      success: true,
      message: 'Contador eliminado exitosamente'
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Obtiene estadísticas generales
 */
export const obtenerEstadisticas = async (req, res) => {
  try {
    const estadisticas = contadorService.obtenerEstadisticas();
    
    res.status(200).json({
      success: true,
      data: estadisticas
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
