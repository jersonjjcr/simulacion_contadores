# Backend - Simulador de Contadores

Backend en Node.js + Express para simular contadores de gas y agua.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

## Desarrollo (con auto-reload)

```bash
npm run dev
```

## API Endpoints

- `POST /contadores` - Crear contador
- `GET /contadores` - Listar todos los contadores
- `GET /contadores/:id/lectura` - Obtener lectura actual
- `POST /contadores/:id/simular` - Simular consumo manual
- `GET /contadores/:id/historial` - Obtener historial
- `DELETE /contadores/:id` - Eliminar contador

## Características

- Simulación automática de consumo cada minuto
- Base de datos en memoria
- Historial de consumos
- API REST completa
