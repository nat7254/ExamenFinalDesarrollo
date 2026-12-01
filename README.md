<<<<<<< HEAD
# Nexo — Catálogo interactivo de productos

Proyecto académico de Desarrollo de Aplicaciones Web y Sistemas Operativos. Tema 2: catálogo interactivo de productos. React + Vite + Axios. La aplicación no realiza compras ni procesa pagos.

## Instalación y ejecución

Requisitos: Node.js 20.19+ o Node.js 22.12+ (recomendado 22 LTS), npm y conexión a internet para instalar dependencias.

1. Descomprime el ZIP y abre la carpeta `catalogo-productos` en VS Code.
2. Abre una terminal en esa carpeta y ejecuta:

```bash
npm install
npm run dev
```

3. Abre la URL que imprime Vite, normalmente `http://localhost:5173`.
4. Si PowerShell bloquea npm, usa la terminal Command Prompt (CMD) o ejecuta `npm.cmd install` y `npm.cmd run dev`.

Para compilar y previsualizar:

```bash
npm run build
npm run preview
```

Para ejecutar las pruebas de lógica pura (no requieren dependencias):

```bash
npm test
```

## Funcionalidades

- Consumo asíncrono con Axios, `async/await`, `try/catch`, cancelación con AbortController y tiempo máximo de solicitud.
- API pública de Platzi: `https://api.escuelajs.co/api/v1/products`. Los datos e imágenes de esa API pueden cambiar.
- Catálogo local alternativo: `public/products.json`, 12 productos ficticios con ilustraciones SVG locales. Se solicita por HTTP de forma asíncrona, no se importa directamente.
- Cuatro estados visibles: carga, error, vacío y datos cargados. El error de la API ofrece reintento o cambio explícito al catálogo local.
- Búsqueda sin distinguir mayúsculas ni tildes, filtros de categoría, ordenamiento, paginación y modal de detalle.
- Interfaz adaptable, etiquetas de formularios, navegación por teclado y diálogo nativo.
- Precios de referencia en USD; no son precios de venta reales.

## Arquitectura

```text
src/
  assets/       Constantes de identidad visual
  components/   Tarjetas, filtros, estados, paginación y modal
  hooks/        useProducts: ciclo de vida y estados de solicitud
  layouts/      Encabezado, contenido y pie de página
  pages/        CatalogPage: composición y estado de filtros
  services/     Instancias Axios y acceso a las fuentes
  styles/       CSS global y responsive
  utils/        Normalización, filtros, precios y paginación
public/         JSON e ilustraciones locales
 tests/         Pruebas de lógica pura
 docs/          Ficha breve de entrega y lista de evidencias
```

Flujo: `CatalogPage` → `useProducts` → `getProducts` → API/JSON → normalización → estado React → filtros → componentes. `useEffect` solicita datos al montar o cambiar fuente/reintentar; `useState` controla la interfaz; `useMemo` calcula categorías y resultados; las props transmiten datos y callbacks.

## Comprobaciones para la sustentación

| Estado/caso | Cómo demostrarlo |
| --- | --- |
| Datos cargados | Selecciona Catálogo local; deben aparecer 12 registros, 8 en la primera página. |
| Cargando | DevTools > Network > Slow 3G (o perfil lento), luego Actualizar. |
| Error | Con la aplicación abierta y fuente API, bloquea `https://api.escuelajs.co/api/v1/products*` mediante Request blocking de DevTools y pulsa Actualizar. Desbloquea luego la URL. |
| Reintento | Después de desbloquear la URL, pulsa Reintentar; depende de disponibilidad de la API. |
| Respaldo local | Ante error de API, selecciona Usar catálogo local; el servidor Vite debe seguir activo. |
| Vacío | Escribe `xyzxyz` en el buscador. |
| Filtro y orden | En catálogo local, selecciona Ropa, ordena por mayor precio. |
| Paginación | Limpia filtros, pulsa Siguiente; muestra los cuatro productos restantes. |
| Modal | Abre Detalles y cierra con el botón o Escape. |
| Responsive | DevTools > Toggle device toolbar y prueba ancho de 375 px. |

## Git y GitHub

El ZIP contiene código fuente, no historial Git fabricado. Registra avances reales al revisar, ajustar y probar el proyecto. Después de instalar dependencias:

```bash
git init
git add .gitignore package.json package-lock.json vite.config.js index.html src/main.jsx src/App.jsx src/layouts src/assets src/styles
git commit -m "Configura React y estructura base del catalogo"
git add src/services src/hooks src/utils public tests
git commit -m "Integra consumo asincrono y pruebas de datos"
git add src/components src/pages README.md docs
git commit -m "Completa interfaz, filtros y documentacion"
git branch -M main
```

Estos commits separan módulos del proyecto; documenta también cambios reales que hagas durante tus pruebas. Crea un repositorio vacío en GitHub, sin README inicial, y ejecuta (reemplaza TU_USUARIO):

```bash
git remote add origin https://github.com/TU_USUARIO/catalogo-productos.git
git push -u origin main
```

## Despliegue

En Vercel, importa el repositorio GitHub. Selecciona Vite, comando `npm run build` y directorio de salida `dist`. Publica y comprueba la URL tanto en API como en catálogo local. También puedes usar otro servicio que aloje archivos estáticos de `dist`.

## Entrega

Incluye código fuente, README, enlace real de repositorio, enlace real de despliegue y ficha breve en `docs/ficha-entrega.md`, completada con capturas y tu experiencia. No se incluyen URLs inventadas, capturas simuladas ni historial Git falso.

## Estado de verificación

La lógica pura se comprueba con `npm test`. La instalación, compilación y prueba visual completa requieren acceso al registro npm y un navegador; verifica esos pasos en tu equipo antes de entregar.
=======
# ExamenFinalDesarrollo
>>>>>>> 80e2daee684b81769540ec2f0a8e98be5540f053
