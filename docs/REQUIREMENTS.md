# Historia de Requerimientos: Seres Queridos

> Aplicación "Recordatorio de Cumpleaños"

**Nombre del Proyecto:** Seres Queridos
**Versión:** 1.0.0  
**Última actualización:** 2025-12-15

---

## 1. Objetivo Principal

Desarrollar una aplicación web progresiva (PWA) utilizando **Vue.js** (versión 3, Composition API) que permita al usuario registrar, gestionar y recordar cumpleaños de personas de manera intuitiva y estéticamente agradable. El proyecto servirá como un ejercicio práctico y valioso para dominar el flujo de trabajo de Vue.js.

---

## 2. Requerimientos Funcionales (RF)

| ID | Módulo | Descripción | Estado |
| :--- | :--- | :--- | :---: |
| **RF01** | **Registro** | El sistema debe permitir el registro de una nueva persona a través de un **flujo de pasos secuenciados** (no un formulario tradicional de un solo bloque). | ✅ |
| **RF02** | **Información Esencial** | El sistema debe almacenar la siguiente información esencial por contacto: **Nombre Completo**, **Fecha de Nacimiento** (Día, Mes y Año son obligatorios), y un **Campo de Notas** libre para detalles adicionales (ej. "Le gusta el té de lavanda"). | ✅ |
| **RF03** | **Vista Principal (Dashboard)** | Al ingresar a la aplicación, el usuario debe ver una **tarjeta destacada, visualmente atractiva y grande** que muestre los datos completos de la persona cuyo cumpleaños es el **más próximo** a la fecha actual. | ✅ |
| **RF04** | **Lista de Cumpleaños** | El sistema debe proveer una vista (pantalla) que muestre una lista completa de todos los contactos registrados, ordenados por la proximidad de su cumpleaños (mes y día). | ✅ |
| **RF05** | **Búsqueda** | El sistema debe implementar una funcionalidad de búsqueda en tiempo real que permita filtrar la lista de cumpleaños por el **Nombre Completo** de la persona. | ✅ |
| **RF06** | **Edición** | El usuario debe poder seleccionar un contacto existente para editar toda su información, incluyendo el nombre, la fecha de nacimiento y las notas. | ✅ |
| **RF07** | **Eliminación** | El usuario debe poder eliminar contactos de la base de datos previa confirmación (un diálogo modal). | ✅ |
| **RF08** | **Cálculo de Edad** | La aplicación debe calcular y mostrar la edad actual del contacto basándose en la fecha de nacimiento registrada. | ✅ |

---

## 3. Requerimientos No Funcionales (RNF)

| ID | Categoría | Descripción | Estado |
| :--- | :--- | :--- | :---: |
| **RNF01** | **Arquitectura de Datos** | La aplicación debe funcionar completamente **sin un backend externo**. La persistencia de los datos debe gestionarse utilizando **IndexedDB** (Dexie.js). | ✅ |
| **RNF02** | **Performance (Offline)** | La aplicación debe ser funcional y accesible incluso cuando el dispositivo del usuario no tenga conexión a internet (PWA Capabilities). | ✅ |
| **RNF03** | **Internacionalización (i18n)** | **Todos los textos, etiquetas y mensajes** mostrados al usuario deben estar centralizados en un **archivo de recursos dedicado** (`src/i18n/es.json`). **Queda estrictamente prohibido el hardcodeo de texto** en los componentes de Vue.js. | ✅ |
| **RNF04** | **Estilo (Theming)** | El diseño de la interfaz debe seguir una estética **Cottagecore/Pastel Neutral**: | ✅ |
| | | a. **Tipografía:** Exclusivamente **Varela Round** para todos los elementos de texto. | ✅ |
| | | b. **Paleta de Colores:** Colores pasteles neutrales, suaves y cálidos (Melón Suave, Beige Pálido, Menta Ahumada, Lavanda Suave). | ✅ |
| | | c. **Tokens de Diseño:** CSS Variables para gestionar colores, espaciado y tamaños de fuente. | ✅ |
| **RNF05** | **Usabilidad (Registro)** | El flujo de registro secuencial debe ofrecer una clara indicación del progreso ("Paso 1 de 3") y permitir al usuario **volver atrás** a pasos anteriores. | ✅ |
| **RNF06** | **Tecnología Frontend** | El proyecto debe ser construido utilizando **Vue.js 3** (Composition API) con Pinia para gestión del estado. | ✅ |

---

## 4. Criterios de Aceptación

| # | Criterio | Estado |
|---|----------|:------:|
| 1 | El registro de un nuevo cumpleaños debe sentirse como una **experiencia de paseo o narración**, no como rellenar casillas. | ✅ |
| 2 | La tarjeta de cumpleaños más próximo debe ser el **foco central** de la vista de inicio. | ✅ |
| 3 | La aplicación debe ser **totalmente funcional sin conexión a internet**. | ✅ |
| 4 | El cambio de cualquier texto de la interfaz debe poder realizarse **solo modificando el archivo de recursos**, sin tocar la lógica de los componentes. | ✅ |
| 5 | El estilo visual debe ser coherente y evocar una sensación de calidez y suavidad. | ✅ |

---

## 5. Cambios Posteriores

### CR-001: Integración de Phosphor Icons

**Fecha:** 2024-12-15  
**Tipo:** Mejora visual  
**Estado:** ✅ Implementado

**Descripción:**  
Reemplazo de emojis nativos por iconos SVG de la librería **Phosphor Icons** para mayor consistencia visual y profesionalismo.

**Dependencia instalada:**
```bash
npm install @phosphor-icons/vue
```

**Mapeo de iconos:**

| Ubicación | Emoji anterior | Icono Phosphor | Componente |
|-----------|----------------|----------------|------------|
| Navegación - Inicio | 🏠 | `PhHouse` | DashboardView |
| Navegación - Lista | 🎂 | `PhCake` | DashboardView |
| Navegación - Agregar | ➕ | `PhPlus` | DashboardView |
| Botón volver | ← | `PhArrowLeft` | BirthdayListView, RegisterView |
| Estado vacío dashboard | 🌸 | `PhFlower` | DashboardView |
| Estado vacío búsqueda | 🔍 | `PhMagnifyingGlass` | BirthdayListView |
| Mensaje de éxito | 🎉 | `PhConfetti` | RegisterView, BirthdayCard |
| Badge cumpleaños hoy | 🎂 | `PhCake` | BirthdayCard |
| Botón editar | ✏️ | `PhPencilSimple` | BirthdayCard |
| Botón eliminar | 🗑️ | `PhTrash` | BirthdayCard |

**Configuración de iconos:**
- **Peso:** `duotone` para iconos decorativos, `bold` para botones de acción
- **Colores:** Heredados de CSS Variables (`--color-melon`, `--color-lavender`)

---

## 6. Stack Tecnológico

| Categoría | Tecnología | Versión |
|-----------|------------|---------|
| Framework | Vue.js | 3.5.25 |
| Estado | Pinia | 2.x |
| Routing | Vue Router | 4.x |
| Persistencia | Dexie.js (IndexedDB) | 4.x |
| Build Tool | Vite | 7.2.4 |
| PWA | vite-plugin-pwa | 0.21.x |
| Iconos | Phosphor Icons Vue | latest |
| Tipografía | Varela Round | Google Fonts |
