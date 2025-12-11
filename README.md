# 🚀 Simulador de Contadores - Full Stack

Sistema completo de simulación y monitoreo de contadores de agua y gas en tiempo real.

## 📋 Descripción

Proyecto full-stack que incluye:
- **Backend**: API REST en Node.js + Express con simulación automática
- **Frontend**: Interfaz React + Vite con actualización en tiempo real
- **Base de datos**: En memoria (sin dependencias externas)
- **Cron Jobs**: Simulación automática de consumo cada minuto

## 🏗️ Arquitectura del Proyecto

```
simucontadores/
├── backend/                 # Servidor Node.js
│   ├── src/
│   │   ├── controllers/    # Controladores HTTP
│   │   ├── routes/         # Definición de rutas
│   │   ├── services/       # Lógica de negocio
│   │   └── models/         # Modelos de datos
│   ├── server.js           # Punto de entrada
│   └── package.json
│
└── frontend/               # Aplicación React
    ├── src/
    │   ├── components/     # Componentes reutilizables
    │   ├── pages/          # Páginas principales
    │   ├── services/       # Servicios API
    │   └── index.css       # Estilos globales
    ├── index.html
    └── package.json
```

## 🚀 Instalación y Ejecución

### Backend

```bash
cd backend
npm install
npm start
```

El backend estará disponible en: `http://localhost:3000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 📡 API Endpoints

### Contadores

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/contadores` | Crear nuevo contador |
| `GET` | `/contadores` | Listar todos los contadores |
| `GET` | `/contadores/:id/lectura` | Obtener lectura actual |
| `POST` | `/contadores/:id/simular` | Simular consumo manual |
| `GET` | `/contadores/:id/historial` | Obtener historial completo |
| `DELETE` | `/contadores/:id` | Eliminar contador |
| `GET` | `/contadores/estadisticas` | Obtener estadísticas generales |

### Ejemplos de Uso

#### Crear un contador

```bash
curl -X POST http://localhost:3000/contadores \
  -H "Content-Type: application/json" \
  -d '{"tipo": "agua"}'
```

#### Listar contadores

```bash
curl http://localhost:3000/contadores
```

#### Simular consumo

```bash
curl -X POST http://localhost:3000/contadores/{id}/simular \
  -H "Content-Type: application/json" \
  -d '{"consumo": 0.5}'
```

## ✨ Características

### Backend
- ✅ API REST completa y documentada
- ✅ Base de datos en memoria (sin configuración)
- ✅ Simulación automática cada minuto
- ✅ Historial completo de consumos
- ✅ Validación de datos
- ✅ Manejo de errores robusto
- ✅ Logger de peticiones
- ✅ CORS habilitado

### Frontend
- ✅ Interfaz moderna y responsive
- ✅ Actualización automática cada 5 segundos
- ✅ Crear contadores (agua/gas)
- ✅ Visualizar lecturas en tiempo real
- ✅ Ver historial completo en modal
- ✅ Eliminar contadores con confirmación
- ✅ Diseño limpio con animaciones
- ✅ Manejo de estados de carga y errores

## 🎯 Funcionalidades Principales

1. **Creación de Contadores**
   - Tipos: Agua (💧) y Gas (🔥)
   - Generación automática de ID único
   - Inicialización en cero

2. **Simulación Automática**
   - Cron job cada minuto
   - Consumo aleatorio entre 0.1 y 0.6
   - Actualización del historial

3. **Historial Detallado**
   - Fecha y hora de cada consumo
   - Valor consumido
   - Lectura acumulada
   - Interfaz visual en modal

4. **Actualización en Tiempo Real**
   - Auto-refresh cada 5 segundos
   - Sincronización automática
   - Sin necesidad de recargar la página

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- node-cron (tareas programadas)
- uuid (generación de IDs)
- cors (comunicación con frontend)

### Frontend
- React 18
- Vite
- Axios (peticiones HTTP)
- CSS3 (estilos modernos)

## 📝 Estructura de Datos

### Contador

```javascript
{
  id: "uuid-v4",
  tipo: "agua" | "gas",
  lectura: 0.000,
  historial: [
    {
      fecha: "2025-12-11T10:30:00.000Z",
      consumo: 0.350,
      lecturaAcumulada: 5.750
    }
  ],
  fechaCreacion: "2025-12-11T10:00:00.000Z"
}
```

## 🔧 Configuración

### Variables de Entorno (opcional)

Backend:
```env
PORT=3000
```

Frontend:
```env
VITE_API_URL=http://localhost:3000
```

## 🎨 Capturas

- Dashboard principal con lista de contadores
- Modal de historial detallado
- Formulario de creación de contadores
- Actualizaciones en tiempo real

## 📚 Documentación del Código

El código incluye comentarios detallados explicando:
- Funcionamiento de cada función
- Parámetros y valores de retorno
- Lógica de negocio
- Manejo de errores

## 🧪 Testing

Para probar la API manualmente:

1. Inicia el backend
2. Crea algunos contadores
3. Espera 1 minuto para ver la simulación automática
4. Abre el frontend y observa las actualizaciones

## 🤝 Contribución

Este es un proyecto de demostración. Si deseas mejorarlo:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -m 'Agregar mejora'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

## 📄 Licencia

ISC

## 👨‍💻 Autor

Proyecto creado como demostración de arquitectura full-stack moderna.

## 🆘 Soporte

Si encuentras algún problema:
1. Verifica que el backend esté corriendo en el puerto 3000
2. Verifica que el frontend esté corriendo en el puerto 5173
3. Revisa la consola del navegador para errores
4. Revisa los logs del servidor backend

## 🎯 Próximas Mejoras

- [ ] Persistencia en base de datos real (MongoDB/PostgreSQL)
- [ ] Autenticación y autorización
- [ ] Gráficos de consumo con Chart.js
- [ ] Exportar datos a CSV/PDF
- [ ] Notificaciones en tiempo real con WebSockets
- [ ] Tests unitarios y de integración
- [ ] Docker compose para deployment
- [ ] Panel de administración avanzado
