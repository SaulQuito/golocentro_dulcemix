# GoloCentro · Stock por sucursal

Sitio estático para consultar stock de golosinas por sucursal (Huaraz, Huacrachuco, Sihuas). No muestra precios.

## Estructura
- `index.html`: interfaz principal
- `styles.css`: estilos
- `app.js`: lógica para filtrar y renderizar
- `data/stock.json`: datos de stock por sucursal
- `404.html`: soporte para GitHub Pages
- `assets/`: favicon y logo

## Despliegue en GitHub Pages
1. Crea un repositorio y sube estos archivos en la raíz.
2. Ve a Settings → Pages → Branch: `main` (o `master`) / carpeta `/root`.
3. Guarda. Tu sitio quedará disponible en `https://<usuario>.github.io/<repo>/`.

## Datos
- Edita `data/stock.json` para actualizar cantidades.
- Campos por producto:
  - `sku`: código
  - `name`: nombre
  - `category`: categoría
  - `stock`: objeto con cantidades por sucursal

## Notas
- Sin dependencias ni build. 100% estático.
- Rutas relativas compatibles con GitHub Pages.
