# Setup Guide

## Quick Start

The app is fully built and ready to use! Simply run:

```bash
npm run build
npm start
```

Then open http://localhost:3000 in your browser.

## What's Been Implemented

✅ **All features from the plan are complete:**

1. **Project Setup** - NextJS 14 with TypeScript, Tailwind CSS v3, all dependencies installed
2. **Data Structure** - Type-safe data models with localStorage persistence
3. **Dark Theme** - Beautiful dark theme matching the design reference with purple accents
4. **Core Components:**
   - Board - Main kanban board layout
   - Column - Sortable column with cards
   - Card - Draggable task cards with hover effects
   - CardModal - Edit modal for card details
5. **Drag & Drop** - Fully functional with @dnd-kit
   - Drag cards within columns to reorder
   - Drag cards between columns to move
   - Visual feedback during dragging
6. **Animations** - Smooth Framer Motion animations throughout
   - Card entrance animations
   - Drag animations
   - Modal animations
   - Hover effects
7. **Full CRUD Operations:**
   - Add/remove columns
   - Add/remove cards
   - Edit card title and notes
   - All changes auto-save to localStorage

## How to Use the App

### Managing Columns
- The app starts with 3 default columns: "To Do", "In Progress", "Completed"
- Click "Add Column" to create new columns
- Hover over a column header to see the delete button
- You must keep at least one column

### Managing Cards
- Click "Add Card" in any column to create a new task
- Enter a title when prompted
- Click any card to open the edit modal where you can:
  - Edit the title
  - Add/edit detailed notes
  - Delete the card
- Drag cards to reorder within a column or move between columns

### Data Persistence
- All your data is automatically saved to browser localStorage
- Your kanban board will persist even after closing the browser
- Data is stored per-browser, so different browsers will have different data

## Technical Notes

### Development vs Production

The app works perfectly in production mode. There may be permission issues with the Next.js development server on external drives (macOS specific), but this doesn't affect the production build.

**Always use production mode for the best experience:**
```bash
npm run build && npm start
```

### Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety throughout
- **Tailwind CSS v3** - Utility-first styling
- **@dnd-kit** - Modern drag and drop
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

### Browser Compatibility

The app works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

### localStorage

The app uses browser localStorage to persist data. Each browser maintains its own separate data. To clear all data, open browser dev tools and run:
```javascript
localStorage.removeItem('kanban-board')
```

## Troubleshooting

### Development Server Issues (macOS External Drive)

If you see permission errors when running `npm run dev`, this is due to macOS security restrictions on external drives. Solution:

1. Use production mode instead:
   ```bash
   npm run build
   npm start
   ```

2. Or, if you need dev mode, try removing extended attributes:
   ```bash
   find node_modules -type f -print0 | xattr -0 -n 100 xattr -c 2>/dev/null
   ```

### Port Already in Use

If port 3000 is already in use:
```bash
# Kill the existing process
lsof -ti:3000 | xargs kill -9

# Or run on a different port
PORT=3001 npm start
```

### localStorage Not Working

If data isn't persisting:
- Check browser settings to ensure localStorage is enabled
- Ensure you're not in private/incognito mode
- Check browser dev tools Console for any errors

## Features Demo

1. **Create a Column:** Click "Add Column" and enter "Backlog"
2. **Add a Card:** Click "Add Card" in the "To Do" column, enter "Design new feature"
3. **Edit the Card:** Click on the card, add notes like "Create mockups for the new dashboard"
4. **Drag and Drop:** Drag the card from "To Do" to "In Progress"
5. **Refresh:** Refresh the page - your board persists!

Enjoy your beautiful kanban board! 🎉

