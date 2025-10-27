# Chess Reference Database Management System

## Overview

A database management system for chess PGN files. The application allows users to upload, organize, and browse multiple PGN database files in a folder-style interface. Users can upload PGN databases, view them in a grid layout similar to a file manager, access individual database details, and delete databases when needed. The system focuses on simple database organization and file management, providing a foundation for future game analysis and search capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript in SPA (Single Page Application) mode

**Routing**: Wouter for client-side routing with the following page structure:
- My Databases (Dashboard): Grid view of all uploaded PGN databases with upload functionality
- Database Detail: View details of a specific PGN database
- Import Jobs: PGN file upload and job management (planned)
- Search: Position and game search interface with chess board interaction (planned)
- Statistics: Aggregate analytics and database insights (planned)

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

**Schema Design**:
- Users table with UUID primary keys
- Databases table: Stores metadata for uploaded PGN files (id, name, filename, filePath, fileSize, totalGames, uploadDate, lastAccessed)
- Extensible design prepared for chess-specific tables (games, positions, evaluations)

**Migration Strategy**:
- Migration files in `./migrations` directory
- Schema definitions in `shared/schema.ts`
- Push-based deployment via `drizzle-kit push`

**Storage Abstraction**:
- DbStorage implementation using PostgreSQL via Drizzle ORM
- Interface-based design (IStorage) for CRUD operations
- File uploads stored in local `uploads/` directory

**API Routes**:
- GET /api/databases - List all databases
- GET /api/databases/:id - Get database details and update lastAccessed
- POST /api/databases/upload - Upload PGN file (multipart/form-data)
- DELETE /api/databases/:id - Delete database and associated file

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
- `multer`: Server-side multipart/form-data handling
- Custom upload dialog component with file picker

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