# Mindful Dhikr App 🤲

A beautiful, mobile-first Progressive Web App for mindful Islamic dhikr (remembrance of Allah) practice with guided breathing.

## ✨ Features

### Core Dhikr Practice
- **Three Sacred Dhikr Options:**
  - سُبْحَانَ ٱللَّٰهِ (Subhan Allah) - Glory to Allah
  - ٱلْحَمْدُ لِلَّٰهِ (Alhamdulillah) - Praise to Allah  
  - ٱللَّٰهُ أَكْبَرُ (Allahu Akbar) - Allah is Greatest

- **Guided Breathing Sessions:**
  - 8-second breathing cycles (4 sec inhale + 4 sec exhale)
  - Beautiful animated breathing guide with progress ring
  - Synchronized dhikr recitation with exhale phase

### Audio & Accessibility (Phase 2)
- **Audio Recitation System:**
  - Male and female voice options for each dhikr
  - Audio synced with 4-second exhale timing
  - Volume controls and audio toggle
  - Graceful handling of missing audio files

- **Accessibility Text Options:**
  - Toggle transliteration display (Arabic → English letters)
  - Toggle English translation display
  - Text appears during exhale phase with dhikr
  - Clean, readable typography for meditation

- **Mid-Session Settings:**
  - Floating settings button (non-disruptive)
  - Slide-out settings panel with smooth animations
  - Live settings updates without session interruption
  - Audio and text preferences accessible during practice

### Session Management
- **Smart Pause/Resume:**
  - Manual pause button during sessions
  - Auto-pause when app loses focus or is minimized
  - Auto-pause when switching apps (mobile/desktop)
  - Preserve exact session state and timer position
  - Enhanced pause screen with progress display

- **Customizable Practice:**
  - Choose from 1-1000 repetitions
  - Suggested quantities (33, 99, 100, 1000)
  - Session progress tracking with beautiful progress bar
  - Estimated duration display

### Design & Experience
- **Islamic Aesthetic:**
  - Peaceful color palette inspired by nature
  - Proper Arabic typography with Amiri font
  - Subtle geometric pattern backgrounds
  - Spiritually uplifting completion celebrations

- **Mobile-First Design:**
  - Touch-friendly controls (44px minimum)
  - Thumb-optimized layout for one-handed use
  - Smooth 60fps breathing animations
  - Responsive across all screen sizes

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your system:
- [Download Node.js](https://nodejs.org/) (version 16 or higher)

### Installation

1. **Install Node.js** (if not already installed):
   ```bash
   # On macOS with Homebrew
   brew install node
   
   # Or download from https://nodejs.org/
   ```

2. **Navigate to the project directory:**
   ```bash
   cd Mindful_Dhikr_App
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Go to `http://localhost:3000`
   - The app is mobile-first, so try it on your phone or use browser dev tools mobile view

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Mobile Experience

This app is designed mobile-first for the best experience:

- **Touch-friendly:** Large buttons and touch targets
- **Responsive:** Works on all screen sizes
- **Smooth animations:** 60fps breathing animations
- **Arabic support:** Proper RTL text rendering
- **PWA ready:** Install on your home screen

## 🏗️ Architecture

### Component Structure
```
src/
├── App.jsx              # Main app with navigation logic
├── components/
│   ├── DhikrSelector.jsx    # Choose dhikr type
│   ├── QuantitySelector.jsx # Choose repetition count
│   └── BreathingCounter.jsx # Guided breathing session
├── index.css            # Tailwind styles and custom CSS
└── main.jsx            # React app entry point
```

### Key React Concepts Used

- **useState:** Managing component state (dhikr selection, quantity, session progress)
- **useEffect:** Handling breathing timers and cleanup
- **useCallback:** Optimizing function re-renders
- **useRef:** Managing timer references for cleanup
- **Component Composition:** Breaking UI into reusable components
- **Props:** Passing data between parent and child components

### State Management Flow

1. **App.jsx** manages overall navigation state
2. **DhikrSelector** handles dhikr choice and passes selection up
3. **QuantitySelector** manages quantity input and validation
4. **BreathingCounter** handles complex session state with timers

### Timer Implementation

The breathing counter uses:
- `setInterval` for 1-second countdown updates
- `setTimeout` for phase transitions
- Proper cleanup with `useEffect` return functions
- Pause/resume functionality that preserves exact timing

## 🎨 Design Philosophy

### Islamic Aesthetic
- **Colors:** Peaceful greens and blues inspired by nature
- **Typography:** Amiri font for beautiful Arabic text rendering
- **Patterns:** Subtle geometric backgrounds
- **Spacing:** Generous whitespace for meditation focus

### Mobile-First Approach
- **Touch Targets:** Minimum 44px for accessibility
- **Thumb-Friendly:** Controls positioned for one-handed use
- **Large Text:** Readable without zooming
- **Smooth Animations:** Hardware-accelerated CSS transitions

### Accessibility
- **High Contrast:** WCAG compliant color combinations
- **Font Sizes:** 16px minimum to prevent zoom on iOS
- **Focus States:** Clear keyboard navigation
- **Screen Reader:** Semantic HTML structure

## 🔄 Next Steps (Future Phases)

**Phase 2 Complete!** ✅ Audio system, accessibility text, and enhanced session management

**Phase 3 - Data & Tracking:**
- **Session History:** Track your dhikr practice over time
- **Local Storage:** Save completed sessions and progress
- **Session Management:** Delete, edit, and review past sessions

**Phase 4 - Analytics & Goals:**
- **Calendar Analytics:** Daily/weekly views and progress charts
- **Goal Setting:** Daily targets and achievement system
- **Progress Visualization:** Charts and streak tracking

**Phase 5 - Polish & Lifecycle:**
- **PWA Features:** Offline support and home screen install
- **Performance Optimization:** Code splitting and bundle optimization
- **Professional Polish:** Loading states, error boundaries, and final UX refinements

## 🤝 Contributing

This is a learning project! Feel free to:
- Report bugs or suggest improvements
- Add new dhikr options
- Improve the Islamic design aesthetic
- Enhance accessibility features

## 📚 Learning Resources

### React Concepts
- [React Hooks Guide](https://reactjs.org/docs/hooks-intro.html)
- [State Management Patterns](https://reactjs.org/docs/thinking-in-react.html)
- [Timer Patterns in React](https://overreacted.io/making-setinterval-declarative-with-react-hooks/)

### Islamic Design
- [Islamic Geometric Patterns](https://en.wikipedia.org/wiki/Islamic_geometric_patterns)
- [Arabic Typography](https://fonts.google.com/?subset=arabic)
- [Color Psychology in Islamic Art](https://en.wikipedia.org/wiki/Islamic_art)

## 📖 About Dhikr

Dhikr (ذِكْر) means "remembrance" in Arabic and refers to the Islamic practice of remembering Allah through repetitive prayer. The three dhikr included in this app are among the most commonly recited:

- **Subhan Allah:** Declares Allah's perfection and freedom from any deficiency
- **Alhamdulillah:** Expresses gratitude and praise to Allah for all blessings
- **Allahu Akbar:** Affirms Allah's greatness above all things

Regular dhikr practice is encouraged in Islam for spiritual purification, mindfulness, and maintaining connection with Allah throughout daily life.

---

**بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ**  
*In the name of Allah, the Most Gracious, the Most Merciful*
