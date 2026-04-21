# 🤖 Chatbot Empresa XYZ — Guía de instalación

Chatbot empresarial construido con React + Vite + OpenAI API (gpt-3.5-turbo).

---

## ⚡ Instalación rápida

### 1. Instalar dependencias
```bash
npm install
```

### 2. Crear el archivo .env
```bash
cp .env.example .env
```
Abre `.env` y reemplaza el valor con tu API Key real de OpenAI:
```
VITE_OPENAI_KEY=sk-proj-tu-key-real-aqui
```
> Obtén tu API Key en: https://platform.openai.com/api-keys

### 3. Correr en desarrollo
```bash
npm run dev
```
Abre http://localhost:5173 en tu navegador.

---

## 🛠️ Personalización

Todo lo que necesitas cambiar está en **`src/config.js`**:

| Campo | Descripción |
|-------|-------------|
| `EMPRESA.nombre` | Nombre legal de tu empresa |
| `EMPRESA.rut` | RUT de la empresa |
| `EMPRESA.direccion` | Dirección física |
| `EMPRESA.telefono` | Teléfono de contacto |
| `EMPRESA.email` | Email de contacto |
| `EMPRESA.servicios` | Lista de productos/servicios |
| `SUGERENCIAS` | Preguntas que aparecen al inicio |
| `OPENAI_MODEL` | Modelo de OpenAI a usar |

### Cambiar el modelo
```js
// En src/config.js:
export const OPENAI_MODEL = "gpt-3.5-turbo"   // Más barato
export const OPENAI_MODEL = "gpt-4o-mini"      // Más inteligente
export const OPENAI_MODEL = "gpt-4o"           // Más potente
```

---

## 📁 Estructura del proyecto

```
mi-chatbot/
├── src/
│   ├── App.jsx        ← Interfaz del chat (componentes y estilos)
│   ├── useChat.js     ← Lógica de la API (hook personalizado)
│   ├── config.js      ← ⭐ EDITA AQUÍ: datos de tu empresa y configuración
│   ├── main.jsx       ← Entry point de React
│   └── index.css      ← Estilos globales y animaciones
├── index.html
├── vite.config.js
├── .env               ← Tu API Key (NO subir a git)
├── .env.example       ← Plantilla del .env
├── .gitignore
└── package.json
```

---

## 💰 Costo estimado

| Modelo | Costo por 1K tokens | 100 conversaciones |
|--------|--------------------|--------------------|
| gpt-3.5-turbo | ~$0.002 | ~$0.10 |
| gpt-4o-mini | ~$0.015 | ~$0.75 |
| gpt-4o | ~$0.10 | ~$5.00 |

OpenAI regala **$5 de crédito gratis** al crear una cuenta nueva.

---

## 🔒 Seguridad importante

- **NUNCA** subas el archivo `.env` a GitHub
- El `.gitignore` ya está configurado para excluirlo
- Para producción, usa un backend (Next.js API Routes, Express, etc.) para no exponer la API Key en el frontend

---

## 📦 Build para producción

```bash
npm run build
```
Los archivos quedarán en la carpeta `/dist` listos para desplegar.
