# Chess Reference Database & Game Import System

## Overview

A cloud-based chess reference database system designed for storing, normalizing, and querying large volumes of chess games, positions, and evaluations. The application serves as a centralized data management platform for chess coaches and educational tools, enabling PGN file imports, position analysis, and game search capabilities. Built as a full-stack application with a focus on data clarity, efficient information display, and scalable game processing workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript in SPA (Single Page Application) mode

**Routing**: Wouter for client-side routing with the following page structure:
- Dashboard: Overview statistics and recent import jobs
- Import Jobs: PGN file upload and job management
- Search: Position and game search interface with chess board interaction
- Statistics: Aggregate analytics and database insights

**UI Component System**: 
- **Design System**: Shadcn/ui components based on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens following Carbon Design System principles
- **Typography**: IBM Plex Sans (primary) and IBM Plex Mono (for chess notation)
- **Theme**: Light/dark mode support with CSS custom properties
- **Layout Pattern**: Sidebar navigation with collapsible menu (SidebarProvider pattern)

**State Management**:
- TanStack Query (React Query) for server state and data fetching
- Local component state via React hooks
- No global state management library (relying on query cache)

**Chess-Specific Features**:
- Interactive chess board component using chess.js for move validation
- FEN (Forsyth-Edwards Notation) display and validation
- PGN file upload with drag-and-drop support (react-dropzone)
- Move list visualization with evaluation scores

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**Build System**: 
- Vite for frontend development and production builds
- esbuild for server-side bundling
- TypeScript compilation without emit (type-checking only)

**Development Setup**:
- HMR (Hot Module Replacement) via Vite middleware
- Replit-specific plugins for development experience
- WebSocket support for Neon database connections

**API Design Pattern**: 
- RESTful API structure with `/api` prefix routing
- JSON request/response format
- Request logging middleware with duration tracking
- Storage abstraction layer (IStorage interface) for CRUD operations

**File Organization**:
- `server/`: Backend code (routes, storage, database)
- `client/`: Frontend React application
- `shared/`: Shared TypeScript schemas and types
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

### Data Storage

**Database**: PostgreSQL via Neon serverless platform

**ORM**: Drizzle ORM with the following characteristics:
- Schema-first approach with TypeScript types
- Zod integration for runtime validation (drizzle-zod)
- Connection pooling via @neondatabase/serverless
- WebSocket-based serverless connections

**Schema Design** (Initial):
- Users table with UUID primary keys
- Extensible design prepared for chess-specific tables (games, positions, evaluations)

**Migration Strategy**:
- Migration files in `./migrations` directory
- Schema definitions in `shared/schema.ts`
- Push-based deployment via `drizzle-kit push`

**Storage Abstraction**:
- Memory-based storage implementation (MemStorage) for development/testing
- Interface-based design allowing database swap without code changes
- Prepared for PostgreSQL-backed storage implementation

### Authentication & Authorization

**Current State**: Basic user schema defined but authentication not yet implemented

**Prepared Infrastructure**:
- User table with username/password fields
- Insert schema validation via Zod
- Session storage potential via connect-pg-simple

### Form Handling & Validation

**Form Management**: React Hook Form with Zod resolvers

**Validation Strategy**:
- Schema-driven validation using Zod
- Type-safe forms with TypeScript inference
- Reusable form components from shadcn/ui

## External Dependencies

### Third-Party Services

**Database Hosting**: Neon (PostgreSQL serverless platform)
- WebSocket-based connections
- Connection pooling support
- Environment variable configuration via `DATABASE_URL`

**Deployment Platform**: Replit
- Development-specific tooling (@replit/vite-plugin-*)
- Runtime error overlay
- Cartographer and dev banner plugins

### Key Libraries & APIs

**Chess Logic**:
- `chess.js`: Move validation, FEN parsing, game state management
- Custom chess board component (no external board library)

**UI Framework**:
- `@radix-ui/*`: Headless UI primitives (20+ components)
- `tailwindcss`: Utility-first CSS framework
- `class-variance-authority`: Component variant management
- `cmdk`: Command palette component

**Data Fetching**:
- `@tanstack/react-query`: Server state management and caching

**File Upload**:
- `react-dropzone`: Drag-and-drop file upload interface

**Date Handling**:
- `date-fns`: Date formatting and manipulation

**Development Tools**:
- `vite`: Frontend build tool and dev server
- `esbuild`: Server-side bundling
- `tsx`: TypeScript execution for development
- `drizzle-kit`: Database migration tooling

### Font Delivery

**Google Fonts CDN**: IBM Plex Sans and IBM Plex Mono font families loaded via CDN link in HTML head

### Future Integration Points

Based on the PRD document, the system is designed to support:
- Chess engine integration for position evaluation (Stockfish or similar)
- Object storage for raw PGN files (R2/Supabase Storage mentioned in PRD)
- Batch processing for large PGN imports
- Position deduplication using hash-based signatures
- Opening classification (ECO codes)
- Player tracking and tournament data