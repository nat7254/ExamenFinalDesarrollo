# Ficha breve — Catálogo interactivo de productos

**Asignatura:** Desarrollo de Aplicaciones Web y Sistemas Operativos  
**Tema:** 2 — Catálogo interactivo de productos  
**Integrantes:** Natalia Valentina Martinez Quintero 0192665- Salvador Gelves 0192660  
**Repositorio:** (https://github.com/nat7254/ExamenFinalDesarrollo.git)
**Despliegue:** (http://localhost:5173/)

## Descripción

Nexo es un catálogo que presenta productos en tarjetas, permite buscar y filtrar por categoría, ordenar por precio o nombre, navegar por páginas y consultar detalles en un modal.

## Fuentes de datos

API pública de Platzi: `https://api.escuelajs.co/api/v1/products`. Como alternativa, `public/products.json` contiene doce productos ficticios; ambas fuentes son consultadas de forma asíncrona mediante Axios. La fuente activa se muestra en pantalla.

## Arquitectura de componentes

```text
App → MainLayout → CatalogPage
                     ├─ useProducts → productsApi → API o JSON
                     ├─ Filters
                     ├─ StatusPanel
                     ├─ ProductCard → ProductImage
                     ├─ Pagination
                     └─ ProductModal → ProductImage
```

## Evidencias

### Estado de carga
![Estado de carga](imagenes/carga.png)

### Estado de error
![Estado de error](imagenes/error.png)

### Estado vacío
![Estado vacío](imagenes/vacio.png)

### Productos cargados
![Catálogo de productos](imagenes/productos.png)

### Detalles y filtros
![Detalles y filtros](imagenes/detalles.png)

### Diseño responsive
![Vista móvil](imagenes/vistamovil.png)

## Dificultades y aprendizajes

Durante la configuración del proyecto se presentaron
dificultades relacionadas con la instalación de Node.js
y el reconocimiento del comando npm en Windows.

También se presentó una restricción de seguridad en
PowerShell que impedía ejecutar npm. Este problema se
solucionó utilizando los comandos npm.cmd.

Durante el consumo de la API de Platzi se presentó un
error al obtener los productos. Para disponer de una
fuente alternativa, el proyecto incorpora un archivo
JSON local que se consume de manera asíncrona mediante
Axios.

El proyecto permite aplicar conceptos de React como
la reutilización de componentes, el manejo de estados,
los hooks, las propiedades y el renderizado dinámico.

También permite comprender la importancia de controlar
los errores y ofrecer alternativas cuando un servicio
externo no está disponible.

## Dificultades y aprendizajes

Completar con la experiencia real del equipo: problemas encontrados al instalar o consumir la API, cómo se resolvieron y qué aprendieron sobre asincronía, estados y componentes. No inventar experiencias.
