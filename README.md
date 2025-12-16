# 🌸 Seres Queridos

> *Recordatorio de Cumpleaños con estética Cottagecore*

Una aplicación web progresiva (PWA) pensada para recordar los cumpleaños de las personas que más quieres. Diseñada con la calidez de la estética Cottagecore y la potencia de Vue.js 3.

![Dashboard](/.github/preview.png)

## ✨ Características

- 🎂 **Dashboard intuitivo** — Ve de un vistazo el próximo cumpleaños
- 📝 **Registro en pasos** — Agrega cumpleaños como si contaras una historia
- 🔍 **Búsqueda rápida** — Encuentra a cualquier persona al instante
- 📴 **Funciona sin internet** — Tus datos siempre disponibles
- 🎨 **Estética Cottagecore** — Colores pastel cálidos y tipografía amigable

## 🛠️ Tech Stack

| Categoría | Tecnología |
|-----------|------------|
| Framework | Vue.js 3 (Composition API) |
| Estado | Pinia |
| Persistencia | IndexedDB (Dexie.js) |
| Build | Vite |
| PWA | vite-plugin-pwa |

## 🚀 Desarrollo

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

## 📁 Estructura

```
src/
├── components/     # Componentes reutilizables
├── views/          # Vistas principales
├── stores/         # Estado global (Pinia)
├── services/       # Lógica de datos (IndexedDB)
├── composables/    # Hooks de Vue
├── i18n/           # Textos de la interfaz
└── assets/styles/  # Design Tokens CSS
```

