# Metal Music App Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from music discovery apps like Spotify and Apple Music, combined with Wikipedia's clean information architecture for educational content.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary** (following wireframe):
- Background: 0 0% 8% (deep black)
- Header/Footer: 0 85% 45% (vibrant red)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 70% (light gray)
- Card Background: 0 0% 12% (dark gray)
- Card Hover: 0 0% 16% (slightly lighter gray)

### B. Typography
**Google Fonts via CDN:**
- Primary: Inter (clean, modern readability)
- Headers: 600 weight, 24-32px
- Body: 400 weight, 16-18px
- Sub-genre cards: 500 weight, 18px

### C. Layout System
**Bootstrap Grid with Tailwind-inspired spacing:**
- Container: Bootstrap container-fluid with max-width constraints
- Spacing units: 8px, 16px, 24px, 32px (Bootstrap's rem equivalents)
- Card grid: 2 columns mobile, 3 columns tablet, 4 columns desktop

### D. Component Library

**Header/Footer:**
- Fixed red background matching wireframe
- Simple typography, no complex navigation
- "METAL" title centered in header

**Sub-genre Cards:**
- Dark gray background with subtle hover states
- Rounded corners (8px)
- Typography-focused design (no images)
- Touch-friendly sizing (minimum 44px tap targets)

**Navigation:**
- Simple back button for sub-genre detail pages
- Breadcrumb-style navigation
- Mobile-first touch interactions

**Detail Pages:**
- Single column layout for readability
- Typography hierarchy for band names, descriptions
- Minimal scrolling with well-organized content sections

### E. Responsive Behavior
- Mobile-first approach matching provided wireframe
- Vertical scrolling for sub-genre grid
- Stack layout for smaller screens
- Maintain consistent spacing across breakpoints

## Content Strategy
**Educational Focus:**
- Each sub-genre gets dedicated page with:
  - Brief description and history
  - Key characteristics and sound elements
  - Notable bands and albums
  - Related sub-genres

**Information Architecture:**
- Home: Scrollable grid of all 17 sub-genres
- Detail: Individual sub-genre information pages
- Simple, Wikipedia-inspired content structure

## Key Design Principles
1. **Minimalism**: Typography-focused, no unnecessary visual elements
2. **Accessibility**: High contrast, readable fonts, proper touch targets
3. **Performance**: No images, lightweight Bootstrap implementation
4. **Educational Clarity**: Clear information hierarchy for learning

## Images
**No hero images or photography required** - this is a text-focused educational app following the minimalist wireframe approach. All visual interest comes from typography, color, and layout rather than imagery.