# Documentación Técnica

## Arquitectura

La aplicación sigue una arquitectura client-server con separación clara entre frontend y backend.

```
Cliente React → API REST (Express) → Base de Datos (SQLite)
```

## Backend

### Estructura
```
backend/
├── src/
│   ├── index.js                    # Punto de entrada
│   ├── controllers/                # Lógica de negocio
│   │   ├── authController.js      # Autenticación
│   │   ├── orderController.js     # Gestión de pedidos
│   │   ├── customerController.js  # Gestión de clientes
│   │   └── dashboardController.js # Estadísticas
│   ├── routes/                     # Definición de rutas
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── customerRoutes.js
│   │   └── dashboardRoutes.js
│   ├── middleware/                 # Middlewares
│   │   └── auth.js                # Validación JWT
│   └── database/                   # Base de datos
│       └── db.js                  # Inicialización SQLite
└── package.json
```

### Flujo de Autenticación

1. Usuario registra cuenta con email y contraseña
2. Contraseña se hashea con bcryptjs y se almacena en BD
3. Al login, se verifica la contraseña y se genera JWT
4. El token se envía al cliente y se guarda en localStorage
5. En cada petición autenticada, se valida el token en el middleware

### Base de Datos

**Tablas:**

**users**
- id (PK)
- email (UNIQUE)
- password (hash)
- name
- createdAt

**customers**
- id (PK)
- userId (FK)
- name
- email
- phone
- address
- createdAt

**orders**
- id (PK)
- userId (FK)
- customerId (FK)
- status (pendiente|confirmado|enviado|entregado|cancelado)
- totalAmount
- notes
- createdAt
- updatedAt

**order_items**
- id (PK)
- orderId (FK - CASCADE DELETE)
- productName
- quantity
- unitPrice
- subtotal

### Endpoints API

#### Autenticación
```
POST /api/auth/register
POST /api/auth/login
```

#### Pedidos (Requiere autenticación)
```
POST /api/orders
GET /api/orders?status=pendiente&search=cliente
GET /api/orders/:id
PATCH /api/orders/:id/status
DELETE /api/orders/:id
GET /api/orders/:id/pdf
```

#### Clientes (Requiere autenticación)
```
POST /api/customers
GET /api/customers
GET /api/customers/:id
PUT /api/customers/:id
DELETE /api/customers/:id
```

#### Dashboard (Requiere autenticación)
```
GET /api/dashboard/stats
```

## Frontend

### Estructura
```
frontend/
├── src/
│   ├── App.jsx                  # Rutas principales
│   ├── main.jsx                 # Punto de entrada
│   ├── pages/                   # Páginas
│   │   ├── Dashboard.jsx       # Panel CRM
│   │   ├── Orders.jsx          # Listado de pedidos
│   │   ├── OrderForm.jsx       # Crear/editar pedido
│   │   ├── OrderDetail.jsx     # Detalle de pedido
│   │   └── Customers.jsx       # Gestión de clientes
│   ├── components/              # Componentes
│   │   ├── Login.jsx           # Autenticación
│   │   └── Layout.jsx          # Layout principal
│   ├── services/                # Servicios
│   │   └── api.js              # Cliente HTTP
│   └── styles/                  # Estilos CSS
│       ├── global.css          # Estilos globales
│       ├── auth.css
│       ├── layout.css
│       ├── dashboard.css
│       ├── orders.css
│       ├── customers.css
│       ├── order-form.css
│       └── order-detail.css
├── index.html
├── vite.config.js
└── package.json
```

### Rutas

- `/login` - Autenticación
- `/dashboard` - Panel principal con estadísticas
- `/orders` - Listado de pedidos
- `/new-order` - Crear nuevo pedido
- `/order/:id` - Ver detalles de pedido
- `/edit-order/:id` - Editar pedido
- `/customers` - Gestión de clientes

### Componentes

**Layout**: Estructura general con sidebar y header
- Props: children (contenido principal)
- Estado: sidebarOpen (menú móvil)

