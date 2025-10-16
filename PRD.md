# 2minreview - India's Most Trusted Career Transformation Platform

2minreview empowers students, professionals, and entrepreneurs across India with authentic reviews, AI-powered career guidance, and a supportive community to achieve their career aspirations.

**Experience Qualities**:
1. **Trustworthy** - Platform communicates reliability through professional design, verified badges, and transparent information architecture
2. **Empowering** - Users feel confident and motivated through clear pathways, supportive messaging, and accessible AI guidance
3. **Community-driven** - Warm, inclusive atmosphere that emphasizes collective growth and "Ekta Hi Bal Hai" (Unity is Strength)

**Complexity Level**: Light Application (multiple features with basic state)
  - Features landing page, navigation, language switching, comprehensive authentication system, multi-step onboarding wizard, fully functional user dashboard with sidebar navigation, profile management, settings, AI assistant, reviews management, community circles with networking, mentorship matching, saved content, entrepreneurship training program with application flow, student dashboard, admin portal, CSR partner portal, subscription & payment system with Razorpay integration, pricing page, checkout flow, subscription management, billing history, admin revenue analytics, global search with instant results, advanced filtering, search suggestions, discovery homepage with trending content, browse pages for colleges/courses/companies, college detail pages with reviews and ratings, side-by-side college comparison, comprehensive mobile optimization with PWA support, bottom tab navigation, swipe gestures, pull-to-refresh, infinite scroll, bottom sheets, floating action buttons, mobile search modal, offline support, responsive design with animated elements, user analytics dashboard with activity timeline and AI usage insights, notification system with real-time bell and notification center, notification preferences management, and comprehensive admin panel with user management, content moderation, and platform analytics

## Essential Features

### Analytics Dashboard
- **Functionality**: Comprehensive user analytics dashboard ("My Insights") with date range selector, key metrics cards (Content Viewed, AI Queries, Circles Joined, Reviews Posted) showing percentage changes, GitHub-style activity calendar heatmap showing 90 days of activity, engagement charts with tabs (topics breakdown, trend analysis), AI usage analytics with pie chart for query topics and bar chart for queries over time, progress tracking with career goal setting, milestones tracking with completion badges, and goal templates (Get placed at ₹10+ LPA, Transition to ML Engineer, Start a business, Custom)
- **Purpose**: Enable users to track their engagement patterns, understand their AI usage behavior, monitor progress toward career goals, visualize activity trends, and stay motivated through milestone achievements
- **Trigger**: User navigates to My Insights from dashboard sidebar
- **Progression**: View insights page → Select date range (7 days/30 days/all time) → Review key metrics with trend indicators → Hover over activity heatmap to see daily actions → Switch between AI topics/trend tabs → View progress tracking section → Set career goal from templates → Track milestone completion → View personalized motivation messages
- **Success criteria**: Fully functional analytics dashboard with 4 key metric cards showing values and percentage changes with trend indicators (up/down arrows in green/red), date range selector (Last 7 days, 30 days, All time) affecting displayed data, activity timeline with 90-day calendar heatmap (13 columns, color-coded intensity from muted to success based on activity count 0-20, hover tooltips showing date and action count), AI usage insights with tabbed interface (Topics tab showing 4 topic bars with percentages and colored progress bars: Career Guidance 35%, College Info 28%, Exam Prep 20%, Skill Development 17%, plus most asked question display; Trend tab showing monthly total in featured card plus 4 weekly bars with query counts), progress tracking card showing user's current goal with title, timeline, progress percentage bar, and motivational message, milestone tracking showing 5 milestones with checkmarks for completed (green circle with checkmark) and progress bars for incomplete, goal setting card with 4 template buttons (Get placed ₹10+ LPA, Transition to ML Engineer, Start a business, Custom goal) with selectable state and Set Goal button, responsive grid layouts adapting from 4 columns to 2 to 1 on smaller screens, smooth animations and transitions, and proper empty states

