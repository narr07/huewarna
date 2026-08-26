# 🎨 HueWarna

> **Curated Color Palettes in Real-World UI Context**
> Live Website: [huewarna.permadi.dev](https://huewarna.permadi.dev)

A modern, interactive color palette curator and design inspiration web platform built with **Nuxt 4**, **Nuxt UI v4**, **Tailwind CSS v4**, and **Pinia**.

---

## 🚀 Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) (Vue 3 Composition API, Nitro, Vite / Rolldown)
- **UI Library**: [@nuxt/ui v4](https://ui.nuxt.com/) (Tailwind CSS v4, Reka UI)
- **State Management**: [Pinia](https://pinia.vuejs.org/) + [@vueuse/core](https://vueuse.org/) (`useStorage` for reactive local storage persistence)
- **Icons**: `@iconify-json/lucide` & `<UIcon>`
- **Package Manager**: [Bun](https://bun.sh/)

---

## 🎨 Key Features

1. **Flexible Dynamic Color System**:
   - Every palette supports a **minimum of 3 colors** and **no maximum limit**.
   - Live color swatch hex editing and native color picker integration.
   - 1-Click copy hex codes to clipboard with responsive toast feedback.

2. **Categorized Section Hues**:
   - Component-level color inspection (Elements, Illustration, Cards, Forms, Overlays).
   - Interactive role swapping without losing the original palette swatches.

3. **Color Theory & Interactive Levers**:
   - Educational guides for **Hue**, **Tint**, **Shade**, **Tone**, **Value**, and **Saturation**.
   - Real-time spectrum sliders with custom gradients and design threshold tips.

4. **30+ Nuxt UI Components Showcase**:
   - Complete library featuring Buttons, Inputs, Select, OTP Pin, Sliders, Tables, Accordion, Modals, Drawers, and AI Chat.

5. **Typography System**:
   - Semantic heading scales (H1 - H6), body copy, quotes, and interactive font scale tester.

6. **Palette Management & Export**:
   - Curated Light and Dark palettes.
   - 1-Click export to **Tailwind CSS config**, **CSS Variables**, and **JSON**.

---

## 🛠️ Getting Started

```bash
# Install dependencies
bun install

# Start development server on http://localhost:3000
bun dev

# Build for production
bun run build

# Preview production build
bun run preview
```

---

## 📄 License

MIT © [HueWarna](https://huewarna.permadi.dev)
