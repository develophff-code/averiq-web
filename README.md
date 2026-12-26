# Averiq — Consultoría en IA Privada (On-Premise) & División SaaS

Sitio web institucional (`www.averiqsj.com`) y API de **Averiq**, desplegados en **Vercel + Neon PostgreSQL**.

La plataforma separa claramente las dos unidades de negocio:
1. **Home (`/`) — Actividad Principal:** **Consultoría en Inteligencia Artificial Privada (On-Premise)** orientada a empresas en San Juan y Cuyo (Minería, Salud, Estudios Jurídicos/Contables/Escribanías y Agroindustria), con enfoque en Análisis de Sistemas, soberanía total de datos y metodología en 4 etapas.
2. **División Productos SaaS (`/productos-saas`):** catálogo dedicado de plataformas por suscripción para comercios y profesionales independientes (Chatbots de Atención y Ventas, POS para Pequeños Negocios, Cuentas a Pagar y Proveedores, Consultorios: Turnos y Obras Sociales, y Gestión de Barberías) junto al simulador interactivo.

---

## 🌟 Características Principales

### 1. 🏢 Home Corporativa B2B (`/`) — IA Privada On-Premise
- **Estética ejecutiva premium (Magic UI / Ibelick UI + `motion`):** fondo azul marino profundo (`#060B14`) con grilla arquitectónica con máscara radial (`GridBackground`), tarjetas Bento/Glass (`backdrop-blur-xl`, `border-white/10`) con spotlight interactivo al cursor (`SpotlightCard`), botones shimmer y transiciones suaves con `motion`.
- **Header glassmorphism** sticky con enlace destacado a `/productos-saas` y CTA de diagnóstico.
- **Hero On-Premise** con tarjeta interactiva de arquitectura local: flujo vertical animado de datos en circuito cerrado (cian `#06B6D4` → esmeralda `#10B981`), indicador pulsante `Tráfico saliente: 0 KB (Air-gapped)`, cumplimiento Ley 25.326 y cero licencias por usuario.
- **El Problema (`#problema`):** Shadow AI, costos impredecibles en dólares y tecnología sin foco de negocio.
- **Metodología en 4 Etapas (`#metodologia`):** destacando la **Etapa 01 — Diagnóstico y Hoja de Ruta (1 a 2 semanas)** con badge *"Bonificable al avanzar al Piloto"*.
- **Sectores y Casos de Uso (`#sectores`):** Minería y Proveedores Mineros, Salud, Estudios Jurídicos/Contables/Escribanías y Agroindustria.
- **Enfoque Averiq:** *"Análisis de Sistemas primero. Tecnología después."*
- **Bloque secundario de División Productos SaaS:** acceso compacto hacia `/productos-saas`.
- **Formulario ejecutivo (`#contacto`):** captura **Nombre, Empresa, Cargo, Rubro, Email, Teléfono/WhatsApp y Consulta** (enviando `Cargo` y `Rubro` en `metadata` y en los correos de Resend).

### 2. 🧩 Página Dedicada `/productos-saas` + Simulador Interactivo
- **Catálogo SaaS completo:** Chatbot de Atención 24/7, Chatbot de Ventas y Calificación, POS para Pequeños Negocios, Cuentas a Pagar & Proveedores, Consultorios Médicos & Obras Sociales y **Barberías: Turnos y Administración de Peluqueros**.
- **Playground interactivo bilingüe (ES/EN)** con 4 pestañas funcionales:
  1. **Chatbot de Soporte & Ventas:** conectado en tiempo real a Gemini con medición de latencia (`ms`).
  2. **Smart POS Express:** catálogo interactivo, cupón de descuento (`AVERIQ10`), métodos de cobro y ticket digital.
  3. **Consultorios Médicos & Obras Sociales:** médicos por especialidad, validación de coberturas y reserva de turnos.
  4. **FinOps OCR (Cuentas a Pagar):** presets de comprobantes con desglose Neto + IVA 21% y nivel de confianza OCR.
- **Enrutamiento SPA en Vercel:** `frontend/vercel.json` conserva `/api/*` hacia el backend y redirige rutas frontend (como `/productos-saas`) a `/index.html`.

### 3. 💬 Averiq Assistant Flotante con Captura Autónoma de Leads
- Widget flotante con memoria de sesión (`sessionId`) alineado con ambas unidades de negocio.
- **Captura Autónoma y Deduplicada:** extrae nombre, email, teléfono o empresa (vía Gemini + respaldo regex sanitizado) y registra o actualiza el prospecto en Neon (`source: 'chat_assistant'`) evitando duplicados dentro de la misma sesión.
- **Escalación a WhatsApp:** derivación directa al número oficial (`5492643163414`).

### 4. 📧 Notificaciones y Respuesta Automática por Correo (Resend API)
- Integración oficial con **Resend** usando `averiqsj.com` verificado.
- Envío en paralelo de:
  - **Notificación interna** a `NOTIFY_EMAIL` con origen del lead, **Cargo**, **Rubro**, datos escapados en HTML y `replyTo` directo cuando existe email real.
  - **Confirmación automática al lead** (bilingüe ES/EN) confirmando la recepción y respuesta en 24 horas para coordinar entrevista virtual (se activa automáticamente cuando `EMAIL_FROM` usa dominio propio verificado).