### Notification System
- **Functionality**: Complete notification system with notification bell in header showing unread count badge, dropdown popover with tabs (All/Mentions/Circles/Updates), notification items with avatar/icon, title, message, timestamp, unread indicator (blue dot), mark as read functionality, notification center page with infinite scroll, filter by unread only toggle, grouping by date (Today/Yesterday/This Week/Older), individual notification deletion, and notification preferences page with toggles for each notification type (Review likes/comments, Circle activity, Mentions, AI insights, Platform updates, Marketing), frequency settings (Real-time/Daily digest/Weekly digest), and channel preferences (In-app/Email/Push with PWA note)
- **Purpose**: Keep users informed of important activities (likes, comments, mentions, circle updates, AI insights, platform announcements), enable users to manage their notification preferences, reduce notification fatigue through customization, and provide easy access to recent activity
- **Trigger**: New activity generates notification → Bell icon shows badge → User clicks bell or navigates to Notification Center → User manages preferences in Settings
- **Progression**: Receive notification → See unread badge on bell → Click bell to open dropdown → View notifications by category (All/Mentions/Circles/Updates) → Click notification to mark as read and navigate → Click "Mark all read" → Click "View All" to go to Notification Center → Filter by unread only → Delete individual notifications → Navigate to Preferences → Toggle notification types on/off → Change frequency (realtime/daily/weekly) → Enable/disable channels (in-app/email/push)
- **Success criteria**: Fully functional notification system with notification bell component in dashboard top bar showing red dot and numeric badge (e.g., "3") when unread notifications exist, popover dropdown (380px width, right-aligned) with header showing "Notifications" title and "Mark all read" button, 4 tabs (All/Mentions/Circles/Updates) with proper filtering, scrollable area (400px height) with notification items showing type-specific icons (Heart for likes in red, ChatCircle for comments in primary, At for mentions in secondary, Users for circles in success, Sparkle for AI in accent, Info for system in muted), notification text with title and message, relative timestamp ("2 hours ago" using date-fns), blue dot for unread state, hover effect (bg-muted/50), click to mark as read, empty state with bell icon when no notifications, notification center page with header showing unread count ("3 unread notifications" or "All caught up!"), unread only toggle switch, mark all read button, tabbed filtering matching bell dropdown, grouped display by date sections (Today/Yesterday/This Week/Older) with section headers, cards containing notification items with larger avatars (40px vs 32px), full message text (not truncated), "Mark read" button on unread items, delete button (trash icon) on all items, empty state for each filter, notification preferences page with 3 cards (Notification Types with 7 toggle switches: Review Likes, Review Comments, Circle Activity, Mentions, AI Insights, Platform Updates, Marketing with opt-in note; Notification Frequency with 3 radio options: Real-time/Daily digest/Weekly digest; Notification Channels with 3 toggles: In-App, Email, Push with disabled state and PWA note), toast confirmations on preference changes, mock notification data initialized on first auth, type system with Notification interface and NotificationPreferences interface, useNotifications hook providing notifications array, unreadCount, addNotification, markAsRead, markAllAsRead, deleteNotification, getFilteredNotifications, and preferences management, responsive layouts with mobile optimization

### Admin Panel
- **Functionality**: Comprehensive admin panel with tabbed interface (Overview/Users/Moderation/Circles/Training/CSR), overview dashboard showing platform metrics (Total Users, Active Users DAU, MRR, Churn Rate) with trend indicators, quick action cards (Pending Reviews, Flagged Content, Support Tickets) with counts, user growth chart showing weekly signups, recent activity feed, user management table with search, sortable columns (ID/Name/Email/Signup Date/Plan/Status), action buttons (View/Edit/Delete), content moderation queue showing pending reviews with AI fraud scores, approve/reject buttons, flagged content section, circle management, training program management, and CSR partner management sections
- **Purpose**: Provide platform administrators with tools to manage users, moderate content, monitor platform health, track key metrics, review pending content for approval, handle flagged content reports, manage circles and training programs, and oversee CSR partnerships
- **Trigger**: Admin user navigates to Admin Panel from dashboard sidebar (visible only to users with is_admin flag)
- **Progression**: Access admin panel → View overview metrics and charts → Review quick actions (pending reviews/flagged content/tickets) → Switch to Users tab → Search/filter users → View user details → Edit/suspend/delete users → Switch to Moderation tab → Review pending reviews with AI fraud scores → Approve or reject reviews with notes → Handle flagged content → Monitor circles/training/CSR sections
- **Success criteria**: Fully functional admin panel accessible only when is_admin flag is true, tabbed interface with 6 tabs (Overview/Users/Moderation/Circles/Training/CSR), overview dashboard with 4 metric cards showing values and percentage changes (Total Users: 12,458 +12%, Active Users DAU: 3,247 +8%, MRR: ₹2.4L +15%, Churn Rate: 2.3% -0.5%), quick actions grid with 3 cards (Pending Reviews 15, Flagged Content 8, Support Tickets 23) with type-specific icons and colors, user growth chart showing 4 weeks of data with horizontal bars and signup counts, recent activity feed showing 4 recent actions with user names, actions, and relative timestamps, user management page with search input (by name/email/ID) with magnifying glass icon, data table with 7 columns (ID in monospace, Name, Email in muted, Signup Date, Plan badge, Status badge, Actions), action buttons (Eye/Pencil/Trash icons) in ghost variant, plan badges (Premium in default, Free in secondary), status badges (Active in default, Suspended in destructive), content moderation section with pending reviews queue showing review cards with college name, reviewer name, AI fraud score badge (color-coded: >50 is destructive, <=50 is default), submission date, approve/reject action buttons with CheckCircle/XCircle icons, flagged content section placeholder, placeholder sections for circles/training/CSR management, "Admin Access" destructive badge in header, responsive layouts with table horizontal scroll on mobile, proper role-based access control checking is_admin KV value

