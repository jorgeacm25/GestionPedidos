# 🆘 Guía de Troubleshooting

## Problemas Comunes y Soluciones

### 🔴 Backend no inicia

**Error: "EADDRINUSE: address already in use :::5000"**
```bash
# Solución 1: Cambiar puerto en backend/.env
PORT=5001

# Solución 2: Matar proceso en el puerto
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -i :5000
kill -9 <PID>
```

**Error: "Cannot find module 'express'"**
```bash
# Solución: Instalar dependencias
cd backend
npm install
```

**Error: "database.db not found"**
```bash
# Solución: Se crea automáticamente
# Solo espera a que el servidor inicie completamente
# O reinicia: npm run dev
```

---

### 🔴 Frontend no inicia

**Error: "Vite: Failed to load config"**
```bash
# Solución: Verificar vite.config.js
cd frontend
npm install
npm run dev
```

**Error: "Cannot find module 'react'"**
```bash
# Solución: Instalar dependencias
cd frontend
npm install
```

**Página en blanco**
```bash
# Solución 1: Limpiar caché
# Presiona: Ctrl+Shift+Delete

# Solución 2: Hard refresh
# Presiona: Ctrl+F5

# Solución 3: Limpiar localStorage
# Abre consola (F12) y escribe:
localStorage.clear()
location.reload()
```

---

### 🔴 Error de Conexión

**"Failed to fetch" en login/peticiones**

Verificar que:
1. El backend está corriendo en puerto 5000
2. El frontend puede alcanzar `http://localhost:5000`
3. El CORS está correctamente configurado

```bash
# Backend .env debe tener:
FRONTEND_URL=http://localhost:5173

# O si está en diferente IP:
FRONTEND_URL=http://tu.ip:5173
```

**CORS Error: "Access to XMLHttpRequest has been blocked"**
```bash
# Solución: Verificar CORS en backend/src/index.js
# Debe estar configurado como:
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
```

---

### 🔴 Errores de Autenticación

**Error: "Email o contraseña incorrectos"**
```bash
# Solución 1: Verificar que escribiste bien
# Nota: Es case-sensitive

# Solución 2: Registrate de nuevo
# Ve a /login y elige "Registrarse"

# Solución 3: Limpiar BD y empezar de nuevo
# (solo en desarrollo)
rm database.db
npm run dev
```

**Error: "Token expirado"**
```bash
# Solución: Volver a login
# El token dura 7 días
# El logout automático ocurre después de la expiración
```

**No puedo entrar a rutas protegidas**
```bash
# Verificar localStorage:
# Abre consola (F12) y escribe:
localStorage.getItem('token')
localStorage.getItem('user')

# Si está vacío, vuelve a hacer login
```

---

### 🔴 Base de Datos

**Error: "UNIQUE constraint failed: users.email"**
```bash
# Significa: El email ya existe
# Solución: Usa otro email para registrarte
```

**Error: "database.db is corrupted"**
```bash
# Solución: Eliminar y recrear
cd backend
rm database.db
npm run dev
```

**Datos perdidos después de restart**
```bash
# Esto es normal en desarrollo
# Los datos se guardan en database.db
# Si desaparece la carpeta node_modules, verifica .gitignore
```

---

### 🔴 Errores de PDF

**"Error generating PDF"**
```bash
# Solución 1: Verificar que pdfkit está instalado
cd backend
npm install pdfkit

# Solución 2: Reiniciar servidor
npm run dev
```

**PDF descargado vacío o corrupto**
```bash
# Solución: Intentar descargar de nuevo
# O verificar logs del servidor
```

---

### 🔴 Problemas de Estilo

**Estilos CSS no se aplican**
```bash
# Solución 1: Limpiar caché CSS
# Presiona: Ctrl+Shift+Delete

# Solución 2: Hard refresh
# Presiona: Ctrl+F5

# Solución 3: Verificar que los archivos .css existen
# Abre DevTools (F12) y ve a "Network"
# Verifica que los CSS se cargan
```

**Tipografía Sora no funciona**
```bash
# Solución: Verificar que Google Fonts está accesible
# En global.css debe estar:
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap');

# Si no tienes internet, descargala localmente
```

