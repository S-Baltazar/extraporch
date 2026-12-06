# Extraporch

Proyecto base configurado para trabajar con **HTML, CSS, JavaScript, React y Node.js**.

## Estructura del proyecto

- `index.html`: Documento HTML principal que carga la aplicación React.
- `src/index.css`: Estilos CSS globales.
- `src/main.jsx`: Punto de entrada de JavaScript/React.
- `src/App.jsx`: Componente principal de React.
- `server/index.js`: Servidor backend con Node.js y Express.
- `vite.config.js`: Configuración de Vite y proxy `/api` hacia Node.js.
- `.env.example`: Plantilla de variables de entorno.

## Comandos disponibles

```bash
# Instalar dependencias
npm install

# Ejecutar frontend (Vite/React) y backend (Node.js) al mismo tiempo
npm run dev:all

# Ejecutar solo el frontend (http://localhost:5173)
npm run dev

# Ejecutar solo el backend (http://localhost:3001)
npm run server

# Generar build de producción en dist/
npm run build
```
