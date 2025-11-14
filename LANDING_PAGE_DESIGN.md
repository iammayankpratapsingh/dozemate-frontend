# DozeMATE Landing Page Design Diagram

## Page Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    NAVIGATION BAR                           │
│  [Logo] DozeMATE    [Features] [How It Works] [Get Started]│
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      HERO SECTION                            │
│                                                              │
│  [Health Monitoring Image]                                   │
│                                                              │
│  "Monitor Your Health in Real-Time"                          │
│  Comprehensive health tracking and wellness analytics        │
│                                                              │
│  [Get Started Button] → Navigates to /login                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    FEATURES SECTION                          │
│  "What DozeMATE Manages"                                     │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │ Heart    │  │ Respira- │  │ Body     │                  │
│  │ Rate     │  │ tion     │  │ Temp     │                  │
│  │ [Icon]   │  │ [Icon]   │  │ [Icon]   │                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │ Blood    │  │ Sleep    │  │ Stress   │                  │
│  │ Oxygen   │  │ Quality  │  │ Levels   │                  │
│  │ [Icon]   │  │ [Icon]   │  │ [Icon]   │                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │ Air      │  │ Environ- │  │ Device   │                  │
│  │ Quality  │  │ mental   │  │ Monitor  │                  │
│  │ [Icon]   │  │ [Icon]   │  │ [Icon]   │                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  HOW IT WORKS SECTION                        │
│                                                              │
│  Step 1: Connect Device    Step 2: Real-Time Monitoring      │
│  [Device Image]            [Dashboard Image]                │
│                                                              │
│  Step 3: Analytics & Insights                                │
│  [Charts Image]                                              │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    BENEFITS SECTION                          │
│                                                              │
│  • 24/7 Health Monitoring                                    │
│  • Real-Time Alerts                                          │
│  • Comprehensive Analytics                                   │
│  • Multi-Device Support                                      │
│  • Secure & Private                                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      CTA SECTION                             │
│                                                              │
│  "Ready to Start Monitoring Your Health?"                    │
│  [Get Started Button] → Navigates to /login                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      FOOTER                                   │
│  [Links] [Social] [Copyright]                                 │
└─────────────────────────────────────────────────────────────┘
```

## Design Specifications

### Color Scheme
- Primary: Gradient (Blue to Purple) - matches existing logo
- Background: Light theme with subtle gradients
- Text: Dark gray for readability
- Accent: Blue/Purple for CTAs

### Typography
- Hero Title: Large, bold (2.5rem - 3rem)
- Section Titles: Medium-bold (1.8rem - 2rem)
- Body Text: Regular (1rem - 1.1rem)
- Button Text: Bold (1rem)

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Images (Copyright-Free Sources)
- Hero: Health monitoring device/wearable from Unsplash
- Features: Icons + illustrations
- How It Works: Dashboard screenshots or illustrations
- All images from Unsplash/Pexels (free to use)

### Interactive Elements
- Smooth scroll animations
- Hover effects on cards
- Button hover states
- Mobile-friendly navigation

## Component Structure

```
LandingPage.js
├── Navigation (sticky top)
├── HeroSection
│   ├── HeroImage
│   ├── HeroTitle
│   ├── HeroDescription
│   └── GetStartedButton
├── FeaturesSection
│   ├── SectionTitle
│   └── FeatureCards (grid)
├── HowItWorksSection
│   ├── SectionTitle
│   └── Steps (3 steps with images)
├── BenefitsSection
│   ├── SectionTitle
│   └── BenefitList
├── CTASection
│   └── GetStartedButton
└── Footer
```

