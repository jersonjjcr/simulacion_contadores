import { useState } from 'react';
import { borrarContador } from '../services/api';
import HistorialModal from './HistorialModal';

/**
 * Componente que muestra la lista de contadores
 */
const ContadoresList = ({ contadores, onContadorActualizado }) => {
  const [modalContador, setModalContador] = useState(null);
  const [eliminando, setEliminando] = useState(null);

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este contador?')) {
      return;
    }

    setEliminando(id);

    try {
      await borrarContador(id);
      
      // Notificar al componente padre para actualizar la lista
      if (onContadorActualizado) {
        onContadorActualizado();
      }
    } catch (error) {
      alert('Error al eliminar contador: ' + (error.response?.data?.error || error.message));
    } finally {
      setEliminando(null);
    }
  };

  const formatearNumero = (numero) => {
    return Number(numero).toFixed(3);
  };

  if (contadores.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-state-icon"></div>
          <h3>No hay contadores</h3>
          <p>Crea tu primer contador usando el formulario de arriba</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="contadores-grid">
        {contadores.map((contador) => (
          <div key={contador.id} className="contador-card">
            <div className={`contador-tipo ${contador.tipo}`}>
              {contador.tipo === 'agua' ? '💧' : '🔥'} {contador.tipo.toUpperCase()}
            </div>

            <div className="contador-id">
              ID: {contador.id.substring(0, 8)}...
            </div>

            <div className="contador-lectura">
              {formatearNumero(contador.lectura)}
            </div>

            <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>
              Registros: {contador.historial?.length || 0}
            </div>

            <div className="contador-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setModalContador(contador)}
                style={{ flex: 1 }}
              >
                Ver Historial
              </button>
              
              <button
                className="btn btn-danger"
                onClick={() => handleEliminar(contador.id)}
                disabled={eliminando === contador.id}
              >
                {eliminando === contador.id ? '⏳' : '🗑️'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalContador && (
        <HistorialModal
          contador={modalContador}
          onClose={() => setModalContador(null)}
        />
      )}
    </>
  );
};

export default ContadoresList;
