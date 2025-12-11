import { useState, useEffect } from 'react';
import { getContadores } from '../services/api';
import AddContador from '../components/AddContador';
import ContadoresList from '../components/ContadoresList';

/**
 * Página principal que muestra el dashboard de contadores
 */
const Contadores = () => {
  const [contadores, setContadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(new Date());

  // Cargar contadores al montar el componente
  useEffect(() => {
    cargarContadores();
  }, []);

  // Auto-refresh cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      cargarContadores(true); // true = silencioso (sin mostrar loading)
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const cargarContadores = async (silencioso = false) => {
    if (!silencioso) {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await getContadores();
      setContadores(response.data || []);
      setUltimaActualizacion(new Date());
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar contadores');
      console.error('Error al cargar contadores:', err);
    } finally {
      if (!silencioso) {
        setLoading(false);
      }
    }
  };

  const formatearHora = (fecha) => {
    return fecha.toLocaleTimeString('es-ES');
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Simulador de Contadores</h1>
        <p>Sistema de monitoreo de contadores de agua y gas en tiempo real</p>
        <div style={{ marginTop: '15px', fontSize: '0.9rem', color: '#999' }}>
          🔄 Última actualización: {formatearHora(ultimaActualizacion)}
          <span style={{ marginLeft: '15px' }}>
            📊 Total contadores: {contadores.length}
          </span>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          ❌ {error}
          <button 
            onClick={() => cargarContadores()}
            style={{ marginLeft: '15px', padding: '5px 10px' }}
            className="btn btn-secondary"
          >
            🔄 Reintentar
          </button>
        </div>
      )}

      <AddContador onContadorCreado={cargarContadores} />

      {loading ? (
        <div className="card">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Cargando contadores...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>📋 Lista de Contadores</h2>
              <button 
                className="btn btn-secondary"
                onClick={() => cargarContadores()}
              >
                🔄 Actualizar
              </button>
            </div>
            
            <ContadoresList 
              contadores={contadores}
              onContadorActualizado={cargarContadores}
            />
          </div>

          <div className="card">
            <h3>ℹ️ Información del Sistema</h3>
            <ul style={{ lineHeight: '2', color: '#666' }}>
              <li>✅ Los contadores se actualizan automáticamente cada 5 segundos</li>
              <li>🤖 El backend simula consumo automático cada 10 minutos</li>
              <li>📊 Puedes ver el historial completo de cada contador</li>
              <li>💧 Contadores de agua y 🔥 contadores de gas disponibles</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default Contadores;
