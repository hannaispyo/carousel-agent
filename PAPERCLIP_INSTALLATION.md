# Carrusel Skill - Instalación en Paperclip

**Guía paso a paso para instalar carrusel-skill directamente en Paperclip**

---

## Requisitos Previos

- Paperclip instalado (`npm install paperclip` o clonado)
- Node.js 18+
- Open Carrusel ejecutándose en `http://localhost:3000`
- npm o yarn

---

## Opción 1: Instalación Local (Desarrollo)

### Paso 1: Clonar/Copiar el Skill

```bash
# Opción A: Copiar carrusel-skill al directorio de Paperclip
cp -r /Users/hannaback/Desktop/Claude-Carrusel/carrusel-skill \
      /ruta/a/paperclip/packages/skills/

# Opción B: Usar symlink (desarrollo)
cd /ruta/a/paperclip/packages/skills/
ln -s /Users/hannaback/Desktop/Claude-Carrusel/carrusel-skill carrusel-skill
```

### Paso 2: Instalar Dependencias

```bash
cd /ruta/a/paperclip/packages/skills/carrusel-skill
npm install
npm run build
```

Verificar que se creó `dist/`:
```bash
ls -la dist/
# Debe tener: index.d.ts, index.js, carousel-api.js, types.js, etc.
```

### Paso 3: Registrar el Skill en Paperclip

En tu archivo de configuración de Paperclip (ej: `src/skills.ts` o `config/plugins.ts`):

```typescript
// src/skills.ts
import { CarouselPlugin, createCarouselTools, CAROUSEL_TEMPLATES } from '../../packages/skills/carrusel-skill';

export const carouselSkill = {
  name: 'carrusel-skill',
  version: '0.1.0',
  
  // Inicializar plugin
  initialize: (config: any) => {
    const plugin = new CarouselPlugin({
      carouselApiBase: process.env.CAROUSEL_API_BASE || 'http://localhost:3000',
      brandConfig: config.brandConfig || {
        name: 'Default Brand',
        colors: {
          primary: '#2563EB',
          secondary: '#FFFFFF',
          accent: '#DC2626',
          background: '#FFFFFF',
          surface: '#F3F4F6'
        },
        fonts: { heading: 'Poppins', body: 'Inter' },
        styleKeywords: ['modern', 'clean']
      }
    });
    
    return plugin;
  },
  
  // Registrar herramientas MCP
  tools: async (plugin: any) => {
    return createCarouselTools(process.env.CAROUSEL_API_BASE || 'http://localhost:3000');
  }
};

// Exportar para usar en otros módulos
export { CarouselPlugin, createCarouselTools, CAROUSEL_TEMPLATES };
```

### Paso 4: Registrar en el Archivo Principal de Paperclip

En `src/index.ts` o `src/plugins.ts`:

```typescript
import { carouselSkill } from './skills';

// Registrar skill
const skills = {
  carousel: carouselSkill,
  // ... otros skills
};

export async function initializeSkills(config: any) {
  const initializedSkills: Record<string, any> = {};
  
  for (const [name, skill] of Object.entries(skills)) {
    initializedSkills[name] = skill.initialize(config);
  }
  
  return initializedSkills;
}

export async function registerSkillTools(skills: Record<string, any>) {
  const allTools: Record<string, any> = {};
  
  for (const [name, skill] of Object.entries(skills)) {
    const skillTools = await skill.tools(skills[name]);
    allTools[name] = skillTools;
  }
  
  return allTools;
}
```

### Paso 5: Configurar Variables de Entorno

En `.env` o `.env.local`:

```bash
CAROUSEL_API_BASE=http://localhost:3000
NODE_ENV=development
```

### Paso 6: Iniciar Paperclip con el Skill

```bash
# Asegúrate que Open Carrusel está corriendo
cd /ruta/a/open-carrusel
npm run dev
# Server en http://localhost:3000

# En otra terminal, inicia Paperclip
cd /ruta/a/paperclip
npm run dev

# El skill carrusel-skill ahora está disponible
```

