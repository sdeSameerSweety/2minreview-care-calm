# 2minreview - India's Most Trusted Career Transformation Platform

![2minreview Logo](./public/logo.png)

[![Build Status](https://github.com/2minreview/platform/workflows/CI/badge.svg)](https://github.com/2minreview/platform/actions)
[![Coverage](https://img.shields.io/badge/coverage-85%25-brightgreen)](./coverage)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Transform your career with authentic reviews, AI-powered guidance, and a supportive community. 2minreview is India's most trusted platform for students and professionals seeking honest insights about colleges, courses, and career paths.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/2minreview/platform.git
cd platform

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## 🛠 Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animations
- **shadcn/ui** - Component library
- **React Hook Form** - Form management
- **Zod** - Schema validation

### State Management
- **Spark KV** - Persistent key-value storage
- **React Query** - Server state management

### Testing
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing
- **Playwright** - E2E testing
- **axe-core** - Accessibility testing

### Development Tools
- **ESLint** - Linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

### Performance & Monitoring
- **Lighthouse CI** - Performance monitoring
- **Sentry** - Error tracking
- **Web Vitals** - Performance metrics

## ✨ Features

### Core Features
- 🔍 **Advanced Search** - Find colleges, courses, and reviews with powerful filters
- ⭐ **Authentic Reviews** - Student-verified reviews with moderation
- 🤖 **AI Assistant** - Personalized career guidance using GPT-4
- 👥 **Study Circles** - Private communities for students
- 📊 **Analytics Dashboard** - Track review performance and engagement
- 🔔 **Smart Notifications** - Real-time updates and reminders
- 💰 **Flexible Pricing** - Free, Pro, and Premium tiers

### Technical Features
- 📱 **PWA Support** - Installable progressive web app
- ♿ **WCAG 2.1 AA Compliant** - Fully accessible
- 🌐 **Bilingual** - English and Hindi support
- 🔒 **Security Hardened** - XSS, CSRF, and injection protection
- ⚡ **Performance Optimized** - 95+ Lighthouse scores
- 📈 **SEO Optimized** - Server-side rendering ready

## 📁 Project Structure

```
2minreview/
├── .github/
│   └── workflows/          # GitHub Actions CI/CD
├── docs/                   # Documentation
│   ├── api/               # API documentation
│   ├── architecture/      # System design docs
│   └── guides/            # User guides
├── public/                # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn components
│   │   ├── auth/         # Authentication
│   │   ├── dashboard/    # Dashboard views
│   │   ├── reviews/      # Review components
│   │   └── ...
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and helpers
│   │   ├── auth.ts       # Authentication logic
│   │   ├── api.ts        # API client
│   │   ├── validation.ts # Validators
│   │   └── utils.ts      # Utility functions
│   ├── styles/           # Global styles
│   ├── App.tsx           # Root component
│   └── main.tsx          # Entry point
├── tests/
│   ├── unit/             # Unit tests
│   ├── integration/      # Integration tests
│   └── e2e/              # End-to-end tests
├── .env.example          # Environment variables template
├── CHANGELOG.md          # Version history
├── CONTRIBUTING.md       # Contribution guidelines
├── DEPLOYMENT.md         # Deployment guide
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
└── vite.config.ts        # Vite configuration
```

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev              # Start dev server (localhost:5173)
npm run dev:debug        # Dev server with debugging enabled

# Building
npm run build            # Production build
npm run build:analyze    # Build with bundle analysis
npm run preview          # Preview production build

# Testing
npm run test             # Run all tests
npm run test:unit        # Unit tests only
npm run test:integration # Integration tests
npm run test:e2e         # End-to-end tests
npm run test:coverage    # Generate coverage report
npm run test:watch       # Watch mode for development

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Auto-fix linting issues
npm run format           # Format code with Prettier
npm run type-check       # TypeScript type checking

# Performance
npm run lighthouse       # Run Lighthouse audit
npm run bundle-size      # Check bundle size

# Accessibility
npm run a11y             # Run accessibility audit
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# App Configuration
VITE_APP_NAME=2minreview
VITE_APP_URL=https://2minreview.in
VITE_API_BASE_URL=https://api.2minreview.in

# Feature Flags
VITE_ENABLE_AI_ASSISTANT=true
VITE_ENABLE_STUDY_CIRCLES=true
VITE_ENABLE_ANALYTICS=true

# External Services (if needed in future)
# VITE_SENTRY_DSN=your-sentry-dsn
# VITE_GOOGLE_ANALYTICS_ID=your-ga-id

# Development
VITE_DEV_MODE=true
VITE_MOCK_API=false
```

### Coding Standards

#### TypeScript
- Use TypeScript for all new files
- Define interfaces for all props and data structures
- Avoid `any` types - use `unknown` or proper types
- Use type inference where appropriate

#### React Components
- Use functional components with hooks
- Extract complex logic into custom hooks
- Keep components focused and single-purpose
- Use proper prop types and JSDoc comments

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  children: React.ReactNode
}

export function Button({ variant = 'primary', size = 'md', onClick, children }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }))}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
```

#### State Management
- Use `useKV` for persistent data (user preferences, saved items)
- Use `useState` for transient UI state
- Never use localStorage directly

```typescript
// Persistent data
const [favorites, setFavorites] = useKV('user_favorites', [])

// Transient UI state
const [isOpen, setIsOpen] = useState(false)
```

#### Styling
- Use Tailwind utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing (4px base unit)
- Use theme colors from CSS variables

### Git Workflow

We follow a Git Flow branching strategy:

```
main              # Production-ready code
  ├── develop     # Integration branch
      ├── feature/user-dashboard
      ├── feature/ai-assistant
      ├── bugfix/search-performance
      └── hotfix/security-patch
```

#### Branch Naming
- `feature/[name]` - New features
- `bugfix/[name]` - Bug fixes
- `hotfix/[name]` - Urgent production fixes
- `refactor/[name]` - Code refactoring
- `docs/[name]` - Documentation updates

#### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add AI-powered college recommendations
fix: resolve search filter reset issue
docs: update API documentation
style: format code with Prettier
refactor: extract review card logic to hook
test: add unit tests for validation functions
perf: optimize image loading with lazy loading
chore: update dependencies
```

### Code Review Checklist

Before submitting a PR, ensure:

- [ ] Code follows style guidelines
- [ ] All tests pass (`npm test`)
- [ ] New tests added for new features
- [ ] TypeScript types are properly defined
- [ ] No console.logs or debugging code
- [ ] Accessibility tested (keyboard nav, screen readers)
- [ ] Mobile responsive
- [ ] Performance impact considered
- [ ] Documentation updated
- [ ] PR description is clear and complete

## 🧪 Testing

### Testing Philosophy

We maintain high test coverage (85%+) with a focus on:
- Critical user paths
- Complex business logic
- Utility functions
- Component interactions

### Unit Tests

Located in `src/**/__tests__/` alongside source files.

```typescript
// src/lib/__tests__/validation.test.ts
import { describe, it, expect } from 'vitest'
import { validateEmail, validatePhone } from '../validation'

describe('validateEmail', () => {
  it('should validate correct email formats', () => {
    expect(validateEmail('user@example.com')).toBe(true)
    expect(validateEmail('user.name+tag@example.co.in')).toBe(true)
  })

  it('should reject invalid email formats', () => {
    expect(validateEmail('invalid')).toBe(false)
    expect(validateEmail('user@')).toBe(false)
    expect(validateEmail('@example.com')).toBe(false)
  })
})
```

Run unit tests:
```bash
npm run test:unit           # Run once
npm run test:unit -- --watch # Watch mode
npm run test:coverage       # With coverage report
```

### Integration Tests

Test component interactions and data flow.

```typescript
// src/components/__tests__/ReviewForm.integration.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ReviewForm } from '../ReviewForm'

describe('ReviewForm Integration', () => {
  it('should submit review successfully', async () => {
    const onSubmit = vi.fn()
    render(<ReviewForm onSubmit={onSubmit} />)
    
    fireEvent.change(screen.getByLabelText('College Name'), {
      target: { value: 'IIT Delhi' }
    })
    fireEvent.change(screen.getByLabelText('Rating'), {
      target: { value: '5' }
    })
    fireEvent.change(screen.getByLabelText('Review'), {
      target: { value: 'Excellent college with great faculty' }
    })
    
    fireEvent.click(screen.getByRole('button', { name: 'Submit Review' }))
    
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        collegeName: 'IIT Delhi',
        rating: 5,
        review: 'Excellent college with great faculty'
      })
    })
  })
})
```

### End-to-End Tests

Located in `tests/e2e/` using Playwright.

```typescript
// tests/e2e/review-flow.spec.ts
import { test, expect } from '@playwright/test'

