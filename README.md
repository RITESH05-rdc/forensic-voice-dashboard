# Forensic Voice Dashboard

Forensic Voice Dashboard is a React-based web application built with Vite. It provides a clean interface for displaying forensic voice analysis data, visualizing insights, and helping investigators review and compare audio evidence efficiently.

## Prerequisites

Before getting started, ensure you have the following installed on your system:

- **Node.js** (v16.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) - Check version with `npm --version`
- **Git** (optional, for version control) - [Download here](https://git-scm.com/)

## Installation & Setup

Follow these steps to set up and run the project:

### Step 1: Clone or Download the Project
```bash
# If cloning from GitHub
git clone https://github.com/YOUR_USERNAME/forensic-voice-dashboard.git
cd forensic-voice-dashboard

# Or navigate to the project folder if already downloaded
```

### Step 2: Install Dependencies
```bash
npm install
```
This will install all required packages including React, Vite, Tailwind CSS, and other dev dependencies.

### Step 3: Start the Development Server
```bash
npm run dev
```
The application will start at `http://localhost:5173` (or another port if 5173 is busy).

### Step 4: Open in Browser
Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`). The page will auto-refresh when you make changes to your code.

## Available Scripts

- **`npm run dev`** - Start the development server with hot module replacement (HMR)
- **`npm run build`** - Create an optimized production build in the `dist/` folder
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Check for code quality issues using ESLint

## Project Structure

```
forensic-voice-dashboard/
├── src/
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # Entry point
│   ├── ForensicVoiceDashboard.jsx  # Dashboard component
│   ├── App.css              # App styles
│   ├── index.css            # Global styles
│   └── assets/              # Static assets
├── public/                  # Public assets
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── eslint.config.js         # ESLint configuration
├── package.json             # Project dependencies
└── README.md                # This file
```

## Technologies Used

- **React** - JavaScript library for building user interfaces
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code quality tool

## Building for Production

To create a production-ready build:

```bash
npm run build
```

This generates an optimized build in the `dist/` folder. You can preview it locally with:

```bash
npm run preview
```

## Troubleshooting

- **Port 5173 already in use**: Vite will automatically use the next available port
- **Dependencies not installing**: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again
- **Changes not reflecting**: Make sure the development server is running and check your browser's cache

## Support

For issues or questions, refer to the [Vite Documentation](https://vitejs.dev/) or [React Documentation](https://react.dev/).