### Mobile App Features & Responsiveness
- **Functionality**: Comprehensive mobile optimization with PWA capabilities, mobile-first responsive design (breakpoints: 320px, 768px, 1024px, 1440px), touch-optimized interface (44px minimum tap targets), mobile-specific navigation (bottom tab bar with 5 tabs: Home/Discover/AI/Community/Profile), mobile top bar with logo and notification bell, hamburger menu with user profile, floating action buttons (context-dependent: Ask AI, Write Review, New Post), pull-to-refresh on feed pages with haptic feedback, swipe gestures (right to save, left to share, down to dismiss modals), infinite scroll with loading indicators, bottom sheets for filters and actions, mobile search modal with recent/trending searches and voice search button, mobile onboarding with swipeable intro screens, PWA install banner with "Add to Home Screen" prompt, offline support with service worker caching and offline indicator, mobile-optimized layouts (single column, full-width cards, horizontal scrolling, sticky headers), swipeable review cards, full-screen modals on mobile, responsive forms (wizard style, one field at a time), touch ripple effects, native-like transitions, safe area support (iPhone notch), mobile-specific hooks (useOnlineStatus, useTouchDevice, usePWAInstall), and performance optimizations (lazy loading, code splitting, image optimization)
- **Purpose**: Deliver an app-like experience on mobile devices with native feel, smooth animations, touch-optimized interactions, offline capabilities, and fast performance on 3G/4G networks to ensure accessibility for users across India
- **Trigger**: User accesses platform on mobile device (< 768px width) or installs as PWA
- **Progression**: Access on mobile → View mobile top bar → Navigate via bottom tabs → Use touch gestures (swipe cards, pull to refresh) → Tap floating action button for quick actions → View full-screen mobile modals → Access hamburger menu from Profile tab → Receive PWA install prompt → Add to home screen → Use offline → View offline indicator when disconnected → Sync when online
- **Success criteria**: Fully responsive mobile-first design working across all breakpoints (320px, 768px, 1024px, 1440px) with smooth 60fps animations, mobile bottom navigation with 5 tabs (Home/Discover/AI/Community/Profile with active state highlighting and notification badges), mobile top bar with logo and notification bell, slide-in hamburger menu with user info and links (Settings/Help/Logout), context-aware floating action buttons (Ask AI on home, Write Review on reviews, New Post on community) with smooth scale animations, pull-to-refresh on all feed pages with spinner animation and 80px threshold, swipe gestures on review cards (right for save/bookmark, left for share with visual feedback), infinite scroll with "Loading..." indicator at 80% scroll and "No more content" message, bottom sheets for filters and actions with slide-up animation and backdrop overlay, full-screen mobile search modal with recent searches (stored in KV), trending searches as chips, voice search button, and quick filter buttons, mobile onboarding with 3-4 swipeable slides, dots indicator, skip button, and "Get Started" on last slide, PWA manifest.json with app icons (192x192, 512x512), theme colors, shortcuts (AI/Discover/Community), install banner appearing after 3 seconds with "Add to Home Screen" button and dismiss option (stored in KV), offline indicator banner at top when disconnected, offline page with retry button, service worker for caching static assets, mobile-optimized review cards (compact layout with thumbnail left, content right, swipeable), full-width cards on mobile, horizontal scroll carousels with no arrows, sticky headers, form inputs with 16px font size to prevent iOS auto-zoom, touch-optimized buttons (min 44px), native-like page transitions (slide animations), haptic feedback support where available, safe area insets for iPhone notch/bottom bar, mobile hooks working (useOnlineStatus detecting connectivity, useTouchDevice detecting touch capability, useIsMobile with 768px breakpoint, usePWAInstall managing install prompt), performance optimizations (lazy loading images below fold, route-based code splitting, WebP images with fallback, responsive srcset), < 3s initial load on 3G, and smooth interactions with no 300ms tap delay