test('complete review submission flow', async ({ page }) => {
  await page.goto('/')
  
  // Navigate to login
  await page.click('text=Sign In')
  
  // Fill login form
  await page.fill('input[name="email"]', 'test@example.com')
  await page.fill('input[name="password"]', 'password123')
  await page.click('button[type="submit"]')
  
  // Wait for dashboard
  await expect(page.locator('text=Dashboard')).toBeVisible()
  
  // Navigate to write review
  await page.click('text=Write Review')
  
  // Fill review form
  await page.fill('input[name="collegeName"]', 'IIT Bombay')
  await page.click('button[aria-label="5 stars"]')
  await page.fill('textarea[name="review"]', 'Amazing campus and faculty')
  
  // Submit
  await page.click('button:has-text("Submit Review")')
  
  // Verify success
  await expect(page.locator('text=Review submitted successfully')).toBeVisible()
})
```

Run E2E tests:
```bash
npm run test:e2e           # Headless mode
npm run test:e2e:ui        # With UI
npm run test:e2e:debug     # Debug mode
```

### Accessibility Tests

Automated accessibility testing with axe-core:

```typescript
// src/components/__tests__/Dashboard.a11y.test.tsx
import { render } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { Dashboard } from '../Dashboard'

expect.extend(toHaveNoViolations)

