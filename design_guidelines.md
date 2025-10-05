# Incident Reporting App - Design Guidelines

## Design Approach
**System-Based Approach**: Using Material Design principles combined with dashboard-focused UI patterns (inspired by Linear, Asana) for a clean, efficient incident management experience. Prioritizing clarity, scanability, and quick data processing over visual flair.

## Core Design Principles
1. **Clarity First**: Every element serves incident tracking/reporting purpose
2. **Status Visibility**: Incident states immediately recognizable through color coding
3. **Efficient Data Entry**: Streamlined forms minimize friction in reporting
4. **Scannable Dashboards**: Information hierarchy optimized for quick assessment

---

## Color Palette

### Dark Mode (Primary)
- **Background**: 220 15% 8% (base), 220 15% 12% (elevated cards)
- **Text**: 0 0% 95% (primary), 0 0% 70% (secondary)
- **Border**: 220 15% 20%

### Status Colors (Both Modes)
- **Critical/High**: 0 85% 60% (red - urgent action)
- **Medium**: 35 95% 55% (orange - attention needed)
- **Low**: 45 90% 55% (yellow - monitor)
- **Resolved**: 150 60% 50% (green - complete)
- **In Progress**: 215 90% 60% (blue - active work)
- **Open**: 220 15% 60% (gray - pending)

### Light Mode
- **Background**: 0 0% 98% (base), 0 0% 100% (cards)
- **Text**: 220 15% 15% (primary), 220 10% 40% (secondary)
- **Border**: 220 15% 90%

---

## Typography
**Font Family**: 'Inter' (via Google Fonts CDN)

- **Headings**: 
  - H1: 32px/2rem, font-bold (Dashboard title)
  - H2: 24px/1.5rem, font-semibold (Section headers)
  - H3: 18px/1.125rem, font-semibold (Card titles)
- **Body**: 14px/0.875rem, font-normal (forms, table data)
- **Labels**: 12px/0.75rem, font-medium, uppercase tracking-wide (form labels)
- **Captions**: 12px/0.75rem, font-normal (metadata, timestamps)

---

## Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm

- **Container**: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- **Section Padding**: py-8 (mobile), py-12 (desktop)
- **Card Padding**: p-6
- **Form Element Spacing**: space-y-4 (forms), gap-6 (grids)
- **Grid Layouts**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 (metrics cards)

---

## Component Library

### Navigation
- Top navigation bar with logo, "Report Incident" CTA button, user profile
- Sticky header (sticky top-0 z-10)
- Height: h-16, border-b with subtle shadow

### Forms (Incident Reporting)
- **Input Fields**: Full-width with label above, rounded-lg borders, p-3
- **Select Dropdowns**: Severity (Critical/High/Medium/Low), Category, Status
- **Textarea**: Description field, min-h-32, auto-resize
- **Required Indicators**: Red asterisk next to labels
- **Submit Button**: Primary color, w-full on mobile, w-auto on desktop
- **Validation**: Inline error messages in red below fields

### Dashboard Cards
- **Metric Cards**: Rounded-lg, p-6, shadow-sm, border
  - Large number (text-3xl font-bold)
  - Label below (text-sm text-secondary)
  - Trend indicator if applicable (small arrow icon)
- **Grid**: 1 column mobile, 2-3 columns desktop

### Incident Table
- **Headers**: Sticky thead, bg-elevated, font-semibold, text-left
- **Rows**: Hover state (bg-elevated/5), border-b, p-4
- **Columns**: Title, Severity, Category, Status, Date, Actions
- **Status Badges**: Rounded-full px-3 py-1, text-xs font-medium, status colors
- **Actions**: Icon buttons (edit, view) in rightmost column
- **Mobile**: Stack to cards with key info visible

### Filters
- Horizontal filter bar above table
- Dropdown filters for Status, Severity, Category
- Search input with icon (text search)
- "Clear Filters" link when active
- Compact spacing (gap-4)

### Modals/Overlays
- **Incident Detail View**: Full overlay with max-w-2xl centered modal
- **Background**: Backdrop blur with dark overlay
- **Content**: Title, full details, comments section, status update controls
- **Close**: X button top-right, ESC key support

### Buttons
- **Primary**: Status color backgrounds, white text, rounded-lg, px-4 py-2
- **Secondary**: Border variant, rounded-lg
- **Icon Buttons**: p-2, rounded-full, hover bg-elevated

---

## Icons
**Library**: Heroicons (via CDN)
- Used for: Status indicators, action buttons, severity levels, navigation
- Consistent 20px/24px sizing
- Alert icons for severity (exclamation-triangle, exclamation-circle)

---

## Animations
**Minimal and Purposeful**:
- Smooth transitions on hover states (transition-colors duration-200)
- Modal entry/exit with fade + scale
- Table row hover feedback
- No scroll animations, no decorative motion

---

## Images
**No hero images** - This is a utility application focused on function over form. All visuals serve the data presentation and form interaction purposes.

---

## Key Interactions
- Click row to view incident details in modal
- Inline status updates in table (dropdown changing background)
- Real-time form validation feedback
- Filter changes instantly update table results
- Sort columns by clicking headers (visual arrow indicators)