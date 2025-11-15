# Codexx - Arabic Magazine Platform

## Overview

Codexx is an advanced Arabic-language digital magazine focused on psychological, philosophical, and symbolic content exploring human contradictions. The platform is a full-stack web application built with React (frontend) and Express (backend), featuring right-to-left (RTL) layout, a dark-gold color scheme, and six thematic categories exploring internal contradictions through different narrative styles.

The application serves as a content-rich reading platform with article browsing, category exploration, search functionality, and responsive design optimized for Arabic typography and RTL reading experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with Vite as the build tool and development server. The application uses a component-based architecture with function components and hooks.

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router. Routes include home, categories, individual category pages, article pages, search, and informational pages (about, privacy, terms, editorial guidelines).

**State Management**: TanStack Query (React Query) for server state management, handling API data fetching, caching, and synchronization. No global client state management library is used; component state is managed with React hooks.

**UI Component Library**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS styling. The component system follows the "New York" style variant with custom theming for dark mode and RTL support.

**Styling**: Tailwind CSS with extensive customization for RTL layout, Arabic typography (Cairo, Tajawal, Noto Naskh Arabic fonts), and a dark-gold color palette. CSS variables define the theming system with HSL color values for flexibility.

**Design Philosophy**: Inspired by Medium's reading-focused layouts and Notion's typography hierarchy, prioritizing readability and minimizing distractions. RTL-first design with proper text direction, mirrored layouts, and culturally appropriate visual hierarchy.

### Backend Architecture

**Framework**: Express.js server with TypeScript, using ES modules. The server handles API routes and serves the Vite-built frontend in production.

**API Structure**: RESTful API endpoints under `/api` prefix:
- `/api/categories` - Get all categories or specific category by ID
- `/api/categories/:id/articles` - Get articles filtered by category
- `/api/articles` - Get all articles with optional filtering (category, keyword, limit, featured)
- `/api/articles/:id` - Get individual article details

**Data Storage**: Currently using in-memory storage (MemStorage class) for development/demonstration. The storage interface (IStorage) defines contracts for categories and articles, making it database-agnostic and ready for migration to persistent storage.

**Database Schema**: Drizzle ORM configured for PostgreSQL with schema definitions in `shared/schema.ts`. Tables include:
- `categories` - Article categories with Arabic/English names, narrative styles, and ordering
- `articles` - Full article content with Arabic text, metadata, category references, keywords, and access levels

The schema uses Drizzle-Zod for validation and type safety between database and application layers.

**Development Setup**: Vite middleware mode integrated with Express for hot module replacement during development. Production builds separate static assets served by Express.

### Data Architecture

**Content Model**: Articles are the primary content entity, each belonging to one category. Articles contain:
- Contradiction theme (the paradox being explored)
- Arabic title, subtitle, excerpt, and full content (supports MDX)
- Category relationship
- Keywords array for search/filtering
- Publishing metadata (date, reading time, series number)
- Access level (public/premium for potential subscription features)
- Cover image URL

**Category Model**: Six predefined categories representing different narrative approaches:
- Self Contradictions (introspective)
- Thought & Perception (reflective/philosophical)
- Relationships (social/behavioral)
- Ambition & Power (dark motivational)
- Time & Identity (poetic/existential)
- Soul & Emotions (emotional/psychological)

Each category has a distinct narrative style that guides content tone and approach.

### RTL Implementation Strategy

**Direction Management**: `dir="rtl"` attribute applied at the page level. All layout components use logical CSS properties and Flexbox with `flex-row-reverse` for horizontal layouts.

**Typography**: Three-tier font system:
- Cairo: UI elements and headings
- Tajawal: Metadata and labels
- Noto Naskh Arabic: Article body content for optimal reading

**Component Adaptations**: All Shadcn components work with RTL through Tailwind's automatic margin/padding swapping. Icons that indicate direction (arrows, chevrons) are mirrored appropriately.

### Editorial Guidelines & Content Strategy

**Content Principles**:
- Scientific, psychological, and philosophical focus
- No mixing of scientific content with religious practices
- Objective, sophisticated Arabic with reader-accessible tone
- Cultural references acceptable; medical/therapeutic advice requires disclaimers and sources
- All content reviewed for sensitivity before publication

**Access Control**: Framework supports public and premium content levels, preparing for potential subscription features.

## External Dependencies

### Third-Party Services & Integrations

**Database**: 
- Neon Database (serverless PostgreSQL) - connection configured via `@neondatabase/serverless` package
- Database URL provided through environment variable `DATABASE_URL`

**Content Delivery**:
- Images stored in `attached_assets/generated_images/` directory
- Vite asset handling with path aliases (`@assets`)
- Ready for CDN integration (Cloudinary, Vercel, or Netlify)

**Development Tools**:
- Replit-specific plugins for development: cartographer, dev banner, runtime error modal
- Vite for build tooling and development server
- Drizzle Kit for database migrations and schema management

**UI Framework Dependencies**:
- Radix UI primitives for accessible components
- TailwindCSS for styling
- Lucide React for icons
- React Hook Form with Zod for form validation (infrastructure present)
- date-fns for date formatting

**Deployment Ready For**:
- Vercel or Netlify for hosting
- PostgreSQL database (Neon, Supabase, or similar)
- Optional: Analytics (Plausible or Google Analytics with privacy considerations)
- Optional: Authentication (NextAuth or JWT) for premium content access

### External APIs

Currently no external API integrations. The application is self-contained with local data storage and asset management. Future integrations could include:
- Content Management System (Sanity or Strapi) for editorial workflow
- Authentication providers for user management
- Analytics services for usage tracking
- Email services for newsletters (infrastructure not yet implemented)