# Averiq — Inteligencia que funciona

Plataforma web institucional (`www.averiqsj.com`), simulador interactivo y API con Inteligencia Artificial real para **Averiq** (desarrollo SaaS a medida, agentes conversacionales de IA y automatización operativa), desplegada en **Vercel + Neon PostgreSQL**.

---

## 🌟 Características Principales

### 1. 🎨 Diseño Visual Anti-Genérico (Tech-Editorial)
- Paleta profunda de grafito y cian eléctrico (`#080C14` / `#00D2FF`).
- Tipografías *Plus Jakarta Sans* y *JetBrains Mono*.
- Bento Grid interactivo, diseño responsive y assets optimizados (logo WebP de ~11 KB).

### 2. ⚡ Integración de Inteligencia Artificial Real (Google Gemini)
- **Google GenAI SDK (`@google/genai`)** con cadena de fallbacks inteligentes (`gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-flash-latest`).
- **System Prompt Técnico Especializado:** respuestas pragmáticas sobre arquitecturas (React, TypeScript, Node.js, PostgreSQL, APIs REST, RAG y WhatsApp Business API).
- Rate limiting distribuido en PostgreSQL (tabla `rate_limits`) compatible con Vercel Serverless y presupuesto diario configurable (`AI_DAILY_LIMIT`).

### 3. 🤖 Averiq Interactive Support Agent (Simulador Principal)
Playground interactivo bilingüe (ES/EN) con 4 pestañas funcionales:
1. **Chatbot de Soporte & Ventas:** conectado en tiempo real a Gemini con medición de latencia (`ms`).
2. **Smart POS Express:** catálogo interactivo, cupón de descuento (`AVERIQ10`), métodos de cobro y ticket digital.
3. **Consultorios Médicos & Obras Sociales:** médicos por especialidad, validación de coberturas y reserva de turnos.
4. **FinOps OCR (Cuentas a Pagar):** presets de comprobantes con desglose Neto + IVA 21% y nivel de confianza OCR.

### 4. 💬 Averiq Assistant Flotante con Captura Autónoma de Leads
- Widget flotante con memoria de sesión (`sessionId`).
- **Captura Autónoma y Deduplicada:** extrae nombre, email, teléfono o empresa (vía Gemini + respaldo regex sanitizado), registra o actualiza el prospecto en Neon (`source: 'chat_assistant'`) evitando duplicados dentro de la misma sesión.
- **Escalación a WhatsApp:** derivación directa al número oficial (`5492643163414`).

### 5. 📧 Notificaciones y Respuesta Automática por Correo (Resend API)
- Integración oficial con **Resend** usando `averiqsj.com` verificado.
- Envío en paralelo de:
  - **Notificación interna** a `NOTIFY_EMAIL` con origen del lead (*Formulario de Contacto* o *Asistente IA*), datos escapados y `replyTo` directo cuando existe email real.
  - **Confirmación automática al lead** (bilingüe ES/EN) avisando que la consulta fue recibida y que el equipo se comunicará dentro de las próximas 24 horas para coordinar una entrevista virtual (se activa automáticamente al usar un dominio propio en `EMAIL_FROM`).

### 6. 🌐 Multilingüe Completo (ES / EN) & Documentos Legales
- Soporte multilingüe completo gestionado con `i18next`, incluyendo respuestas reactivas en el simulador, chat flotante y modales de **Política de Privacidad** y **Términos de Servicio**.

### 7. 🗄️ Base de Datos & Gestión de Leads (Neon PostgreSQL + Prisma)
- Modelo `Lead` con auditoría completa (`source`, `status`, `notes`, `metadata`, `ipAddress`) y tabla `RateLimit` para control de cuota serverless.
- Suite REST de administración (`/api/leads/*`) protegida mediante Bearer token (`LEADS_ADMIN_TOKEN`).

---

## 🛠️ Endpoints de la API Backend

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Estado del servidor y conexión a PostgreSQL |
| `GET` | `/api/stats` | Información operativa y módulos activos |
| `POST` | `/api/contact` | Recepción de formulario de contacto, guardado en DB y envío de correos |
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
Frontend corriendo en: **`http://localhost:5173`**

---

## 📁 Estructura del Repositorio

```text
averiq-web/
├── frontend/                           # React 19 + TypeScript + Vite 8 + Tailwind CSS v4
│   ├── src/
│   │   ├── assets/                     # averiq_logo_extendido.webp
│   │   ├── components/                 # Navbar, Hero, Solutions, InteractiveSimulator, Methodology, ContactSection, Footer, LegalModal, LiveChatWidget, SocialIcons
│   │   ├── config/site.ts              # WhatsApp y redes centralizadas
│   │   ├── i18n/                       # Diccionarios ES / EN
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/logo.svg                 # Favicon vectorial
│   ├── vercel.json                     # Rewrites /api/* hacia el backend en Vercel
│   └── vite.config.ts                  # Proxy local /api -> :5000
├── backend/                            # Node.js + Express + TypeScript + Prisma (Vercel Serverless)
│   ├── src/
│   │   ├── server.ts                   # Express app, Zod, CORS, auth y rutas REST
│   │   ├── ai.ts                       # Google Gemini (Simulador + Asistente + extracción sanitizada)
│   │   ├── db.ts                       # Singleton PrismaClient con PostgreSQL / Neon
│   │   ├── rateLimit.ts                # Store persistente de rate limiting en PostgreSQL
│   │   └── mailer.ts                   # Notificación interna y auto-respuesta vía Resend
│   ├── prisma/
│   │   ├── schema.prisma               # Modelos Lead y RateLimit
│   │   └── migrations/
│   ├── .env.example
│   └── tsconfig.json
└── README.md
```

---

*Averiq — Inteligencia que funciona.*
