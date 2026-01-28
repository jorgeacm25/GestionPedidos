# 📦 Gestión de Pedidos - Proyecto Completo

## ✅ Proyecto Completado

Se ha creado una **aplicación web completa y profesional** para gestionar pedidos de emprendimientos con las siguientes características:

---

## 🎯 Características Implementadas

### ✨ Frontend (React + Vite)
- ✅ Sistema de autenticación (Login/Registro)
- ✅ Dashboard CRM con estadísticas en tiempo real
- ✅ Gestión completa de pedidos (CRUD)
- ✅ Gestión de clientes
- ✅ Búsqueda y filtrado avanzado
- ✅ Exportación de pedidos a PDF
- ✅ Interfaz minimalista y responsive
- ✅ Navegación intuitiva con sidebar
- ✅ Accesibilidad WCAG 2.1 AA

### 🔧 Backend (Node.js + Express)
- ✅ API REST completa
- ✅ Autenticación con JWT
- ✅ Validación de datos
- ✅ Base de datos SQLite
- ✅ Hasheo seguro de contraseñas
- ✅ CORS configurado
- ✅ Generación de PDFs con pdfkit
- ✅ Estadísticas y reportes

### 🎨 Diseño
- ✅ Tipografía Sora elegante
- ✅ Colores armoniosos (Indigo principal)
- ✅ Tema claro y minimalista
- ✅ Componentes reutilizables
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Animaciones suaves
- ✅ Modo dark ready

### 🔒 Seguridad
- ✅ Contraseñas hasheadas con bcryptjs
- ✅ Autenticación JWT con expiración
- ✅ Validación cliente-servidor
- ✅ Protección de rutas
- ✅ Sanitización de datos

---

## 📁 Estructura del Proyecto

```
Gestion de pedidos/
│
├── 📄 README.md                 # Documentación principal
├── 📄 QUICKSTART.md            # Guía rápida de inicio
├── 📄 TECHNICAL.md             # Documentación técnica
├── 📄 start.bat                # Script de inicio Windows
├── 📄 .gitignore               # Archivos ignorados
│
├── 📁 backend/
│   ├── 📁 src/
│   │   ├── 📄 index.js                 # Servidor principal
│   │   ├── 📁 controllers/
│   │   │   ├── authController.js       # Autenticación
│   │   │   ├── orderController.js      # Pedidos
│   │   │   ├── customerController.js   # Clientes
│   │   │   └── dashboardController.js  # Estadísticas
│   │   ├── 📁 routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   ├── customerRoutes.js
│   │   │   └── dashboardRoutes.js
│   │   ├── 📁 middleware/
│   │   │   └── auth.js                 # Validación JWT
│   │   └── 📁 database/
│   │       └── db.js                   # Inicialización SQLite
│   ├── 📄 package.json
│   ├── 📄 .env                 # Variables de entorno
│   └── 📄 .env.example         # Template .env
│
└── 📁 frontend/
    ├── 📁 src/
    │   ├── 📄 App.jsx                  # Rutas principales
    │   ├── 📄 main.jsx                 # Punto de entrada
    │   ├── 📁 pages/
    │   │   ├── Dashboard.jsx           # Panel CRM
    │   │   ├── Orders.jsx              # Listado de pedidos
    │   │   ├── OrderForm.jsx           # Crear/editar pedido
    │   │   ├── OrderDetail.jsx         # Detalles del pedido
    │   │   └── Customers.jsx           # Gestión de clientes
    │   ├── 📁 components/
    │   │   ├── Login.jsx               # Autenticación
    │   │   └── Layout.jsx              # Layout principal
    │   ├── 📁 services/
    │   │   └── api.js                  # Cliente HTTP
    │   ├── 📁 styles/
    │   │   ├── global.css              # Estilos globales
    │   │   ├── auth.css
    │   │   ├── layout.css
    │   │   ├── dashboard.css
    │   │   ├── orders.css
    │   │   ├── customers.css
    │   │   ├── order-form.css
    │   │   └── order-detail.css
    │   └── 📁 utils/                   # Utilidades
    ├── 📄 index.html                   # HTML principal
    ├── 📄 vite.config.js               # Configuración Vite
    ├── 📄 package.json
    └── 📄 package-lock.json
```

---

## 🚀 Cómo Iniciar

### Opción 1: Script Automático (Windows)
```bash
# Hacer doble clic en:
start.bat
```

