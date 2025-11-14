# DozeMATE Dashboard Design Diagram

## Overview
This document describes the redesigned Health Monitoring Dashboard layout based on the reference images. The design includes an improved header, collapsible sidebar with gradient, and a reorganized dashboard layout with vertical graph alignment.

---

## 1. COMPLETE SCREEN LAYOUT (Two Components: Sidebar + Header/Content Area)

The screen is divided into TWO main components:
1. **Sidebar** (Left) - Full height from top to bottom
2. **Header + Content Area** (Right) - Header at top, content below

---

## 2. SIDEBAR DRAWER (Left Side - Full Height)

### 2.1 EXPANDED STATE (Default - Shows Text Labels - Full Height)

```
┌─────────────────────┐
│                     │
│ SIDEBAR (Expanded)  │
│ Full Height         │
│ Top to Bottom       │
│                     │
│ Gradient:           │
│ Green → Blue        │
│ (Dark Theme)        │
│                     │
├─────────────────────┤
│                     │
│  DozeMATE           │
│  [Logo + Text]      │
│                     │
│  ═══════════════    │ ← Collapse/Expand Icon
│                     │
│  🏠 Dashboard       │ ← Active (Light Blue Highlight)
│     [Heart Icon]    │
│                     │
│  🕐 History         │
│     [Clock Icon]    │
│                     │
│  📱 Devices         │
│     [Tablet Icon]   │
│                     │
│  ➕ Add Device      │
│     [Plus Icon]     │
│                     │
│  👤 Profile         │
│     [Person Icon]   │
│                     │
│  ⚙️ Graph Settings  │
│     [Gear Icon]     │
│                     │
│  🎧 Support         │
│     [Headphone Icon]│
│                     │
│  ℹ️ About Us        │
│     [Info Icon]     │
│                     │
│                     │
│  ─────────────────  │
│                     │
│  🚪 Logout          │
│     [Door Icon]     │
│                     │
│                     │
│                     │
│                     │
│ (Full Height)       │
│                     │
└─────────────────────┘
```

