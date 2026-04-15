# Kanban Flow - Task Management App

A modern, responsive Kanban board built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🗂️ Drag & drop task management
- 📱 Responsive design
- 🎨 Modern UI with Tailwind CSS
- ⚡ Built with Next.js 15
- 🔒 TypeScript for type safety

## Run Locally

**Prerequisites:** Node.js 18+ and npm

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd kanban
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## GitHub Integration

This project includes GitHub Actions for CI/CD:

### Continuous Integration
- **Automated Testing**: Runs on every push and PR to `main` and `develop` branches
- **Multi-Node Testing**: Tests against Node.js 18.x and 20.x
- **Linting & Type Checking**: ESLint and TypeScript checks
- **Build Verification**: Ensures the app builds successfully

### Deployment
- **GitHub Pages**: Automatic deployment to GitHub Pages on `main` branch pushes
- **Static Export**: Generates static files for optimal performance

### Workflows
- `.github/workflows/ci.yml`: CI pipeline for testing and building
- `.github/workflows/deploy.yml`: Deployment pipeline for GitHub Pages

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run export` - Export static files
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run clean` - Clean Next.js cache

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI (via shadcn/ui)
- **Drag & Drop**: @dnd-kit
- **HTTP Client**: Axios
- **Icons**: Lucide React
