# Testing Guide

Comprehensive testing guide for 2minreview platform.

## Table of Contents

- [Testing Philosophy](#testing-philosophy)
- [Test Types](#test-types)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Test Coverage](#test-coverage)
- [Best Practices](#best-practices)

## Testing Philosophy

We follow a testing pyramid approach:

```
       /\
      /  \       E2E Tests (10%)
     /    \      - Full user journeys
    /------\     - Critical paths
   /        \    
  /          \   Integration Tests (30%)
 /            \  - Component interactions
/--------------\ - API integration
|              |
|              | Unit Tests (60%)
|              | - Functions
|______________| - Components
                 - Utilities
```

### Core Principles

1. **Test Behavior, Not Implementation**: Focus on what the code does, not how it does it
2. **Fast Feedback**: Unit tests should run in milliseconds
3. **Isolation**: Tests should not depend on each other
4. **Readability**: Tests are documentation
5. **Maintainability**: Tests should be easy to update

## Test Types

### Unit Tests

Test individual functions and components in isolation.

**What to Test:**
- Pure functions
- Utility functions
- Component rendering
- Component props
- Event handlers
- State changes

**Example:**
```typescript
// src/lib/__tests__/validation.test.ts
import { describe, it, expect } from 'vitest'
import { validateEmail, validatePhone, validateRating } from '../validation'

describe('validateEmail', () => {
  it('should accept valid email formats', () => {
    expect(validateEmail('user@example.com')).toBe(true)
    expect(validateEmail('first.last@company.co.in')).toBe(true)
    expect(validateEmail('user+tag@domain.org')).toBe(true)
  })

  it('should reject invalid email formats', () => {
    expect(validateEmail('')).toBe(false)
    expect(validateEmail('invalid')).toBe(false)
    expect(validateEmail('user@')).toBe(false)
    expect(validateEmail('@domain.com')).toBe(false)
    expect(validateEmail('user @domain.com')).toBe(false)
  })

  it('should handle edge cases', () => {
    expect(validateEmail(null)).toBe(false)
    expect(validateEmail(undefined)).toBe(false)
    expect(validateEmail('a@b.c')).toBe(true)
  })
})

describe('validatePhone', () => {
  it('should accept valid Indian phone numbers', () => {
    expect(validatePhone('9876543210')).toBe(true)
    expect(validatePhone('+919876543210')).toBe(true)
    expect(validatePhone('919876543210')).toBe(true)
  })

  it('should reject invalid phone numbers', () => {
    expect(validatePhone('123')).toBe(false)
    expect(validatePhone('abcdefghij')).toBe(false)
    expect(validatePhone('1234567890')).toBe(false)
  })
})
```

### Integration Tests

Test how components work together.

**What to Test:**
- Component interactions
- Data flow between components
- Form submissions
- API integration (mocked)

**Example:**
```typescript
// src/components/__tests__/ReviewForm.integration.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReviewForm } from '../ReviewForm'

describe('ReviewForm Integration', () => {
  it('should submit review with all required fields', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    
    render(<ReviewForm onSubmit={onSubmit} />)
    
    // Fill out form
    await user.type(screen.getByLabelText(/college name/i), 'IIT Delhi')
    await user.type(screen.getByLabelText(/course/i), 'Computer Science')
    await user.click(screen.getByLabelText(/5 stars/i))
    await user.type(
      screen.getByLabelText(/your review/i),
      'Excellent faculty and infrastructure. Great learning experience.'
    )
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /submit/i }))
    
    // Verify submission
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        collegeName: 'IIT Delhi',
        course: 'Computer Science',
        rating: 5,
        review: 'Excellent faculty and infrastructure. Great learning experience.',
      })
    })
  })

  it('should show validation errors for incomplete form', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    
    render(<ReviewForm onSubmit={onSubmit} />)
    
    // Try to submit without filling form
    await user.click(screen.getByRole('button', { name: /submit/i }))
    
    // Check for validation errors
    expect(screen.getByText(/college name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/rating is required/i)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('should disable submit button while submitting', async () => {
    const onSubmit = vi.fn(() => new Promise(resolve => setTimeout(resolve, 100)))
    const user = userEvent.setup()
    
    render(<ReviewForm onSubmit={onSubmit} />)
    
    // Fill minimum required fields
    await user.type(screen.getByLabelText(/college name/i), 'IIT Bombay')
    await user.click(screen.getByLabelText(/4 stars/i))
    await user.type(screen.getByLabelText(/your review/i), 'Good college')
    
    const submitButton = screen.getByRole('button', { name: /submit/i })
    await user.click(submitButton)
    
    // Button should be disabled during submission
    expect(submitButton).toBeDisabled()
    
    // Wait for submission to complete
    await waitFor(() => {
      expect(submitButton).not.toBeDisabled()
    })
  })
})
```

### End-to-End Tests

Test complete user journeys through the application.

**What to Test:**
- Critical user paths
- Multi-page workflows
- Real user scenarios

**Example:**
```typescript
// tests/e2e/review-submission.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Review Submission Flow', () => {
  test('complete review submission journey', async ({ page }) => {
    // Navigate to home page
    await page.goto('/')
    await expect(page).toHaveTitle(/2minreview/)
    
    // Click sign in
    await page.click('text=Sign In')
    await expect(page.locator('h1')).toContainText('Welcome Back')
    
    // Log in
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'password123')
    await page.click('button[type="submit"]')
    
    // Wait for dashboard
    await expect(page.locator('text=Dashboard')).toBeVisible()
    
    // Navigate to write review
    await page.click('text=Write Review')
    await expect(page.locator('h1')).toContainText('Write a Review')
    
    // Fill review form
    await page.fill('input[name="collegeName"]', 'IIT Bombay')
    await page.selectOption('select[name="course"]', 'Computer Science')
    await page.click('button[aria-label="5 stars"]')
    await page.fill('textarea[name="review"]', 'Amazing campus facilities and excellent faculty. Highly recommended for aspiring engineers.')
    
    // Add tags
    await page.click('text=Add Tags')
    await page.click('text=Infrastructure')
    await page.click('text=Faculty')
    await page.click('text=Placements')
    
    // Submit review
    await page.click('button:has-text("Submit Review")')
    
    // Verify success message
    await expect(page.locator('text=Review submitted successfully')).toBeVisible()
    await expect(page.locator('text=Under Moderation')).toBeVisible()
    
    // Verify review appears in dashboard
    await page.click('text=My Reviews')
    await expect(page.locator('text=IIT Bombay')).toBeVisible()
    await expect(page.locator('text=Pending Approval')).toBeVisible()
  })

  test('search and read reviews', async ({ page }) => {
    await page.goto('/')
    
    // Use search
    await page.fill('input[placeholder*="Search"]', 'IIT Delhi')
    await page.press('input[placeholder*="Search"]', 'Enter')
    
    // Wait for search results
    await expect(page.locator('text=Search Results')).toBeVisible()
    await expect(page.locator('text=IIT Delhi')).toBeVisible()
    
    // Click on college
    await page.click('text=IIT Delhi')
    
    // View college details
    await expect(page.locator('h1')).toContainText('IIT Delhi')
    await expect(page.locator('text=Reviews')).toBeVisible()
    
    // Read a review
    const firstReview = page.locator('[data-testid="review-card"]').first()
    await expect(firstReview).toBeVisible()
    await firstReview.click()
    
    // Verify review details
    await expect(page.locator('[data-testid="review-detail"]')).toBeVisible()
  })
})
```

### Accessibility Tests

Test accessibility compliance.

**Example:**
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

  it('should have proper heading hierarchy', () => {
    const { container } = render(<Dashboard />)
    const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6')
    
    // Should start with h1
    expect(headings[0].tagName).toBe('H1')
    
    // No skipped heading levels
    for (let i = 1; i < headings.length; i++) {
      const currentLevel = parseInt(headings[i].tagName[1])
      const prevLevel = parseInt(headings[i - 1].tagName[1])
      expect(currentLevel - prevLevel).toBeLessThanOrEqual(1)
    }
  })

  it('should have keyboard navigation', async () => {
    const { container } = render(<Dashboard />)
    const interactiveElements = container.querySelectorAll('button, a, input, select, textarea')
    
    // All interactive elements should be keyboard accessible
    interactiveElements.forEach(el => {
      expect(el).toHaveAttribute('tabindex', expect.anything())
    })
  })
})
```

## Running Tests

### All Tests

```bash
npm test
```

### Unit Tests Only

```bash
npm run test:unit
```

### Integration Tests

```bash
npm run test:integration
```

### E2E Tests

```bash
# Headless mode
npm run test:e2e

# With UI
npm run test:e2e:ui

# Debug mode
npm run test:e2e:debug

# Specific test file
npm run test:e2e -- review-submission.spec.ts
```

### Watch Mode

```bash
npm run test:watch
```

### Coverage Report

```bash
npm run test:coverage
```

### Accessibility Tests

```bash
npm run test:a11y
```

## Writing Tests

### Test Structure

Follow the AAA pattern:
- **Arrange**: Set up test data and environment
- **Act**: Execute the code being tested
- **Assert**: Verify the results

```typescript
it('should calculate average rating', () => {
  // Arrange
  const reviews = [
    { rating: 5 },
    { rating: 4 },
    { rating: 5 },
  ]
  
  // Act
  const average = calculateAverageRating(reviews)
  
  // Assert
  expect(average).toBe(4.67)
})
```

### Test Naming

Use descriptive names that explain what is being tested:

```typescript
// ✅ Good
it('should return true for valid email addresses')
it('should show error message when required field is empty')
it('should disable submit button while form is submitting')

// ❌ Bad
it('validates email')
it('handles errors')
it('works correctly')
```

### Mocking

Mock external dependencies:

```typescript
// Mock API calls
vi.mock('../api', () => ({
  fetchReviews: vi.fn(() => Promise.resolve([
    { id: '1', rating: 5, text: 'Great!' },
  ])),
}))

// Mock Spark KV
vi.mock('@github/spark/hooks', () => ({
  useKV: vi.fn((key, defaultValue) => {
    const [value, setValue] = useState(defaultValue)
    return [value, setValue, vi.fn()]
  }),
}))
```

### Testing Hooks

```typescript
import { renderHook, act } from '@testing-library/react'
import { useReviews } from '../useReviews'

describe('useReviews', () => {
  it('should load reviews on mount', async () => {
    const { result } = renderHook(() => useReviews('college-123'))
    
    expect(result.current.loading).toBe(true)
    
    await act(async () => {
      await waitFor(() => expect(result.current.loading).toBe(false))
    })
    
    expect(result.current.reviews).toHaveLength(5)
  })
})
```

## Test Coverage

### Coverage Targets

- **Overall**: 85%+
- **Critical paths**: 95%+
- **Utility functions**: 100%
- **Components**: 80%+

### Viewing Coverage

```bash
npm run test:coverage
open coverage/index.html
```

### Coverage Report

The coverage report shows:
- Line coverage
- Branch coverage
- Function coverage
- Statement coverage

## Best Practices

### Do's

✅ Test user behavior, not implementation
✅ Use descriptive test names
✅ Keep tests simple and focused
✅ Test edge cases and error conditions
✅ Use data-testid for stable selectors
✅ Mock external dependencies
✅ Clean up after tests
✅ Test accessibility
✅ Use user events over fireEvent

### Don'ts

❌ Don't test implementation details
❌ Don't test third-party libraries
❌ Don't write brittle tests that break easily
❌ Don't skip error cases
❌ Don't use CSS selectors that might change
❌ Don't have tests depend on each other
❌ Don't test too many things in one test

### Common Patterns

**Testing Forms:**
```typescript
it('should handle form submission', async () => {
  const onSubmit = vi.fn()
  const user = userEvent.setup()
  
  render(<MyForm onSubmit={onSubmit} />)
  
  await user.type(screen.getByLabelText(/name/i), 'John Doe')
  await user.type(screen.getByLabelText(/email/i), 'john@example.com')
  await user.click(screen.getByRole('button', { name: /submit/i }))
  
  await waitFor(() => {
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
    })
  })
})
```

**Testing Async Operations:**
```typescript
it('should load data asynchronously', async () => {
  render(<DataComponent />)
  
  expect(screen.getByText(/loading/i)).toBeInTheDocument()
  
  await waitFor(() => {
    expect(screen.getByText(/data loaded/i)).toBeInTheDocument()
  })
  
  expect(screen.queryByText(/loading/i)).not.toBeInTheDocument()
})
```

**Testing Error States:**
```typescript
it('should handle errors gracefully', async () => {
  const mockFetch = vi.fn(() => Promise.reject(new Error('Network error')))
  
  render(<DataComponent fetchData={mockFetch} />)
  
  await waitFor(() => {
    expect(screen.getByText(/error occurred/i)).toBeInTheDocument()
  })
})
```

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
