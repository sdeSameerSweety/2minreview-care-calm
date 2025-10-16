# Deployment Guide

This guide covers the deployment process for 2minreview across different environments.

## Table of Contents

- [Overview](#overview)
- [Environments](#environments)
- [CI/CD Pipeline](#cicd-pipeline)
- [Deployment Process](#deployment-process)
- [Rollback Procedures](#rollback-procedures)
- [Monitoring](#monitoring)
- [Troubleshooting](#troubleshooting)

## Overview

2minreview uses a multi-stage deployment pipeline with automated CI/CD through GitHub Actions. The deployment process ensures:

- ✅ Code quality through automated testing
- ✅ Zero-downtime deployments
- ✅ Easy rollback capabilities
- ✅ Comprehensive monitoring
- ✅ Security scanning

## Environments

### Development (Local)

**URL**: `http://localhost:5173`

**Purpose**: Local development and testing

**Setup**:
```bash
npm install
npm run dev
```

**Features**:
- Hot module replacement
- Source maps enabled
- Development tools available
- Mock API responses

---

### Staging

**URL**: `https://staging.2minreview.in`

**Purpose**: Pre-production testing and QA

**Deployment**: Automatic on merge to `develop` branch

**Features**:
- Production-like environment
- Test data only
- E2E test target
- Performance profiling enabled
- Error tracking enabled

**Configuration**:
```env
VITE_APP_ENV=staging
VITE_APP_URL=https://staging.2minreview.in
VITE_API_BASE_URL=https://api-staging.2minreview.in
VITE_ENABLE_ANALYTICS=false
```

---

### Production

**URL**: `https://www.2minreview.in`

**Purpose**: Live application serving users

**Deployment**: Manual approval required after staging validation

**Features**:
- Optimized builds
- CDN distribution
- Full monitoring
- Error tracking
- Analytics enabled

**Configuration**:
```env
VITE_APP_ENV=production
VITE_APP_URL=https://www.2minreview.in
VITE_API_BASE_URL=https://api.2minreview.in
VITE_ENABLE_ANALYTICS=true
```

## CI/CD Pipeline

### Pipeline Architecture

```
┌─────────────┐
│  Push Code  │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  Lint & Format      │
│  - ESLint           │
│  - Prettier         │
│  - TypeScript check │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Unit Tests         │
│  - Vitest           │
│  - Coverage 85%+    │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Build              │
│  - Production build │
│  - Bundle analysis  │
│  - Size check       │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Integration Tests  │
│  - Component tests  │
│  - API mock tests   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Deploy to Staging  │
│  (auto on develop)  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  E2E Tests          │
│  - Playwright       │
│  - Full user flows  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Performance Audit  │
│  - Lighthouse CI    │
│  - Core Web Vitals  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Security Scan      │
│  - npm audit        │
│  - Dependency check │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Manual Approval    │
│  (team lead only)   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Deploy Production  │
│  - Blue-green       │
│  - Health checks    │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Post-Deploy Tests  │
│  - Smoke tests      │
│  - Monitoring setup │
└─────────────────────┘
```

### GitHub Actions Workflows

#### Main CI/CD Workflow

Located at `.github/workflows/ci-cd.yml`

**Triggers**:
- Push to `develop` or `main`
- Pull requests to `develop` or `main`

**Jobs**:
1. **lint**: Code quality checks
2. **test**: Run all tests
3. **build**: Create production bundle
4. **deploy-staging**: Deploy to staging (develop branch only)
5. **e2e**: Run E2E tests on staging
6. **deploy-production**: Deploy to production (main branch, manual approval)

#### Nightly Tests

Located at `.github/workflows/nightly.yml`

**Triggers**:
- Scheduled (every day at 2 AM UTC)

**Jobs**:
- Full E2E test suite
- Performance benchmarks
- Security scans
- Dependency updates check

#### Security Scan

Located at `.github/workflows/security.yml`

**Triggers**:
- Push to any branch
- Scheduled (weekly)

**Jobs**:
- npm audit
- Dependency vulnerability scan
- OWASP ZAP scan (staging)

## Deployment Process

### Staging Deployment (Automatic)

When code is merged to `develop`:

1. **Automated Checks Run**:
   ```bash
   ✓ Linting and formatting
   ✓ Type checking
   ✓ Unit tests (85%+ coverage)
   ✓ Integration tests
   ✓ Build creation
   ```

2. **Deploy to Staging**:
   - Build is uploaded to staging server
   - Health check performed
   - Previous version kept for rollback

3. **Post-Deploy Tests**:
   - E2E tests run against staging
   - Performance audit with Lighthouse
   - Smoke tests verify critical paths

4. **Notification**:
   - Team notified in Slack
   - Staging URL shared for manual testing

**Manual Testing on Staging**:
```bash
# Access staging environment
open https://staging.2minreview.in

# Run manual test checklist
- [ ] Login/logout flow
- [ ] Review submission
- [ ] Search functionality
- [ ] AI assistant
- [ ] Mobile responsiveness
- [ ] Critical user paths
```

### Production Deployment (Manual Approval)

When ready to deploy to production:

1. **Create Release PR**:
   ```bash
   git checkout main
   git pull origin main
   git merge develop
   git push origin main
   ```

2. **Automatic Pre-checks**:
   ```bash
   ✓ All staging tests passed
   ✓ No blocking bugs
   ✓ Performance metrics acceptable
   ✓ Security scans clean
   ```

3. **Manual Approval Required**:
   - Team lead reviews changes
   - Checks staging environment
   - Approves deployment in GitHub Actions

4. **Blue-Green Deployment**:
   ```
   Blue (Current Production)  ←─ Users
   Green (New Version)        ←─ Deploy & Test
   
   After health checks pass:
   
   Blue (Old Version)         ←─ Kept for rollback
   Green (New Version)        ←─ Users (switch)
   ```

5. **Health Checks**:
   ```bash
   ✓ Application starts successfully
   ✓ API endpoints respond
   ✓ Database connectivity
   ✓ No immediate errors
   ```

6. **Gradual Rollout** (Optional):
   - 10% traffic for 5 minutes
   - 50% traffic for 10 minutes
   - 100% traffic if metrics healthy

7. **Post-Deploy**:
   - Monitor error rates
   - Check performance metrics
   - Verify critical features
   - Announce release

### Deployment Commands

```bash
# Manual staging deploy (if needed)
npm run deploy:staging

# Manual production deploy (after approval)
npm run deploy:production

# Deploy specific version
npm run deploy:production -- --version=v1.2.3

# Deploy with feature flag
npm run deploy:production -- --flags="NEW_FEATURE=true"
```

## Rollback Procedures

### Automatic Rollback

Triggers automatic rollback if:
- Error rate > 5% for 5 minutes
- Critical API failures
- Health check failures
- Response time > 5s consistently

### Manual Rollback

#### Quick Rollback (< 2 minutes)

```bash
# Rollback to previous production version
npm run rollback:production

# Or use GitHub Actions
# 1. Go to Actions tab
# 2. Select "Rollback Production"
# 3. Click "Run workflow"
# 4. Select previous version
# 5. Confirm
```

#### Rollback Process

1. **Identify Issue**:
   - Check monitoring dashboards
   - Review error logs
   - Verify scope of impact

2. **Decision to Rollback**:
   - Notify team
   - Document reason
   - Execute rollback

3. **Execute Rollback**:
   ```bash
   # Switch traffic back to blue environment
   npm run rollback:production
   ```

4. **Verify Rollback**:
   ```bash
   ✓ Application loads correctly
   ✓ Error rate normalized
   ✓ Users can access platform
   ✓ Critical features working
   ```

5. **Post-Rollback**:
   - Incident report created
   - Root cause analysis
   - Fix identified issue
   - Re-deploy when ready

### Rollback Scenarios

#### Scenario 1: Critical Bug Found

```bash
# Immediately rollback
npm run rollback:production --immediate

# Verify
curl https://www.2minreview.in/health
```

#### Scenario 2: Performance Degradation

```bash
# Check metrics first
npm run metrics:production

# Rollback if concerning
npm run rollback:production

# Investigate
npm run logs:production --since=30m
```

#### Scenario 3: Partial Feature Rollback

```bash
# Disable feature flag without full rollback
npm run feature:disable FEATURE_NAME

# Or deploy hotfix
git checkout main
git cherry-pick <fix-commit>
npm run deploy:hotfix
```

## Monitoring

### Real-Time Monitoring

**Error Tracking** (Sentry):
- Captures JavaScript errors
- API failures
- User interactions
- Stack traces

**Performance Monitoring**:
- Core Web Vitals
  - LCP (Largest Contentful Paint) < 2.5s
  - FID (First Input Delay) < 100ms
  - CLS (Cumulative Layout Shift) < 0.1
- Response times
- Resource loading
- API latency

**User Analytics**:
- Page views
- User flows
- Feature usage
- Conversion rates

### Monitoring Dashboards

#### Application Health Dashboard

**Metrics**:
- Uptime (target: 99.9%)
- Error rate (target: < 0.1%)
- Response time (target: < 1s)
- Active users
- API success rate

**Access**: https://monitoring.2minreview.in/health

#### Performance Dashboard

**Metrics**:
- Lighthouse scores
- Core Web Vitals
- Bundle sizes
- Cache hit rates
- CDN performance

**Access**: https://monitoring.2minreview.in/performance

### Alerts

**Critical Alerts** (Immediate Action):
- Application down
- Error rate > 5%
- Database connectivity lost
- API failure rate > 10%

**Warning Alerts** (Investigation Needed):
- Error rate > 1%
- Response time > 3s
- Memory usage > 80%
- Disk usage > 90%

**Info Alerts** (Monitoring):
- New deployment completed
- Scheduled maintenance
- Traffic spikes
- Feature flag changes

### Alert Channels

- **Slack**: #alerts-production
- **Email**: ops@2minreview.in
- **SMS**: Critical alerts only
- **PagerDuty**: On-call engineer

## Troubleshooting

### Common Issues

#### Build Failures

**Symptom**: CI/CD pipeline fails at build step

**Diagnosis**:
```bash
# Check build locally
npm run build

# Check TypeScript errors
npm run type-check

# Check for dependency issues
npm audit
```

**Solutions**:
- Fix TypeScript errors
- Update dependencies
- Check environment variables
- Clear node_modules and reinstall

#### Test Failures

**Symptom**: Tests fail in CI but pass locally

**Diagnosis**:
```bash
# Run tests in CI mode
CI=true npm test

# Check for timing issues
npm run test -- --no-timeout

# Check for environment differences
npm run test:debug
```

**Solutions**:
- Fix timing issues in tests
- Mock external dependencies
- Ensure test isolation
- Update test environment

#### Deployment Failures

**Symptom**: Deployment fails after build

**Diagnosis**:
```bash
# Check deployment logs
npm run logs:deploy

# Verify build artifacts
ls -la dist/

# Test build locally
npm run preview
```

**Solutions**:
- Check environment variables
- Verify deployment credentials
- Check disk space on server
- Review deployment logs

#### Performance Degradation

**Symptom**: Slow response times after deployment

**Diagnosis**:
```bash
# Check Lighthouse scores
npm run lighthouse

# Profile bundle size
npm run build:analyze

# Check resource loading
npm run perf:check
```

**Solutions**:
- Optimize bundle size
- Enable compression
- Add caching headers
- Optimize images
- Consider rollback if severe

### Debug Tools

```bash
# View production logs
npm run logs:production -- --tail=100

# Check application metrics
npm run metrics:check

# Test production build locally
npm run build
npm run preview

# Profile performance
npm run profile

# Analyze bundle
npm run build:analyze
```

### Emergency Contacts

**On-Call Engineer**: +91-XXXX-XXXX-XX
**Team Lead**: lead@2minreview.in
**DevOps**: devops@2minreview.in
**Emergency**: emergency@2minreview.in

### Incident Response

1. **Detect**: Monitoring alerts or user reports
2. **Assess**: Determine severity and impact
3. **Respond**: 
   - Critical: Immediate rollback
   - High: Deploy hotfix within 1 hour
   - Medium: Fix in next release
   - Low: Add to backlog
4. **Resolve**: Fix issue and deploy
5. **Review**: Post-mortem and prevention

## Best Practices

### Pre-Deployment Checklist

- [ ] All tests pass
- [ ] Code review approved
- [ ] Staging tested thoroughly
- [ ] Performance acceptable
- [ ] No breaking changes (or documented)
- [ ] Database migrations tested
- [ ] Rollback plan ready
- [ ] Team notified
- [ ] Documentation updated
- [ ] Monitoring configured

### Post-Deployment Checklist

- [ ] Health checks passed
- [ ] Error rates normal
- [ ] Performance metrics good
- [ ] Critical paths verified
- [ ] Monitoring active
- [ ] Team notified
- [ ] Release notes published
- [ ] Documentation updated

### Deployment Windows

**Recommended Times**:
- Tuesday-Thursday, 10 AM - 4 PM IST
- Avoid Fridays, weekends, holidays
- Avoid high-traffic periods

**Emergency Deployments**:
- Security fixes: Immediate
- Critical bugs: Within 1 hour
- High-priority bugs: Within 4 hours

## Resources

- **Deployment Dashboard**: https://deploy.2minreview.in
- **Monitoring**: https://monitoring.2minreview.in
- **Documentation**: https://docs.2minreview.in/deployment
- **Runbooks**: https://docs.2minreview.in/runbooks

## Support

For deployment questions:
- **Slack**: #deployments
- **Email**: devops@2minreview.in
- **Documentation**: See runbooks for specific scenarios
