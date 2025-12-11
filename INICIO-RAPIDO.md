# ⚡ GUÍA RÁPIDA DE INICIO

## 🚀 Instalación Rápida

### Paso 1: Backend
```bash
cd backend
npm install
npm start
```
✅ Backend corriendo en http://localhost:3000

### Paso 2: Frontend (en otra terminal)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend corriendo en http://localhost:5173

## 🎯 Acceso

Abre tu navegador en: **http://localhost:5173**

## 🧪 Prueba Rápida

1. En el frontend, crea un contador de agua o gas
2. Espera 1 minuto para ver la simulación automática
3. Haz clic en "Ver Historial" para ver los consumos
4. El frontend se actualiza automáticamente cada 5 segundos

## 📋 Checklist

- [ ] Node.js instalado (v16 o superior)
- [ ] Backend instalado y corriendo en puerto 3000
- [ ] Frontend instalado y corriendo en puerto 5173
- [ ] Navegador abierto en http://localhost:5173

## ❓ Problemas Comunes

**Error: Puerto 3000 ya en uso**
```bash
# En Windows PowerShell:
netstat -ano | findstr :3000
taskkill /PID <numero_pid> /F
```

**Error: No se puede conectar al backend**
- Verifica que el backend esté corriendo
- Revisa que la URL en src/services/api.js sea http://localhost:3000

**Error: npm install falla**
- Ejecuta: `npm cache clean --force`
- Intenta de nuevo: `npm install`

## 🎨 Funcionalidades

✅ Crear contadores de agua y gas  
✅ Ver lecturas en tiempo real  
✅ Historial completo de consumos  
✅ Eliminar contadores  
✅ Simulación automática cada minuto  
✅ Auto-refresh cada 5 segundos  

## 📞 Soporte

Si tienes problemas, revisa:
1. Logs del backend en la terminal
2. Consola del navegador (F12)
3. README.md principal para más detalles
