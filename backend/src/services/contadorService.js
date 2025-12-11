import { v4 as uuidv4 } from 'uuid';
import { Contador } from '../models/Contador.js';

/**
 * Servicio de Contadores
 * Maneja la lógica de negocio y base de datos en memoria
 */
class ContadorService {
  constructor() {
    // Base de datos en memoria (Map para búsquedas rápidas)
    this.contadores = new Map();
  }

  /**
   * Crea un nuevo contador
   * @param {string} tipo - Tipo de contador ('agua' o 'gas')
   * @returns {Contador} El contador creado
   */
  crearContador(tipo) {
    // Validar tipo
    if (!['agua', 'gas'].includes(tipo)) {
      throw new Error('Tipo de contador inválido. Debe ser "agua" o "gas"');
    }

    const id = uuidv4();
    const contador = new Contador(id, tipo);
    this.contadores.set(id, contador);
    
    console.log(`✅ Contador creado: ${tipo} - ID: ${id}`);
    return contador.toJSON();
  }

  /**
   * Lista todos los contadores
   * @returns {Array} Array de contadores
   */
  listarContadores() {
    return Array.from(this.contadores.values()).map(c => c.toJSON());
  }

  /**
   * Obtiene un contador por ID
   * @param {string} id - ID del contador
   * @returns {Contador} El contador encontrado
   */
  obtenerContador(id) {
    const contador = this.contadores.get(id);
    if (!contador) {
      throw new Error(`Contador con ID ${id} no encontrado`);
    }
    return contador;
  }

  /**
   * Obtiene la lectura actual de un contador
   * @param {string} id - ID del contador
   * @returns {Object} Objeto con lectura actual
   */
  obtenerLectura(id) {
    const contador = this.obtenerContador(id);
    return contador.obtenerLectura();
  }

  /**
   * Simula un consumo manual en un contador
   * @param {string} id - ID del contador
   * @param {number} consumo - Cantidad a consumir
   * @returns {Object} Estado actualizado del contador
   */
  simularConsumo(id, consumo) {
    if (typeof consumo !== 'number' || consumo <= 0) {
      throw new Error('El consumo debe ser un número positivo');
    }

    const contador = this.obtenerContador(id);
    contador.agregarConsumo(consumo);
    
    console.log(`📊 Consumo simulado: ${consumo} en contador ${id}`);
    return contador.obtenerLectura();
  }

  /**
   * Obtiene el historial de un contador
   * @param {string} id - ID del contador
   * @returns {Array} Historial de consumos
   */
  obtenerHistorial(id) {
    const contador = this.obtenerContador(id);
    return contador.obtenerHistorial();
  }

  /**
   * Elimina un contador
   * @param {string} id - ID del contador
   * @returns {boolean} true si se eliminó correctamente
   */
  eliminarContador(id) {
    if (!this.contadores.has(id)) {
      throw new Error(`Contador con ID ${id} no encontrado`);
    }
    
    this.contadores.delete(id);
    console.log(`🗑️  Contador eliminado: ${id}`);
    return true;
  }

  /**
   * Simula consumo automático en todos los contadores
   * Usado por el cron job
   */
  simularConsumoAutomatico() {
    let contador = 0;
    
    for (const [id, contadorObj] of this.contadores) {
      // Consumo aleatorio entre 0.1 y 0.6
      const consumo = Math.random() * 0.5 + 0.1;
      const consumoRedondeado = Math.round(consumo * 1000) / 1000;
      
      contadorObj.agregarConsumo(consumoRedondeado);
      contador++;
    }
    
    if (contador > 0) {
      console.log(`🔄 Simulación automática: ${contador} contadores actualizados`);
    }
  }

  /**
   * Obtiene estadísticas generales
   * @returns {Object} Estadísticas del sistema
   */
  obtenerEstadisticas() {
    const contadores = Array.from(this.contadores.values());
    
    return {
      totalContadores: contadores.length,
      contadoresAgua: contadores.filter(c => c.tipo === 'agua').length,
      contadoresGas: contadores.filter(c => c.tipo === 'gas').length,
      lecturaTotal: contadores.reduce((sum, c) => sum + c.lectura, 0)
    };
  }
}

// Exportar instancia única (Singleton)
export default new ContadorService();
