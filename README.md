# Asset Manager Pro

A React + Vite application for managing fixed assets and inventory for SMEs.

## Features
- **Dashboard**: Overview of total asset value and monthly depreciation.
- **Inventory Management**: Add, track, and delete assets with automatic depreciation calculation (Straight-line method).
- **People Management**: Manage employees and assign assets to them.
- **Persistence**: Data is saved locally using `localStorage` (simulated database).

## Project Structure
- `src/views`: Main page components (Dashboard, Inventory, People)
- `src/store`: Zustand store for state management
- `src/types`: TypeScript definitions
- `src/components`: Reusable UI components
- `src/lib`: Utility functions

## Getting Started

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

## Tech Stack
- React
- Vite
- Tailwind CSS
- Zustand (State Management)
- Lucide React (Icons)
- Date-fns (Date manipulation)
