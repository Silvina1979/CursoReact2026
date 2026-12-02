# Talento Tech - React

Aplicación de catálogo y carrito desarrollada con React, Vite y Firebase
(Authentication y Cloud Firestore).

## Requisitos

- Node.js LTS y npm.
- Un proyecto de Firebase con Authentication y Cloud Firestore habilitados.

## Instalación y ejecución local

Desde esta carpeta:

```powershell
npm ci
Copy-Item .env.example .env
```

Completar `.env` con la configuración del proyecto Firebase (Firebase Console
> Configuración del proyecto > Tus apps > SDK de configuración) y ejecutar:

```powershell
npm run dev
```

La aplicación también dispone de estos comandos:

```powershell
npm run lint
npm run build
npm run preview
```

## Configuración de Firebase

En `.env` se requieren estas variables:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Habilitar el proveedor **Correo electrónico/contraseña** en Firebase
Authentication y crear la base de datos de Cloud Firestore. La aplicación usa
estas colecciones:

- `Productos`: documentos con `nombre`, `precio`, `stock`, `imagen`,
  `detalles` y `oferta`.
- `cupones`: ID del documento igual al código en mayúsculas; campos
  `descuento` (porcentaje) y `activo` (booleano).
- `equipo`: documentos con datos como `nombre`, `rol`, `fotoURL`,
  `linkedinURL` y `email`.
- `usuarios`: documento con ID igual al UID de Authentication y campo
  `rol`. Para habilitar la administración, crear o editar este documento desde
  Firebase Console y asignarle `rol: "admin"`. Las cuentas registradas desde la
  app no obtienen privilegios de administración automáticamente.

Las variables `VITE_*` se incorporan al cliente; no guardar contraseñas ni
credenciales privadas en ellas. `.env` está excluido de Git. La autorización del
cliente no reemplaza las reglas de seguridad de Firestore: antes de publicar,
configurar y probar reglas que permitan las lecturas públicas necesarias y
restrinjan las escrituras administrativas a usuarios autorizados.

## Funcionalidades

- Inicio: productos filtrados por `oferta: true`; catálogo: todos los productos.
- Gestión protegida de productos: crear, leer, editar y eliminar.
- Gestión protegida de cupones: crear, leer, editar y eliminar.
- Sección Nosotros con lectura del equipo desde Firestore.
- Registro e inicio de sesión con Firebase Authentication y perfil/rutas
  protegidas.
- Carrito global con Context API, control de stock, eliminación individual y
  vaciado completo.
- Diseño adaptable con Flexbox y reglas para distintos anchos de pantalla.

## Antes de publicar

Ejecutar `npm run lint` y `npm run build`, configurar las variables de entorno
en el proveedor de hosting y configurar las reglas de Firestore para ese
proyecto. Revisar también el inicio de sesión, los permisos de administración y
las vistas en los navegadores/dispositivos de destino; esas comprobaciones
requieren acceso al proyecto Firebase y no se realizan automáticamente con el
build local.