### Content Discovery & Search System
- **Functionality**: Advanced search and discovery system with global search bar, instant search results, advanced filters, search suggestions (recent/trending), discovery homepage with trending/recommended content, browse pages for colleges/courses/companies with filtering and sorting, college detail pages with tabs (reviews/about/admissions/placements/gallery), side-by-side college comparison (up to 3), rating breakdowns, dimension ratings, and keyboard navigation support
- **Purpose**: Enable users to quickly find and discover relevant content (reviews, colleges, courses, people, posts), explore trending topics, get personalized recommendations, compare options side-by-side, and make informed decisions about their education and career
- **Trigger**: User enters search query in header (Cmd+K shortcut), clicks Discover in navbar, or navigates to browse/detail pages
- **Progression**: Enter search query → View instant suggestions (recent/trending) → Submit search → View grouped results (colleges/reviews/people/posts/courses) → Apply filters (type/rating/date/language/verified) → Sort results → Click result → View detail page OR Browse discovery homepage → View trending reviews → Explore recommended content → Browse top colleges by category → Watch success stories → Select category → Filter and sort → Compare colleges → View comparison table → View dimension charts → Navigate to detail page → Read reviews → View rating breakdown → Switch tabs (reviews/about/admissions/placements/gallery) → Filter reviews → Write review
- **Success criteria**: Fully functional search system with prominent always-visible search bar in header with Cmd+K keyboard shortcut support, voice search icon, instant autocomplete suggestions showing recent searches (user-specific, stored in KV) and trending searches (platform-wide with counts), advanced search modal with detailed filters (entity type, location, rating range slider, date range calendar picker, reviewer type, keywords), search results page with filters sidebar (type tabs, rating select, date select, language select, verified toggle), sort options (relevance/recent/most-helpful/highest-rated), grouped results by type with "See all" links, highlighted search terms in yellow, skeleton loaders during search, empty state with clear filters button, discovery homepage with trending section (horizontal scrollable cards with fire emoji badges, view counts), recommended section (personalized cards with "Because you viewed X" badges), top colleges list with rank numbers and filter tabs (engineering/MBA/medical/law), latest reviews feed with "Just posted" badges and auto-refresh, success stories carousel with video thumbnails and play overlays, browse by category grid (colleges/courses/companies/tools with icons and counts), browse colleges page with hero section, filters sidebar (search input, course/type selects, fee range slider with lakhs display, clear filters button), sort dropdown, selected for compare counter bar with compare/clear buttons, college cards with logo/name/location/rating/stats/view reviews button/compare checkbox (max 3), college detail page with header (large logo, name, location, established year, prominent rating badge, review count, save/share buttons, write review CTA), key stats cards (avg package/placement rate/students/campus area), rating breakdown chart with bar percentages, dimension ratings with progress bars, tabs (reviews/about/admissions/placements/gallery), reviews tab with filter/sort dropdowns and review cards (avatar, name, verified badge, role, date, rating, title, content, helpful/not helpful buttons with counts), compare colleges page with side-by-side layout (up to 3), college header cards, comparison table with winner badges (trophy icons) for best in each metric, dimension comparison with bar charts and winner indicators, mobile-responsive with filters in bottom sheet, keyboard navigation (arrow keys/enter), search highlighting, smooth animations, <200ms search response time, and proper empty states throughout
- **Functionality**: Complete subscription management system with pricing page, checkout flow with Razorpay integration, payment success confirmation, subscription management dashboard, billing history, usage tracking, plan upgrades/downgrades, cancellation flow, coupon system, and admin dashboard for revenue analytics and subscription management
- **Purpose**: Enable monetization through tiered subscription plans (Free, Student Premium, Professional, Enterprise), provide secure payment processing, allow users to manage their subscriptions and billing, track usage against limits, and provide admin tools for revenue monitoring and customer management
- **Trigger**: User navigates to Pricing from navbar or Subscription from dashboard sidebar, clicks Upgrade Now on pricing cards, or admin accesses revenue dashboard
- **Progression**: Browse pricing page → Toggle annual/monthly billing → View feature comparison → Select plan → Enter payment details → Apply coupon code (optional) → Review order summary → Complete Razorpay payment → View success confirmation with confetti → Download invoice → Access subscription management → View usage stats → Change plan or cancel subscription
- **Success criteria**: Full-featured payment system with attractive pricing page showing 4 tiers (Free, Student ₹3,999/year, Professional ₹7,999/year, Enterprise ₹24,999/year) with Most Popular badge on Student plan, annual/monthly toggle with 17% savings badge, detailed feature lists with checkmarks, expandable feature comparison table with 5 categories (Content Access, AI Assistant, Community & Networking, Career Services, Support & Features), FAQ accordion with 10 common questions, 30-day money-back guarantee badge, checkout flow with sticky order summary, payment method selection (Card, UPI, Net Banking, Wallets), billing address form with GST field, coupon code input with discount application, subtotal/discount/GST/total breakdown, Razorpay modal integration for secure payment, payment success page with animated confetti celebration, order confirmation details, download invoice button, email confirmation indicator, subscription management dashboard showing current plan card with renewal date and auto-renewal status, usage progress bars for AI queries and voice conversations, content viewed and circles joined stats, billing history table with downloadable PDF invoices, change plan button linking back to pricing page with pro-rated upgrade/downgrade logic, cancel subscription modal with reason selection and feedback textarea, admin dashboard with revenue analytics (MRR, ARR, churn rate, LTV:CAC, daily revenue, active subscriptions), recent subscriptions table with user search and refund actions, coupon management interface with create coupon modal (code, discount %, expiry date, usage limit), coupon redemption tracking, responsive mobile-optimized layouts, smooth animations and transitions, trust signals (secure payment badges, PCI compliance), and proper error handling throughout

