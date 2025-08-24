# Task Manager Pro

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Convex](https://img.shields.io/badge/Convex-FF5E5B?style=for-the-badge&logo=convex&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A comprehensive task management application that helps teams collaborate effectively with real-time updates, AI-powered prioritization, and advanced analytics.

## 🚀 Features

- ✨ Real-time collaborative task boards
- ✨ AI-powered task prioritization
- ✨ Advanced analytics and reporting
- ✨ Custom workflows and automation
- ✨ Integration with popular tools

## 🏗️ Architecture

The application follows a clean architecture pattern with React components for the UI, Convex for real-time backend operations, and Module Federation for scalable micro-frontend deployment. The system is designed for high availability and seamless collaboration.

## 🛠️ Tech Stack

- **Frontend**: React 19 with TypeScript 5.0
- **Build Tool**: Vite 5.4
- **Backend**: Convex (real-time, reactive database)
- **Styling**: Tailwind CSS 3.0
- **Module Federation**: Webpack for micro-frontend architecture
- **Testing**: Vitest for unit tests, React Testing Library
- **Code Quality**: ESLint, Prettier, TypeScript strict mode

## 📋 Prerequisites

- Node.js 18+ and npm 9+
- Git for version control
- A Convex account (free tier available at [convex.dev](https://convex.dev))
- (Optional) GitHub account for repository management

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/task-manager-pro
cd task-manager-pro
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Convex Configuration (Required)
VITE_CONVEX_URL=your_convex_deployment_url

# Module Federation (Required if using automated-kanban)
VITE_KANBAN_REMOTE_URL=http://localhost:3000/assets/remoteEntry.js

# AI Configuration (Optional)
VITE_ANTHROPIC_API_KEY=your_api_key_here

# GitHub Integration (Optional)
GITHUB_TOKEN=your_github_token
```

### 4. Set Up Convex

Initialize your Convex backend:

```bash
npx convex dev
```

This will:
- Create a new Convex project (if needed)
- Generate the deployment URL
- Start the Convex development server

### 5. Start the Development Server

In a new terminal:

```bash
npm run dev
```

Your application will be available at `http://localhost:3001`

## 💻 Development

### Available Scripts

```bash
npm run dev           # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run unit tests
npm run test:coverage # Generate coverage report
npm run lint         # Run ESLint
npm run type-check   # TypeScript validation
```

### Convex Commands

```bash
npx convex dev       # Start Convex in development mode
npx convex deploy    # Deploy to production
npx convex dashboard # Open Convex dashboard
npx convex logs      # View function logs
```

## 🧪 Testing

This project maintains high testing standards:
- **Unit Tests**: 95% coverage minimum
- **Integration Tests**: Critical user flows
- **Type Safety**: Strict TypeScript configuration

Run tests:

```bash
npm run test              # Run all tests
npm run test:unit        # Unit tests only
npm run test:integration # Integration tests only
npm run test:coverage    # Generate coverage report
```

## 📦 Project Structure

```
task-manager-pro/
├── src/
│   ├── components/      # React components
│   ├── services/        # Business logic
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript definitions
│   └── templates/      # File templates
├── convex/             # Convex backend
│   ├── _generated/     # Auto-generated files
│   └── *.ts           # Backend functions
├── public/            # Static assets
└── .agent/           # AI workflow instructions
```

## 🔧 Configuration

### Environment Variables

All environment variables are prefixed with `VITE_` for Vite compatibility:

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_CONVEX_URL` | Yes | Convex deployment URL |
| `VITE_KANBAN_REMOTE_URL` | Conditional | Module federation endpoint |
| `VITE_ANTHROPIC_API_KEY` | No | Claude API key for AI features |
| `GITHUB_TOKEN` | No | GitHub personal access token |

### Module Federation

If using with automated-kanban:

1. Clone and run automated-kanban on port 3000
2. Set `VITE_KANBAN_REMOTE_URL` in `.env.local`
3. The kanban board will be available in your app

## 🚢 Deployment

### Production Build

```bash
npm run build
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/task-manager-pro)

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/task-manager-pro)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm run test`
5. Commit: `git commit -m 'feat: add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions or changes
- `chore:` Maintenance tasks

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org/)
- Powered by [Convex](https://convex.dev) for real-time backend
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Module Federation via [Webpack](https://webpack.js.org/concepts/module-federation/)

## 📞 Support

- 📧 Email: support@example.com
- 💬 Discord: [Join Discord](#)
- 📖 Documentation: [Documentation](#)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/task-manager-pro/issues)

## 🚀 Roadmap

- [ ] Add drag and drop
- [ ] Dark mode support
- [ ] Export to PDF

---

Built with ❤️ using meta-application template