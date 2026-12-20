# Buscador de países

Buscador de países es una aplicación web en español que permite explorar países y territorios de todo el mundo. Se adapta a móviles, tabletas y computadoras, y ofrece un modo claro y otro oscuro.

## ¿Para qué sirve?

Puedes consultar la capital, la población y la bandera de un país de un vistazo. Si quieres conocerlo mejor, su ficha también muestra la moneda, el idioma, la superficie, las coordenadas, las fronteras y la zona horaria.

## ¿Cómo funciona?

1. **Busca un país.** Escribe su nombre o parte de él. La búsqueda usa los nombres del catálogo, por lo que algunos países aparecen en inglés.
2. **Filtra por región.** Elige una región para acotar los resultados o selecciona **Todos** para quitar el filtro sin borrar tu búsqueda.
3. **Explora la ficha.** Pulsa **Ver país** y recorre las pestañas **General**, **Geografía** y **Economía**. En móvil, la ficha se abre debajo de la tarjeta. En tableta aparece debajo de la fila seleccionada y en escritorio se muestra en un panel lateral.

Al iniciar, la aplicación obtiene los datos de REST Countries y los valida. Después, el navegador gestiona la búsqueda, los filtros y la paginación de 15 resultados por página sin volver a consultar el catálogo.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
| --- | --- |
| React y TypeScript | Construcción de la interfaz y definición de los tipos de datos. |
| Vite | Entorno de desarrollo y compilación de la aplicación. |
| Tailwind CSS y HeroUI | Diseño adaptable, temas de color y controles de paginación. |
| Zustand | Gestión de los países, la carga, los errores y el tema elegido. |
| Zod | Validación de los datos recibidos de la API. |
| REST Countries v5 y Fetch API | Consulta del catálogo de países y territorios. |
| Lucide React y GSAP | Iconos de la interfaz y animación del cursor del título. |
| pnpm y ESLint | Gestión de dependencias y revisión del código. |
