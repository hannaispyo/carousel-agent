# Carrusel Skill en Paperclip - Instalación Rápida

**3 formas de instalar. Elige la que más te convenga.**

---

## ⚡ Opción 1: Instalación Local (Más Rápido)

Para desarrollo, simplemente apunta a la carpeta:

```bash
# En tu proyecto Paperclip
cd tu-paperclip/

# Instalar directamente desde la carpeta
npm install /Users/hannaback/Desktop/Claude-Carrusel/carrusel-skill

# Listo! Ya está disponible
```

**En tu código:**
```typescript
import { CarouselPlugin, createCarouselTools } from 'carrusel-skill';

const plugin = new CarouselPlugin({
  carouselApiBase: 'http://localhost:3000',
  brandConfig: { /* tu brand */ }
});
```

**✅ Ventajas:**
- Rápido de configurar
- Actualizaciones inmediatas
- Sin publicar a NPM
- Perfecto para desarrollo

---

## 📦 Opción 2: Desde GitHub

Si lo subes a GitHub:

```bash
npm install github:tu-usuario/carrusel-skill#main
```

**En tu código:**
```typescript
import { CarouselPlugin } from 'carrusel-skill';
```

**✅ Ventajas:**
- Versionado
- Compartible con equipo
- Controlado por Git

---

## 🌐 Opción 3: NPM Registry

Publica a npm.js (opcional):

```bash
# Build
cd carrusel-skill
npm run build

# Publicar
npm publish

# En tu Paperclip
npm install carrusel-skill
```

**✅ Ventajas:**
- Versión estable
- Distribución pública
- Usado por muchos

---

## ⚙️ Configuración Mínima

Sea cual sea la opción, agrega esto a tu Paperclip:

**1. Variable de entorno:**
```bash
# .env
CAROUSEL_API_BASE=http://localhost:3000
```

**2. Registrar en Paperclip:**
```typescript
// src/plugins/index.ts
import { CarouselPlugin, createCarouselTools } from 'carrusel-skill';

export const carouselPlugin = {
  name: 'carrusel-skill',
  initialize: () => new CarouselPlugin({
    carouselApiBase: process.env.CAROUSEL_API_BASE,
    brandConfig: { /* tu config */ }
  }),
  tools: () => createCarouselTools(process.env.CAROUSEL_API_BASE)
};
```

**3. Usar en tu agente:**
```typescript
const carousel = await paperclip.run({
  tools: carouselPlugin.tools(),
  message: "Create a carousel about AI"
});
```

---

## ✓ Verificar que Funciona

```bash
# Test rápido
node -e "const cs = require('carrusel-skill'); console.log(Object.keys(cs.CAROUSEL_TEMPLATES))"

# Debe mostrar:
# [ 'elegant', 'dark', 'colorful', 'editorial', 'minimal', 'dynamic', ... ]
```

---

## 🚀 Listo!

Ahora tienes:
- ✅ 9 templates de carruseles
- ✅ 6 herramientas MCP
- ✅ System prompt con inteligencia de diseño
- ✅ Integrado en Paperclip

**Próximo paso:** Crea tu primer carrusel
```typescript
const response = await paperclip.run({
  systemPrompt: "Use the carrusel-skill. Available templates: elegant, dark, colorful, editorial, minimal, dynamic...",
  userMessage: "Create a carousel about sustainable fashion"
});
```

---

**¿Tienes dudas?** Ver `PAPERCLIP_INSTALLATION.md` para detalles completos.