**Diseño se ve roto en mobile**
```bash
# Solución: Verificar viewport meta tag
# En index.html debe estar:
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

---

### 🔴 Problemas de Node.js

**"node: command not found"**
```bash
# Solución: Node.js no está instalado
# Descarga desde: https://nodejs.org/
# Reinicia la terminal después de instalar
```

**"npm: command not found"**
```bash
# Solución: npm viene con Node.js
# Reinstala Node.js desde: https://nodejs.org/
```

**Versión de Node muy antigua**
```bash
# Verificar versión:
node --version

# Debe ser v16 o superior
# Actualiza desde: https://nodejs.org/
```

---

### 🔴 Git/Versionado

**"fatal: not a git repository"**
```bash
# Solución: Inicializar git
git init
git add .
git commit -m "Initial commit"
```

**"node_modules" en git**
```bash
# Solución: Agregar a .gitignore
echo "node_modules/" >> .gitignore
git rm -r --cached node_modules
```

---

### 🔴 Puerto en Uso

**"Address already in use"**
```bash
# Windows:
netstat -ano | findstr :5000
netstat -ano | findstr :5173

# Linux/Mac:
lsof -i :5000
lsof -i :5173

# Cambiar puerto en .env
PORT=5001
```

---

## ✅ Checklist de Diagnóstico

Si algo no funciona, verifica:

- [ ] Node.js instalado (`node --version`)
- [ ] npm instalado (`npm --version`)
- [ ] Backend corriendo (`curl http://localhost:5000`)
- [ ] Frontend corriendo (`curl http://localhost:5173`)
- [ ] token en localStorage
- [ ] .env correctamente configurado
- [ ] database.db existe en backend/
- [ ] Firewall permite puertos 5000 y 5173
- [ ] No hay errores en consola (F12)
- [ ] No hay errores en terminal

---

## 🔍 Debugging

### DevTools del Navegador (F12)

**Tab Console:**
```javascript
// Ver token
localStorage.getItem('token')

// Ver usuario
JSON.parse(localStorage.getItem('user'))

// Limpiar datos
localStorage.clear()
sessionStorage.clear()
```

**Tab Network:**
- Ver peticiones HTTP
- Verificar status codes (200, 401, 500)
- Ver request/response headers
- Verificar CORS headers

**Tab Storage:**
- localStorage
- sessionStorage
- Cookies

### Terminal del Servidor

Observar:
- Peticiones POST/GET
- Status codes
- Errores de base de datos
- Logs personalizados

---

## 📞 Obtener Ayuda

Si aún tienes problemas:

1. **Verifica la consola**: F12 → Console
2. **Verifica los logs**: Terminal del servidor
3. **Revisa los archivos**: ¿Existen todos los archivos?
4. **Reinicia todo**: Cierra terminales y comienza de nuevo
5. **Limpiar caché**: Ctrl+Shift+Delete
6. **Reinstalar dependencias**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

## 💡 Tips Útiles

### Desarrollo Rápido

```bash
# Terminal 1 - Backend en watch mode
cd backend && npm run dev

# Terminal 2 - Frontend con hot reload
cd frontend && npm run dev

# Terminal 3 (opcional) - Ver logs
tail -f backend/server.log
```

### Limpiar Todo y Empezar de Nuevo

```bash
# Windows
rmdir /s node_modules
del package-lock.json
del database.db
npm install
npm run dev

# Linux/Mac
rm -rf node_modules
rm package-lock.json
rm database.db
npm install
npm run dev
```

### Verificar Puerto Disponible

```bash
# Encontrar puerto disponible
# Windows:
netstat -ano

# Linux/Mac:
lsof -i -P -n | grep LISTEN
```

---

## 🎯 Resumen Rápido

| Problema | Solución |
|----------|----------|
| Backend no inicia | Instalar deps: `npm install` |
| Frontend no carga | Limpiar caché: `Ctrl+F5` |
| CORS error | Verificar FRONTEND_URL en .env |
| Token expirado | Volver a hacer login |
| BD corrupta | Eliminar database.db |
| Puerto en uso | Cambiar PORT en .env |
| Estilos rotos | Hard refresh: `Ctrl+Shift+Delete` |
| Node no encontrado | Instalar desde nodejs.org |

---

**¡Si todo else fails, reinicia!** 🔄

A veces simplemente cerrar y abrir todo de nuevo resuelve el 90% de los problemas.

---

Última actualización: Enero 2026
