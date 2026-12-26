# Documento de Arquitectura y Stack Tecnológico — Averiq Web

**Proyecto:** `averiq-web`  
**Dominio en producción:** `https://www.averiqsj.com`  
**Repositorio:** `develophff-code/averiq-web`  
**Última actualización:** Diciembre 2026

---

## 1. Visión General y Posicionamiento

**Averiq Web** es la plataforma institucional y de captación de clientes de **Averiq**, estructurada en dos unidades de negocio claramente separadas a nivel visual y de rutas:

1. **Actividad Principal (`/` — Home B2B):** **Consultoría en Inteligencia Artificial Privada (On-Premise)** orientada a empresas de San Juan y la región de Cuyo (Minería, Salud, Estudios Jurídicos/Contables/Escribanías y Agroindustria), con enfoque en Análisis de Sistemas, soberanía de datos (Ley 25.326) y metodología en 4 etapas.
2. **División Productos SaaS (`/productos-saas`):** catálogo dedicado de plataformas por suscripción para comercios y profesionales independientes (Chatbots de Atención y Ventas, POS para Pequeños Negocios, Cuentas a Pagar y Proveedores, Consultorios Médicos y Gestión de Barberías), acompañado de un simulador interactivo en tiempo real.

> **Escalabilidad de ecosistema:** `www.averiqsj.com` funciona como sitio institucional liviano y canal de captación comercial. Los productos SaaS productivos se desplegarán de forma aislada bajo subdominios propios de `averiqsj.app` (por ejemplo, `ctasapagar.averiqsj.app`, `consultorios.averiqsj.app`).

---

## 2. Arquitectura del Sistema

```mermaid
flowchart LR
    U["Usuario (Web / Móvil)"] -->|DNS Hostinger| VF["Vercel Frontend\nReact 19 + Vite 8\nwww.averiqsj.com"]
    VF -->|"/api/* (Rewrite)"| VB["Vercel Serverless Backend\nNode.js + Express 4 + Prisma 6"]
    VB -->|Pooler / Direct URL| DB[("Neon PostgreSQL\nleads · rate_limits")]
    VB -->|"@google/genai"| AI["Google Gemini API\n(Simulador + Asistente)"]
    VB -->|"Resend SDK (sa-east-1)"| MAIL["Resend\ncontacto@averiqsj.com"]
    MAIL -->|"Aviso interno"| ADMIN["Equipo Averiq\ncontacto.averiq@gmail.com"]
    MAIL -->|"Confirmación 24h"| LEAD["Correo del Lead"]
```

### Decisiones clave de arquitectura
* **Monorepo liviano (`averiq-monorepo`):** separa `frontend/` y `backend/` con dependencias independientes y compilación aislada.
* **Despliegue Frontend + API Serverless en Vercel:** `frontend/vercel.json` enruta `/api/:path*` al proyecto backend en Vercel (evitando fricciones de CORS en el navegador) y redirige las rutas SPA (`/productos-saas`) a `/index.html`.
* **Portabilidad del Backend:** el backend es una aplicación estándar de Express (`export default app`) con Prisma y PostgreSQL; puede migrarse sin reescritura a contenedores administrados (AWS App Runner, ECS Fargate, Railway) o AWS Amplify si el proyecto creciera hacia procesos de larga duración.

---

## 3. Stack Tecnológico

### 3.1 Frontend (`frontend/`)

| Categoría | Tecnología | Versión | Rol en el proyecto |
| :--- | :--- | :--- | :--- |
| Framework UI | React + React DOM | `^19.2.8` | Construcción de interfaz basada en componentes |
| Lenguaje | TypeScript | `~6.0.2` | Tipado estricto y verificación previa al build (`tsc -b`) |
| Bundler / Dev | Vite + `@vitejs/plugin-react` | `^8.2.2` | Servidor de desarrollo con proxy `/api` y empaquetado de producción |
| Estilos | Tailwind CSS + `@tailwindcss/vite` | `^4.3.3` | Sistema de estilos utility-first y diseño responsive |
| Utilidades CSS | `clsx` + `tailwind-merge` | `^2.1.1` / `^3.6.0` | Composición limpia de clases |
| Enrutamiento | Router SPA propio (`History API`) | — | Navegación entre `/` y `/productos-saas` sin dependencias extra |
| Internacionalización | `i18next` + `react-i18next` + `language-detector` | `^26.4.0` / `^17.0.12` | Soporte bilingüe ES/EN con detección y persistencia en `localStorage` |
| Iconografía y UX | `lucide-react` + `canvas-confetti` | `^1.34.0` / `^1.9.4` | Íconos vectoriales minimalistas y feedback visual al enviar consultas |
| Animaciones UI | `motion` (`motion/react`) | `^15.0.3` | Micro-interacciones, spotlight al cursor, flujo vertical animado y transiciones al scroll |
| Tipografía y Media | Google Fonts + WebP | — | *Plus Jakarta Sans*, *Inter*, *JetBrains Mono* y logo optimizado (11.5 KB) |
| Linting | `oxlint` | `^1.79.0` | Análisis estático ultrarrápido de reglas React/TypeScript |

