# Modern Analytics Dashboard

A pixel-perfect, high-fidelity analytics dashboard built with React, TypeScript, and Tailwind CSS. This project features a responsive, grid-based layout with interactive widgets, complex data visualizations, and detailed user profile expansions.

## 🚀 Features

- **Pixel-Perfect Design**: Implements a strict, high-end UI design with precise spacing, shadows, and typography.
- **Interactive Widgets**:
  - **Dynamic Charts**: Area charts and bar charts using `recharts` and custom CSS implementations.
  - **Expandable Rows**: Detailed "Sales Person" view with an animated aggregate breakdown bar.
  - **Stable Layouts**: Grid systems optimized to prevent layout shifts during interaction.
- **Modular Architecture**: Clean separation of concerns with `components/dashboard`, `layout`, and `common` directories.

## 🛠 Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts

## 📂 Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI primitives (Badge, Buttons, Cards)
│   ├── dashboard/        # Dashboard-specific features
│   │   ├── sales/        # Sales list & expandable details
│   │   └── widgets/      # Standalone widgets (Revenue, Referrers)
│   ├── layout/           # App shell (Sidebar, Navigation)
│   └── MainDashboard.tsx # Main grid composition
├── data/                 # Mock data and typescript interfaces
└── App.tsx               # Entry point
```

## ⚡ Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🎨 Design Systems

- **Font**: Inter (Google Fonts)
- **Colors**: Custom palette defined in `tailwind.config.js` (rose-500, gray-subtle, etc.)
- **Animations**: CSS transitions for smooth height/width expansions (e.g., progress bars).

---
Developed for high-performance dashboard analytics.