---

## Opción 2: Instalación como Paquete NPM

### Paso 1: Publicar el Skill a NPM (Opcional)

Si quieres publicarlo en NPM registry:

```bash
cd /Users/hannaback/Desktop/Claude-Carrusel/carrusel-skill

# Actualizar version en package.json
npm version patch  # 0.1.0 → 0.1.1

# Publicar
npm publish

# Nota: Requiere cuenta en npm.js
```

### Paso 2: Instalar en Paperclip

```bash
cd /ruta/a/paperclip

# Instalar desde NPM
npm install carrusel-skill

# O instalar desde GitHub
npm install github:usuario/carrusel-skill#main
```

### Paso 3: Importar en Paperclip

```typescript
import { CarouselPlugin, createCarouselTools } from 'carrusel-skill';

// Usar como en Opción 1, Paso 3
```

---

## Opción 3: Plugin Standalone (Recomendado para Paperclip)

Si Paperclip tiene un sistema de plugins específico:

### Paso 1: Crear Wrapper de Plugin

```typescript
// /ruta/a/paperclip/src/plugins/carousel-plugin.ts
import { 
  CarouselPlugin as BasePlugin, 
  createCarouselTools, 
  CAROUSEL_TEMPLATES 
} from 'carrusel-skill';

export class CarouselPluginWrapper {
  private plugin: BasePlugin;
  private tools: any;

  constructor(config: any) {
    this.plugin = new BasePlugin({
      carouselApiBase: config.carouselApiBase || 'http://localhost:3000',
      brandConfig: config.brandConfig
    });
  }

  async initialize() {
    this.tools = await createCarouselTools(
      this.plugin['api'].baseURL
    );
    return this;
  }

  getTools() {
    return this.tools;
  }

  getPlugin() {
    return this.plugin;
  }

  getTemplates() {
    return CAROUSEL_TEMPLATES;
  }
}

export default CarouselPluginWrapper;
```

### Paso 2: Registrar en Sistema de Plugins de Paperclip

En el archivo de configuración de plugins de Paperclip:

```typescript
// paperclip.config.ts o config/plugins.ts
import CarouselPlugin from './src/plugins/carousel-plugin';

export const plugins = [
  {
    name: 'carrusel-skill',
    plugin: CarouselPlugin,
    config: {
      carouselApiBase: process.env.CAROUSEL_API_BASE || 'http://localhost:3000',
      brandConfig: {
        name: 'Mi Brand',
        colors: {
          primary: '#2563EB',
          accent: '#DC2626',
          secondary: '#FFFFFF',
          background: '#FFFFFF',
          surface: '#F3F4F6'
        },
        fonts: {
          heading: 'Poppins',
          body: 'Inter'
        },
        styleKeywords: ['modern', 'tech-forward']
      }
    }
  }
  // ... otros plugins
];
```

---

## Verificar la Instalación

### Opción A: Via Código

```typescript
// En tu archivo de test o script
import { CarouselPlugin, createCarouselTools, CAROUSEL_TEMPLATES } from 'carrusel-skill';

async function verifyInstallation() {
  try {
    // 1. Verificar templates
    console.log('📋 Templates disponibles:');
    Object.entries(CAROUSEL_TEMPLATES).forEach(([id, template]) => {
      console.log(`   ✓ ${template.name} (${id})`);
    });

    // 2. Verificar plugin initialization
    const plugin = new CarouselPlugin({
      carouselApiBase: 'http://localhost:3000',
      brandConfig: { /* ... */ }
    });
    console.log('✓ CarouselPlugin initialized');

    // 3. Verificar tools
    const tools = await createCarouselTools('http://localhost:3000');
    console.log(`✓ ${Object.keys(tools).length} tools loaded`);

    // 4. Test API connection
    const carousel = await plugin.createCarousel('Test', '4:5');
    console.log(`✓ API connected. Created carousel: ${carousel.id}`);

    console.log('\n✅ Instalación correcta!');
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

verifyInstallation();
```