### 3.2 Backend (`backend/`)

| Categoría | Tecnología | Versión | Rol en el proyecto |
| :--- | :--- | :--- | :--- |
| Runtime y Lenguaje | Node.js + TypeScript + `tsx` | `^5.7.3` / `^4.19.3` | Ejecución del servidor y recarga rápida en desarrollo |
| Framework HTTP | Express | `^4.21.2` | API REST y adaptador para Vercel Serverless |
| ORM | Prisma + `@prisma/client` | `^6.4.1` | Acceso tipado a PostgreSQL y gestión de migraciones |
| Validación | Zod | `^3.24.2` | Validación de payloads de entrada y variables de entorno |
| Seguridad HTTP | `helmet` + `cors` | `^8.0.0` / `^2.8.5` | Cabeceras de seguridad y control de orígenes permitidos |
| Rate Limiting | `express-rate-limit` + store PostgreSQL | `^7.5.0` | Cuotas por IP y cuota diaria global persistidas en Neon |
| Inteligencia Artificial | `@google/genai` (Google Gemini) | `^2.19.0` | Chat técnico en tiempo real y asistente con extracción de leads |
| Correo Transaccional | `resend` | `^6.25.0` | Envío de notificaciones internas y confirmación automática al lead |
| Configuración | `dotenv` | `^16.4.7` | Carga de variables de entorno en local |

### 3.3 Infraestructura y Servicios Cloud

| Servicio | Proveedor | Uso |
| :--- | :--- | :--- |
| Hosting Web y Serverless API | **Vercel** | Despliegue continuo desde GitHub (frontend estático + funciones serverless) |
| Base de Datos | **Neon** | PostgreSQL serverless con connection pooling (`DATABASE_URL`) y conexión directa (`DIRECT_URL`) |
| Dominio y DNS | **Hostinger** | Gestión de `averiqsj.com` (`A`/`CNAME` a Vercel, `SPF`/`DKIM` a Resend, `MX` a Google) |
| Correos | **Resend** | Dominio verificado `averiqsj.com` en región `sa-east-1` (São Paulo) |
| IA Generativa | **Google Gemini** | Cadena de modelos `gemini-3.6-flash` → `gemini-3.5-flash` → `gemini-flash-latest` |
| Control de Versiones | **GitHub** | Repositorio central con flujo `develop` → `main` |

---

## 4. Modelo de Datos (PostgreSQL + Prisma)

Definido en `backend/prisma/schema.prisma`:

### Tabla `leads`
Almacena prospectos provenientes tanto de formularios web (`source: 'web_form'`) como del asistente IA (`source: 'chat_assistant'`).

* **Campos principales:** `id` (UUID), `fullName`, `email`, `phone`, `company`, `serviceInterest` (`ServiceInterest`), `message`, `locale`, `status` (`LeadStatus`), `source`, `notes`, `metadata` (JSONB), `ipAddress`, `createdAt`, `updatedAt`.
* **Uso de `metadata`:**
  * En consultas B2B de la Home: almacena `role` (Cargo), `industry` (Rubro) y `originPage`.
  * En capturas del chat flotante: almacena `sessionId` (usado para deduplicación por sesión) y `chatSnippet`.
* **Enums:**
  * `ServiceInterest`: `CHATBOT_SUPPORT`, `CHATBOT_SALES`, `POS`, `ACCOUNTS_PAYABLE`, `CLINICS`, `CONSULTING`, `SAAS_CUSTOM`, `OTHER`.
  * `LeadStatus`: `NUEVO`, `CONTACTADO`, `EN_EVALUACION`, `CONVERTIDO`, `DESCARTADO`.
