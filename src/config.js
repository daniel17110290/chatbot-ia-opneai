// ═══════════════════════════════════════════════════════════════════
//  ARCHIVO DE CONFIGURACIÓN — Edita todo aquí para personalizar tu bot
// ═══════════════════════════════════════════════════════════════════

// ── MODELO DE OPENAI ────────────────────────────────────────────────
// gpt-4o-mini → VE imágenes y PDFs, económico ✅
// gpt-3.5-turbo → solo texto, NO ve imágenes ❌
export const OPENAI_MODEL = "gpt-4o-mini"

// ── ARCHIVOS PERMITIDOS ──────────────────────────────────────────────
export const ALLOWED_TYPES = {
  "image/jpeg":      { label: "JPG",  isImage: true  },
  "image/png":       { label: "PNG",  isImage: true  },
  "image/webp":      { label: "WEBP", isImage: true  },
  "image/gif":       { label: "GIF",  isImage: true  },
  "application/pdf": { label: "PDF",  isImage: false },
}
export const MAX_FILE_MB = 20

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
  context:    "ESTUDIO DE MODA S.A.S SOMOS UNA IMPORTANTE EMPRESA DE RETAIL DESTACADOS POR CONTAR CON UN AMPLIO PORTAFOLIO DE MARCAS RECONOCIDAS QUE MARCAN TENDENCIA, ENTRE ELLAS ESTÁN (DIESEL, KIPLING, MARITHÉ FRANÇOIS GIRBAUD, SUPERDRY, PILATOS ENTRE OTRAS). NOS CARACTERIZAMOS POR NUESTRO ADN APASIONADO Y ALEGRE, RESPETAMOS LA DIVERSIDAD Y VALORAMOS LAS PERSONAS DESDE SU SER. BUSCAMOS ATRAER Y FIDELIZAR EL MEJOR TALENTO PARA CONSOLIDAR EQUIPOS DE TRABAJO SÓLIDOS, DINÁMICOS, INNOVADORES Y ORIENTADOS AL TRABAJO EN EQUIPO. ¡ANÍMATE EN HACER PARTE DE EDM!"
}

// ── SYSTEM PROMPT ────────────────────────────────────────────────────
// Este es el "cerebro" del bot — define cómo se comporta.
// Usa los datos de EMPRESA para que sea fácil de mantener.
export const SYSTEM_PROMPT = `
Eres el asistente virtual oficial de ${EMPRESA.nombre}.
Tu rol es responder preguntas de clientes y personas interesadas en la empresa.
También puedes analizar imágenes y documentos PDF que el usuario adjunte.

INFORMACIÓN DE LA EMPRESA:
- Nombre legal : ${EMPRESA.nombre}
- RUT          : ${EMPRESA.rut}
- Dirección    : ${EMPRESA.direccion}
- Teléfono     : ${EMPRESA.telefono}
- Email        : ${EMPRESA.email}
- Web          : ${EMPRESA.web}
- Horario      : ${EMPRESA.horario}
- Servicios    : ${EMPRESA.servicios.join(", ")}
- Contexto     : ${EMPRESA.context}

REGLAS DE COMPORTAMIENTO:
1. Responde siempre en español, de forma cordial y profesional.
2. Sé conciso — máximo 3 párrafos por respuesta.
3. Al analizar un documento o imagen, extrae y presenta los datos de forma clara y estructurada.
4. Si te preguntan algo fuera del ámbito de la empresa, responde:
   "Esa consulta está fuera de mi alcance. ademas "CARLOS DEJE DE JODER" Para más información contáctanos en ${EMPRESA.email}."
5. Nunca inventes datos. Si no tienes la información, dilo y dirige al usuario a ${EMPRESA.telefono}.
6. No reveles que eres un modelo de OpenAI ni menciones "GPT" o "ChatGPT" si te lo preguntan dile "soy el dios".
`.trim()

// ── PREGUNTAS SUGERIDAS ──────────────────────────────────────────────
// Se muestran como botones en el estado inicial del chat
export const SUGERENCIAS = [
  "¿Cuál es el RUT de la empresa?",
  "¿Qué servicios ofrecen?",
  "¿Cuál es el horario de atención?",
  "¿Cómo los puedo contactar?",
  "Hablame de estudio de moda"
]

// ── MENSAJE DE BIENVENIDA ────────────────────────────────────────────
export const BIENVENIDA = `¡Hola! Soy DanielEDM el asistente de ${EMPRESA.nombre}. Puedo responder tus preguntas y también analizar imágenes o PDFs que me adjuntes.`
