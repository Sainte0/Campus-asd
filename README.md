# Campus ASD

Campus virtual en Next.js para un programa de formación. Los alumnos se inscriben por Eventbrite, se sincronizan solos al campus y acceden al material de su comisión; los administradores gestionan secciones, archivos y solicitudes de alta.

**Demo:** https://campus-asd.vercel.app

## Qué hace

- **Alumnos:** login, vista de su comisión y descarga del material de cada sección.
- **Inscripción con Eventbrite:** webhook y sincronización manual (`/api/sync/eventbrite`, `/api/sync-students`) que crean o actualizan alumnos a partir de los asistentes del evento.
- **Solicitudes de alta:** formulario de registro con aprobación o rechazo desde el panel.
- **Panel de administración:** secciones y contenidos, subida de archivos, exportación de alumnos, blanqueo de contraseña.

## Stack

Next.js 14 (App Router) · TypeScript · NextAuth · MongoDB + Mongoose · Cloudinary · Eventbrite API · Tailwind CSS · Vercel

## Levantar en local

```bash
npm install
cp .env.example .env.local   # completar las variables
npm run init-db              # crea la base y el admin inicial
npm run dev                  # http://localhost:3000
```

### Variables de entorno

| Variable | Para qué |
|---|---|
| `MONGODB_URI` | Conexión a MongoDB |
| `NEXTAUTH_SECRET` | Firma de las sesiones |
| `NEXTAUTH_URL` | URL base de la app |
| `EVENTBRITE_API_KEY` | Token de la API de Eventbrite |
| `EVENTBRITE_EVENT_ID` | Evento del que se toman los inscriptos |
| `EVENTBRITE_ORGANIZATION_ID` | Organización de Eventbrite |
| `ADMIN_EMAIL` | Email del admin que crea `npm run init-db` (solo para ese script) |
| `ADMIN_PASSWORD` | Contraseña de ese admin; sin estas dos el script falla |

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `npm start` | Build y servidor de producción |
| `npm run lint` | ESLint |
| `npm run init-db` | Inicializa la base |
| `npm run create-student -- <email> "<nombre>" <contraseña>` | Crea o actualiza un alumno a mano (también toma `STUDENT_EMAIL`, `STUDENT_NAME`, `STUDENT_PASSWORD`) |

## Estructura

```
app/          páginas (alumno, admin, login) y rutas de API
lib/          conexión a MongoDB, cliente de Eventbrite, lógica de alumnos
models/       modelos de Mongoose (User, Section, StudentRequest, Message)
scripts/      utilidades de base de datos
```
