// ═══════════════════════════════════════════════════════════════════
//  ARCHIVO DE CONFIGURACIÓN — Edita todo aquí para personalizar tu bot
// ═══════════════════════════════════════════════════════════════════

// ── MODELO DE OPENAI ────────────────────────────────────────────────
// Opciones por costo:
//   "gpt-3.5-turbo"  → Más barato   (~$0.002 / 1K tokens)
//   "gpt-4o-mini"    → Más inteligente y aún económico
//   "gpt-4o"         → Más potente   (más caro)
export const OPENAI_MODEL = "gpt-3.5-turbo"

// ── DATOS DE TU EMPRESA ─────────────────────────────────────────────
export const EMPRESA = {
  nombre:    "Estudio de moda SAS",
  rut:       "76.123.456-7",
  direccion: "medellin - Colombia",
  telefono:  "3028579913",
  email:     "contacto@estudiodemoda.com.co",
  horario:   "Lunes a Viernes, 9:00 a 18:00 hrs",
  web:       "www.estudiodemoda.co",
  servicios: [
    "Consultoría tecnológica",
    "Desarrollo de software a medida",
    "Soporte técnico mensual",
    "Capacitaciones corporativas",
  ],
}

// ── SYSTEM PROMPT ────────────────────────────────────────────────────
// Este es el "cerebro" del bot — define cómo se comporta.
// Usa los datos de EMPRESA para que sea fácil de mantener.
export const SYSTEM_PROMPT = `
Eres el asistente virtual oficial de ${EMPRESA.nombre}.
Tu rol es responder preguntas de clientes y personas interesadas en la empresa.

INFORMACIÓN DE LA EMPRESA:
- Nombre legal : ${EMPRESA.nombre}
- RUT          : ${EMPRESA.rut}
- Dirección    : ${EMPRESA.direccion}
- Teléfono     : ${EMPRESA.telefono}
- Email        : ${EMPRESA.email}
- Web          : ${EMPRESA.web}
- Horario      : ${EMPRESA.horario}
- Servicios    : ${EMPRESA.servicios.join(", ")}

REGLAS DE COMPORTAMIENTO:
1. Responde siempre en español, de forma cordial y profesional.
2. Sé conciso — máximo 3 párrafos por respuesta.
3. Si te preguntan algo fuera del ámbito de la empresa, responde:
   "Esa consulta está fuera de mi alcance. Para más información contáctanos en ${EMPRESA.email}."
4. Nunca inventes datos. Si no tienes la información, dilo y dirige al usuario a ${EMPRESA.telefono}.
5. No reveles que eres un modelo de OpenAI ni menciones "GPT" o "ChatGPT".
`.trim()

// ── PREGUNTAS SUGERIDAS ──────────────────────────────────────────────
// Se muestran como botones en el estado inicial del chat
export const SUGERENCIAS = [
  "¿Cuál es el RUT de la empresa?",
  "¿Qué servicios ofrecen?",
  "¿Cuál es el horario de atención?",
  "¿Cómo los puedo contactar?",
]

// ── MENSAJE DE BIENVENIDA ────────────────────────────────────────────
export const BIENVENIDA = `¡Hola! Soy DanielEDM el asistente de ${EMPRESA.nombre}. ¿En qué puedo ayudarte hoy?`
