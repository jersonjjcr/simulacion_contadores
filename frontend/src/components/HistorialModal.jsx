import { useState, useEffect } from 'react';
import { getHistorial } from '../services/api';

/**
 * Modal para mostrar el historial de consumos de un contador
 */
const HistorialModal = ({ contador, onClose }) => {
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarHistorial();
  }, [contador.id]);

  const cargarHistorial = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getHistorial(contador.id);
      setHistorial(response.data || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar historial');
    } finally {
      setLoading(false);
    }
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatearNumero = (numero) => {
    return Number(numero).toFixed(3);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📊 Historial de Consumos</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <div className={`contador-tipo ${contador.tipo}`}>
            {contador.tipo === 'agua' ? '💧' : '🔥'} {contador.tipo.toUpperCase()}
          </div>
          <div className="contador-id">ID: {contador.id}</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>
            Lectura actual: {formatearNumero(contador.lectura)}
          </div>
        </div>

        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Cargando historial...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            ❌ {error}
          </div>
        )}

        {!loading && !error && historial.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>Sin historial</h3>
            <p>Este contador aún no tiene registros de consumo</p>
          </div>
        )}

        {!loading && !error && historial.length > 0 && (
          <>
            <div style={{ marginBottom: '15px', color: '#666' }}>
              Total de registros: <strong>{historial.length}</strong>
            </div>
            
            <ul className="historial-list">
              {historial.map((item, index) => (
                <li key={index} className="historial-item">
                  <div className="historial-item-fecha">
                    📅 {formatearFecha(item.fecha)}
                  </div>
                  <div className="historial-item-consumo">
                    Consumo: {formatearNumero(item.consumo)}
                  </div>
                  <div className="historial-item-acumulada">
                    Acumulado: {formatearNumero(item.lecturaAcumulada)}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary" onClick={cargarHistorial} disabled={loading}>
            🔄 Recargar
          </button>
          <button className="btn btn-primary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistorialModal;
