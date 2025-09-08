# ArtVerse - Manga Reading Platform

## Overview

ArtVerse is a full-stack manga reading platform built with a modern TypeScript stack. The application provides a comprehensive manga reading experience with features for browsing manga collections, reading chapters with image galleries, and administrative content management. The platform is designed with a clean, dark-themed UI optimized for reading manga and supports file uploads for manga content management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Theme System**: Custom theme provider with dark/light mode support and CSS variables

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for REST API
- **Language**: TypeScript with ESM modules for modern JavaScript features
- **File Handling**: Multer middleware for image upload processing with memory storage
- **Error Handling**: Centralized error middleware with structured JSON responses
- **Development**: Hot module replacement and development middleware integration

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **Connection**: Neon Database serverless PostgreSQL for cloud-native scaling
- **File Storage**: Local filesystem storage for manga images with organized directory structure
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple

### Database Schema Design
- **Users Table**: Basic authentication with username/password fields
- **Manga Table**: Core manga metadata including title, description, cover images, and chapter counts
- **Chapters Table**: Individual chapter data with foreign key relationships to manga and image arrays
- **Relationships**: Proper foreign key constraints ensuring data integrity between manga and chapters

### API Structure
- **RESTful Design**: Standard HTTP methods for CRUD operations
- **Endpoints**: 
  - `/api/manga` for manga collection management
  - `/api/manga/:title` for specific manga details
  - `/api/manga/:title/:chapter` for chapter image galleries
  - `/api/manga/:title/upload` for administrative file uploads
- **Response Format**: Consistent JSON responses with proper HTTP status codes
- **File Upload**: Multipart form data handling with image validation and size limits

### Authentication and Authorization
- **Current Implementation**: Basic session-based authentication structure
- **User Management**: User creation and retrieval with encrypted password storage
- **Admin Features**: Protected upload endpoints for content management
- **Security**: Input validation using Zod schemas and file type restrictions

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support with strict type checking
- **Build Tools**: Vite with React plugin and development error overlay

### UI and Styling
- **Design System**: Radix UI primitives for accessible component foundation
- **Styling Framework**: Tailwind CSS with PostCSS for utility-first styling
- **Component Library**: shadcn/ui for pre-built, customizable components
- **Icons**: Lucide React for consistent icon system

### Database and Backend
- **Database**: Neon Database (serverless PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod for runtime type validation and schema generation
- **Session Storage**: connect-pg-simple for PostgreSQL session management

### Development and Deployment
- **Development**: Replit-specific plugins for cloud development environment
- **File Processing**: Multer for handling multipart file uploads
- **Date Handling**: date-fns for date manipulation and formatting
- **HTTP Client**: Native fetch API with TanStack Query for caching layer

### Utility Libraries
- **Class Management**: clsx and class-variance-authority for conditional styling
- **Command Palette**: cmdk for search and command functionality
- **State Management**: TanStack Query for server state and caching
- **Form Handling**: React Hook Form with Hookform resolvers for validation