# Wall Calendar Component

### Important Links
- **Live Demo (Vercel):** [https://calendar-ohboeiz4r-manukrishna804s-projects.vercel.app](https://calendar-ohboeiz4r-manukrishna804s-projects.vercel.app)
- **Live Demo (GH Pages):** [https://manukrishna804.github.io/calendar/](https://manukrishna804.github.io/calendar/)
- **GitHub Repository:** [https://github.com/manukrishna804/calendar](https://github.com/manukrishna804/calendar)
- **Video Demonstration:** [https://youtu.be/77qiA7giWBI](https://youtu.be/77qiA7giWBI)

A highly interactive, visually stunning calendar component built with React, date-fns, and Framer Motion. This project emulates the aesthetic of a physical wall calendar with a prominent hero image, seamlessly integrated sticky notes, and a responsive grid.

## Core Features
- **Wall Calendar Aesthetic:** Top-half features seasonal full-width images representing the current month. The calendar has physical binder rings at the top.
- **Day Range Selector:** Easily select a start and end date. Beautiful hover states preview the range, and selected ranges are visually enclosed.
- **Integrated Notes System:** A responsive notes section dynamically adjusts based on the selected dates. Select a specific range to take notes for that period, or leave it blank to write general notes for the month. Data securely persists in your browser's `localStorage`.
- **Fluid Animations:** Month transitions are animated with a smooth slide and fade effect via Framer Motion, enhancing the tactile feel.
- **100% Responsive:** Desktop layout places Notes and the Grid side-by-side; mobile gently collapses them into a fluid vertical stack.

## Tech Stack
- React (Vite)
- Vanilla CSS (CSS Modules approach)
- date-fns
- framer-motion
- lucide-react

## Running Locally

To run the project:

```bash
npm install
npm run dev
```

Visit the designated local port (usually `http://localhost:5173`) in your browser to interact with the project!
