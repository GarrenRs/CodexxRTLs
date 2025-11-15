# Codexx Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from Medium's reading-focused layouts, Notion's clean typography hierarchy, and premium Arabic publishing platforms like Arageek. The design emphasizes contemplative reading experience with sophisticated visual restraint appropriate for psychological and philosophical content.

## Core Design Principles
1. **Reading sanctuary**: Minimize distractions, maximize content focus
2. **Intellectual elegance**: Dark-gold palette conveys depth and premium quality
3. **RTL mastery**: Every element designed for natural Arabic right-to-left flow
4. **Paradox visualization**: Use subtle visual contrasts to echo the thematic contradictions

## Typography System

**Font Families**:
- Primary: 'Cairo' (headings, UI elements)
- Reading: 'Noto Naskh Arabic' (article body content)
- Accent: 'Tajawal' (metadata, labels)

**Hierarchy**:
- Hero headlines: 3.5rem (56px) / font-bold
- Article titles: 2.5rem (40px) / font-bold
- Section headers: 1.875rem (30px) / font-semibold  
- Body text: 1.25rem (20px) / font-normal / leading-relaxed (1.75)
- Metadata: 0.875rem (14px) / font-medium / tracking-wide

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm (p-4, gap-8, mb-12, py-20, etc.)

**Container Strategy**:
- Full-width sections: w-full with inner max-w-7xl
- Article content: max-w-3xl (optimal Arabic reading width ~780px)
- Grid layouts: max-w-6xl

**RTL Implementation**:
- All text: `dir="rtl"` with text-right
- Flexbox: Use `flex-row-reverse` for horizontal layouts
- Margins/padding: Use logical properties (mr/ml swap automatically)
- Icons: Mirror directional icons (arrows, chevrons)

## Component Library

### Navigation
- Fixed top header: Dark background (#0b0a08), gold accents for active states
- Logo right-aligned, main navigation center-right
- Category dropdown with gold hover states (#b58a22)
- Search icon with expanding input field (gold border focus)

### Home Page Layout
1. **Hero Section** (80vh): Full-width atmospheric image with dark overlay (opacity-60), featured article title overlaid in large Cairo font, gold CTA button with backdrop-blur-md
2. **Category Grid** (below hero): 3x2 grid (lg:grid-cols-3, md:grid-cols-2), each category card with gradient background (from #13110f to transparent), narrative style badge in gold, 3-4 article previews per card
3. **Latest Articles** (full-width): Masonry-style cards with article cover images, title, excerpt, reading time

### Article Cards
- Cover image with subtle overlay
- Category badge (gold background, dark text, rounded-full, px-3, py-1)
- Title (1.5rem, font-bold)
- Excerpt (2-3 lines, text-gray-400)
- Metadata row: Date, reading time, narrative style indicator (all with gold dividers)
- Hover: Subtle scale transform (hover:scale-102), gold border-l-4

### Article Page
- Hero: Full-width cover image (60vh) with title overlay (backdrop-blur-lg panel at bottom)
- Content container: max-w-3xl, centered
- Title: 3rem, gold underline accent (w-24, h-1)
- Metadata bar: Category, date, reading time, series info (if applicable) - all gold accents
- Body: 1.25rem Noto Naskh, leading-relaxed (1.75), generous paragraph spacing (mb-6)
- Blockquotes: border-r-4 border-gold, pr-6, italic, text-gray-300
- Pull quotes: Large (2rem), centered, gold quotation marks (text-6xl)
- Share buttons: Fixed left sidebar (sticky), gold icons with hover effects

### Category Browsing
- Category header: Full-width with gradient background, large title, narrative style description
- Filter bar: Keyword search, sort options (date, popularity), gold active states
- Article grid: 2-column (lg:grid-cols-2), larger cards than home page

### Search/Filter
- Prominent search bar: Max-w-2xl, centered, gold border, large text input
- Filter chips: Categories, narrative styles (removable with X, gold background when active)
- Results: Similar to category grid, with relevance indicators

## Visual Elements

### Backgrounds
- Primary: #0b0a08 (deepest dark)
- Secondary: #13110f (slightly lighter panels)
- Gradient overlays: from #0b0a08 to transparent

### Gold Accent Usage
- Primary CTA buttons: #b58a22 background, hover #d4b35a
- Active states, borders, underlines: #b58a22
- Icons, badges, metadata: #d4b35a
- Subtle highlights: #8b8576

### Imagery Strategy
**Critical Images**:
1. Hero section: Large atmospheric abstract image suggesting introspection (shadows, light contrast, abstract forms)
2. Category headers: Unique symbolic image per category reflecting its theme
3. Article covers: Psychological/philosophical imagery (minimal, symbolic, high contrast)
4. About/Editorial pages: Team photos or abstract conceptual imagery

Use subtle overlays (bg-black/60) to ensure text readability on all images.

## Accessibility

- Contrast ratios: Minimum 4.5:1 for body text (white/light gray on dark backgrounds)
- Focus states: Gold outline (ring-2 ring-gold) with 2px offset
- Skip to content link: Gold on dark, appears on focus
- Arabic screen reader optimization: Proper semantic HTML, ARIA labels in Arabic
- Keyboard navigation: Full site navigable via Tab, Enter, Arrow keys

## Animations
Use sparingly - only for:
- Card hover: Subtle scale (transition-transform duration-300)
- Page transitions: Fade in content (opacity transition)
- Search bar expand/collapse
**Avoid**: Scroll animations, parallax, auto-playing elements

## Dark Reading Mode
Already primary theme. Optional high-contrast toggle:
- Increase text to pure white (#FFFFFF)
- Reduce gold to lighter shade for visibility
- Toggle in header navigation

---

**Design Philosophy**: Every element serves the content. The dark-gold aesthetic creates an intellectual sanctuary where readers can explore psychological contradictions without visual noise. Typography and spacing prioritize sustained reading comfort in Arabic RTL.