describe('Dashboard Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(<Dashboard />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})
```

### Visual Regression Tests

We use Percy for visual regression testing (configured in CI/CD).

### Performance Tests

Lighthouse CI runs on every deploy:

```javascript
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:5173'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 1.0 }],
        'categories:seo': ['error', { minScore: 0.9 }],
      },
    },
  },
}
```

## 🚀 Deployment

### Environments

- **Development**: Local development (`localhost:5173`)
- **Staging**: Pre-production testing (`staging.2minreview.in`)
- **Production**: Live application (`www.2minreview.in`)

### CI/CD Pipeline

We use GitHub Actions for continuous integration and deployment.

#### Pipeline Stages

1. **Lint & Format** - Code quality checks
2. **Type Check** - TypeScript validation
3. **Unit Tests** - Fast component/function tests
4. **Build** - Production bundle creation
5. **Integration Tests** - Component interaction tests
6. **Deploy to Staging** - Auto-deploy on main branch
7. **E2E Tests** - Full user journey tests on staging
8. **Performance Audit** - Lighthouse CI
9. **Deploy to Production** - Manual approval required

#### Deployment Process

**Staging (Automatic)**
```bash
git checkout develop
git merge feature/my-feature
git push origin develop
# CI/CD automatically deploys to staging
```

**Production (Manual Approval)**
```bash
git checkout main
git merge develop
git tag v1.2.3
git push origin main --tags
# CI/CD requires approval before deploying to production
```

### Rollback Plan

In case of critical issues:

1. **Quick Rollback**: Revert to previous deployment (< 2 minutes)
   ```bash
   npm run rollback:production
   ```

2. **Git Revert**: For code issues
   ```bash
   git revert <commit-hash>
   git push origin main
   ```

3. **Version Restore**: Keep last 3 production builds available

### Monitoring

**Error Tracking**: Sentry captures and reports errors in real-time.

**Performance Monitoring**: Track Core Web Vitals:
- Largest Contentful Paint (LCP) < 2.5s
- First Input Delay (FID) < 100ms
- Cumulative Layout Shift (CLS) < 0.1

**Alerting**: Automatic alerts for:
- Error rate > 1%
- Response time > 3s
- Uptime < 99.9%

## 📚 API Documentation

API documentation is available at `/docs/api/` and includes:

### Authentication Endpoints

```
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
POST /api/auth/forgot-password
POST /api/auth/reset-password
```

### Review Endpoints

```
GET    /api/reviews              # List reviews
POST   /api/reviews              # Create review
GET    /api/reviews/:id          # Get review
PUT    /api/reviews/:id          # Update review
DELETE /api/reviews/:id          # Delete review
POST   /api/reviews/:id/like     # Like review
POST   /api/reviews/:id/report   # Report review
```

### Search Endpoints

```
GET /api/search/colleges         # Search colleges
GET /api/search/reviews          # Search reviews
GET /api/search/suggestions      # Autocomplete
```

For complete API documentation, see [API_DOCS.md](./docs/api/API_DOCS.md)

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Quick Contribution Guide

1. **Fork** the repository
2. **Clone** your fork
3. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
4. **Make** your changes
5. **Test** thoroughly (`npm test`)
6. **Commit** with conventional commit message
7. **Push** to your fork
8. **Open** a Pull Request

### Development Setup for Contributors

```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/2minreview.git
cd 2minreview

# Add upstream remote
git remote add upstream https://github.com/2minreview/platform.git

# Install dependencies
npm install

# Create feature branch
git checkout -b feature/my-feature

# Make changes and test
npm run dev
npm test

# Commit and push
git add .
git commit -m "feat: add amazing feature"
git push origin feature/my-feature
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 📞 Support

- **Documentation**: [docs.2minreview.in](https://docs.2minreview.in)
- **Email**: support@2minreview.in
- **GitHub Issues**: [Report a bug](https://github.com/2minreview/platform/issues)
- **Twitter**: [@2minreview](https://twitter.com/2minreview)

## 🙏 Acknowledgments

- shadcn for the amazing component library
- Tailwind Labs for Tailwind CSS
- The React team for React 19
- All our contributors and users

---

**Built with ❤️ in India for students everywhere**
