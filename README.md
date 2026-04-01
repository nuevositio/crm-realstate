# CRM Inmobiliario

Plataforma SaaS de gestión inmobiliaria construida con Next.js App Router. Incluye portal público de búsqueda de propiedades y un dashboard privado con CRM de leads.

## Stack

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router) |
| Base de datos | PostgreSQL (Supabase) |
| ORM | Prisma 6 |
| Auth + Storage | Supabase SSR |
| Estilos | Tailwind CSS v4 |
| Formularios | React Hook Form + Zod |

## Requisitos previos

- Node.js 20+
- Una cuenta en [Supabase](https://supabase.com) (plan gratuito es suficiente)
- `pnpm` (recomendado) o `npm`

## Instalación local

```bash
# 1. Clonar
git clone <repo-url>
cd crm-real-state

# 2. Instalar dependencias
pnpm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# → Editar .env.local con tus credenciales de Supabase

# 4. Aplicar migraciones de base de datos
pnpm prisma migrate deploy

# 5. (Opcional) Seed de datos de prueba
pnpm prisma db seed

# 6. Iniciar servidor de desarrollo
pnpm dev
```

La app quedará disponible en [http://localhost:3000](http://localhost:3000).

## Configuración de Supabase

### Variables de entorno

Consulta `.env.example` para ver la lista completa con descripción de cada variable.

Valores que debes copiar desde tu proyecto en [supabase.com/dashboard](https://supabase.com/dashboard):

| Variable | Dónde encontrarla |
|----------|------------------|
| `DATABASE_URL` | Project Settings → Database → Connection string → URI (Direct) |
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings → API → anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → service_role key |

### Bucket de Storage

1. En el dashboard de Supabase: **Storage → New bucket**
2. Nombre: `property-images`
3. Marcar como **público** (para servir imágenes sin autenticación)
4. Agregar política de acceso de escritura solo para usuarios autenticados con rol `ADMIN` o `AGENT`

## Primer usuario administrador

Después de ejecutar las migraciones, registra un usuario desde la UI (`/dashboard`) y luego actualiza su rol en la base de datos:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'tu@email.com';
```

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Servidor de desarrollo con hot-reload |
| `pnpm build` | Build de producción |
| `pnpm start` | Servir el build de producción |
| `pnpm lint` | ESLint |
| `pnpm prisma studio` | GUI para explorar la base de datos |
| `pnpm prisma migrate dev` | Crear y aplicar una nueva migración |

## Estructura del proyecto

```
src/
├── app/
│   ├── (public)/          # Portal público (propiedades, contacto)
│   └── dashboard/         # Panel privado (properties, leads)
├── components/
│   ├── ui/                # Componentes de diseño reutilizables
│   ├── dashboard/         # Componentes del panel de control
│   └── public/            # Componentes del portal público
├── lib/
│   ├── db/                # Cliente Prisma
│   └── supabase/          # Clientes Supabase (server/client/admin)
├── services/              # Capa de acceso a datos
├── types/                 # Tipos TypeScript compartidos
└── generated/             # Tipos Prisma generados (no editar)
prisma/
├── schema.prisma
└── migrations/
```

## Deploy en Vercel

1. Importar el repositorio en [vercel.com](https://vercel.com)
2. Agregar todas las variables de entorno del `.env.example` en **Project Settings → Environment Variables**
3. Asegurarse de que `NEXT_PUBLIC_APP_URL` apunte al dominio de producción
4. Vercel ejecutará `pnpm build` automáticamente en cada push a `main`

### Checklist previo al deploy

- [ ] `npx tsc --noEmit` pasa sin errores
- [ ] `pnpm build` local termina sin errores
- [ ] Bucket de Storage creado y con políticas correctas
- [ ] Migración aplicada en la base de datos de producción (`prisma migrate deploy`)
- [ ] Al menos un usuario ADMIN creado
- [ ] Variables de entorno configuradas en Vercel
- [ ] Dominio personalizado configurado (opcional)

## Seguridad

- Las rutas del dashboard están protegidas por `middleware.ts` + `requireAuthUser()` (doble verificación: Supabase session + registro en BD)
- El `SUPABASE_SERVICE_ROLE_KEY` **nunca** se expone al cliente (solo se usa en Server Actions/Route Handlers)
- Las imágenes se suben usando el cliente de servicio en el servidor
- Todos los inputs de formularios se validan con Zod en el servidor antes de persistir

## Licencia

Uso privado. No distribuir.
