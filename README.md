# SegurosApp - Frontend

Aplicación web para la gestión integral de seguros, desarrollada como proyecto final de la materia Plataformas de Desarrollo.

## Tecnologías utilizadas

- React
- Vite
- React Router DOM
- Bootstrap
- React Bootstrap
- Lucide React
- JavaScript
- CSS
- Fetch API

## Funcionalidades

- Inicio de sesión.
- Recuperación de sesión mediante JWT.
- Cambio obligatorio de contraseña temporal.
- Navegación según el rol del usuario.
- Gestión de usuarios.
- Gestión de asegurados.
- Emisión y anulación de pólizas.
- Consulta de coberturas.
- Dashboard con indicadores de gestión.
- Diseño adaptable a diferentes tamaños de pantalla.

## Instalación

1. Clonar el repositorio.
2. Seleccionar la rama `final`.
3. Ejecutar `npm install`.
4. Crear un archivo `.env` utilizando `.env.example` como referencia.
5. Verificar que el backend de SegurosApp se encuentre en ejecución.
6. Ejecutar `npm run dev`.
7. Acceder a la dirección indicada por Vite.

## Configuración

La variable VITE_API_URL permite establecer la dirección de la API REST.

Valor para desarrollo local:

`VITE_API_URL=http://localhost:3000/api`

## Roles de usuario

### Administrador

- Gestión de usuarios.
- Gestión de asegurados.
- Emisión y anulación de pólizas.
- Consulta general de pólizas.
- Dashboard con indicadores generales.

### Productor

- Gestión de asegurados.
- Emisión de pólizas.
- Consulta y anulación de pólizas propias.
- Dashboard con indicadores de su producción.

## Arquitectura

La aplicación utiliza componentes reutilizables, páginas, contextos de autenticación, rutas protegidas y servicios para centralizar la comunicación con la API REST.

La información de negocio se obtiene desde el backend y se almacena en MySQL.

## Compilación

Para generar la versión de producción:

`npm run build`

## Backend

https://github.com/joacortes/final-plataformas-desarrollo-back-acn4av

## Proyecto académico

Materia: Plataformas de Desarrollo

Institución: Escuela Da Vinci

Año: 2026