### Entrepreneurship Training Program
- **Functionality**: Complete entrepreneurship training ecosystem with program homepage, multi-step application flow, student learning dashboard, admin management portal, and CSR partner impact tracking
- **Purpose**: Enable aspiring entrepreneurs to access free, high-quality training funded by CSR partners, track their learning journey, submit capstone projects, and earn certificates while providing comprehensive management tools for administrators and transparent impact reporting for CSR partners
- **Trigger**: User navigates to Training Program from dashboard sidebar or clicks Apply on training homepage
- **Progression**: Browse training homepage → View program structure/timeline → Read success stories → Check upcoming batches → Apply (eligibility check → application form → confirmation) → Access student dashboard → View weekly content → Watch lectures → Submit assignments → Participate in discussions → Complete capstone project → Earn certificate → Share on LinkedIn
- **Success criteria**: Full-featured training platform with attractive hero section with CSR badges and gradient background, animated value propositions with icons, interactive 10-week timeline with expandable week details, success story carousel with testimonial cards and video modal placeholders, upcoming batches table with city filtering, search functionality, and real-time seat availability indicators, CSR partners logo cloud with partnership CTA, multi-step application flow with eligibility validation (age 18+, word count for motivation), comprehensive application form with business idea questions, file upload interface for resume/portfolio, animated confirmation page with next steps, student dashboard with progress tracking (% complete bar), upcoming session widget with Zoom join button, weekly content sections with video lecture lists showing duration and completion status, assignment submission interface with mentor feedback display, capstone project milestone tracker with status indicators, certificate eligibility checklist showing completion requirements, downloadable certificate with LinkedIn sharing, admin dashboard with applications table (approve/reject actions), student roster with progress bars and attendance tracking, content management interface for uploading lectures/assignments, analytics showing completion rates and engagement metrics, CSR partner portal with impact metrics (students trained, businesses started, jobs created, economic value), ROI calculator showing investment multiplier, recent success stories feed, branding benefits section, compliance report downloads, and responsive mobile-optimized layouts throughout