### Opción B: Via CLI

```bash
# Verificar que el módulo es importable
node -e "console.log(require('carrusel-skill'))"

# Verificar templates
node -e "const cs = require('carrusel-skill'); console.log(Object.keys(cs.CAROUSEL_TEMPLATES))"

# Verificar compilación
ls -la node_modules/carrusel-skill/dist/
```

---

## Integración con System Prompt de Paperclip

```typescript
import { buildCarouselSystemPromptWithTemplates } from 'carrusel-skill';

const systemPrompt = buildCarouselSystemPromptWithTemplates(
  brandConfig,
  currentCarousel
);

// Usar en el agent de Paperclip
const response = await paperclip.run({
  systemPrompt,
  userMessage: "Create a carousel about AI",
  tools: mcpTools
});
```

---

## Troubleshooting

### Error: "Module not found"

```bash
# Verificar que el módulo está instalado
npm ls carrusel-skill

# Si está instalado localmente via symlink
ls -l node_modules/carrusel-skill

# Reinstalar si es necesario
npm install
npm run build
```

### Error: "Cannot find module 'carrusel-skill'"

```typescript
// Opción 1: Usar path relativo
import { CarouselPlugin } from '../../../packages/skills/carrusel-skill/dist';

// Opción 2: Configurar tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "carrusel-skill": ["../../packages/skills/carrusel-skill/dist"]
    }
  }
}

// Luego importar normalmente
import { CarouselPlugin } from 'carrusel-skill';
```

### Error: "Open Carrusel API not responding"

```bash
# Verificar que Open Carrusel está corriendo
curl http://localhost:3000/health

# Si no, iniciar
cd open-carrusel
npm run dev

# Verificar puerto
lsof -i :3000
```

### Error de TypeScript

```bash
# Limpiar y reconstruir
rm -rf node_modules/.cache
npm run build

# Si persiste
npm install -D typescript ts-node
npm run build
```

---

## Estructura de Archivos Final

```
paperclip/
├── src/
│   ├── plugins/
│   │   └── carousel-plugin.ts          # Wrapper de plugin
│   ├── skills.ts                       # Registro de skills
│   ├── index.ts                        # Punto de entrada
│   └── config.ts                       # Configuración
│
├── node_modules/
│   └── carrusel-skill/                 # ← El skill instalado
│       ├── dist/
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
│
├── .env                                # CAROUSEL_API_BASE=...
├── package.json                        # Dependencia agregada
├── tsconfig.json                       # Rutas configuradas
└── README.md
```

---

## Uso en Paperclip

Una vez instalado, el skill estará disponible en Paperclip:

```typescript
// En tu agente de Paperclip
const carousel = await paperclip.useSkill('carrusel-skill', {
  action: 'create_carousel_slide',
  carouselId: 'my-carousel',
  html: '<div>Contenido</div>',
  notes: 'Slide 1'
});

// O acceder a templates
const templates = paperclip.getSkillData('carrusel-skill', 'templates');
```

---

## Próximos Pasos

1. ✅ Instalar carrusel-skill en Paperclip
2. ✅ Verificar que los templates están disponibles
3. ✅ Configurar el system prompt con templates
4. ✅ Probar creando un carrusel
5. ✅ Customizar para tu brand
6. ✅ Integrar en tu pipeline de Paperclip

---

## Soporte

Para problemas:
- Revisar `docs/PAPERCLIP_USAGE.md` - Guía completa de uso
- Revisar `docs/TEMPLATES_GUIDE.md` - Guía de templates
- Ejecutar `npm run build` para verificar compilación
- Verificar que Open Carrusel está en `http://localhost:3000`

**¡Listo! Carrusel Skill ahora está instalado en Paperclip!** 🚀
