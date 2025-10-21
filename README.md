# Reverse Bucket List ✨

A beautiful, gratitude-focused web app that helps you track and celebrate amazing experiences you've already lived. Instead of focusing on what you want to do, this app helps you remember and appreciate all the cool stuff you've already done.

![Reverse Bucket List](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## Features

- **📸 Photo Memories**: Upload and compress photos of your experiences
- **📅 Date Tracking**: Record when each experience happened
- **💭 Feelings Journal**: Capture how each experience made you feel
- **🏷️ Tag System**: Organize memories with custom tags
- **🔍 Filter & Sort**: Find memories by tags or sort by date
- **💾 Local Storage**: All data saved securely in your browser
- **📱 Mobile-First**: Responsive design that works beautifully on all devices
- **✨ Smooth Animations**: Delightful micro-interactions and transitions
- **♿ Accessible**: Built with ARIA labels and keyboard navigation

## Design Highlights

- **Clean & Minimal**: Modern, uncluttered interface
- **Purple Gradient Theme**: Beautiful color palette with gradients
- **Smooth Transitions**: Polished animations throughout
- **Floating Action Button**: Easy access to add new memories
- **Empty State Guidance**: Helpful prompts when getting started
- **Image Hover Effects**: Interactive photo previews
- **Responsive Grid**: Adapts from mobile to desktop seamlessly

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Pure CSS with modern features
- **State Management**: React Hooks (useState, useEffect, useCallback, useMemo)
- **Storage**: Browser localStorage
- **Image Processing**: Canvas API for compression

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

1. **Add Your First Memory**
   - Click the "Add Your First Memory" button or the floating + button
   - Fill in the experience title (required)
   - Choose the date it happened
   - Describe the experience
   - Share how it made you feel (required)
   - Optionally upload a photo
   - Add tags to organize (press Enter to add each tag)

2. **Browse Your Memories**
   - Scroll through your experiences in a beautiful grid
   - Click photos to expand them
   - Filter by tags using the dropdown
   - Sort by date or creation time

3. **Manage Memories**
   - Click the × button to delete (confirms before deleting)
   - All changes save automatically to localStorage

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx/css
│   ├── ExperienceCard.tsx/css
│   ├── AddExperienceForm.tsx/css
│   └── EmptyState.tsx/css
├── hooks/              # Custom React hooks
│   └── useExperiences.ts
├── types/              # TypeScript interfaces
│   └── index.ts
├── utils/              # Utility functions
│   └── storage.ts
├── App.tsx/css         # Main app component
├── index.css           # Global styles
└── main.tsx            # Entry point
```

## Key Features Implementation

### Photo Upload & Compression
- Accepts image files
- Converts to base64
- Automatically compresses to max 1200px width
- JPEG compression at 80% quality

### Local Storage Persistence
- Automatically saves on every change
- Loads on app startup
- Handles errors gracefully

### Responsive Design
- Mobile-first approach
- Breakpoints at 640px and 768px
- Touch-friendly targets
- Optimized layouts for each screen size

### Accessibility
- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Best Practices

- **TypeScript**: Full type safety with strict mode
- **Component Architecture**: Modular, reusable components
- **Performance**: useMemo and useCallback for optimization
- **Code Quality**: Clean, well-documented code
- **CSS Organization**: Component-scoped styles
- **User Experience**: Smooth animations and feedback

## Future Enhancements

Potential features to add:
- Export/Import data functionality
- Search across all memories
- Cloud sync option
- Share memories feature
- Statistics and insights
- Calendar view
- Dark mode toggle

## License

MIT

## Author

Built with ❤️ using world-class UI/UX and coding practices

---

**Celebrate your journey. Remember your wins. Practice gratitude.** ✨
