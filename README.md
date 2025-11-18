# Project Manager - Kanban Board

A beautiful, modern kanban board application built with Next.js, TypeScript, and Tailwind CSS. Features smooth drag-and-drop functionality and persistent localStorage.

![Kanban Board](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)

## Features

- 🎨 Beautiful dark theme with purple accents inspired by modern design
- 🎯 Drag and drop cards between columns with smooth animations
- 📝 Add, edit, and delete cards with detailed notes
- 🗂️ Create and remove custom columns
- 💾 Auto-save to localStorage - your data persists across sessions
- ✨ Smooth animations powered by Framer Motion
- 🎪 Polished UI with hover effects and transitions
- 📱 Responsive design

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Remove macOS extended attributes (if on macOS with external drive):
```bash
find node_modules -type f -print0 | xargs -0 -n 100 xattr -c 2>/dev/null
```

### Running the App

**Production Mode (Recommended):**
```bash
npm run build
npm start
```

**Development Mode:**
```bash
npm run dev
```

> **Note for macOS users:** If you encounter permission errors with the development server on an external drive, use production mode instead. The dev server's SWC compiler may have permission restrictions on external drives.

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Managing Columns
- Click "Add Column" to create a new column
- Hover over a column header to reveal the delete button
- Columns are automatically saved to localStorage

### Managing Cards
- Click "Add Card" within any column to create a new task
- Click on a card to edit its title and notes
- Drag cards to reorder them within a column or move them between columns
- Hover over a card to reveal the delete button
- All changes are automatically saved

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v3** - Styling
- **@dnd-kit** - Drag and drop functionality
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **localStorage** - Data persistence

## Project Structure

```
├── app/
│   ├── page.tsx          # Main board page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Card.tsx          # Task card component
│   ├── Column.tsx        # Column component
│   └── CardModal.tsx     # Edit modal component
├── hooks/
│   └── useLocalStorage.ts # localStorage hook
└── types/
    └── index.ts          # TypeScript type definitions
```

## License

MIT

