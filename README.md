# Buscador de países

Explora países y territorios por nombre o región y consulta su población, capital, moneda, idiomas y geografía. Para conocer la aplicación, prueba a buscar **Costa Rica**, abre **Ver país** y cambia entre **General**, **Geografía** y **Economía**.

La interfaz está en español. Por ahora, la búsqueda usa el nombre común que entrega la API, por lo que algunos países se encuentran en inglés.

> [!WARNING]
> **Antes de publicar**, mueve la clave de REST Countries al servidor. El JavaScript generado actualmente contiene la clave configurada. Si ya distribuiste una compilación con una clave real, revócala y genera otra para el servidor. Consulta el [plan de seguridad](#seguridad).

[Inicio local](#inicio-local) · [Arquitectura](#arquitectura) · [Auditoría](#auditoría) · [Seguridad](#seguridad) · [Pruebas](#pruebas-y-criterios-de-aceptación)

## Inicio local

La revisión se hizo con Node.js 24.19.0 y pnpm 11.21.0. El repositorio incluye `pnpm-lock.yaml`. Para reproducir las versiones revisadas, abre una terminal en la raíz del proyecto y ejecuta el siguiente comando.

```bash
pnpm install --frozen-lockfile
```

Obtén una clave de desarrollo en [REST Countries](https://restcountries.com/api-keys). Crea `.env.local` junto a `package.json` y sustituye el marcador por tu clave. Si el archivo ya existe, conserva las demás variables.

```dotenv
VITE_KEY_COUNTRY=tu_clave_de_desarrollo
```

Inicia la aplicación y abre la dirección que indique Vite, normalmente [localhost:5173](http://localhost:5173).

```bash
pnpm dev
```

Reinicia Vite si cambias la variable. Mantén el servidor de desarrollo limitado a tu equipo mientras se actualiza la versión de Vite indicada en la [auditoría de dependencias](#dependencias).

| Comando        | Qué hace                                                             |
| -------------- | -------------------------------------------------------------------- |
| `pnpm dev`     | Inicia la aplicación con recarga automática y el proxy local.        |
| `pnpm lint`    | Revisa el código con ESLint.                                         |
| `pnpm build`   | Comprueba los tipos con TypeScript y genera los archivos de `dist/`. |
| `pnpm preview` | Sirve la última compilación para probarla localmente.                |
| `pnpm audit`   | Consulta los avisos de seguridad conocidos para las dependencias.    |

### Si la lista no carga

- **401**. Comprueba el nombre de la variable, que la clave esté activa y que hayas reiniciado Vite. Evita compartir la cabecera de autorización.
- **403**. Revisa el código de error del proveedor. Si es `general.origin_not_allowed`, consulta los [orígenes permitidos](https://restcountries.com/docs) y confirma que en desarrollo se solicite `/api/countries`. Otros errores 403 pueden deberse al estado de la cuenta.
- **429**. Espera antes de reintentar y revisa el consumo de la cuenta.
- **Formato inesperado**. Comprueba que la respuesta contenga `data.objects` y `data.meta.more`. Un campo obligatorio ausente en un solo registro también puede invalidar la página completa.

## Arquitectura

La aplicación usa React 19, TypeScript 6 y Vite 8. Tailwind CSS 4 y HeroUI dan estilo a la interfaz. Zustand gestiona la carga y el tema, y Zod valida los datos de [REST Countries v5](https://restcountries.com/docs/countries).

| Archivo                                                                                     | Responsabilidad                                                                                          |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [App.tsx](src/App.tsx)                                                                      | Combina búsqueda y región, divide la lista en páginas de 15 y coloca la ficha según el ancho disponible. |
| [ServiceCountry.ts](src/services/ServiceCountry.ts)                                         | Usa `fetch` para obtener hasta 100 registros por petición y continúa mientras `meta.more` sea verdadero. |
| [countrySchema.ts](src/schemas/countrySchema.ts) y [types](src/types/index.ts)              | Definen el contrato de la respuesta y derivan los tipos de TypeScript.                                   |
| [CountryStore.ts](src/stores/CountryStore.ts) y [useAppStore.ts](src/stores/useAppStore.ts) | Coordinan datos, carga, errores, reintentos y tema.                                                      |
| [Componentes](src/components/)                                                              | Presentan el buscador, los filtros, las tarjetas, las fichas y la paginación.                            |
| [index.html](index.html) e [index.css](src/index.css)                                       | Aplican el tema inicial y los colores comunes.                                                           |
| [vite.config.ts](vite.config.ts)                                                            | Configura React, Tailwind, el alias `@` y el proxy de desarrollo.                                        |

La primera carga reúne el catálogo completo. Después, escribir, filtrar y cambiar de página son operaciones locales. Los contadores por región representan el catálogo completo, incluso cuando hay una búsqueda activa.

En móvil, la ficha se abre debajo de la tarjeta. Desde `40rem` aparece debajo de la fila de dos tarjetas y desde `64rem` se muestra en un panel lateral. El filtro se mantiene visible al desplazarse. La primera visita usa la preferencia de color del sistema y las siguientes recuperan la elección guardada en `countries-theme`.

## Auditoría

**20 de diciembre de 2026 · Revisión local de `f4e2064`**

Se revisaron el código fuente, la configuración, los recursos, las dependencias y la compilación. Las pruebas se hicieron en Chrome con distintos tamaños de ventana, datos reales y errores simulados. No se examinó ningún despliegue público, cuenta del proveedor ni configuración externa de alojamiento. Los resultados describen la versión revisada y las recomendaciones siguen pendientes de implementación.

### Prioridades

| Orden                 | Hallazgo                                                                                | Resultado esperado                                                                    |
| --------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1 · Antes de publicar | La clave queda incluida en el JavaScript.                                               | La credencial solo existe en el servidor.                                             |
| 2 · Urgente           | Dos avisos críticos afectan al entorno de herramientas bajo condiciones concretas.      | Actualizar Vite y las dependencias que incorporan `cross-spawn`. Volver a auditar.    |
| 3 · Alta              | Cuatro registros comparten un código vacío.                                             | Cada tarjeta abre únicamente su propia ficha, incluso al cambiar de filtro.           |
| 4 · Media             | La búsqueda en español falla en algunos casos y la población se redondea en exceso.     | Encontrar tanto «España» como «Spain» y leer cifras útiles para territorios pequeños. |
| 5 · Media             | La descarga inicial trae campos innecesarios y carece de un límite de espera explícito. | Reducir el volumen de datos y recuperar el control si falla la red.                   |
| 6 · Mantenimiento     | Faltan pruebas automatizadas y hay código sin uso.                                      | Proteger los flujos principales y simplificar las dependencias.                       |

**Conviene conservar** la comprobación de `response.ok` antes de leer los datos, la validación de la página completa con Zod y la protección contra cargas simultáneas en Zustand. También funcionan bien la ficha adaptable, los estados de carga y error y el reintento sin recargar la página.

## Seguridad

### Clave de REST Countries

En desarrollo, el navegador consulta `/api/countries` y Vite añade la autorización. En una compilación servida desde un dominio público, [ServiceCountry.ts](src/services/ServiceCountry.ts) llama directamente al proveedor y utiliza `import.meta.env.VITE_KEY_COUNTRY`. El [comportamiento de Vite](https://vite.dev/guide/env-and-mode) hace que ese valor llegue al navegador.

Se comprobó que `.env.local` y `dist/` están ignorados por Git y que el valor local de la clave no aparece en los archivos versionados actuales. Sí se encontró en la compilación local. Una segunda compilación con un marcador ficticio reprodujo el resultado. Esta comprobación demuestra la exposición en el archivo generado, sin determinar si alguien obtuvo o utilizó la clave.

**Plan de corrección**

1. Crear una ruta de servidor del mismo origen, por ejemplo `GET /api/countries`, disponible tanto en desarrollo como en producción. Leer allí una variable privada como `REST_COUNTRIES_API_KEY` y añadir la autorización al consultar al proveedor.
2. Hacer que el cliente use siempre esa ruta. Retirar del cliente la lectura de `VITE_KEY_COUNTRY` y la selección del destino según `location.hostname`. Cambiar únicamente el nombre de la variable rompería la integración actual.
3. Aceptar solo la operación necesaria, con destino fijo, `limit` entero entre 1 y 100 y `offset` entero no negativo. Limitar la frecuencia, establecer un tiempo máximo de espera y evitar registrar credenciales.
4. Si una compilación con la clave real salió del entorno de confianza, [revocar la clave expuesta](https://restcountries.com/api-keys), revisar el consumo y configurar el reemplazo únicamente en el servidor. Retirar las compilaciones públicas antiguas.
5. Verificar en el dominio de destino que el navegador solo solicite la ruta propia para obtener el catálogo y que no envíe el token del proveedor. Autorizar un dominio en CORS permite la solicitud, pero la clave sigue siendo visible si la envía el navegador.

**Comprobación reproducible en Bash con un valor ficticio**

```bash
salida=$(mktemp -d)
VITE_KEY_COUNTRY=MARCADOR_LOCAL_SIN_VALOR pnpm build --outDir "$salida"
grep -Fl 'MARCADOR_LOCAL_SIN_VALOR' "$salida"/assets/*.js
```

Hoy aparece el nombre de un archivo JavaScript. Después de la migración, la compilación debe terminar correctamente y la búsqueda debe quedar sin coincidencias. La vista previa sobre `localhost` por sí sola no prueba el comportamiento de un dominio público.

### Dependencias

`pnpm audit --json` informó **50 entradas en 16 paquetes**. Hubo 2 críticas, 17 altas, 26 moderadas y 5 bajas. Se contaron 49 identificadores de aviso diferentes, porque uno se repite en dos ramas de `semver`. La severidad corresponde al aviso del paquete. La exposición de esta aplicación depende del entorno y del código que realmente se ejecute.

| Paquete revisado                                                         | Alcance y acción recomendada                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Vite 8.3.0](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)          | **Crítica** si el servidor de desarrollo está expuesto a la red. Actualizar a una versión compatible corregida, como mínimo 8.3.7 en la rama 8.3. Verificar que desarrollo, compilación y proxy siguen funcionando.                                                                          |
| [cross-spawn 7.0.6](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)   | **Crítica** en determinadas ejecuciones de archivos por lotes en Windows. Llega por herramientas como ESLint y shadcn. La corrección de este aviso empieza en 7.1.0. Buscar 7.1.1 o posterior en la rama 7 para cubrir [otro aviso alto](https://github.com/advisories/GHSA-w3gc-668g-rf8f). |
| [Zod 4.6.5 y 3.25.76](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) | **Alta** en ciertos esquemas que validan colecciones de gran tamaño. La aplicación importa la rama 4. Actualizarla al menos a 4.6.6 y revisar por separado qué dependencias requieren la rama 3. No se reprodujo el agotamiento de memoria en esta aplicación.                               |

Para resolver dependencias transitivas, usa `pnpm why cross-spawn` y `pnpm why zod`. Actualiza primero los paquetes que las incorporan, revisa los cambios en `pnpm-lock.yaml` y vuelve a ejecutar `pnpm audit`, `pnpm lint` y `pnpm build`. Evita forzar cambios de versión mayor sin probar compatibilidad. El informe completo se obtiene con `pnpm audit --json` y puede variar con el tiempo.

<details>
<summary>Desglose de las 50 entradas por paquete</summary>

Las versiones provienen del árbol revisado. La última columna resume la mayor severidad informada para cada paquete.

| Paquete                     | Versión         | Entradas | Severidad máxima |
| --------------------------- | --------------- | -------: | ---------------- |
| `vite`                      | 8.3.0           |        7 | Crítica          |
| `cross-spawn`               | 7.0.6           |        3 | Crítica          |
| `undici`                    | 7.29.1          |        8 | Alta             |
| `@modelcontextprotocol/sdk` | 1.30.1          |        5 | Alta             |
| `follow-redirects`          | 1.16.0          |        3 | Alta             |
| `systeminformation`         | 5.33.13         |        2 | Alta             |
| `zod`                       | 4.6.5 y 3.25.76 |        1 | Alta             |
| `body-parser`               | 2.3.0           |        1 | Alta             |
| `source-map-js`             | 1.2.1           |        1 | Alta             |
| `hono`                      | 4.13.9          |        6 | Moderada         |
| `fast-uri`                  | 3.1.8           |        4 | Moderada         |
| `@hono/node-server`         | 2.1.1           |        3 | Moderada         |
| `minimatch`                 | 10.2.6          |        2 | Moderada         |
| `semver`                    | 7.8.5 y 6.3.1   |        2 | Moderada         |
| `qs`                        | 6.16.0          |        1 | Moderada         |
| `ip-address`                | 10.7.2          |        1 | Moderada         |

</details>

### Datos externos y protección del navegador

- React muestra los textos como contenido normal. No se encontró uso de `dangerouslySetInnerHTML` en la aplicación. El almacenamiento local se usa para la preferencia de tema.
- Las URL de banderas se validan como cadenas. Conviene admitir valores vacíos para el icono alternativo y validar HTTPS y los dominios de imágenes aprobados. En la muestra se observó `flags.restcountries.com`. Añadir una alternativa también cuando la imagen no carga.
- Al configurar el alojamiento, revisar la [política de seguridad de contenido](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP). Probar primero en modo de informe y contemplar el script de tema incluido en `index.html`. Verificar las cabeceras efectivas en el sitio publicado.

## Código y experiencia de uso

### Identidad de los países

[App.tsx](src/App.tsx) utiliza `codes.alpha_2` como clave de React y para recuperar la selección. De 254 registros, cuatro tenían ese código vacío. Al seleccionar **Abkhazia** y sustituir la búsqueda por **Northern Cyprus**, la ficha cambió de país sin otro clic.

La API entregó 254 valores `uuid` distintos y no vacíos. Conviene incorporar ese campo al [esquema](src/schemas/countrySchema.ts), usarlo tanto en `key` como en la selección y reservar `alpha_2` para la presentación. Cuando falte el código, mostrar «Sin información». Incluir en las pruebas dos registros sin código y comprobar que nunca compartan selección.

### Búsqueda, cifras y navegación

| Observación comprobada                                                                                                                                                                | Mejora propuesta                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| «Spain» encontró el país, pero «España» y « Costa Rica » con espacios no dieron resultados.                                                                                           | Admitir `names.translations.spa.common` y `names.common`, aplicar `trim()` y normalizar mayúsculas y acentos. Conservar el nombre común como alternativa.                                                                            |
| [CardCountry.tsx](src/components/CardCountry.tsx) mostró `0.0M` para Anguilla, con 16 010 habitantes. En la muestra hubo 34 poblaciones positivas inferiores a 50 000.                | Usar `Intl.NumberFormat("es")` para cifras pequeñas y mantener un criterio común con [CardInfo.tsx](src/components/CardInfo.tsx).                                                                                                    |
| La ficha denomina «Idioma principal» al primer elemento de la lista.                                                                                                                  | Mostrar «Idiomas» y enumerarlos, salvo que el proveedor indique explícitamente cuál es el principal.                                                                                                                                 |
| En la página 4 de 17, [la paginación](src/components/PaginationWithSummary.tsx) pasó de 1 a 3 sin indicar la omisión. Al avanzar, la primera tarjeta quedó por encima de la pantalla. | Mostrar la página 2 o una elipsis cuando haya un salto. Probar también el extremo final y llevar el inicio de los nuevos resultados bajo el filtro fijo.                                                                             |
| El video de [Header.tsx](src/components/Header.tsx) siguió en bucle con movimiento reducido. El título usa [TextType.tsx](src/components/TextType.tsx).                               | Respetar `prefers-reduced-motion` con imagen y título estáticos. Ofrecer una forma de pausar la animación continua y comprobar el [criterio de movimiento de W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). |

### Rendimiento y recuperación de errores

La carga inicial hizo tres peticiones consecutivas de 100, 100 y 54 registros. Se comparó la respuesta actual con una consulta independiente que usa [`response_fields`](https://restcountries.com/docs/countries). Las cifras miden el tamaño de los cuerpos JSON después de descomprimirlos.

| Medición                          | Registros | Bytes de JSON |
| --------------------------------- | --------: | ------------: |
| Consulta actual                   |       254 |     1 518 215 |
| Consulta con campos seleccionados |       254 |       490 821 |

La reducción observada fue del **67,7 %**. La segunda consulta conservó los 254 identificadores y nombres en español. El ahorro de tiempo y de tráfico comprimido dependerá de la red y del servidor.

<details>
<summary>Campos utilizados en la comparación</summary>

```text
uuid,names.common,names.translations.spa,codes.alpha_2,flag,region,population,capitals,area.kilometers,coordinates,borders,currencies,timezones,languages
```

</details>

Para adoptar esta consulta hay que ajustar a la vez el servicio, el esquema y la ruta del servidor. El proxy actual solo admite `limit` seguido de `offset`. Zod todavía exige campos omitidos en la prueba, como `descriptions`, `parent` y `area.miles`.

El bucle de descarga depende de `meta.more` y carece de un tiempo máximo explícito. Añadir cancelación y un límite de páginas razonable. Si una página llega vacía y anuncia más datos, detener la carga con un mensaje que permita reintentar. Evitar reintentos automáticos de errores de autorización.

### Mantenimiento

- No se encontraron importaciones directas de `axios`, `cn`, `class-variance-authority` ni `@base-ui/react` en la aplicación. Confirmar su uso en herramientas antes de retirarlas. El servicio ya usa `fetch` y la hoja de estilos sí importa recursos de shadcn.
- Revisar [DotField.tsx](src/components/DotField.tsx), `public/flag1.svg` y el WebP de la cabecera. No se encontraron referencias activas. El WebP podría servir de alternativa al video si se optimiza su tamaño.
- El chequeo adicional con `--strict` pasó. Al añadir `--noUncheckedIndexedAccess` aparecieron diagnósticos en `DotField.tsx` y `TextType.tsx`. Revisar los accesos por índice antes de activar esa opción de forma permanente.
- Añadir pruebas automatizadas y una verificación en integración continua. La configuración actual no incluye un script `test` ni una suite de pruebas versionada.

## Pruebas y criterios de aceptación

La compilación terminó correctamente. Vite informó 156,53 kB de JavaScript y 44,95 kB de CSS con gzip. ESLint terminó con cero errores y una advertencia por una directiva de desactivación innecesaria en [DotField.tsx, línea 251](src/components/DotField.tsx#L251).

En Chrome se comprobaron la carga, el filtro de América, la búsqueda de Costa Rica, las pestañas, la persistencia del tema y la recuperación después de simular un 403 y una respuesta incompleta. Se revisó la colocación de la ficha a 390, 768 y 1360 píxeles de ancho.

Antes de dar por terminadas las mejoras, conviene repetir esta lista con datos de prueba controlados.

- [ ] Compilar con el marcador ficticio y confirmar que no llega al navegador.
- [ ] Repetir la auditoría de dependencias y revisar cada aviso crítico o alto pendiente.
- [ ] Seleccionar dos países con código vacío sin que una ficha herede la selección de la otra.
- [ ] Encontrar el mismo país con «España», «Spain» y espacios adicionales.
- [ ] Comprobar una población inferior a 50 000, una bandera ausente y un país sin capital.
- [ ] Recorrer las páginas 1, 4, la penúltima y la última. Cambiar de región y comprobar que se vuelve a la primera página.
- [ ] Abrir y cerrar la ficha en móvil y tableta, incluida una última fila con una sola tarjeta. Comprobar el panel lateral y el filtro fijo en escritorio.
- [ ] Probar navegación con teclado, ambos temas, movimiento reducido, red lenta, error de autorización y reintento.

El primer cambio recomendado es proteger la clave. Después, corregir la identidad de los registros permitirá mejorar la búsqueda y reducir la descarga sobre una base más fiable.
