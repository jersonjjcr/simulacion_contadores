/**
 * Modelo de Contador
 * Representa un contador de gas o agua con su historial de consumos
 */
export class Contador {
  constructor(id, tipo) {
    this.id = id;
    this.tipo = tipo; // 'agua' o 'gas'
    this.lectura = 0; // Lectura acumulada
    this.historial = []; // Array de consumos { fecha, consumo }
    this.fechaCreacion = new Date();
  }

  /**
   * Agrega un consumo al contador
   * @param {number} consumo - Cantidad consumida
   */
  agregarConsumo(consumo) {
    this.lectura += consumo;
    this.historial.push({
      fecha: new Date(),
      consumo: consumo,
      lecturaAcumulada: this.lectura
    });
  }

  /**
   * Obtiene el historial completo
   */
  obtenerHistorial() {
    return this.historial;
  }

  /**
   * Obtiene la lectura actual
   */
  obtenerLectura() {
    return {
      id: this.id,
      tipo: this.tipo,
      lectura: this.lectura,
      fechaCreacion: this.fechaCreacion
    };
  }

  /**
   * Convierte el contador a objeto simple
   */
  toJSON() {
    return {
      id: this.id,
      tipo: this.tipo,
      lectura: this.lectura,
      historial: this.historial,
      fechaCreacion: this.fechaCreacion
    };
  }
}
