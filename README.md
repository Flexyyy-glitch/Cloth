# Fabric Studio

A premium fabric selector web application built with React, TypeScript, and Vite. Browse, filter, and shop curated fabrics from the world's finest mills.

![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Fabric Catalog** — Browse a curated collection of premium fabrics (silk, linen, wool, cotton, etc.)
- **Advanced Filtering** — Filter by type, property, season; sort by price or weight
- **Shopping Cart** — Add fabrics to cart with quantity controls and checkout flow
- **Dark / Light Theme** — Toggle between dark and light modes
- **Material Detail Drawer** — View full specifications, colors, and suggested garments
- **Compare Mode** — Compare up to 3 fabrics side-by-side
- **Responsive Design** — Fully responsive with auto-hiding header on scroll
- **Smooth Animations** — Powered by Framer Motion

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite 6** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Animations |
| **Lucide React** | Icons |
| **Sonner** | Toast notifications |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`.

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── app/
│   ├── components/     # React components
│   │   ├── header.tsx          # Auto-hiding sticky header
│   │   ├── hero.tsx            # Hero section
│   │   ├── filter-bar.tsx      # Collapsible filter panel
│   │   ├── material-grid.tsx   # Fabric card grid
│   │   ├── material-card.tsx   # Individual fabric card
│   │   ├── material-detail-drawer.tsx  # Full detail view
│   │   ├── compare-mode.tsx    # Side-by-side comparison
│   │   ├── shopping-cart.tsx   # Cart component
│   │   └── footer.tsx          # Site footer
│   ├── data/
│   │   └── fabrics.ts          # Fabric catalog data
│   ├── types/
│   │   └── fabric.ts           # TypeScript types
│   └── App.tsx                 # Root application
├── styles/
│   └── theme.css               # CSS variables & theme config
└── main.tsx                    # Entry point
```

## License

MIT