**Login**: Página de autenticación
- Funcionalidades: Registro e Login
- Persistencia: Token en localStorage

**ProtectedRoute**: HOC para rutas autenticadas
- Redirige a /login si no hay token

### Servicios API

`api.js` centraliza todas las llamadas HTTP:
- Autenticación
- Gestión de pedidos
- Gestión de clientes
- Dashboard
- Interceptores para token y errores

### Estilos

**Variables CSS (global.css)**:
```css
--primary: #4F46E5
--success: #10B981
--warning: #F59E0B
--danger: #EF4444
--neutral-*: Escala de grises
```

**Utilidades**:
- Sistema de grid responsive
- Componentes (cards, botones, inputs, tablas)
- Animaciones (fadeIn, spinner)
- Responsive breakpoints (768px, 640px)

## Seguridad

### Frontend
- Token almacenado en localStorage
- Validación de formularios
- Protección de rutas

### Backend
- Contraseñas hasheadas con bcryptjs (salt rounds: 10)
- JWT con expiración (7 días)
- Middleware de autenticación en rutas protegidas
- Validación de entrada con express-validator
- CORS configurado
- SQL injection prevención (prepared statements)

### Mejores Prácticas
- Nunca guardar contraseñas en texto plano
- Siempre validar datos en servidor
- Usar HTTPS en producción
- Cambiar JWT_SECRET en producción
- Implementar rate limiting para login

## Accesibilidad

### WCAG 2.1 AA

**Cumple:**
- Contraste de colores >= 4.5:1
- Navegación por teclado completa
- Labels asociados a inputs
- ARIA roles y labels
- Focus indicators visibles
- Textos de enlace descriptivos

**Implementación:**
- `aria-label` en botones sin texto
- `aria-required` en campos obligatorios
- `aria-busy` en procesos async
- `role="alert"` en mensajes
- `role="progressbar"` en barras

## Performance

### Optimizaciones
- Code splitting con React Router
- Lazy loading de imágenes
- CSS minificado en producción
- Sin dependencias pesadas innecesarias
- Caché de API responses (implementar en futuro)

### Métricas
- Bundle size frontend: ~200KB (gzipped)
- TTFB backend: <100ms en desarrollo
- Lighthouse score objetivo: >90

## Testing

### Backend
```bash
# Ejecutar tests
npm test

# Con coverage
npm test -- --coverage
```

### Frontend
```bash
# Ejecutar tests
npm test

# Con coverage
npm test -- --coverage
```

## Deployment

### Backend
```bash
# Build
npm run build

# Producción
NODE_ENV=production npm start
```

### Frontend
```bash
# Build
npm run build

# Output en dist/
# Servir con nginx o similar
```

## Variables de Entorno - Producción

### Backend
```env
NODE_ENV=production
JWT_SECRET=clave_super_segura_generada_aleatoriamente
DB_PATH=/var/lib/pedidos/database.db
FRONTEND_URL=https://tudominio.com
PORT=3000
```

### Frontend
```env
VITE_API_URL=https://api.tudominio.com
```

## Mantenimiento

### Backup de BD
```bash
# SQLite
cp database.db database.backup.db

# Automático (cron job)
0 2 * * * cp /ruta/database.db /backups/database-$(date +%Y%m%d).db
```

### Logs
- Backend: salida estándar
- Frontend: consola del navegador

### Monitoreo
- Errores de servidor (logs)
- Errores de cliente (Sentry, LogRocket)
- Performance (Google Analytics)

## Troubleshooting

### Error: "UNIQUE constraint failed"
- Email duplicado en registro
- Solución: Usar otro email

### Error: "Token expirado"
- Sesión expirada (7 días)
- Solución: Volver a login

### Error: "CORS error"
- Frontend URL no configurada en backend
- Solución: Actualizar FRONTEND_URL en .env

### Puerto en uso
- Cambiar PORT en .env
- O usar: `lsof -i :5000` para ver qué lo usa

## Recursos

- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)
- [SQLite](https://www.sqlite.org/)
- [Vite](https://vitejs.dev/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

Última actualización: Enero 2026
