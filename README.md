#  Youtube Video Player
A fun and engaging YouTube video player application that rewards users with hilarious GIFs after watching videos. Built with React, TypeScript, and Vite for a smooth and modern user experience.

## Features

- **YouTube Video Integration**: Seamlessly play YouTube videos by entering URLs
- **Reward System**: Get funny professional GIFs as rewards for watching videos
- **Modern UI**: Clean and responsive design with Tailwind CSS
- **Form Validation**: Smart URL validation with user-friendly error messages
- **Error Handling**: Robust error boundaries and user feedback
- **Toast Notifications**: Real-time feedback for user actions
- **Navigation**: Easy routing between video player and reward pages

## Getting Started

### Prerequisites

- Node.js (version 20 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Nayab-Iftikhar/Video_Player.git
cd Video_Player
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open browser and navigate to `http://localhost:5173`

## 📱 Usage

1. **Enter a YouTube URL**: Paste any valid YouTube video URL into the form
2. **Watch the Video**: Enjoy your selected YouTube content
3. **Get Your Reward**: Navigate to `/gif` to see your funny reward GIF!

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI elements (Button, Input, etc.)
│   ├── layout/         # Layout components (Navigation)
│   ├── VideoForm.tsx   # Main video URL form
│   └── VideoPlayer.tsx # YouTube video player
├── pages/              # Route pages
│   ├── IndexPage.tsx   # Home page
│   ├── Video.tsx       # Video player page
│   └── Gif.tsx         # Reward GIF page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── types/              # TypeScript type definitions
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Styling

The app uses Tailwind CSS. Customize colors, spacing, and components by editing the utility classes or extending the Tailwind configuration.
