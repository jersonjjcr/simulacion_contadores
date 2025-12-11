import axios from 'axios';

// URL base del backend
const API_URL = 'http://localhost:3000';

/**
 * Servicio para comunicación con la API del backend
 */

/**
 * Obtiene todos los contadores
 */
export const getContadores = async () => {
  try {
    const response = await axios.get(`${API_URL}/contadores`);
    return response.data;
  } catch (error) {
    console.error('Error al obtener contadores:', error);
    throw error;
  }
};

/**
 * Crea un nuevo contador
 * @param {string} tipo - Tipo de contador ('agua' o 'gas')
 */
export const crearContador = async (tipo) => {
  try {
    const response = await axios.post(`${API_URL}/contadores`, { tipo });
    return response.data;
  } catch (error) {
    console.error('Error al crear contador:', error);
    throw error;
  }
};

/**
 * Elimina un contador
 * @param {string} id - ID del contador
 */
export const borrarContador = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/contadores/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error al borrar contador:', error);
    throw error;
  }
};

/**
 * Obtiene la lectura actual de un contador
 * @param {string} id - ID del contador
 */
export const getLectura = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/contadores/${id}/lectura`);
    return response.data;
  } catch (error) {
    console.error('Error al obtener lectura:', error);
    throw error;
  }
};

/**
 * Obtiene el historial de un contador
 * @param {string} id - ID del contador
 */
export const getHistorial = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/contadores/${id}/historial`);
    return response.data;
  } catch (error) {
    console.error('Error al obtener historial:', error);
    throw error;
  }
};

/**
 * Simula un consumo manual en un contador
 * @param {string} id - ID del contador
 * @param {number} consumo - Cantidad a consumir
 */
export const simularConsumo = async (id, consumo) => {
  try {
    const response = await axios.post(`${API_URL}/contadores/${id}/simular`, {
      consumo
    });
    return response.data;
  } catch (error) {
    console.error('Error al simular consumo:', error);
    throw error;
  }
};

/**
 * Obtiene estadísticas generales
 */
export const getEstadisticas = async () => {
  try {
    const response = await axios.get(`${API_URL}/contadores/estadisticas`);
    return response.data;
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    throw error;
  }
};
