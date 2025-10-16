# Contributing to 2minreview

First off, thank you for considering contributing to 2minreview! It's people like you that make 2minreview such a great platform for students across India.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Testing Guidelines](#testing-guidelines)
- [Community](#community)

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

### Our Standards

**Positive behaviors:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behaviors:**
- Harassment, trolling, or insulting/derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

## Getting Started

### Prerequisites

Before you begin, ensure you have:
- Node.js 18+ and npm 9+
- Git
- A GitHub account
- Basic knowledge of React, TypeScript, and Tailwind CSS

### Setup Development Environment

1. **Fork the repository**
   ```bash
   # Click the 'Fork' button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/2minreview.git
   cd 2minreview
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/2minreview/platform.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

7. **Verify setup**
   - Open http://localhost:5173
   - Run tests: `npm test`
   - Check linting: `npm run lint`

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

**Good bug reports include:**
- Clear, descriptive title
- Detailed steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (browser, OS, device)
- Error messages or console logs

**Bug Report Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - OS: [e.g. Windows 11, macOS 13]
 - Browser: [e.g. Chrome 120, Safari 17]
 - Device: [e.g. Desktop, iPhone 14]
 - Version: [e.g. 1.0.0]

**Additional context**
Any other relevant information.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues.

**Good enhancement suggestions include:**
- Clear, descriptive title
- Detailed description of the proposed feature
- Explanation of why this would be useful
- Examples from other applications (if applicable)
- Mockups or wireframes (if applicable)

**Feature Request Template:**
```markdown
**Is your feature request related to a problem?**
A clear description of the problem. Ex. I'm always frustrated when [...]

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Other solutions or features you've considered.

**Additional context**
Any other context, screenshots, or mockups.
```

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:
- `good first issue` - Simple issues perfect for beginners
- `help wanted` - Issues that need community assistance
- `documentation` - Improvements or additions to docs

### Pull Requests

1. **Pick or create an issue**
   - Comment on the issue to let others know you're working on it
   - Get approval for large changes before starting

2. **Create a feature branch**
   ```bash
   git checkout -b feature/my-awesome-feature
   ```

3. **Make your changes**
   - Follow the style guidelines
   - Write or update tests
   - Update documentation

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add awesome feature"
   ```

5. **Keep your branch updated**
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/my-awesome-feature
   ```

7. **Open a Pull Request**
   - Use the PR template
   - Link related issues
   - Request reviews from maintainers

## Development Process

### Branch Naming Convention

```
feature/[description]    # New features
bugfix/[description]     # Bug fixes
hotfix/[description]     # Urgent fixes
refactor/[description]   # Code refactoring
docs/[description]       # Documentation
test/[description]       # Test additions/changes
chore/[description]      # Maintenance tasks
```

Examples:
- `feature/ai-recommendations`
- `bugfix/search-filter-reset`
- `docs/api-documentation`

### Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements
- `ci`: CI/CD changes

**Examples:**
```bash
feat(auth): add Google OAuth login
fix(search): resolve filter reset on navigation
docs(readme): update installation instructions
style: format code with Prettier
refactor(dashboard): extract stats logic to hook
test(validation): add email validation tests
perf(images): implement lazy loading
```

**Scope:** Optional, indicates which part of the codebase

**Subject:** 
- Use imperative, present tense: "change" not "changed" or "changes"
- Don't capitalize first letter
- No period at the end
- Maximum 50 characters

### Git Workflow

We use Git Flow:

```
main (production)
  └── develop (integration)
      ├── feature/feature-1
      ├── feature/feature-2
      ├── bugfix/bug-1
      └── hotfix/critical-fix
```

**Workflow:**
1. Create feature branch from `develop`
2. Make changes and commit
3. Push to your fork
4. Create PR to `develop`
5. After review and approval, merge to `develop`
6. Periodically, `develop` is merged to `main` for release

## Pull Request Process

### Before Submitting

Ensure your PR meets these criteria:

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] Tests added/updated and passing
- [ ] No console.logs or debug code
- [ ] Lint checks pass (`npm run lint`)
- [ ] Type checks pass (`npm run type-check`)
- [ ] Build succeeds (`npm run build`)
- [ ] Accessibility tested
- [ ] Mobile responsive (if UI changes)
- [ ] Performance impact considered

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change (fix or feature that would break existing functionality)
- [ ] Documentation update

## Related Issues
Closes #123

## Changes Made
- Added X feature
- Fixed Y bug
- Refactored Z component

## Screenshots (if applicable)
Add screenshots here

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] Added tests
- [ ] All tests pass
- [ ] No breaking changes (or documented)
- [ ] Accessibility tested
- [ ] Mobile responsive
```

### Review Process

1. **Automated Checks**: CI/CD runs automated checks
2. **Code Review**: At least 2 reviewers must approve
3. **Testing**: QA team tests on staging (for large changes)
4. **Approval**: Maintainer approves and merges

**Review Timeline:**
- Initial feedback: 24-48 hours
- Full review: 3-5 business days
- Urgent fixes: Same day

### Addressing Review Comments

- Be open to feedback
- Respond to all comments
- Make requested changes in new commits (don't force push)
- Mark conversations as resolved when addressed
- Request re-review after changes

## Style Guidelines

### TypeScript

**Do:**
```typescript
// Use explicit types for function parameters and returns
function calculateRating(reviews: Review[]): number {
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
}

// Use interfaces for object shapes
interface User {
  id: string
  name: string
  email: string
}

// Use type unions for variants
type Status = 'pending' | 'approved' | 'rejected'
```

**Don't:**
```typescript
// Avoid 'any' type
function processData(data: any) { }  // ❌

// Don't omit return types for exported functions
export function getValue() { }  // ❌

// Don't use 'unknown' when type is knowable
const user: unknown = getUser()  // ❌
```

### React Components

**Do:**
```typescript
// Use functional components with TypeScript
interface ButtonProps {
  variant?: 'primary' | 'secondary'
  onClick?: () => void
  children: React.ReactNode
}

export function Button({ variant = 'primary', onClick, children }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant }))}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

// Extract complex logic to custom hooks
function useReviews(collegeId: string) {
  const [reviews, setReviews] = useKV(`reviews_${collegeId}`, [])
  // ... logic
  return { reviews, addReview, deleteReview }
}
```

**Don't:**
```typescript
// Avoid inline styles
<div style={{ color: 'red' }}>Text</div>  // ❌

// Don't use class components
class Button extends React.Component { }  // ❌

// Avoid deeply nested components
function Parent() {
  function Child() {
    function GrandChild() { }  // ❌
  }
}
```

### CSS/Tailwind

**Do:**
```typescript
// Use Tailwind utility classes
<div className="flex items-center gap-4 p-4 rounded-lg bg-card">

// Use cn() helper for conditional classes
<button className={cn(
  "px-4 py-2 rounded-md",
  variant === 'primary' && "bg-primary text-primary-foreground",
  variant === 'secondary' && "bg-secondary text-secondary-foreground"
)}>

// Use theme variables
:root {
  --primary: oklch(0.45 0.13 264);
}
```

**Don't:**
```typescript
// Avoid arbitrary values when theme values exist
<div className="text-[#1a1a1a]">  // ❌ Use text-foreground

// Don't mix Tailwind with inline styles
<div className="p-4" style={{ padding: '16px' }}>  // ❌

// Avoid overly long className strings
<div className="absolute top-0 left-0 right-0 bottom-0 ...">  // ❌ Extract to component
```

### File Organization

```
src/
  components/
    auth/
      LoginForm.tsx
      SignupForm.tsx
      __tests__/
        LoginForm.test.tsx
    ui/
      button.tsx
      card.tsx
  hooks/
    use-auth.ts
    use-reviews.ts
  lib/
    api.ts
    utils.ts
    validation.ts
    __tests__/
      validation.test.ts
```

**Naming Conventions:**
- Components: PascalCase (`UserProfile.tsx`)
- Hooks: camelCase with 'use' prefix (`useAuth.ts`)
- Utils: camelCase (`formatDate.ts`)
- Constants: UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- Types/Interfaces: PascalCase (`interface UserData`)

## Testing Guidelines

### Test Coverage

Aim for 85%+ coverage on:
- Utility functions: 100%
- Critical components: 90%
- Other components: 80%
- Hooks: 90%

### Unit Tests

```typescript
// src/lib/__tests__/validation.test.ts
import { describe, it, expect } from 'vitest'
import { validateEmail } from '../validation'

describe('validateEmail', () => {
  it('should accept valid emails', () => {
    expect(validateEmail('user@example.com')).toBe(true)
  })

  it('should reject invalid emails', () => {
    expect(validateEmail('invalid')).toBe(false)
  })
})
```

### Component Tests

```typescript
// src/components/__tests__/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '../Button'

describe('Button', () => {
  it('should render children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('should call onClick when clicked', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click me</Button>)
    fireEvent.click(screen.getByText('Click me'))
    expect(onClick).toHaveBeenCalled()
  })
})
```

### Test Best Practices

**Do:**
- Test behavior, not implementation
- Use meaningful test descriptions
- Test edge cases
- Mock external dependencies
- Clean up after tests

**Don't:**
- Don't test implementation details
- Don't test third-party libraries
- Don't write brittle tests
- Don't skip error cases

## Community

### Getting Help

- **Documentation**: [docs.2minreview.in](https://docs.2minreview.in)
- **GitHub Discussions**: Ask questions, share ideas
- **Discord**: Real-time chat with community
- **Email**: dev@2minreview.in

### Recognition

Contributors are recognized in:
- README.md contributors section
- Release notes
- Annual contributor highlights
- Special badges on platform (for significant contributions)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Don't hesitate to ask! We're here to help:
- Open a discussion on GitHub
- Email: dev@2minreview.in
- Tag @maintainers in issues

Thank you for contributing to 2minreview! 🎉
