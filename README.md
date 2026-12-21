# Calendar Lottery

Calendario de predicciones para que familia y amigos adivinen la fecha de
nacimiento de un bebé. Cada invitado inicia sesión con Google, elige un único
día y su avatar aparece sobre esa fecha en un calendario compartido. Cuando
llega el día, el administrador carga la fecha real y la portada pasa a mostrar a
quienes acertaron.

## Funcionalidades

- **Calendario compartido** con las predicciones de cada día, agrupadas por mes.
- **Inicio de sesión con Google** (Auth.js): una predicción por cuenta.
- **Panel de administración** en `/admin`, restringido a 1-3 emails:
  - rango de fechas habilitado del calendario,
  - edición y eliminación de predicciones,
  - imágenes de la portada (subida de archivo o URL),
  - fecha de nacimiento, ilustración y activación de la pantalla final con los
    ganadores.
- **Textos centralizados** en un solo diccionario para reutilizar la plantilla.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions) y React 19
- [Auth.js](https://authjs.dev) con proveedor de Google
- SQLite con [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)
- Tailwind CSS 4 y componentes de [shadcn/ui](https://ui.shadcn.com)
- Validación con [Zod](https://zod.dev)

## Puesta en marcha

Requisitos: Node.js 22 o superior (recomendado 24, ver `.nvmrc`) y [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env
pnpm dev
```

La app queda disponible en `http://localhost:3000`.

> Si al iniciar aparece un error `NODE_MODULE_VERSION` de `better-sqlite3`,
> el módulo nativo se compiló con otra versión de Node. Recompilalo con
> `pnpm rebuild better-sqlite3`.

### Variables de entorno

| Variable                | Requerida | Descripción                                                                 |
| ----------------------- | --------- | --------------------------------------------------------------------------- |
| `AUTH_SECRET`           | Sí        | Clave privada de Auth.js. Generala con `npx auth secret`.                   |
| `AUTH_GOOGLE_ID`        | Sí        | Client ID del cliente OAuth de Google.                                      |
| `AUTH_GOOGLE_SECRET`    | Sí        | Client Secret del cliente OAuth de Google.                                  |
| `CALENDAR_ADMIN_EMAILS` | Sí        | Entre 1 y 3 emails de Google separados por comas con acceso a `/admin`.     |
| `AUTH_URL`              | No        | URL pública de la app. Necesaria al desplegar fuera de Vercel.              |
| `AUTH_TRUST_HOST`       | No        | `true` si la app corre detrás de un proxy.                                  |
| `DB_NAME`               | No        | Nombre del archivo SQLite dentro de `data/`. Por defecto `calendar.sqlite`. |
| `SITE_AUTHOR_NAME`      | No        | Nombre que aparece en el pie de página. Si queda vacío, no hay pie.         |
| `SITE_AUTHOR_URL`       | No        | Link del nombre en el pie de página.                                        |

### Google OAuth

En [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
creá un cliente OAuth de tipo **Aplicación web** y registrá estas URI de
redirección autorizadas:

- Desarrollo: `http://localhost:3000/api/auth/callback/google`
- Producción: `https://TU-DOMINIO/api/auth/callback/google`

No hace falta una API key de Google: alcanza con el Client ID y el Client Secret.

## Personalización

### Textos

Todos los textos visibles, la metadata y los mensajes de validación están en
[`i18n/es.ts`](./i18n/es.ts). El nombre del protagonista se define una sola vez
en la constante `EVENT_NAME` al principio del archivo.

### Imágenes

Todas las imágenes se cargan desde `/admin`, subiendo un archivo JPG, PNG o WebP
de hasta 2 MB (se guarda en la base de datos) o pegando una URL. No hace falta
agregar archivos a `public/`.

| Posición | Dónde se muestra                         |
| -------- | ---------------------------------------- |
| 1        | Portada: burbuja principal               |
| 2        | Portada: burbuja superior izquierda      |
| 3        | Portada: burbuja inferior derecha        |
| 4        | Portada: polaroid izquierda              |
| 5        | Portada: polaroid central                |
| 6        | Portada: polaroid derecha                |
| 7        | Pantalla final: ilustración del anuncio  |

Las posiciones sin imagen no se muestran: si no cargás ninguna burbuja, el
encabezado ocupa todo el ancho, y si no cargás la ilustración, la pantalla
final se muestra solo con el texto.

## Datos

Las predicciones, la configuración del calendario y las imágenes subidas se
guardan en `data/calendar.sqlite`. La base y sus tablas se crean (y, si hace
falta, se migran) automáticamente al iniciar. La carpeta `data/` está excluida de git.

## Despliegue

Como la app guarda los datos en un archivo SQLite local, necesita un servidor
con **disco persistente** (un VPS, Railway, Fly.io con volumen, etc.). En
plataformas serverless como Vercel el sistema de archivos es efímero y los
datos se perderían entre despliegues.

```bash
pnpm build
pnpm start
```

## Estructura

```
app/           Rutas (portada, /apostar, /admin), API y Server Actions
components/    Componentes de la app y componentes de UI (shadcn)
i18n/          Diccionario de textos
lib/           Acceso a datos, autenticación de admins y utilidades de fechas
public/        Archivos estáticos
```

## Scripts

| Comando      | Descripción                     |
| ------------ | ------------------------------- |
| `pnpm dev`   | Servidor de desarrollo          |
| `pnpm build` | Build de producción             |
| `pnpm start` | Servidor de producción          |
| `pnpm lint`  | Revisión de código con ESLint   |
