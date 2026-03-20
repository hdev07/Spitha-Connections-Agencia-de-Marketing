<div align="center">

# ⚡ Spitha Portfolio — Presentación Interactiva

**Una presentación fullscreen construida como producto, no como PDF.**

Built with Vue 3 · Tailwind CSS 4 · Vite 8

[Ver Demo →](#demo) · [Estructura](#estructura) · [Instalación](#instalación)

</div>

---

## 🎯 ¿Qué es esto?

Una presentación profesional interactiva creada por **Alejandro Cruz** (Full Stack Developer) para demostrar cómo piensa, trabaja y construye productos digitales.

No es un portafolio tradicional — es una experiencia fullscreen navegable con teclado, scroll y touch, diseñada como si fuera un producto real.

> *"La mejor forma de mostrar cómo trabajo, es construyéndolo."*

---

## ✨ Características

- 🖥️ **6 slides fullscreen** (`100vh`) con transiciones suaves
- ⌨️ **Navegación WASD** — `W`/`↑` anterior · `S`/`↓` siguiente
- 🖱️ **Scroll & touch** — navegación por rueda del mouse y swipe en móvil
- 🎯 **Dots de navegación** — indicadores clickeables en el lateral
- 🎬 **Animaciones escalonadas** — cada slide revela su contenido progresivamente
- 📱 **Responsive** — adaptado a desktop y móvil
- ⚡ **Performance** — `will-change-transform`, throttle de transiciones, 0 dependencias pesadas

---

## 🛠️ Tech Stack

| Tecnología | Uso |
|---|---|
| **Vue 3** | Framework principal (Composition API + `<script setup>`) |
| **Tailwind CSS 4** | Estilos utility-first con tema custom |
| **Vite 8** | Bundler y dev server |
| **Lucide Icons** | Iconografía SVG |

---

## 📁 Estructura

```
src/
├── App.vue                        # Contenedor principal de slides
├── main.js                        # Entry point
├── style.css                      # Estilos globales + animaciones
├── composables/
│   ├── useSlideNavigation.js      # Lógica de navegación (keyboard/wheel/touch)
│   └── useScrollReveal.js         # Animaciones de scroll reveal
└── components/
    ├── HeroSection.vue            # Slide 1 — Intro
    ├── WhyMeSection.vue           # Slide 2 — Por qué yo
    ├── ValueSection.vue           # Slide 3 — Valor que aporto
    ├── GrowthSection.vue          # Slide 4 — Plan de crecimiento
    ├── ProposalSection.vue        # Slide 5 — Propuesta concreta
    └── CtaSection.vue             # Slide 6 — Cierre / CTA
```

---

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/hdev07/Spitha-Connections-Agencia-de-Marketing.git
cd Spitha-Connections-Agencia-de-Marketing

# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## 🎮 Controles

| Acción | Input |
|---|---|
| Slide siguiente | `S` · `↓` · Scroll down · Swipe up |
| Slide anterior | `W` · `↑` · Scroll up · Swipe down |
| Ir a slide específico | Click en los dots laterales |

---

## 📄 Licencia

MIT

---

<div align="center">

**Hecho con criterio, lógica y buen gusto.**

Alejandro Cruz — Full Stack Developer

</div>
