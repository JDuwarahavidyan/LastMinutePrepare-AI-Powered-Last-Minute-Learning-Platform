# LastMinutePrepare

🚀 **An AI-powered EdTech platform for last-minute exam preparation**

## Features

- 📄 **AI Summaries** - Generate concise, chapter-wise summaries from PDFs
- 🧠 **Smart Quizzes** - Auto-generated quizzes to test your knowledge
- 🗂 **Flashcards** - Interactive flashcards with flip animations for quick revision
- 💬 **AI Chatbot** - Chat with your PDF and get instant answers

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide Icons** - Beautiful icon library
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

1. Clone the repository or navigate to the project folder:

   ```bash
   cd LastMinutePrepare
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:5173
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   └── layout/          # Layout components (Sidebar, Header, etc.)
├── pages/               # All page components
│   ├── Landing.tsx      # Landing page with hero section
│   ├── Dashboard.tsx    # Main dashboard
│   ├── Summary.tsx      # AI summaries page
│   ├── Quiz.tsx         # Interactive quiz page
│   ├── Flashcards.tsx   # Flashcard study page
│   └── Chatbot.tsx      # AI chatbot interface
├── types/               # TypeScript type definitions
├── data/                # Mock data for demonstration
├── App.tsx              # Main app component with routing
├── main.tsx             # App entry point
└── index.css            # Global styles
```

## Features Overview

### Landing Page

- Eye-catching hero section with gradient animations
- Feature cards showcasing all capabilities
- "How it works" section with step-by-step guide
- Call-to-action buttons
- Responsive design for all devices

### Dashboard

- Statistics cards (PDFs, Quizzes, Flashcards, Study Time)
- Quick action buttons
- Recent activity feed
- Learning progress tracker with visual progress bars
- Sidebar navigation

### Summaries

- Expandable accordion cards for each chapter
- Regenerate and download options
- Clean, readable formatting
- Generated timestamps

### Quiz

- Multiple choice questions
- Real-time answer feedback
- Progress indicator
- Detailed explanations after each answer
- Results page with score breakdown
- Retry functionality

### Flashcards

- 3D flip animation
- Difficulty badges (Easy, Medium, Hard)
- Navigation with previous/next buttons
- Progress dots for quick navigation
- Study tips section

### AI Chatbot

- ChatGPT-like interface
- User and AI message bubbles
- Typing indicator animation
- Suggested questions for quick start
- Responsive message layout
- Real-time chat simulation

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: { ... },   // Blue tones
  secondary: { ... }, // Purple tones
}
```

### Mock Data

Modify `src/data/mockData.ts` to change the sample content displayed in the app.

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add navigation link in `src/components/layout/Sidebar.tsx`

## Backend Integration

This is a **frontend-only** implementation with mock data. To connect to a real backend:

1. Replace mock data imports with API calls
2. Add a service layer in `src/services/`
3. Implement authentication if needed
4. Use React Query or similar for data fetching
5. Add environment variables for API endpoints

## Deployment

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Deploy to Vercel/Netlify

1. Push code to GitHub
2. Connect repository to Vercel or Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for your portfolio or final year project!

## Credits

Built with ❤️ for students preparing for exams at the last minute.

---

**Happy Learning! 📚✨**
