# Meta-Application Template

A powerful template for bootstrapping new projects with built-in AI-powered task management and Module Federation architecture.

## 🚀 Features

- **Module Federation Architecture** - Share components across applications seamlessly
- **Integrated Kanban Board** - Task management powered by automated-kanban
- **AI-Powered Board Creation** - Intelligent project setup with AI assistance
- **Dual-Tab Interface** - Kanban Board and Application Preview side by side
- **Modern Tech Stack** - React 19, TypeScript, Vite, Tailwind CSS
- **Real-time Backend** - Powered by Convex for real-time updates
- **Responsive Design** - Mobile-first approach with adaptive layouts

## 🏗️ Architecture

This meta-application serves as both:
1. **A template** for creating new projects
2. **A host application** consuming the automated-kanban remote module

```
meta-application (Host)
    └── automated-kanban (Remote Module)
         └── KanbanBoard Component
```

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite with Module Federation
- **Styling**: Tailwind CSS
- **Backend**: Convex (real-time database)
- **UI Components**: Custom component library

## 📦 Installation

1. Fork this repository
2. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/meta-application.git
cd meta-application
```

3. Install dependencies:
```bash
npm install
```

4. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and configure:
- **VITE_CONVEX_URL**: Your Convex deployment URL (get from `npx convex dev`)
- **VITE_KANBAN_REMOTE_URL**: URL where automated-kanban is running (default: `http://localhost:3000/assets/remoteEntry.js`)

5. Set up Convex:
```bash
npx convex dev
# This will create a new Convex deployment and show your URL
# Copy the URL to VITE_CONVEX_URL in .env.local
```

5. Run the development server:
```bash
npm run dev
```

## 🎯 Usage

### As a Template

When you fork this repository for a new project:

1. The system will detect it's a fresh installation
2. You'll be guided through an onboarding flow
3. Describe your project and let AI create your board structure
4. Start developing with proper task management from day one

### Module Federation Setup

The meta-application integrates with automated-kanban for the Kanban Board functionality:

1. Clone and run automated-kanban in parallel:
```bash
# In a separate terminal
git clone https://github.com/raquini/automated-kanban.git
cd automated-kanban
npm install
```

2. Choose how to run automated-kanban:

**Option A: Development mode** (with hot reload):
```bash
npm run dev  # Runs on port 3000 by default
# Use: VITE_KANBAN_REMOTE_URL=http://localhost:3000/assets/remoteEntry.js
```

**Option B: Production build** (more stable):
```bash
npm run build
npm run preview  # Runs on port 5179 by default
# Use: VITE_KANBAN_REMOTE_URL=http://localhost:5179/assets/remoteEntry.js
```

3. Update your `.env.local` with the appropriate URL:
```bash
VITE_KANBAN_REMOTE_URL=http://localhost:PORT/assets/remoteEntry.js
```

4. The meta-application will automatically connect to the remote module

## 🔧 Configuration

### Convex Setup

1. Create a Convex project:
```bash
npx convex dev
```

2. Update `.env.local` with your Convex URL:
```
VITE_CONVEX_URL=https://your-project.convex.cloud
```

### Module Federation

Configure remote modules in `vite.config.ts`:
```typescript
federation({
  name: 'metaApplication',
  remotes: {
    automatedKanban: 'http://localhost:5179/assets/remoteEntry.js'
  }
})
```

## 📁 Project Structure

```
meta-application/
├── src/
│   ├── components/     # UI components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility libraries
│   └── App.tsx         # Main application
├── convex/             # Backend functions
├── public/             # Static assets
└── vite.config.ts      # Build configuration
```

## 🚀 Key Components

- **TabInterface** - Manages dual-tab layout
- **KanbanBoard** - Remote module from automated-kanban
- **FirstRunDetector** - Handles fresh fork detection
- **OnboardingFlow** - Guides new project setup

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Related Projects

- [automated-kanban](https://github.com/raquini/automated-kanban) - The Kanban board module

## 💡 Upcoming Features

- [ ] Fresh fork detection and onboarding (Task 105)
- [ ] AI-powered board creation integration (Task 107)
- [ ] Project context initialization (Task 108)
- [ ] Fork configuration reset utility (Task 109)
- [ ] Complete template integration (Task 110)

---

Built with ❤️ using Claude Code