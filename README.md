# Tienda Online - Proyecto Final

Aplicación desarrollada con Ionic, Angular y TypeScript que simula una tienda online. Permite consultar productos desde una API externa, agregarlos a un carrito de compras y completar un perfil de usuario.

## Integrante

Franco Sanabria

## Características principales

- Visualización de productos obtenidos desde una API externa, con imagen, nombre, categoría, stock y precio.
- Conversión de precios a guaraníes con una cotización referencial fija.
- Indicador de carga mientras se obtienen los productos.
- Manejo de errores y opción para volver a intentar la consulta.
- Agregado y eliminación de productos del carrito.
- Total de la compra en guaraníes.
- Opción para vaciar el carrito con confirmación.
- Perfil con nombre, ciudad y opción de recibir ofertas.

## Tecnologías utilizadas

- Ionic Framework
- Angular
- TypeScript
- HTML y SCSS
- Capacitor

## Fuente de datos

API pública DummyJSON: https://dummyjson.com/products

La aplicación consume los datos con HttpClient de Angular, mediante un servicio.

Para convertir los precios se usa una cotización fija de ₲ 6.319 por dólar, definida en el servicio del carrito. Este valor no se actualiza automáticamente.

## Estructura del proyecto

- **Productos** (`src/app/tab1`): catálogo obtenido desde la API.
- **Carrito** (`src/app/tab2`): productos seleccionados y total de la compra.
- **Perfil** (`src/app/tab3`): datos del usuario.
- **Servicios** (`src/app/services`): consulta de productos y operaciones del carrito.
- **Modelos** (`src/app/models`): estructura de un producto.

## Cómo ejecutarlo

Se necesita tener instalados Git y Node.js, que incluye npm.

```bash
git clone https://github.com/Frank1to/proyecto-final-ecommerce-ionic-.git
cd proyecto-final-ecommerce-ionic-
npm install
npm start
```

Después, abrir http://localhost:4200 en el navegador.

Para compilar el proyecto:

```bash
npm run build
```

## Capturas de pantalla

### Productos
![Pantalla de Productos](docs/productos.png)

### Carrito
![Pantalla del Carrito](docs/carrito.png)

### Perfil
![Pantalla del Perfil](docs/perfil.png)

## Limitaciones

El carrito y el perfil se guardan solo en memoria, por lo que se borran al recargar la página.

## Uso de inteligencia artificial

El detalle está en [IA.md](IA.md).
