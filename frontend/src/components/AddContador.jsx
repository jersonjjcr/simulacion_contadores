import { useState } from 'react';
import { crearContador } from '../services/api';

/**
 * Componente para agregar nuevos contadores
 */
const AddContador = ({ onContadorCreado }) => {
  const [tipo, setTipo] = useState('agua');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await crearContador(tipo);
      setSuccess(true);
      
      // Notificar al componente padre que se creó un contador
      if (onContadorCreado) {
        onContadorCreado();
      }

      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear contador');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Crear Nuevo Contador</h2>
      
      {success && (
        <div className="alert alert-success">
          Contador creado exitosamente
        </div>
      )}
      
      {error && (
        <div className="alert alert-error">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="tipo">Tipo de Contador:</label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            disabled={loading}
          >
            <option value="agua">💧 Agua</option>
            <option value="gas">🔥 Gas</option>
          </select>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? '⏳ Creando...' : 'Crear Contador'}
        </button>
      </form>
    </div>
  );
};

export default AddContador;