* **Índices:** `email`, `status`, `createdAt`.

### Tabla `rate_limits`
Permite que el control de abuso funcione correctamente en entornos serverless sin memoria compartida.

* **Campos:** `key` (PK con hash SHA-256 + prefijo), `hits`, `resetAt` (`TIMESTAMPTZ(3)` indexado).

---

## 5. Flujos Críticos y Seguridad

1. **Formulario de Contacto (`POST /api/contact`):**
   * Valida payload con Zod y aplica rate limit por IP (20 solicitudes / 15 min).
   * Persiste el registro en Neon y dispara en paralelo (`Promise.allSettled`) dos correos vía Resend antes de cerrar la función serverless:
     1. **Notificación interna** a `NOTIFY_EMAIL` (incluyendo origen, Cargo, Rubro y datos escapados contra inyección HTML).
     2. **Respuesta automática al lead** (bilingüe ES/EN), confirmando contacto en menos de 24 horas para coordinar entrevista virtual; se saltea automáticamente si `EMAIL_FROM` usa `resend.dev` o si `ENABLE_LEAD_AUTOREPLY=false`.
2. **Asistente IA con Captura Autónoma (`POST /api/ai/assistant`):**
   * Aplica límite por IP (20 / 15 min) y presupuesto diario global (`AI_DAILY_LIMIT`, por defecto 300 / 24 h).
   * Extrae datos de contacto combinando bloque estructurado de Gemini + respaldo regex sanitizado (descarta `"null"`, CUITs, fechas, montos y números de comprobante; reconoce teléfonos argentinos e internacionales).
   * Deduplica por `sessionId` consultando `metadata`: si el visitante ya dejó datos en esa sesión, actualiza el mismo registro sin duplicar leads ni reenviar correos innecesarios.
3. **Administración de Leads (`/api/leads/*`):**
   * Protegida con `LEADS_ADMIN_TOKEN` (Bearer token verificado con `crypto.timingSafeEqual`). Si la variable no está configurada, devuelve `503` (deshabilitado por defecto).
4. **Prisma en Serverless y Desarrollo:**
   * `postinstall` y `build` ejecutan `prisma generate` para asegurar cliente actualizado en deploys de Vercel.
   * `backend/src/db.ts` implementa patrón singleton sobre `globalThis` para evitar fuga de conexiones durante `tsx watch`.

---

## 6. Variables de Entorno (`backend`)

| Variable | Obligatoria | Descripción |
| :--- | :---: | :--- |
| `DATABASE_URL` | Sí | URL de conexión PostgreSQL con pooler (Neon) |
| `DIRECT_URL` | Sí | URL directa PostgreSQL para migraciones Prisma |
| `CLIENT_URL` | Sí | Origen principal permitido por CORS (ej. `https://www.averiqsj.com`) |
| `GEMINI_API_KEY` | Sí | Clave de API de Google Gemini |
| `RESEND_API_KEY` | Sí | Clave de API de Resend |
| `EMAIL_FROM` | Sí | Remitente verificado (ej. `Averiq <contacto@averiqsj.com>`) |
| `NOTIFY_EMAIL` | Sí | Casilla receptora de leads (`contacto.averiq@gmail.com`) |
| `ENABLE_LEAD_AUTOREPLY` | No | `true` por defecto; `false` desactiva la auto-respuesta al lead |
| `WHATSAPP_NUMBER` | No | Número oficial para enlaces (`5492643163414`) |
| `LEADS_ADMIN_TOKEN` | No | Token Bearer para habilitar `/api/leads/*` |
| `AI_DAILY_LIMIT` | No | Límite diario compartido de consultas IA (por defecto `300`) |
| `PORT` / `NODE_ENV` | No | Puerto local (`5000`) y entorno de ejecución |

---

## 7. Operación, Build y Despliegue

* **Desarrollo local:**
  * Backend: `npm run dev:backend` (`http://localhost:5000`)
  * Frontend: `npm run dev:frontend` (`http://localhost:5173`, con proxy automático de `/api/*` a `:5000`)
* **Verificación previa a deploy:**
  * Backend: `npm run build:backend` (`prisma generate && tsc`)
  * Frontend: `npm run build:frontend` (`tsc -b && vite build`) y `npm --prefix frontend run lint` (`oxlint`)
* **Publicación:** commits y push manuales a `develop`, integración mediante merge a `main`, lo que dispara el despliegue automático en Vercel.