### Opción 2: Dos Terminales
**Terminal 1:**
```bash
cd backend
npm run dev
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

### Opción 3: VS Code
1. Abre dos terminales integradas
2. En la primera: `cd backend && npm run dev`
3. En la segunda: `cd frontend && npm run dev`

---

## 📍 Acceso a la Aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

---

## 📊 Panel CRM

El dashboard muestra:
- Total de pedidos
- Ingresos totales
- Pedidos pendientes
- Total de clientes
- Gráfico de estado de pedidos
- Top 5 clientes por ingresos

---

## 📋 Funcionalidades por Página

### 🔐 Login/Registro
- Crear nueva cuenta
- Iniciar sesión
- Persistencia de token

### 📊 Dashboard
- Estadísticas en tiempo real
- Gráficos de estado
- Top clientes
- Información de ingresos

### 📦 Pedidos
- Crear nuevos pedidos
- Listado con búsqueda y filtros
- Cambiar estado
- Ver detalles
- Descargar PDF
- Eliminar

### 👥 Clientes
- Crear cliente
- Listar clientes
- Editar información
- Eliminar
- Ver pedidos asociados

### ➕ Nuevo Pedido
- Seleccionar cliente
- Agregar múltiples artículos
- Calcular totales automáticamente
- Guardar notas
- Generar PDF

---

## 🎨 Paleta de Colores

```
Primario:     #4F46E5 (Indigo)
Éxito:        #10B981 (Verde)
Advertencia:  #F59E0B (Naranja)
Peligro:      #EF4444 (Rojo)
Grises:       Escala neutral de 50-900
```

---

## 🔐 Seguridad Implementada

### Autenticación
- JWT con expiración de 7 días
- Contraseñas hasheadas con bcryptjs (10 salt rounds)
- Validación en cada petición protegida

### Validación
- Validación en cliente (UX)
- Validación en servidor (seguridad)
- Prevención de SQL injection con prepared statements

### Protección
- CORS configurado
- Headers de seguridad
- Sanitización de datos

---

## ♿ Accesibilidad

Cumple con WCAG 2.1 Nivel AA:
- ✅ Contraste >= 4.5:1
- ✅ Navegación por teclado
- ✅ ARIA labels y roles
- ✅ Focus indicators
- ✅ Textos descriptivos

---

## 📱 Responsive Design

- **Desktop** (1200px+): Todos los elementos visibles
- **Tablet** (768-1199px): Layout optimizado
- **Mobile** (<768px): Menú colapsable, tablas adaptadas

---

## 📦 Dependencias

### Backend
```json
{
  "express": "^4.18.2",
  "sqlite3": "^5.1.6",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "express-validator": "^7.0.0",
  "pdfkit": "^0.13.0",
  "date-fns": "^2.30.0"
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.0",
  "pdfkit": "^0.13.0",
  "date-fns": "^2.30.0"
}
```

---

## 🔧 Configuración

### Backend (.env)
```
PORT=5000
JWT_SECRET=tu_clave_secreta_cambiar_en_produccion_2024
NODE_ENV=development
DB_PATH=./database.db
FRONTEND_URL=http://localhost:5173
```

### Base de Datos
Se crea automáticamente al iniciar el backend con las siguientes tablas:
- users (Usuarios)
- customers (Clientes)
- orders (Pedidos)
- order_items (Artículos de pedidos)

---

## 📖 Documentación Disponible

- **README.md**: Guía general y features
- **QUICKSTART.md**: Inicio rápido
- **TECHNICAL.md**: Documentación técnica detallada
- **JSDOC**: Comentarios en el código

---

## 🧪 Próximas Mejoras Sugeridas

1. **Testing**: Implementar Jest para backend y Vitest para frontend
2. **Autenticación OAuth**: Google y GitHub login
3. **Notificaciones**: Email al cambiar estado de pedido
4. **Reportes avanzados**: Gráficos con Chart.js
5. **Búsqueda full-text**: En pedidos y clientes
6. **Roles y permisos**: Admin, vendedor, cliente
7. **Historial de cambios**: Auditoría de pedidos
8. **Sincronización en tiempo real**: WebSockets
9. **Dark mode**: Tema oscuro
10. **Internacionalización**: Soporte multi-idioma

---

## 📞 Soporte

Para errores o dudas:
1. Revisa los logs en la terminal
2. Abre la consola del navegador (F12)
3. Verifica que ambos servidores estén corriendo
4. Intenta refrescar la página (Ctrl+F5)

---

## 📄 Licencia

Proyecto de código abierto. Úsalo libremente en tus proyectos.

---

## 🎉 ¡Proyecto Listo!

Tu aplicación de gestión de pedidos está completa y lista para usar.

**Próximos pasos:**
1. Ejecuta `start.bat` o inicia los servidores manualmente
2. Crea tu primera cuenta
3. Agrega clientes
4. Comienza a registrar pedidos
5. ¡Disfruta!

---

**Creado con ❤️ usando React, Node.js y SQLite**

*Enero 2026*