### Security, Compliance & Data Privacy
- **Functionality**: Comprehensive security and compliance system with enhanced password management (strength meter, bcrypt hashing), JWT token management (access token 15min, refresh token 30 days), session management (active sessions page with device info/location/logout controls), two-factor authentication (TOTP with QR code setup, 10 backup codes), rate limiting (5 login attempts per 15min, CAPTCHA on suspicious activity), DPDP Act compliance (age verification, parental consent flow for minors, consent management with granular preferences, data export/download, account deletion with 30-day grace period, privacy policy with version tracking), consent banner (EU-style with Manage Preferences), security information page, privacy policy page, and admin security dashboard
- **Purpose**: Protect user accounts with industry-standard security measures, ensure full compliance with India's Digital Personal Data Protection (DPDP) Act 2023, provide users with control over their data, build trust through transparency, and give users easy access to exercise their data rights (access, correction, erasure, portability)
- **Trigger**: New user signs up with age verification → User enables 2FA in settings → User views active sessions → User manages consent preferences → User requests data export → User requests account deletion → Admin monitors security dashboard
- **Progression**: Password Security: Create account → Password validation with strength meter (weak/medium/strong) showing 5 requirements (8+ chars, uppercase, lowercase, number, special char) → Password hashed with bcrypt → User changes password in settings with current password verification | 2FA Setup: Navigate to Security Settings → Click Enable 2FA → Scan QR code with Google Authenticator/Authy → Enter 6-digit verification code → Save 10 backup codes → 2FA enabled | Sessions: View Security Settings → See list of active sessions with device (browser, OS, mobile/tablet/desktop icon), location (city, country, IP), last active timestamp → Click Log Out on individual session → Click Log Out All Devices with confirmation modal | Data Rights: Navigate to Privacy Settings → Click Download My Data → Request submitted, status shows pending/processing/completed → Download link emailed within 24 hours, expires in 7 days → Click Delete Account → Select reason from dropdown → Enter additional details → Confirm password → Check understanding checkbox → 30-day grace period starts → Cancel deletion anytime within 30 days | Consent: First visit shows consent banner at bottom → Click Manage Preferences → Toggle functional/analytics/marketing cookies → Select notification frequency (realtime/daily/weekly) → Save preferences → Banner dismissed
- **Success criteria**: Fully functional security and compliance system with password strength meter component showing progress bar (color-coded: red weak, orange medium, green strong), 5 requirement checkboxes with CheckCircle/XCircle icons, PasswordManagement card with Change Password button opening dialog with current/new/confirm password fields, PasswordStrengthMeter integration, TwoFactorAuth card showing enabled/disabled status with badge, Enable 2FA button launching multi-step dialog (QR code display with 192x192px placeholder, manual secret entry with copy button, verification code input 6-digit centered large text, backup codes grid 2 columns with copy all button), SessionManagement component with session cards showing device icon (Desktop/Mobile/Tablet from Phosphor), browser and OS, location with MapPin icon and IP address, last active with Clock icon and formatDistanceToNow, logout button (disabled on current session), logout all devices button with warning dialog, ConsentBanner fixed bottom positioned with Cookie icon, brief explanation text, 3 buttons (Manage Preferences/Essential Only/Accept All), preferences dialog with 4 toggles (Essential always on and disabled, Functional/Analytics/Marketing with descriptions), DataPrivacyManagement with two cards: Download Data card with Download icon, request export button (disabled when pending/processing), status display (Clock icon pending, CheckCircle completed with download button and expiry date), data package description alert; Delete Account card with Trash icon and destructive border, scheduled deletion warning if pending with countdown and cancel button, delete button launching dialog with reason dropdown (6 options), optional details textarea, password confirmation, understanding checkbox, SecuritySettings page with tabs (Password/Two-Factor/Sessions) using Tabs component, PrivacySettings page with tabs (Your Data/Consent), PrivacyPolicyPage with full legal text organized in 13 sections (Information We Collect, How We Use, Data Sharing, DPDP Rights, Children's Privacy, Cookies, Data Security, Retention, International Transfers, Third-Party Links, Breach Notification, Policy Changes, Contact Us), ShieldCheck icon and version badge header, prose styling for readability, SecurityPage with "How We Keep You Safe" title and 3 badge cards (256-bit Encryption, DPDP Compliant, Regular Audits), 7 detailed sections with emojis (Data Encryption, Account Security, DPDP Compliance, Security Audits, Secure Payments, Incident Response, Your Role), report security issues contact box, links to privacy policy and terms, security libraries (validatePassword returns isValid/strength/score/meetsRequirements/feedback, hashPassword uses bcrypt simulation, generateJWTTokens creates access/refresh with expiry, getDeviceInfo detects browser/OS/device type, generate2FASecret/QRCode/BackupCodes, checkRateLimit returns remaining/resetAt/isLimited, useSecurity hook manages loginAttempts/sessions/twoFactorSetup), compliance libraries (calculateAge, isMinor, needsParentalConsentReverification, getDefaultConsentPreferences, generateDataExportId, calculateScheduledDeletionDate with 30-day grace period, useCompliance hook manages ageVerification/consentPreferences/dataExportRequests/deletionRequest), ConsentBanner component with AnimatePresence slide-up animation, dismissal stored in KV, Settings page updated with Security and Privacy tabs (7 tabs total: Account/Security/Privacy/Notifications/Language/Subscription), App.tsx includes ConsentBanner and new routes for /privacy-policy and /security pages, mobile-responsive layouts with proper spacing, smooth animations, toast notifications on all actions, proper TypeScript types throughout, and all components using shadcn UI with consistent styling

### Community Circles & Networking
- **Functionality**: Comprehensive community features with circles browsing, circle detail pages with feeds/posts, circle creation, mentorship matching, and mentorship dashboard
- **Purpose**: Build community connections, enable knowledge sharing, and facilitate professional networking through circles and 1:1 mentorship
- **Trigger**: User navigates to Circles from dashboard sidebar
- **Progression**: Browse circles with search/filters → Join circles → View circle detail page → Post content → Comment/like posts → Create new circle → Find mentors → Request mentorship → Track sessions
- **Success criteria**: Full-featured circles system with advanced filtering (type, size, activity, topics), circle cards with member count/activity indicators/verification badges, detailed circle pages with tabs (Feed, Members, Events, Resources, About), post composer with media attachment options, real-time like/comment functionality, create circle modal with approval workflow, mentor profile cards with ratings/expertise/availability, mentorship request form, mentorship dashboard with upcoming/completed sessions, and responsive layouts optimized for mobile

### Review System & Content Display
- **Functionality**: Comprehensive review browsing, writing, and management system with filtering, rating, and verification
- **Purpose**: Enable users to discover authentic reviews and share their experiences with detailed multi-dimensional feedback
- **Trigger**: User clicks "Reviews" in navigation or "Write Review" from dashboard
- **Progression**: Browse reviews with filters → Select review to view details → Vote helpful/unhelpful → Write comment → Navigate to related reviews OR Write review → Select entity → Rate overall and dimensions → Share experience → Upload media → Submit verification docs → Review and submit
- **Success criteria**: Fully functional review system with advanced filtering (entity type, rating, verification status, language), star ratings with half-star support, dimension-specific ratings per entity type, multi-step review submission wizard with validation, media uploads, verification document handling, voting system, comments, related reviews suggestions, and responsive card-based layouts

### User Dashboard & Profile Management
- **Functionality**: Comprehensive dashboard with sidebar navigation, profile management, settings, and feature pages (Reviews, AI Assistant, Circles, Saved Content)
- **Purpose**: Provide users with a centralized hub to manage their account, access platform features, and track their progress
- **Trigger**: User logs in and completes onboarding
- **Progression**: Login → View dashboard home → Navigate via sidebar → Access specific features (Reviews, AI, Circles, etc.) → Manage profile/settings
- **Success criteria**: Fully functional dashboard with smooth navigation, responsive design, real-time stats display, comprehensive AI assistant with chat interface, voice mode, roadmap generator, usage tracking, upgrade prompts, and insights dashboard, profile editing capabilities, comprehensive settings management, and intuitive UX across all sections

### AI Assistant Interface
- **Functionality**: Sophisticated AI-powered career guidance system with chat interface, voice mode, career roadmap generator, usage tracking, and analytics
- **Purpose**: Provide personalized career guidance, college selection advice, exam preparation help, and skill development recommendations through conversational AI
- **Trigger**: User navigates to AI Assistant from dashboard sidebar
- **Progression**: Open AI Assistant → View chat history sidebar → Start/select conversation → Ask questions via text or voice → Receive AI responses with markdown support → Provide feedback (helpful/not helpful) → Create career roadmap → View roadmap phases → Track progress → View insights dashboard → Manage usage limits → Upgrade to premium for unlimited access
- **Success criteria**: Full-featured AI assistant with persistent chat history grouped by date, real-time streaming responses, markdown rendering with code syntax highlighting, copy functionality, feedback buttons, voice mode with speech-to-text and text-to-speech in English/Hindi, animated waveform visualization, career roadmap generator with multi-step form, timeline visualization with expandable phases, progress tracking, usage limit tracking (50 text/5 voice for free, unlimited for premium), upgrade modal with feature comparison, and responsive design that works on mobile with full-screen voice interface

### Authentication System
- **Functionality**: Complete authentication flow with sign in, sign up, forgot password, and social login options
- **Purpose**: Secure user access and personalized experience
- **Trigger**: User clicks "Sign In" or "Sign Up" buttons
- **Progression**: View auth page → Enter credentials → Validate → Sign in/up → Redirect to onboarding (new users) or dashboard (returning users)
- **Success criteria**: Smooth authentication with password strength indicator, inline validation, OTP verification for password reset, and JWT token management

### User Onboarding Wizard
- **Functionality**: Four-step guided onboarding (User Type Selection → Profile Setup → Interests & Preferences → Welcome Screen)
- **Purpose**: Collect user information to personalize experience and build community
- **Trigger**: First-time sign up or incomplete profile
- **Progression**: Select user type → Fill profile details → Choose interests → View welcome screen with confetti → Enter dashboard
- **Success criteria**: Intuitive multi-step wizard with progress indicator, smooth animations between steps, skip options, and personalized welcome experience

### Hero Section with Animated Tagline
- **Functionality**: Eye-catching hero section with gradient background, animated headline, value proposition, and dual CTAs
- **Purpose**: Immediately communicate platform value and drive user engagement
- **Trigger**: User lands on homepage
- **Progression**: View hero banner → Read animated tagline → Understand value proposition → Click CTA (Sign Up Free / See How It Works)
- **Success criteria**: Visually stunning section with smooth animations that loads quickly and clearly communicates the brand mission

### Value Proposition Display
- **Functionality**: Three-column grid showcasing key differentiators with icons, headings, and descriptions
- **Purpose**: Articulate unique value through visual and textual communication
- **Trigger**: User scrolls past hero section
- **Progression**: Scroll to section → View icons and headings → Read differentiator descriptions → Build trust and understanding
- **Success criteria**: Clear visual hierarchy with appropriate icons that make the value immediately obvious

### Social Proof Section
- **Functionality**: Statistics display showing user count, verified reviews, and success stories with animated counters
- **Purpose**: Build credibility and trust through quantitative evidence
- **Trigger**: User scrolls to social proof section
- **Progression**: Enter viewport → Animate counters → Display impressive metrics → Reinforce platform credibility
- **Success criteria**: Engaging number animations that feel dynamic and impressive without being overwhelming

### Navigation System
- **Functionality**: Sticky header with logo, menu items, language toggle, and authentication buttons
- **Purpose**: Provide consistent navigation and access to key platform areas
- **Trigger**: Always visible at top of page
- **Progression**: View menu → Click navigation item (future implementation) → Toggle language EN/HI → Access sign in/up
- **Success criteria**: Clean, accessible navigation that remains usable on all screen sizes with smooth hover states

### Bilingual Language Toggle
- **Functionality**: Switch between English and Hindi interface text
- **Purpose**: Serve diverse Indian user base, particularly Tier 2/3 city users
- **Trigger**: User clicks language toggle button
- **Progression**: Click toggle → Interface text switches language → Visual feedback confirms change
- **Success criteria**: Seamless language switching with appropriate typography for both English and Devanagari scripts

### Responsive Footer
- **Functionality**: Comprehensive footer with links, social media, contact information, and branding
- **Purpose**: Provide secondary navigation, build trust, and offer contact options
- **Trigger**: User scrolls to bottom of page
- **Progression**: Scroll to footer → View organized link sections → Access social media → Find contact information
- **Success criteria**: Well-organized footer that maintains readability on all devices

## Edge Case Handling

- **Slow Network**: Progressive loading with skeleton screens and optimized images
- **No JavaScript**: Graceful degradation with core content still accessible
- **Screen Readers**: Semantic HTML with ARIA labels for all interactive elements
- **Small Screens (<375px)**: Minimum viable layout with stacked elements
- **Very Large Screens (>1920px)**: Max-width container prevents excessive stretching
- **Language Toggle State**: Persists selection using useKV for return visits
- **Touch Devices**: Appropriate touch targets (44px minimum) and no hover-dependent interactions

## Design Direction

The design should evoke trust, professionalism, and warmth while feeling modern and accessible - it should balance corporate credibility with approachable community spirit. The interface should be clean and uncluttered (minimal) to maintain focus on key actions and information, avoiding overwhelming users with excessive visual elements.

## Color Selection

Triadic palette anchored in blue (trust), orange (energy), and green (success) to create visual interest while maintaining professional credibility.

- **Primary Color**: Deep blue (#1e40af / oklch(0.45 0.13 264)) - Communicates trust, stability, and professionalism essential for career decisions
- **Secondary Colors**: 
  - Vibrant orange (#f97316 / oklch(0.70 0.17 45)) - Represents energy, transformation, and action
  - Success green (#10b981 / oklch(0.68 0.15 165)) - Indicates growth, achievement, and positive outcomes
- **Accent Color**: Warm orange (#f97316 / oklch(0.70 0.17 45)) - Used for CTAs, interactive elements, and drawing attention to key actions
- **Foreground/Background Pairings**:
  - Background (White #ffffff / oklch(1 0 0)): Foreground text oklch(0.20 0 0) - Ratio 16:1 ✓
  - Card (Light gray #f9fafb / oklch(0.98 0 0)): Foreground text oklch(0.25 0 0) - Ratio 13.2:1 ✓
  - Primary (Deep blue #1e40af / oklch(0.45 0.13 264)): White text oklch(1 0 0) - Ratio 8.6:1 ✓
  - Secondary (Orange #f97316 / oklch(0.70 0.17 45)): White text oklch(1 0 0) - Ratio 4.8:1 ✓
  - Accent (Orange #f97316 / oklch(0.70 0.17 45)): White text oklch(1 0 0) - Ratio 4.8:1 ✓
  - Muted (Gray #f3f4f6 / oklch(0.96 0 0)): Muted foreground oklch(0.50 0 0) - Ratio 7.1:1 ✓

## Font Selection

Typography should balance modern professionalism with excellent readability for both English and Hindi text, supporting the bilingual nature while maintaining brand personality through clean sans-serif forms.

- **Typographic Hierarchy**:
  - H1 (Hero Title): Inter Bold/48px/tight (-0.02em) on desktop, 32px on mobile - Maximum impact
  - H2 (Section Headers): Inter Semibold/36px/tight (-0.01em) on desktop, 28px on mobile - Clear hierarchy
  - H3 (Card Titles): Inter Semibold/24px/normal - Visual organization
  - Body Text: Inter Regular/16px/relaxed (1.6 line-height) - Optimal readability
  - Small Text (Labels): Inter Medium/14px/normal - Subtle but clear
  - CTA Buttons: Inter Semibold/16px/wide (0.02em) - Action-oriented

## Animations

Animations should feel purposeful and polished - subtle enough to enhance without distracting, creating a premium feel through micro-interactions, smooth transitions (200-400ms), and gentle parallax effects that add depth.

- **Purposeful Meaning**: Motion reinforces the brand's themes of transformation and progress through upward movements and fade-ins that suggest growth
- **Hierarchy of Movement**: Hero tagline receives primary animation focus (fade + slide up), followed by CTA buttons (scale on hover), then subtle card entrance animations on scroll

## Component Selection

- **Components**: 
  - Button (Primary CTAs with hover scale, gradient backgrounds)
  - Card (Value propositions and feature showcases with subtle shadows)
  - Badge (Verified review indicators, success markers)
  - NavigationMenu (Desktop menu with dropdowns for future expansion)
  - Sheet (Mobile menu drawer)
  - Separator (Section dividers)
- **Customizations**: 
  - Hero gradient background component with animated overlay
  - Animated counter component for social proof statistics
  - Language toggle switch with flag icons
  - Floating card effect with glassmorphism
- **States**: 
  - Buttons: Rest (gradient), Hover (scale 1.05 + brightness), Active (scale 0.98), Disabled (opacity 0.5)
  - Cards: Rest (shadow-sm), Hover (shadow-lg + lift -2px), Active (shadow-md)
  - Links: Rest (text-foreground), Hover (text-primary + underline), Focus (ring-2)
- **Icon Selection**:
  - Navigation: House (Home), Star (Reviews), Brain (AI Guidance), Users (Community), GraduationCap (Training), CurrencyDollar (Pricing)
  - Value Props: Shield (Trust), Sparkles (AI), UsersThree (Community)
  - Social: GithubLogo, TwitterLogo, LinkedinLogo, InstagramLogo
  - Actions: SignIn, UserPlus, CaretDown, List (mobile menu)
  - Training: Rocket (Apply), TrendUp (Growth), CurrencyInr (Revenue), Certificate (Credentials), Video (Lectures), Upload (Assignments), CheckCircle (Completion), Play (Watch), CalendarBlank (Schedule), Building (Partners), Handshake (Partnership)
- **Spacing**: 
  - Section padding: py-16 md:py-24 (vertical breathing room)
  - Container max-width: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
  - Card padding: p-6 md:p-8
  - Button padding: px-6 py-3 (comfortable touch targets)
  - Gap utilities: gap-4 (cards), gap-8 (sections), gap-2 (inline elements)
- **Mobile**: 
  - Navigation collapses to hamburger menu with Sheet component
  - Hero text scales from 48px → 32px
  - Three-column value props become single column stack
  - Touch-friendly 44px minimum tap targets
  - Reduced animation complexity on mobile for performance
