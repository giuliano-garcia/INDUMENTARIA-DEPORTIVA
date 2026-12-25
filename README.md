# STEPS

Tienda de indumentaria deportiva construida con React, TypeScript, Vite y Tailwind CSS.

## Desarrollo

```sh
npm install
npm run dev
```

Copiá `.env.example` a `.env.local` para configurar el origen de datos. La tienda usa mocks por defecto:

- `VITE_DATA_SOURCE=mock`: catálogo local de demostración.
- `VITE_DATA_SOURCE=api`: API HTTP configurada en `VITE_API_BASE_URL`.

La API debe exponer `GET /products`, `GET /products/:id` y `GET /categories`. El catálogo acepta filtros `category`, `featured`, `onSale` y `search` en `GET /products`. Las imágenes de productos son URLs recibidas con cada producto; no se guardan fotos ficticias en los mocks.

## Verificaciones

```sh
npm run build
npm run lint
```