**Sidebar Properties (Expanded):**
- **Width**: ~260-280px
- **Height**: Full screen height (100vh) - from top to bottom
- **Background**: Gradient (Greenish to Blueish tones)
  - Top: More greenish (#2d5a3d or similar)
  - Bottom: More blueish (#1e3a5f or similar)
- **Text Color**: White
- **Icons**: White/light colored
- **Active Item**: Light blue background highlight
- **Position**: Fixed, full height, overlay (doesn't push content)
- **Behavior**: Opens over the content area (no layout shift) and remains stationary while the right-side content scrolls independently

### 2.2 COLLAPSED STATE (Icon-Only Mode - Full Height)

```
┌─────┐
│     │
│ ═   │ ← Collapse/Expand Icon (Clickable)
│     │
│ 🏠  │ ← Dashboard (Active - Light Blue)
│     │
│ 🕐  │ ← History (Clickable Icon)
│     │
│ 📱  │ ← Devices (Clickable Icon)
│     │
│ ➕  │ ← Add Device (Clickable Icon)
│     │
│ 👤  │ ← Profile (Clickable Icon)
│     │
│ ⚙️  │ ← Graph Settings (Clickable Icon)
│     │
│ 🎧  │ ← Support (Clickable Icon)
│     │
│ ℹ️  │ ← About Us (Clickable Icon)
│     │
│     │
│ ─── │
│     │
│ 🚪  │ ← Logout (Clickable Icon)
│     │
│     │
│     │
│     │
│(Full │
│Height)│
│     │
└─────┘
```

**Sidebar Properties (Collapsed):**
- **Width**: ~60-80px (icon-only)
- **Height**: Full screen height (100vh) - from top to bottom
- **Background**: Same gradient as expanded
- **Icons**: Larger, centered, clickable
- **Hover**: Tooltip shows full label
- **Active Item**: Light blue background circle/indicator

---

## 3. HEADER BAR (Right Side - Above Content Area)

The header is positioned on the RIGHT side of the screen, above the main content area (not full width, but next to the sidebar).

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  HEADER BAR (Light Gray Background, Right Side)                             │
│                                                                             │
│  ┌──────────┐  ┌──────────────────────────────────────┐  ┌──────────────┐ │
│  │ DozeMATE │  │  🔍 Search devices, data, or        │  │ ➕ 🔄 🔔 👤 │ │
│  │  [Logo]  │  │      settings...                    │  │ [Add] [Ref]  │ │
│  │          │  │                                     │  │ [Notif] [VP] │ │
│  │          │  │                                     │  │ [Vivek Plawat]│ │
│  │          │  │                                     │  │ [Administrator]│ │
│  └──────────┘  └──────────────────────────────────────┘  └──────────────┘ │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Header Components:
- **Left**: DozeMATE logo with icon
- **Center**: Search bar with placeholder "Search devices, data, or settings..."
- **Right**: 
  - Plus icon (Add) - Blue circle
  - Refresh icon
  - Bell icon with red notification dot
  - User avatar circle with initials "VP"
  - User name "Vivek Plawat"
  - Role "Administrator"

**Header Properties:**
- **Position**: Right side of screen (next to sidebar)
- **Width**: Remaining width after sidebar
- **Height**: ~64-72px
- **Surface**: White/very light gray card with 16px horizontal padding, rounded corners (8-12px radius), and a soft shadow (`0 8px 24px rgba(15, 23, 42, 0.08)`)
- **Layout**: Three-column flex row — logo/brand on left, full-width search in center, compact icon cluster on right (plus button, sync, notifications, avatar with dropdown)
- **Interaction**: Plus button styled as teal/blue pill, notification icon displays red status dot, avatar opens account menu
- **Z-index**: Below sidebar when sidebar is open
- **Sticky Behavior**: Stays fixed to the top of the content column while the dashboard body scrolls

---

## 4. MAIN DASHBOARD CONTENT AREA (Right Side - Below Header)

### 4.1 Dashboard Header Section

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│  Health Monitoring Dashboard                                               │
│  Real-time health metrics and analytics for optimal wellness tracking.     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Dashboard Hero Properties:**
- **Surface**: White card matching header styling (rounded 16px corners, soft shadow, generous vertical padding ~24px)
- **Content Layout**: Title (bold, 2.25rem), subtitle (1rem, medium gray) stacked vertically and left aligned
- **Utility Area**: Optional right-aligned actions (e.g., timeframe filters) can sit on the same row for larger screens
- **Spacing**: 24px margin below to separate from status cards row

---

### 4.2 Top Row - Status Cards (8 Small Cards - Horizontal)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐                     │
│  │Respiration│ │   Temp   │ │ Humidity │ │  Stress  │                     │
│  │  Normal   │ │   High   │ │  Medium  │ │   Low    │                     │
│  │  [Green]  │ │  [Blue]  │ │  [Green] │ │  [Blue]  │                     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘                     │
│                                                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐                     │
│  │ Battery  │ │ Pressure │ │   IAQ    │ │   TVOC   │                     │
│  │   85%    │ │  Normal  │ │   Good   │ │   Low    │                     │
│  │  [Green] │ │  [Blue]  │ │  [Green] │ │  [Blue]  │                     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘                     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Status Cards Properties:**
- **Layout**: 8 cards in a single horizontal row
- **Size**: Small rectangular cards
- **Colors**: Alternating Green and Blue backgrounds
- **Text**: White text on colored background
- **Content**: Metric name + Status/Value

---

### 4.3 Bottom Section - Graphs (VERTICAL ALIGNMENT)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │  Heart Rate Monitoring                    ⋮  ⬇  ⛶                   │  │
│  │  ┌─────────────────────────────────────────────────────────────┐    │  │
│  │  │                                                             │    │  │
│  │  │  100 ┤                                                      │    │  │
│  │  │   75 ┤     ●     ●     ●     ●     ●     ●                 │    │  │
│  │  │   50 ┤   ●   ● ●   ● ●   ● ●   ● ●   ● ●                   │    │  │
│  │  │   25 ┤ ●       ●       ●       ●       ●                    │    │  │
│  │  │      └─────────────────────────────────────────────────────┘    │  │
│  │  │         Time progression →                                       │  │
│  │  └─────────────────────────────────────────────────────────────────┘  │
│  │                                                                       │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │  Respiration Rate                          ⋮  ⬇  ⛶                   │  │
│  │  ┌─────────────────────────────────────────────────────────────┐    │  │
│  │  │                                                             │    │  │
│  │  │   24 ┤                                                      │    │  │
│  │  │   18 ┤     ●     ●     ●     ●     ●     ●                 │    │  │
│  │  │   12 ┤   ●   ● ●   ● ●   ● ●   ● ●   ● ●                   │    │  │
│  │  │    6 ┤ ●       ●       ●       ●       ●                    │    │  │
│  │  │      └─────────────────────────────────────────────────────┘    │  │
│  │  │         Time progression →                                       │  │
│  │  └─────────────────────────────────────────────────────────────────┘  │
│  │                                                                       │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Graph Properties:**
- **Layout**: VERTICAL STACK (one graph below the other)
- **Card Style**: White background with shadow
- **Title**: Graph name with action icons (⋮ menu, ⬇ download, ⛶ expand)
- **Graph Type**: Line graph with:
  - Colored line (Red for Heart Rate, Teal/Blue for Respiration)
  - Shaded area under line
  - Data points (circles)
  - Y-axis labels
  - X-axis time progression
- **Spacing**: Adequate gap between graphs

---

## 5. COMPLETE LAYOUT STRUCTURE

```
┌──────────┬──────────────────────────────────────────────────────────────────┐
│          │  HEADER BAR (Right Side)                                        │
│          │  [Logo] [Search Bar]              [Icons] [User Profile]        │
│          ├──────────────────────────────────────────────────────────────────┤
│          │                                                                  │
│ SIDEBAR  │  Health Monitoring Dashboard                                    │
│(Full     │  Real-time health metrics and analytics...                       │
│Height    │                                                                  │
│from      │  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐      │
│top to    │  │Res │ │Temp│ │Hum │ │Str │ │Bat │ │Pre │ │IAQ│ │TVOC│      │
│bottom)   │  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘      │
│          │                                                                  │
│          │  ┌──────────────────────────────────────────────┐               │
│          │  │ Heart Rate Monitoring Graph                   │               │
│          │  │ [Line Graph with Red Line]                    │               │
│          │  └──────────────────────────────────────────────┘               │
│          │                                                                  │
│          │  ┌──────────────────────────────────────────────┐               │
│          │  │ Respiration Rate Graph                        │               │
│          │  │ [Line Graph with Teal Line]                  │               │
│          │  └──────────────────────────────────────────────┘               │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
│          │                                                                  │
└──────────┴──────────────────────────────────────────────────────────────────┘
```

**Layout Structure:**
- **Left**: Sidebar (Full height from top to bottom - 100vh)
- **Right Top**: Header Bar (Above content area)
- **Right Bottom**: Main Content Area (Dashboard title, status cards, graphs)

---

## 6. KEY DESIGN SPECIFICATIONS

### 6.1 Sidebar Gradient Colors
- **Start Color (Top)**: Greenish tone - `#1a4d3a` or `#2d5a3d`
- **End Color (Bottom)**: Blueish tone - `#1e3a5f` or `#2c4a6b`
- **Gradient Direction**: Vertical (top to bottom)
- **Gradient Type**: Linear gradient
- **Height**: Full screen height (100vh) - from top to bottom

### 6.2 Header Bar
- **Background**: Light gray (`#f5f5f5` or similar)
- **Height**: ~64-72px
- **Position**: Right side (next to sidebar), above content area
- **Width**: Remaining width after sidebar
- **Z-index**: Below sidebar when sidebar is open

### 6.3 Status Cards (Top Row)
- **Count**: 8 cards
- **Layout**: Single horizontal row, evenly spaced
- **Colors**: Alternating Green (`#4caf50` or similar) and Blue (`#2196f3` or similar)
- **Text**: White, bold
- **Size**: Compact, ~120-150px width each

### 6.4 Graphs
- **Layout**: Vertical stack (one below the other)
- **Card Background**: White
- **Graph Colors**:
  - Heart Rate: Red line (`rgba(255, 99, 132, 1)`)
  - Respiration: Teal/Blue line (`rgba(54, 162, 235, 1)`)
- **Action Icons**: Menu (⋮), Download (⬇), Expand (⛶)

---

## 7. RESPONSIVE BEHAVIOR

### Desktop (> 1200px)
- Sidebar: Can be expanded or collapsed, full height
- Header: Right side with all elements visible
- Cards: 8 status cards in one row
- Graphs: Stacked vertically, full width

### Tablet (768px - 1200px)
- Sidebar: Collapsed by default (icon-only), full height
- Header: Right side, compact
- Status Cards: 4 cards per row (2 rows)
- Graphs: Stacked vertically

### Mobile (< 768px)
- Sidebar: Overlay drawer (hidden by default), full height when open
- Header: Right side, compact, search bar may collapse
- Status Cards: 2-3 cards per row
- Graphs: Stacked vertically, full width

---

## 8. INTERACTION BEHAVIORS

### Sidebar Toggle
- **Expanded → Collapsed**: Click collapse icon, sidebar animates to icon-only width
- **Collapsed → Expanded**: Click expand icon or any icon, sidebar expands to full width
- **Animation**: Smooth transition (0.25s ease)
- **Overlay**: Dark overlay appears when sidebar is open on mobile

### Header Search
- **Placeholder**: "Search devices, data, or settings..."
- **Functionality**: Search across devices, data, and settings

### Status Cards
- **Hover**: Subtle scale or shadow effect
- **Click**: May navigate to detailed view (optional)

### Graphs
- **Menu Icon (⋮)**: Dropdown with options (export, settings, etc.)
- **Download Icon (⬇)**: Download graph as image/CSV
- **Expand Icon (⛶)**: Open graph in fullscreen/modal view

---

## 9. COLOR PALETTE REFERENCE

### Sidebar Gradient
- **Green Start**: `#1a4d3a` or `#2d5a3d`
- **Blue End**: `#1e3a5f` or `#2c4a6b`

### Status Cards
- **Green**: `#4caf50` or `#66bb6a`
- **Blue**: `#2196f3` or `#42a5f5`

### Graph Colors
- **Heart Rate Line**: `rgba(255, 99, 132, 1)` (Red)
- **Respiration Line**: `rgba(54, 162, 235, 1)` (Blue/Teal)

### Backgrounds
- **Header**: `#f5f5f5` (Light Gray)
- **Main Content**: `#ffffff` (White)
- **Card Background**: `#ffffff` (White)
- **Card Shadow**: `rgba(0, 0, 0, 0.08)` to `rgba(0, 0, 0, 0.15)`

---

## 10. TYPOGRAPHY

### Headings
- **Dashboard Title**: 2rem - 2.5rem, Bold
- **Subtitle**: 1rem - 1.2rem, Regular, Gray (`#666`)

### Cards
- **Status Card Label**: 0.875rem - 1rem, Bold
- **Status Card Value**: 1rem - 1.25rem, Bold

### Graphs
- **Graph Title**: 1.2rem, Bold
- **Axis Labels**: 0.875rem, Regular

---

## 11. SPACING & LAYOUT

### Padding
- **Dashboard Container**: 20px - 24px
- **Card Padding**: 16px - 20px
- **Graph Card Padding**: 20px - 24px

### Gaps
- **Status Cards Gap**: 12px - 16px
- **Graphs Gap**: 24px - 32px
- **Section Gap**: 32px - 40px

### Margins
- **Top Section Margin**: 24px - 32px
- **Bottom Section Margin**: 24px - 32px

---

## NOTES FOR IMPLEMENTATION

1. **Sidebar**: Must be fixed position overlay, full height (100vh) from top to bottom, not pushing content, and should lock body scrolling (dim the backdrop) while open
2. **Header**: Positioned on right side (next to sidebar), above content area, not full width
3. **Graphs**: MUST be vertically aligned (stacked), NOT horizontally
4. **Status Cards**: All 8 cards visible in horizontal row
5. **Gradient**: Sidebar uses green-to-blue gradient (not solid color)
6. **Responsive**: Sidebar collapses to icons on smaller screens, but maintains full height
7. **Animations**: Smooth transitions for sidebar expand/collapse
8. **Layout**: Two-component structure - Sidebar (left, full height) + Header/Content (right)

---

**End of Design Diagram**