### 5. 🌐 Multilingüe (ES / EN) & Documentos Legales
- Soporte multilingüe completo gestionado con `i18next` y modales de **Política de Privacidad** y **Términos de Servicio** en el footer.

### 6. 🗄️ Base de Datos & Rate Limiting Serverless (Neon PostgreSQL + Prisma)
- Modelo `Lead` (`source`, `status`, `notes`, `metadata`, `ipAddress`) y tabla `RateLimit` para control de cuota persistente en Vercel Serverless.
- Suite REST `/api/leads/*` protegida mediante Bearer token (`LEADS_ADMIN_TOKEN`).

---

## 🛠️ Endpoints de la API Backend

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Estado del servidor y conexión a PostgreSQL |
| `GET` | `/api/stats` | Información operativa y módulos activos |
| `POST` | `/api/contact` | Recepción de formularios (IA Privada y SaaS), guardado en DB y envío de correos |
| `POST` | `/api/ai/simulate-chat` | Consulta de IA para el Simulador Interactivo |
| `POST` | `/api/ai/assistant` | Consulta de IA para el Asistente Flotante + captura deduplicada de leads |
| `GET` | `/api/leads/stats` | Métricas y analíticas de prospectos (requiere `LEADS_ADMIN_TOKEN`) |
| `GET` | `/api/leads` | Listado paginado y filtrado de prospectos (requiere `LEADS_ADMIN_TOKEN`) |
| `GET` | `/api/leads/:id` | Detalle de un prospecto específico (requiere `LEADS_ADMIN_TOKEN`) |
| `PATCH` | `/api/leads/:id` | Actualización de estado (`NUEVO`, `CONTACTADO`, `EN_EVALUACION`, `CONVERTIDO`, `DESCARTADO`) y notas |
| `DELETE` | `/api/leads/:id` | Eliminación de un prospecto |

---

## ⚙️ Variables de Entorno (`backend/.env` / Vercel)

Ver referencia completa en [backend/.env.example](backend/.env.example):

```env
# Servidor
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Base de Datos PostgreSQL (Neon)
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# Envíos de Correo Transaccional (Resend)
RESEND_API_KEY="re_..."
EMAIL_FROM="Averiq <contacto@averiqsj.com>"
NOTIFY_EMAIL="contacto.averiq@gmail.com"
ENABLE_LEAD_AUTOREPLY=true

# Inteligencia Artificial (Google Gemini)
GEMINI_API_KEY="AIza..."
AI_DAILY_LIMIT=300

# Canales de Contacto y Administración
WHATSAPP_NUMBER="5492643163414"
LEADS_ADMIN_TOKEN=""
```

---

## 🚀 Cómo Iniciar el Proyecto en Desarrollo

### 1. Iniciar el Backend
```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```
API corriendo en: **`http://localhost:5000`**

### 2. Iniciar el Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend corriendo en: **`http://localhost:5173`** (`/` y `/productos-saas`)

---

## 📁 Estructura del Repositorio

```text
averiq-web/
├── docs/
│   └── ARQUITECTURA_Y_STACK.md         # Documento técnico de arquitectura y stack
├── frontend/                           # React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + motion
│   ├── src/
│   │   ├── assets/                     # averiq_logo_extendido.webp
│   │   ├── components/
│   │   │   ├── ui/                     # GridBackground, SpotlightCard, MotionReveal
│   │   │   └── ...                     # Navbar, Hero, ProblemSection, Methodology, SectorsSection, AuthoritySection, SaasDivisionBanner, Solutions, InteractiveSimulator, ContactSection, Footer, LegalModal, LiveChatWidget, SocialIcons
│   │   ├── config/site.ts              # WhatsApp y redes centralizadas
│   │   ├── i18n/                       # Diccionarios ES / EN
│   │   ├── pages/SaasProductsPage.tsx  # Página dedicada /productos-saas
│   │   ├── router.tsx                  # RouterProvider y AppLink (History API)
│   │   ├── routerContext.ts            # Contexto y hook useRouter
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/logo.svg                 # Favicon vectorial
│   ├── vercel.json                     # Rewrites /api/* -> backend y SPA fallback -> /index.html
│   └── vite.config.ts                  # Proxy local /api -> :5000
├── backend/                            # Node.js + Express + TypeScript + Prisma (Vercel Serverless)
│   ├── src/
│   │   ├── server.ts                   # Express app, Zod, CORS, auth y rutas REST
│   │   ├── ai.ts                       # Google Gemini (Simulador + Asistente + extracción sanitizada)
│   │   ├── db.ts                       # Singleton PrismaClient con PostgreSQL / Neon
│   │   ├── rateLimit.ts                # Store persistente de rate limiting en PostgreSQL
│   │   └── mailer.ts                   # Notificación interna (con Cargo/Rubro) y auto-respuesta vía Resend
│   ├── prisma/
│   │   ├── schema.prisma               # Modelos Lead y RateLimit
│   │   └── migrations/
│   ├── .env.example
│   └── tsconfig.json
└── README.md
```

---

*Averiq — Consultoría en IA Privada (On-Premise) & División SaaS.*
