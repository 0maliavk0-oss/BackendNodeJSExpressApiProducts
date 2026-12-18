## Iniciar el proyecto

```shell
npm init -y
```

## Paquetes

```shell
npm i express cors dotenv firebase jsonwebtoken
npm install bcryptjs
```

# Sobre la API

Esta es una API simple para gestionar productos. Proporciona endpoints para obtener la lista de productos y detalles de cada producto. Usando la Base de datos de Firebase y autenticación de usuarios.

## Endpoints

- `GET /api/products`: Obtiene la lista de todos los productos.
- `GET /api/products/:id`: Obtiene los detalles de un producto específico por su ID.
- `POST /api/products`: Crea un nuevo producto. Opción disponible solo para usuarios autorizados (Bearer Token).
- `DELETE /api/products/:id`: Elimina un producto existente por su ID. Opción disponible solo para usuarios autorizados (Bearer Token).

## Ejemplo de respuesta

```json
[
  { "id": "6hUy9gIiyJEMYpwz61PC", "name": "Producto 1", "price": 100000 },
  { "id": "aHunK7AsdVU3oQTwOi9G", "name": "Producto 2", "price": 200000 }
]
```

## Probar en Postman/Thunder Client o similar

- GET => https://backendnodejsexpressapiproducts.vercel.app/api/products/
- GET => https://backendnodejsexpressapiproducts.vercel.app/api/products/id => reemplazar el id por alguno del listado de productos, como por ejemplo => https://backendnodejsexpressapiproducts.vercel.app/api/products/6hUy9gIiyJEMYpwz61PC

# Requiere de Autenticación

- Solamente pueden agregar/eliminar productos los usuarios registrados y se registran en:
  - POST - https://backendnodejsexpressapiproducts.vercel.app/api/auth/register

    En el Body (raw JSON) generar un usuario como por ejemplo:
    {
    "email":"user3@example.com",
    "password":"contraseña1234"
    }

  - Con el mismo usuario generado hacer el login en el Body (raw JSON):
    POST - https://backendnodejsexpressapiproducts.vercel.app/api/auth/login => Esto devuelve un Token

* Para Agregar un producto:
  - POST => https://backendnodejsexpressapiproducts.vercel.app/api/products

  Es necesario agregar un Body como por ejemplo:
  {
  "name": "Producto de prueba",
  "price": 10000
  }
  Tambien es necesario el Token generado del usuario registrado para la parte de Autenticacion:
  - En Auterization => Elegir Bearer Token y copiar y pegar el Token generado previamente.

* Para Eliminar el producto generado es necesario Autorization:
  Elegir "Bearer Token" y copiar y pegar el Token (generado previamente en el alta del producto).

- DELETE => https://backendnodejsexpressapiproducts.vercel.app/api/products/id => Reemplazar el id por el del producto por ejemplo:  
  https://backendnodejsexpressapiproducts.vercel.app/api/products/4458Av89PBRTP2JrSNJc
