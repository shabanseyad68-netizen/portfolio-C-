# Personal Developer Portfolio — Full-Stack Implementation Plan

## 1. Project Overview
A high-craft, decoupled Full-Stack Personal Developer Portfolio & Mini CMS built for a Full-Stack .NET Developer.
- **Backend:** ASP.NET Core 8 Web API (Pragmatic Clean Architecture), EF Core 8 (Code-First), SQL Server, ASP.NET Core Identity + JWT (Admin-only).
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, Axios, React Router.
- **Deployment Target:** Backend + SQL Server + Uploaded Static Files on **MonsterASP.NET**; Frontend on **Vercel**.

---

## 2. Strict Rules for the AI Coding Agent
1. **Work Strictly Phase by Phase:** Execute ONLY the requested phase. Do not jump ahead to future phases.
2. **No Over-Engineering:** Use Pragmatic Clean Architecture (Domain, Application, Infrastructure, API) with Repository/Unit of Work and Clean Services. Do **NOT** add MediatR, CQRS, or unnecessary abstractions.
3. **Clean, Maintainable Code:** Use `IEntityTypeConfiguration<T>` for all entities, DTOs for all requests/responses (never expose Domain entities directly from Controllers), and proper async/await with `CancellationToken` where applicable.
4. **Decoupled & Easily Editable UI:**
   - All theme colors and fonts MUST live in a single CSS variables file (`frontend/src/styles/theme.css`).
   - Every public page section MUST be a small, standalone component (`HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `CertificatesSection`, `ContactSection`) so layout redesigns never break data logic.
5. **MonsterASP.NET Readiness:**
   - Never hardcode URLs, connection strings, or file paths. Read `ConnectionStrings`, `JwtSettings`, and `CorsSettings:AllowedOrigins` from `appsettings.json`.
   - Store uploaded files under `wwwroot/uploads/{folder}/` using `IWebHostEnvironment.WebRootPath` and GUID filenames. Always delete old files from disk when updated or deleted.
6. **Admin-Only Security:** No public registration endpoint. Seed one Admin account automatically on startup via configuration (`AdminSeed` in `appsettings.json`).
7. **Verification Before Commit:** After completing each phase, summarize what was built and list exact verification steps so the user can test before running `git commit`.

---

## 3. Visual Identity & Design System (Obsidian & Electric Cyan: Dark-only Atmospheric Tech)
- **Style Philosophy:** Sleek, high-craft, **dark-only** atmospheric tech portfolio. Deep obsidian canvas, soft diffused colour glows, crisp 1px geometric line-work and hollow outline display type. No light theme and no theme toggle.
- **Atmospheric Canvas:** Background `#07090D`; fixed full-page SVG fractal-noise grain overlay (`opacity: 0.045`, `pointer-events: none`); diffused radial glows (`blur-[120px]`, `pointer-events: none`) in Cyan `#06B6D4`, Royal Blue `#2563EB` and Vivid Purple `#7C3AED` placed behind focal elements (hero portrait, biography dot grid, experience/projects accents, contact header). Smooth gradients, never harsh neon.
- **Fonts (Google Fonts, loaded in `index.html`):** `Montserrat` 700/800 (headings), `Inter` 400/500 (body), `Space Mono` 400/700 regular + italic (nav, badges, capsules, labels).
- **Theme Tokens (`frontend/src/styles/theme.css`):** Background `#07090D` | Surface `#0D1117` | Border `#1F2733` | Text `#F5F7FA` | Muted/body `#B8C0CC` | Accent (Electric Sky Blue) `#38B6FF` | Accent contrast (text on accent) `#07090D`.
- **Hollow Outline Utility:** `.text-outline` = `color: transparent; -webkit-text-stroke: 1.5px rgba(255,255,255,0.30)`, used for large years (`2022 - 2026`, `2024 - 2026`) and the full-width footer name `SHABAN SAYED`.
- **Signature Components (`frontend/src/components/ui/Decorations.jsx`):** `EndpointLine` (1px white/75 line with hollow circle end caps), `DotMatrix` (5x6 grid of `#38B6FF` dots), `SectionHeading` (bold uppercase title + `h-1.5 w-32` `#38B6FF` bar), `DoubleChevron` (bold `>>` icon), `SkillCapsule` (hollow pill, `#38B6FF` hover), plus a `Glow` helper.
- **Layout:** One sticky navbar (`bg-[#07090D]/80 backdrop-blur-md`) with IntersectionObserver scroll-spy and smooth anchor scrolling (also from `/projects/:slug`); sections in order: Hero, Biography & Tech Stack, Education & Certificates, Experience, Selected Projects, Get In Touch; one unified footer. Static resume content lives in `frontend/src/data/resumeHighlights.js`.
- **Portraits:** `/images/hero-cutout.png` (transparent B&W cutout, Hero) and `/images/bio-portrait.jpg` (framed B&W portrait, Biography).
- **Copy rules:** Always spell `PORTFOLIO` correctly and use current years (`PORTFOLIO 2026`).

---

## 4. Database Schema Summary
- `AppUser` (inherits `IdentityUser` + `FullName`)
- `ProfileSettings` (Single row: `Id`, `FullName`, `JobTitle`, `Bio`, `HeroImageUrl`, `CvFileUrl`, `CvUpdatedAt`, `Email`, `Location`, `GitHubUrl`, `LinkedInUrl`, `IsAvailable`, `CvDownloadCount`)
- `Skill` (`Id`, `Name`, `Category` [Enum: Backend, Frontend, Database, Tools], `DisplayOrder`, `IsVisible`)
- `Project` (`Id`, `Title`, `Slug` [Unique], `ShortSummary`, `KeyHighlights` [newline-separated or JSON list], `Category`, `TechStack` [comma-separated], `GitHubUrl`, `LiveDemoUrl`, `Year`, `DisplayOrder`, `IsVisible`, `ViewCount`, `CreatedAt`)
- `ProjectImage` (`Id`, `ProjectId` [FK -> Project, Cascade Delete], `ImageUrl`, `IsCover`, `DisplayOrder`)
- `Certificate` (`Id`, `Title`, `Issuer`, `IssueDate`, `CredentialUrl`, `ImageUrl`, `DisplayOrder`, `IsVisible`)
- `ContactMessage` (`Id`, `SenderName`, `SenderEmail`, `Subject`, `MessageBody`, `IsRead`, `CreatedAt`)

---

## 5. Phased Implementation Roadmap

### Phase 0: Monorepo & Solution Scaffolding
**Goal:** Set up a clean, compiling Monorepo with the .NET 8 Clean Architecture solution and the React Vite frontend.
- **Tasks:**
  1. Initialize Git repository with proper root `.gitignore` covering `.NET` (`bin/`, `obj/`, `appsettings.Development.json` secrets if needed) and `Node` (`node_modules/`, `dist/`, `.env.local`).
  2. Create `backend/` with `PersonalPortfolio.sln` and 4 projects:
     - `Portfolio.Domain` (Class Library)
     - `Portfolio.Application` (Class Library -> references Domain)
     - `Portfolio.Infrastructure` (Class Library -> references Application & Domain)
     - `Portfolio.API` (ASP.NET Core Web API -> references Application & Infrastructure)
  3. Create `wwwroot/uploads/` folder structure (`projects`, `certificates`, `profile`, `cv`) with `.gitkeep` files.
  4. Create `frontend/` using Vite + React, install `tailwindcss`, `framer-motion`, `axios`, `react-router-dom`, `lucide-react`, and configure Tailwind to read custom CSS variables and support class-based dark mode (`darkMode: 'class'`).
  5. Add `frontend/.env.example` with `VITE_API_BASE_URL=https://localhost:7001`.
- **Verification:**
  - `dotnet build` succeeds with 0 errors in `backend/`.
  - `npm run dev` launches cleanly in `frontend/`.
- **Commit:** `git commit -m "chore: scaffold .NET 8 clean architecture solution and React Vite frontend"`

---

### Phase 1: Domain Layer, EF Core DbContext & Initial Database Migration
**Goal:** Define all entities, relationships, Fluent API configurations, and create the SQL Server database.
- **Tasks:**
  1. Create `SkillCategory` enum (`Backend`, `Frontend`, `Database`, `Tools`) and Domain entities (`ProfileSettings`, `Skill`, `Project`, `ProjectImage`, `Certificate`, `ContactMessage`) in `Portfolio.Domain`.
  2. Create `AppUser` (inheriting `IdentityUser`) in `Portfolio.Infrastructure/Identity/` (keeping Domain free of EF/Identity dependencies).
  3. Install EF Core 8, SQL Server provider, and Identity EF Core packages in `Portfolio.Infrastructure` (and Design tools in `Portfolio.API`).
  4. Create `AppDbContext : IdentityDbContext<AppUser>` and separate `IEntityTypeConfiguration<T>` classes for every entity (unique index on `Project.Slug`, max lengths, cascade delete on `Project -> ProjectImages`).
  5. Configure local SQL Server `DefaultConnection` in `appsettings.json`, register `AppDbContext` in `DependencyInjection.cs`, run `InitialCreate` migration, and apply it to SQL Server.
- **Verification:**
  - Database is created in SQL Server Management Studio (SSMS) with all Identity and Portfolio tables and foreign keys intact.
- **Commit:** `git commit -m "feat(db): add domain entities, fluent configurations, and initial EF Core migration"`

---

### Phase 2: Admin-Only Auth (Identity + JWT), Seeding & API Core Setup
**Goal:** Secure the backend with Admin-only JWT authentication, global error handling, CORS, and Swagger Bearer support.
- **Tasks:**
  1. Configure ASP.NET Core Identity + JWT Bearer authentication reading `JwtSettings` (`Key`, `Issuer`, `Audience`, `DurationInDays`) from `appsettings.json`.
  2. Implement `DbSeeder` that runs on startup to:
     - Create `Admin` role and seed the single Admin user from `AdminSeed` config (only if not already created).
     - Seed an initial default `ProfileSettings` row if the table is empty so the portfolio never crashes on first launch.
  3. Build `IAuthService` / `AuthService` and `AuthController` with `POST /api/auth/login` (and `GET /api/auth/me` protected by `[Authorize(Roles = "Admin")]`). No registration endpoint.
  4. Add Global Exception Handling middleware returning consistent JSON problem responses (`statusCode`, `message`, `errors`).
  5. Configure Static Files (`app.UseStaticFiles()`), CORS from `CorsSettings:AllowedOrigins`, and Swagger UI with JWT Bearer Authorization button.
- **Verification:**
  - Startup seeds Admin user and default `ProfileSettings` without errors.
  - Logging in via Swagger `POST /api/auth/login` returns a valid JWT token.
  - Calling `GET /api/auth/me` fails with `401` without token and returns `200` with token.
- **Commit:** `git commit -m "feat(auth): implement admin-only JWT auth, startup seeder, CORS, and error middleware"`

---

### Phase 3: File Storage Service, Repositories & Public API Endpoints
**Goal:** Build the data access layer, safe local file storage service, and all visitor-facing endpoints.
- **Tasks:**
  1. Implement `IGenericRepository<T>` + `IUnitOfWork` (or clean specific repositories) in `Portfolio.Application` / `Portfolio.Infrastructure`.
  2. Implement `IFileStorageService` / `LocalFileStorageService`:
     - Validates allowed extensions & max sizes (Images: `.jpg, .jpeg, .png, .webp` <= 5MB; CV: `.pdf` <= 10MB).
     - Saves files to `wwwroot/uploads/{folder}/{guid}{ext}` and returns relative URL `/uploads/{folder}/{guid}{ext}`.
     - Safely deletes existing files on disk when replaced or removed.
  3. Create Public DTOs and `IPublicPortfolioService` / `PublicPortfolioService`:
     - `GET /api/portfolio/home` -> returns `ProfileSettings`, visible `Skills` (ordered), visible `Projects` (ordered, with cover image), and visible `Certificates` (ordered) in one fast payload.
     - `GET /api/projects/{slug}` -> returns full project details + ordered gallery images and increments `ViewCount`.
     - `GET /api/profile/cv` -> increments `CvDownloadCount` and streams the uploaded PDF file with clean download filename.
     - `POST /api/contact` -> validates input and saves a new `ContactMessage` (`IsRead = false`).
- **Verification:**
  - Test all 4 public endpoints via Swagger.
  - Confirm `POST /api/contact` persists to SQL Server and `ViewCount` increments when fetching a project.
- **Commit:** `git commit -m "feat(api): add file storage service, repositories, and public portfolio endpoints"`

---

### Phase 4: Admin CMS API Endpoints
**Goal:** Complete all protected CRUD endpoints required by the Admin Dashboard.
- **Tasks:**
  1. Protect all controllers under `/api/admin/*` with `[Authorize(Roles = "Admin")]`.
  2. `AdminStatsController`: `GET /api/admin/stats` (Total Projects, Unread Messages, Total CV Downloads, Total Project Views, Recent 5 Projects, Recent 5 Messages).
  3. `AdminProfileController`:
     - `GET /api/admin/profile` & `PUT /api/admin/profile` (text fields & availability toggle).
     - `POST /api/admin/profile/hero-image` (replaces hero image, deletes old file).
     - `POST /api/admin/profile/cv` (replaces CV PDF, updates `CvUpdatedAt`, deletes old file).
  4. `AdminSkillsController`: Full CRUD + toggle visibility & reorder.
  5. `AdminCertificatesController`: Full CRUD with multipart image upload/replacement + delete old image on removal.
  6. `AdminProjectsController`:
     - Full CRUD (`Title`, auto-unique `Slug`, `ShortSummary`, `KeyHighlights`, `Category`, `TechStack`, links, `Year`, `DisplayOrder`, `IsVisible`).
     - Multi-image upload endpoint (`POST /api/admin/projects/{id}/images`), set cover image (`PATCH /api/admin/projects/{id}/images/{imageId}/cover`), and delete single image (`DELETE /api/admin/projects/{id}/images/{imageId}`).
     - Deleting a project removes all its image files from disk.
  7. `AdminMessagesController`: List messages (newest first), toggle read/unread (`PATCH /api/admin/messages/{id}/read`), delete message.
- **Verification:**
  - Test full CRUD lifecycle via Swagger (upload a project with 2 images, change cover, delete image, upload a sample PDF CV, test download via public endpoint, verify old files are deleted from `wwwroot/uploads/`).
- **Commit:** `git commit -m "feat(admin-api): implement protected admin CRUD, multi-image project upload, and stats API"`

---

### Phase 5: Frontend Foundation, Theme System & API Integration Layer
**Goal:** Set up the visual design system, Light/Dark switching, Axios client, Auth context, and app routing.
- **Tasks:**
  1. Create `frontend/src/styles/theme.css` defining all CSS variables for **Chalk & Oxblood (Light)** and **Noir & Oxblood (Dark)**, plus Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`).
  2. Build `ThemeContext` (persists user preference in `localStorage`, toggles `.dark` class smoothly on `<html>`).
  3. Build `api/axiosClient.js` configured with `import.meta.env.VITE_API_BASE_URL`, automatic JWT Bearer header attachment, and `401` auto-logout redirect.
  4. Build `AuthContext` and `ProtectedRoute` wrapper for `/admin/*` routes.
  5. Build a helper `getAssetUrl(relativePath)` to safely resolve backend `/uploads/...` URLs for both localhost and MonsterASP.NET.
  6. Create clean reusable UI primitives (`Button`, `Badge`, `Modal`, `Toast`, `Spinner`) and the minimalist `Navbar` (with `SS` geometric SVG monogram, smooth anchor links, Theme Toggle button, and `Download CV` button).
- **Verification:**
  - Frontend runs cleanly; Light/Dark toggle switches entire palette smoothly and persists on refresh.
  - Visiting `/admin` without login redirects cleanly to `/admin/login`.
- **Commit:** `git commit -m "feat(ui): setup Chalk & Oxblood design system, theme toggle, axios client, and routing"`

---

### Phase 6: Public Portfolio UI & Compact Project Showcase
**Goal:** Build the visitor-facing portfolio with an open, calm editorial layout and smooth animations.
- **Tasks:**
  1. Build modular sections in `frontend/src/components/public/`:
     - `HeroSection`: Availability indicator, bold typography (`Shaban Sayed` + job title), primary/secondary CTAs, and an editorial B&W monochrome portrait area with smooth edge/bottom blending (plus graceful placeholder if no image uploaded yet).
     - `AboutSection`: Clean, breathable editorial bio with location and social links.
     - `SkillsSection`: Organized cleanly by category (`Backend`, `Frontend`, `Database`, `Tools`) using crisp monospace tags without heavy box clutter.
     - `ProjectsSection`: Clean category filter tabs (`All` + dynamic categories), large visual project cards with cover image, title, short summary, tech pills, GitHub/Demo icons, and link to `/projects/:slug`.
     - `CertificatesSection`: Clean grid of certificates with preview image (lightbox modal on click), issuer, date, and verification link.
     - `ContactSection`: Split layout with direct links and a validated Contact Form that submits to `POST /api/contact` with instant success/error toast feedback.
  2. Build `ProjectDetailPage` (`/projects/:slug`): Compact, scannable 15-second showcase (Back button, Header + Live Demo & GitHub buttons, Main Image Gallery with clickable thumbnails, and a single clean two-column bottom strip for `Key Highlights` bullets and `Tech Stack` + Year).
  3. Add subtle, restrained Framer Motion scroll reveals (`viewport={{ once: true }}`) and smooth loading skeletons.
- **Verification:**
  - All data loads dynamically from the live `.NET 8` API.
  - Category filtering, project gallery switching, CV download, and Contact Form submission work in both Light and Dark modes on desktop and mobile widths.
- **Commit:** `git commit -m "feat(public-ui): build editorial public portfolio and compact project showcase page"`

---

### Phase 7: Admin Dashboard (Mini CMS) UI
**Goal:** Build a sleek, minimalist Admin Dashboard matching the Chalk & Oxblood aesthetic to manage 100% of site content without touching code.
- **Tasks:**
  1. Build `/admin/login` page (clean centered card, JWT login, error feedback).
  2. Build `AdminLayout` with a minimalist sidebar (`Overview`, `Projects`, `Skills`, `Certificates`, `Messages` with live unread count badge, `Profile & CV`), Theme Toggle, `View Live Site` link, and `Logout`.
  3. Build `OverviewPage`: 4 clean KPI cards (Projects, Unread Messages, CV Downloads, Project Views) + quick recent projects & recent messages lists.
  4. Build `ProjectsManagerPage`: Table/list with visibility switch, display order, Edit/Delete actions, and a clean Create/Edit form supporting multi-image drag-and-drop upload, cover image selection, and single image deletion.
  5. Build `SkillsManagerPage` and `CertificatesManagerPage`: Clean CRUD forms/modals with instant list updates and certificate image previews.
  6. Build `ProfileManagerPage`: Edit personal info, toggle availability, upload/preview Hero Portrait, and upload/replace CV PDF showing current file and last updated date.
  7. Build `MessagesInboxPage`: Clean inbox view with read/unread indicator, full message viewer modal/pane, toggle read status, and delete with confirmation.
- **Verification:**
  - End-to-end test: Add a project with 3 images from the Dashboard, add a skill, upload a certificate, upload a PDF CV, submit a message from the public form, mark it read in Inbox, and verify every change reflects immediately on the public site.
- **Commit:** `git commit -m "feat(admin-ui): build full mini CMS dashboard for projects, skills, certificates, profile, and inbox"`

---

### Phase 8: Polish, Production Hardening & Deployment Setup (MonsterASP.NET + Vercel)
**Goal:** Prepare the project for production hosting, verify responsive UX, and create deployment documentation.
- **Tasks:**
  1. Audit mobile responsiveness across all public pages and admin screens (collapsible mobile navbar & admin drawer).
  2. Add basic SEO meta tags, dynamic page titles (`Shaban Sayed | Full-Stack .NET Developer`), OpenGraph tags, and a clean custom `404 Not Found` page.
  3. Add `frontend/vercel.json` with SPA rewrite rule (`/* -> /index.html`) so direct visits to `/projects/fixngo` or `/admin` never return 404 on Vercel.
  4. Verify `Program.cs` production readiness:
     - Optional automatic `MigrateAsync()` toggle or clean SQL script generation note for MonsterASP.NET.
     - Ensure Swagger is disabled or controlled via config in Production (`EnableSwagger`).
     - Ensure `ForwardedHeaders` and proper CORS configuration for the live Vercel URL.
  5. Write a clear `README.md` documenting architecture, tech stack, local setup, and exact step-by-step deployment instructions for **MonsterASP.NET** (Backend + SQL Server) and **Vercel** (Frontend).
- **Verification:**
  - `dotnet publish -c Release` succeeds cleanly.
  - `npm run build` in `frontend/` succeeds with 0 warnings/errors and `npm run preview` works seamlessly.
- **Commit:** `git commit -m "chore(release): finalize responsive polish, Vercel SPA config, and deployment docs"`
