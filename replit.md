# Campus Lost & Found

## Overview

A campus-focused lost and found web application that allows students to report lost or found items and search for their belongings. The platform features AI-powered smart matching using Google's Gemini API to help connect lost items with found reports. Users authenticate via Replit Auth to post items, while browsing is available to everyone.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Build Tool**: Vite with custom development plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with Zod validation schemas defined in `shared/routes.ts`
- **Development**: Hot module replacement via Vite middleware in development mode

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Managed through `drizzle-kit push` command
- **Session Storage**: PostgreSQL-backed sessions using `connect-pg-simple`

### Authentication
- **Provider**: Replit Auth via OpenID Connect (OIDC)
- **Session Management**: Express sessions stored in PostgreSQL
- **Implementation**: Located in `server/replit_integrations/auth/`
- **User Table**: Mandatory `users` and `sessions` tables in `shared/models/auth.ts`

### AI Integration
- **Service**: Google Gemini 1.5 Flash for intelligent item matching
- **Purpose**: Compares user search queries against reported items and returns relevance scores with explanations
- **Implementation**: `server/gemini.ts`

### Project Structure
```
├── client/           # React frontend application
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── hooks/        # Custom React hooks
│       ├── pages/        # Route page components
│       └── lib/          # Utilities and query client
├── server/           # Express backend
│   └── replit_integrations/  # Replit-specific auth integration
├── shared/           # Shared types, schemas, and API definitions
│   ├── schema.ts     # Drizzle database schema
│   ├── routes.ts     # API route definitions with Zod validation
│   └── models/       # Auth-related models
└── migrations/       # Database migration files
```

### Key Design Patterns
- **Shared Schema Validation**: Zod schemas in `shared/routes.ts` validate both client requests and server responses
- **Type-Safe API**: Full TypeScript type inference from database schema through API to frontend
- **Component Library**: shadcn/ui components provide consistent, accessible UI primitives
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared directory

## External Dependencies

### Database
- **PostgreSQL**: Primary data store (connection via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management

### AI Services
- **Google Generative AI (Gemini)**: Smart item matching (requires `GEMINI_API_KEY` environment variable)

### Authentication
- **Replit OIDC**: OAuth provider for user authentication (requires `ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`)

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `GEMINI_API_KEY`: Google AI API key for item matching
- `SESSION_SECRET`: Secret for session encryption
- `REPL_ID`: Replit deployment identifier (auto-set in Replit environment)