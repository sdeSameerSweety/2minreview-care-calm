# Mobile Features Implementation Guide

This document explains how to use the mobile-optimized components and features in 2minreview.

## Components

### Mobile Layout Components

#### MobileLayout
Main wrapper component that provides mobile-first layout with bottom navigation, top bar, and hamburger menu.

```tsx
import { MobileLayout } from '@/components/mobile'

<MobileLayout
  activeTab="home"
  onTabChange={(tab) => setActiveTab(tab)}
  user={{ name: 'User', email: 'user@email.com' }}
  onSettingsClick={() => {}}
  onHelpClick={() => {}}
  onLogoutClick={() => {}}
  onNotificationClick={() => {}}
  notificationCount={3}
>
  {/* Your content */}
</MobileLayout>
```

#### MobileBottomNav
Bottom tab navigation with 5 tabs: Home, Discover, AI, Community, Profile

```tsx
import { MobileBottomNav } from '@/components/mobile'

<MobileBottomNav
  activeTab="home"
  onTabChange={(tab) => console.log(tab)}
  notificationCount={3}
/>
```

#### MobileTopBar
Top bar with logo and notification bell

```tsx
import { MobileTopBar } from '@/components/mobile'

<MobileTopBar
  notificationCount={3}
  onNotificationClick={() => {}}
/>
```

#### MobileMenu
Slide-in hamburger menu from the left

```tsx
import { MobileMenu } from '@/components/mobile'

<MobileMenu
  open={menuOpen}
  onOpenChange={setMenuOpen}
  user={{ name: 'User', email: 'user@email.com' }}
  onSettingsClick={() => {}}
  onHelpClick={() => {}}
  onLogoutClick={() => {}}
/>
```

### Interactive Components

#### FloatingActionButton
Context-aware floating action button

```tsx
import { FloatingActionButton } from '@/components/mobile'

<FloatingActionButton
  type="ai" // 'ai' | 'review' | 'post' | 'custom'
  onClick={() => {}}
  label="Ask AI"
/>
```

#### PullToRefresh
Pull-to-refresh gesture for feed pages

```tsx
import { PullToRefresh } from '@/components/mobile'

<PullToRefresh onRefresh={async () => {
  await fetchNewData()
}}>
  {/* Your scrollable content */}
</PullToRefresh>
```

#### InfiniteScroll
Infinite scroll with loading indicator

```tsx
import { InfiniteScroll } from '@/components/mobile'

<InfiniteScroll
  onLoadMore={async () => {
    await loadMoreItems()
  }}
  hasMore={hasMore}
  loading={loading}
>
  {/* Your list items */}
</InfiniteScroll>
```

#### SwipeableCard
Swipeable card with left and right actions

```tsx
import { SwipeableCard } from '@/components/mobile'

<SwipeableCard
  onSwipeRight={() => console.log('Save')}
  onSwipeLeft={() => console.log('Share')}
  rightActionLabel="Save"
  leftActionLabel="Share"
>
  {/* Your card content */}
</SwipeableCard>
```

#### BottomSheet
Bottom sheet for filters and actions

```tsx
import { BottomSheet } from '@/components/mobile'

<BottomSheet
  open={open}
  onOpenChange={setOpen}
  title="Filters"
  description="Refine your search"
>
  {/* Your sheet content */}
</BottomSheet>
```

#### MobileSearchModal
Full-screen search modal with recent and trending searches

```tsx
import { MobileSearchModal } from '@/components/mobile'

<MobileSearchModal
  open={searchOpen}
  onOpenChange={setSearchOpen}
  onSearch={(query) => console.log(query)}
/>
```

#### MobileOnboarding
Swipeable onboarding slides

```tsx
import { MobileOnboarding } from '@/components/mobile'

const slides = [
  {
    title: 'Welcome',
    description: 'Get started with 2minreview',
    image: '',
    icon: <IconComponent />
  }
]

<MobileOnboarding
  slides={slides}
  onComplete={() => {}}
  onSkip={() => {}}
/>
```

#### MobileReviewCard
Mobile-optimized swipeable review card

```tsx
import { MobileReviewCard } from '@/components/mobile'

<MobileReviewCard
  review={reviewData}
  onSave={(id) => {}}
  onShare={(id) => {}}
  onClick={(id) => {}}
/>
```

### PWA & Offline Components

#### PWAInstallBanner
Install prompt banner for PWA

```tsx
import { PWAInstallBanner } from '@/components/mobile'

<PWAInstallBanner />
```

#### OfflineIndicator
Offline status indicator

```tsx
import { OfflineIndicator } from '@/components/mobile'

const isOnline = useOnlineStatus()
<OfflineIndicator isOnline={isOnline} />
```

## Hooks

### useIsMobile
Detect if the viewport is mobile size (< 768px)

```tsx
import { useIsMobile } from '@/hooks/use-mobile'

const isMobile = useIsMobile()
```

### useOnlineStatus
Detect online/offline status

```tsx
import { useOnlineStatus } from '@/hooks/use-online-status'

const isOnline = useOnlineStatus()
```

### useTouchDevice
Detect if the device supports touch

```tsx
import { useTouchDevice } from '@/hooks/use-touch-device'

const isTouchDevice = useTouchDevice()
```

### usePWAInstall
Manage PWA installation

```tsx
import { usePWAInstall } from '@/hooks/use-pwa-install'

const { isInstallable, isInstalled, promptInstall } = usePWAInstall()

// Show install button if installable
{isInstallable && (
  <button onClick={promptInstall}>Install App</button>
)}
```

## CSS Classes

### Safe Area Classes
Handle notch and bottom bar on iOS devices

```tsx
<div className="safe-area-top">Content below notch</div>
<div className="safe-area-bottom">Content above home indicator</div>
<div className="safe-area">Full safe area padding</div>
```

### Touch Manipulation
Optimize touch interactions

```tsx
<button className="touch-manipulation">
  Fast tap response
</button>
```

### Mobile Viewport Height
Handle iOS Safari address bar

```tsx
<div className="mobile-vh">
  Full viewport height
</div>
```

## Responsive Breakpoints

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1439px
- Large Desktop: 1440px+

Use Tailwind's responsive prefixes:
- `md:` for 768px+
- `lg:` for 1024px+
- `xl:` for 1440px+

## Example Usage

See `/src/components/MobileFeaturesDemo.tsx` for a complete example implementing all mobile features.

To test mobile features:
1. Resize your browser to < 768px width
2. Open Chrome DevTools and toggle device toolbar
3. Test on actual mobile devices for best results

## Performance Best Practices

1. **Images**: Always use lazy loading for images below the fold
2. **Code Splitting**: Use dynamic imports for heavy components
3. **Font Size**: Use 16px minimum for inputs to prevent iOS zoom
4. **Touch Targets**: Minimum 44px for all touchable elements
5. **Animations**: Use `will-change` sparingly and remove after animation
6. **Network**: Test on throttled 3G/4G connections

## PWA Setup

1. Update `/public/manifest.json` with your app details
2. Add app icons (192x192 and 512x512) to `/public/`
3. The PWA banner will automatically appear after 3 seconds
4. Users can dismiss it, and it won't show again

## Testing Checklist

- [ ] Test on iPhone SE (small screen)
- [ ] Test on standard iPhone/Android
- [ ] Test pull-to-refresh gesture
- [ ] Test swipe gestures on cards
- [ ] Test infinite scroll
- [ ] Test bottom navigation
- [ ] Test bottom sheets
- [ ] Test offline mode
- [ ] Test PWA installation
- [ ] Test keyboard navigation
- [ ] Verify safe areas on notched devices
- [ ] Check performance on slow networks
