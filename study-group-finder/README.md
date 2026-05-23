# Study Group Finder

A real-time virtual study room browser built with React + Vite.

## Features

- Browse and filter study rooms by subject
- Join / leave rooms with live member counts
- Live session timers per room
- Create custom rooms with tags and max-member cap
- Stats panel: active rooms, students online, your study hours
- "My Sessions" panel showing all rooms you've joined

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
study-group-finder/
├── src/
│   ├── App.jsx       # Main component (all UI and logic)
│   ├── main.jsx      # React entry point
│   └── index.css     # Global reset & base styles
├── public/
│   └── index.html    # HTML shell
├── vite.config.js
└── package.json
```
