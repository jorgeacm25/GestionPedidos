# Guía Rápida de Inicio

## 🚀 Iniciar la Aplicación

### Opción 1: Dos terminales (Recomendado)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Output esperado: `Servidor corriendo en puerto 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Output esperado: `Local: http://localhost:5173`

### Opción 2: Una terminal (usando concurrently)

Instala `concurrently` en la raíz:
```bash
npm install -g concurrently
```

Luego corre desde la raíz:
```bash
cd backend && npm run dev & cd ../frontend && npm run dev
```

## 🌐 Acceder a la Aplicación

1. Abre tu navegador en: **http://localhost:5173**
2. Crea una cuenta nueva
3. ¡Comienza a gestionar tus pedidos!

## 📋 Primeros Pasos

1. **Registrarse**: Crea una cuenta con email y contraseña
2. **Crear Cliente**: Ve a "Clientes" y agrega tu primer cliente
3. **Crear Pedido**: Ve a "Nuevo Pedido", selecciona el cliente y agrega artículos
4. **Ver Dashboard**: El panel CRM muestra todas tus estadísticas

## 🆘 Troubleshooting

### Puerto 5000 ya está en uso
```bash
# Cambiar puerto en backend/.env
PORT=5001
```

### Puerto 5173 ya está en uso
```bash
# Vite elegirá automáticamente el siguiente puerto disponible
```

### Base de datos corrupta
```bash
# Eliminar la BD y crearla de nuevo
rm database.db
npm run dev # en backend
```

## 📁 Estructura del Proyecto

```
Gestion de pedidos/
├── backend/
│   ├── src/
│   │   ├── index.js           # Servidor principal
│   │   ├── controllers/       # Lógica de negocio
│   │   ├── routes/           # Rutas API
│   │   ├── middleware/       # Autenticación
│   │   └── database/         # Esquema DB
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Rutas principales
│   │   ├── pages/            # Páginas
│   │   ├── components/       # Componentes
│   │   ├── services/         # API client
│   │   └── styles/           # CSS
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🔑 Variables de Entorno

### Backend (.env)
- `PORT` - Puerto del servidor (default: 5000)
- `JWT_SECRET` - Clave para JWT (cambiar en producción)
- `NODE_ENV` - environment (development/production)
- `DB_PATH` - Ruta de la base de datos

## 💡 Tips

- Los cambios en el frontend se recargan automáticamente (Hot Module Reload)
- Los cambios en el backend requieren reiniciar el servidor
- Usa la consola del navegador (F12) para ver los errores del frontend
- Los logs del backend se ven en la terminal

## 🐛 Reportar Problemas

Si encuentras algún error:
1. Revisa la consola del navegador (F12)
2. Revisa los logs del backend en la terminal
3. Verifica que ambos servidores estén corriendo
4. Intenta actualizar la página (Ctrl+F5)

¡Que disfrutes gestionar tus pedidos! 🎉
