# Implementación de SNAVE CLOUD

## 1. Estructura de Carpetas
```
snave-cloud/
├── app/
│   ├── layout.tsx       # Configuración global, fuentes, metadata
│   ├── page.tsx         # Página principal (Server Component)
│   ├── globals.css      # Estilos globales y Tailwind Config (v4)
│   └── run/
│       └── [id]/
│           └── page.tsx # Página de ejecución de agente (Server Component)
├── components/
│   ├── site-header.tsx  # Branding y Header
│   ├── top-tabs.tsx     # Navegación SPA
│   ├── section.tsx      # Sección de agentes
│   ├── agent-card.tsx   # Tarjeta individual con efectos
│   ├── dashboard.tsx    # Lógica de cliente (filtrado)
│   └── glow-background.tsx # Fondo animado
├── data/
│   ├── sections.ts      # Datos mock de agentes y secciones
│   └── tabs.ts          # Definición de pestañas
├── lib/
│   └── cn.ts            # Utilidad de clases (tailwind-merge)
└── tailwind.config.ts   # Configuración (compatible con v4)
```

## 2. Checklist Final
- [x] **Next.js 14+ / 15+ App Router**: Implementado correctamente con Server Components (Home, RunPage) y Client Components (Dashboard) donde es necesario.
- [x] **Tailwind CSS v4**: Configurado con variables CSS nativas y directivas de importación.
- [x] **Estética "Dark Neon"**:
  - Fondo negro profundo con glows animados (`glow-background.tsx`).
  - Colores Cyan/Teal/Azul brillantes.
  - Tarjetas redondeadas (2xl/3xl) con bordes sutiles y efectos hover.
- [x] **Componentes UI**:
  - Header: Branding "KAIZEN/SNAVE" con subtítulo.
  - Tabs: Píldora de navegación filtrable.
  - Cards: Grid responsivo, imágenes placeholder, botón "Ejecutar".
- [x] **Datos**: Mock data completo en `data/sections.ts` con >6 items por sección.
- [x] **Rutas**:
  - `/`: Dashboard principal.
  - `/run/[id]`: Página de detalle/ejecución con navegación de retorno.
- [x] **Accesibilidad (A11y)**:
  - `focus-visible` rings en elementos interactivos.
  - HTML semántico (`main`, `header`, `nav`, `section`).
  - Skip-link oculto implementado.
- [x] **SEO**:
  - Metadata dinámica en `/run/[id]`.
  - Títulos descriptivos.
- [x] **Performance**:
  - Build exitoso con optimización estática donde aplica.
  - `next/image` y fuentes optimizadas (`next/font`).

## Instrucciones de Ejecución
1. Navega al directorio: `cd snave-cloud`
2. Instala dependencias (si no lo has hecho): `npm install`
3. Ejecuta en desarrollo: `npm run dev`
4. Abre `http://localhost:3000`
