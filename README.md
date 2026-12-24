# VLab - AI-Powered Workspace for Solo Builders

VLab is a minimalist workspace platform purpose built for solo builders. It provides an integrated environment for project ideation, planning, and development tracking.

Check it out at [https://v-lab.dev](https://v-lab.dev).

## 🚀 Features

### 📦 Core Modules

- **PRD (Product Requirements Documents)** - Create and manage detailed product specifications with AI assistance and full version control
- **Roadmap** - Visual project planning with phase management and milestone tracking
- **Tasks** - Minimalistic task management with priorities, progress tracking, and GitHub issue creation
- **Scratchpad** - Flexible note-taking and idea capture with tagging, search, and organization
- **Prompts** - AI prompt library for consistent and effective AI interactions with categorization
- **Design** - Design documentation, asset management, and AI-powered design task generation
- **Deployment** - Deployment checklists, configuration tracking, and platform-specific templates

### ⚡ Key Features

- **AI-Powered Kick-off Flow** - Transform ideas into structured workspaces with AI assistance
- **Version Control for PRDs** - Complete version history, side-by-side comparison, and change tracking
- **GitHub Integration** - Convert tasks directly into GitHub repository issues with OAuth authentication
- **Community Hub** - Share tools, prompts, and knowledge with other solo builders
- **Light/Dark Mode** - Comprehensive theme system with automatic persistence
- **Global Scratchpad** - Cross-project note-taking accessible from anywhere
- **Anonymous User Support** - Full functionality without registration, with seamless account claiming

### 🌟 Community Features

#### 💬 Posts & Discussions

- **Create and Share** - Share your tips, tricks, and experiences with the community
- **Rich Text Formatting** - Use Markdown to format your posts with headers, lists, bold/italic text, and links
- **Image Support** - Include images in your posts to better illustrate your points
- **Tagging System** - Add tags to make your posts more discoverable

#### 👍 Engagement Tools

- **Voting System** - Upvote/downvote posts and comments to highlight valuable content
- **Comments & Replies** - Engage in threaded discussions with other community members
- **Save Posts** - Bookmark posts to easily find them later

#### 🔍 Discovery & Filtering

- **Advanced Search** - Find relevant content with powerful search capabilities
- **Filter by Tools** - Browse content specific to tools like Bolt, Loveable, Replit, and V0
- **Category Filtering** - Filter by tip categories including Prompt Tricks, Integrations, Authentication, and more
- **Tag Filtering** - Discover content through topic-specific tags
- **Sorting Options** - Sort by newest, most popular, or trending content

#### 👤 User Profiles

- **Personalized Feed** - View your contributed and saved posts
- **Activity Tracking** - Keep track of your interactions and contributions
- **Profile Customization** - Personalize your community presence

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system (light/dark themes with neon accents)
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Authentication**: Supabase Auth with anonymous user support
- **Icons**: Lucide React
- **State Management**: Zustand with persistence
- **Drag & Drop**: react-beautiful-dnd
- **Date Handling**: date-fns
- **Markdown Rendering**: react-markdown

## 🎯 Getting Started

### 📋 Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (see `.nvmrc`)
- npm
- Supabase account

### 🛠️ Installation

1. Clone the repository:

```bash
git clone https://github.com/elite-flacco/vlab.git
cd vlab
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Optional - for GitHub integration
VITE_GITHUB_CLIENT_ID=your_github_oauth_app_client_id_here

# Optional - for Google Analytics tracking
VITE_GA_MEASUREMENT_ID=your_google_analytics_measurement_id_here
```

### 🛠️ GitHub Integration Setup

To enable GitHub integration for task-to-issue creation:

1. Create a GitHub OAuth App at https://github.com/settings/developers
2. Set the authorization callback URL to `{your-domain}/auth/github/callback`
3. Copy the Client ID to `VITE_GITHUB_CLIENT_ID` environment variable
4. Configure `GITHUB_CLIENT_SECRET` in your Supabase Edge Functions environment
5. Required OAuth scopes: `repo`, `user:email`

### 🗄️ Database and local server

1. Run database migrations:

```bash
# Apply the migrations in your Supabase dashboard or using the CLI
```

2. Start the development server:

```bash
npm run dev
```

## 🗄️ Database Schema

### 📊 Core Tables

- `profiles` - User profile information with anonymous user support
  - `is_anonymous` - Flag indicating guest/anonymous accounts
  - `anonymous_claimed_at` - Timestamp when anonymous account was converted
  - `email` - Unique partial index (allows multiple NULL emails for anonymous users)
- `projects` - Project containers
- `prds` - Product Requirements Documents with versioning
- `prd_versions` - Complete version history for PRDs
- `tasks` - Task management with dependencies and priorities
- `roadmap_items` - Project roadmap and milestone tracking
- `scratchpad_notes` - Flexible note-taking system
- `prompts` - AI prompt library and templates
- `secrets` - Encrypted storage for sensitive data (values never retrieved in SELECT queries)
- `deployment_items` - Deployment checklists and configuration tracking
- `design_items` - Design documentation and asset management
- `github_tokens` - Encrypted GitHub OAuth tokens for user authentication
- `github_repositories` - User's connected GitHub repositories for issue creation
- `posts`, `comments`, `votes` - Community features for social interaction

### 📝 Version Control System

The PRD versioning system provides:

- **Automatic Version Tracking** - Every PRD update creates a new version
- **Complete History** - Full content and metadata for each version
- **Version Comparison** - Side-by-side comparison of any two versions
- **Change Descriptions** - Optional descriptions for each version update

### 👤 Anonymous User Support

VLab supports full functionality for anonymous users without requiring registration:

- **Multiple Anonymous Sessions** - Database schema supports unlimited concurrent anonymous users via partial unique index on email field
- **Full Feature Access** - Anonymous users can create projects, use all modules, and interact with community features
- **Seamless Account Claiming** - Convert anonymous accounts to registered accounts while preserving all data
- **Data Transfer System** - Comprehensive database functions (`transfer_anonymous_data()`, `claim_anonymous_account()`) ensure zero data loss during conversion
- **Schema Support** - `is_anonymous` flag and `anonymous_claimed_at` timestamp track account lifecycle

#### Database Schema Design

- Email field allows NULL for anonymous users (enforced via check constraint for non-anonymous users)
- Partial unique index on email permits multiple NULL values while enforcing uniqueness for registered users
- RLS policies properly handle both authenticated and anonymous user access patterns
- `handle_new_user()` function includes auth schema in search_path for reliable profile creation

#### ⚙️ Database Functions

- `create_prd_version()` - Automatically creates version snapshots
- `get_prd_version_comparison()` - Returns comparison data for two versions
- `handle_new_user()` - Automatically creates profiles for new users, supports anonymous users with proper schema handling
- `transfer_anonymous_data()` - Database function for transferring anonymous user data during account claiming
- `claim_anonymous_account()` - Database function for converting anonymous accounts to registered accounts

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Auth/           # Authentication components
│   ├── Community/      # Community posts, comments, and profiles
│   ├── ErrorBoundary/  # Application error boundary
│   ├── GitHub/         # GitHub integration components
│   ├── Kickoff/        # AI-powered project setup
│   ├── Layout/         # App layout components
│   ├── PRD/            # PRD-specific components (including versioning)
│   ├── Projects/       # Project management components
│   ├── Settings/       # Settings page sections
│   ├── Workspace/      # Workspace module components
│   └── common/         # Shared utility components
├── lib/                # Utility libraries
│   ├── analytics.ts    # Google Analytics helpers
│   ├── communityApi.ts # Community Edge Function client
│   ├── deploymentTemplates.ts # Deployment checklist templates
│   ├── github.ts       # GitHub API integration and OAuth
│   ├── openai.ts       # OpenAI proxy client
│   ├── supabase.ts     # Database operations
│   └── utils.ts        # General utilities
├── pages/              # Main application pages
│   ├── modules/        # Individual module detail views
│   ├── auth/           # GitHub OAuth callback
│   ├── Community.tsx   # Community hub
│   ├── Dashboard.tsx   # User dashboard
│   ├── GlobalScratchpad.tsx
│   ├── KickoffFlow.tsx # AI-powered project setup
│   ├── Landing.tsx     # Public landing and sign-in
│   ├── Workspace.tsx   # Main workspace view
│   └── Settings.tsx    # User settings
├── stores/             # State management
│   ├── authStore.ts    # Authentication state
│   ├── projectStore.ts # Project management state
│   └── themeStore.ts   # Theme management state
└── types/              # TypeScript type definitions
```

Supabase SQL lives in `supabase/migrations/`. Edge Functions live in `supabase/functions/`.

## 🔌 API Integration

### 🤖 OpenAI Integration

VLab integrates with OpenAI for:

- Idea refinement and PRD generation
- Roadmap creation from PRDs
- Task breakdown from roadmaps
- Prompt suggestions and optimization

### 📡 Supabase Integration

- Real-time data synchronization
- Row Level Security for multi-tenant data isolation
- Automatic user profile creation
- Encrypted secret storage

## 💻 Development

### 📝 Available Scripts

#### Development

- `npm run dev` - Start development server with hot reload

#### Build & Preview

- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

#### Code Quality

- `npm run lint` - Run ESLint for code quality checks (strict mode, no warnings allowed)
- `npm run lint:fix` - Auto-fix ESLint issues where possible
- `npm run lint:check` - Run ESLint in quiet mode for CI/CD
- `npm run typecheck` - Run TypeScript type checking without emitting files
- `npm run knip` - Fail on unused files, exports, and dependencies

#### Formatting

- `npm run format` - Auto-format code with Prettier (includes TypeScript, React, CSS, and Markdown files)
- `npm run format:check` - Check code formatting compliance

### 🎨 Code Style

- **TypeScript** for type safety across all components
- **ESLint** for code quality (strict mode, zero warnings policy)
- **Prettier** for consistent code formatting (configured in `.prettierrc`)
  - 80 character line width
  - 2 space indentation
  - Semicolons enabled
  - LF line endings
- **Tailwind CSS** for utility-first styling
- **Component-based architecture** with feature-based organization

### 🔒 Security

VLab implements comprehensive security measures:

- **Row Level Security (RLS)** - All database tables protected with multi-tenant isolation
- **Content Security Policy (CSP)** - Strict CSP headers configured for production deployment (see `public/_headers`)
- **Encrypted Secrets Storage** - Sensitive credentials encrypted at rest, never retrieved in SELECT queries
- **Input Validation** - Comprehensive client and server-side validation
- **OAuth Security** - Secure token storage with encryption for GitHub integration

### 🔄 CI/CD

Automated workflows for continuous integration and delivery:

- **CI Pipeline** (`.github/workflows/ci.yml`) - Runs type checking, linting, knip, format checks, and production builds
- **Claude Code Assistant** (`.github/workflows/cc-assistant.yml`) - AI-powered code reviews and suggestions
- **Auto-review** (`.github/workflows/cc-auto-review.yml`) - Automated PR reviews
- **README updates** (`.github/workflows/changelogbot.yml`) - Weekly README update workflow
- **Dependabot Auto-merge** (`.github/workflows/auto-merge-dependabot.yml`) - Automatically merges dependency updates after CI

There is no automated test suite.

## 🚢 Deployment

The application is designed to be deployed on modern hosting platforms:

1. Build the application:

```bash
npm run build
```

2. Deploy the `dist` folder to your hosting provider
3. Ensure environment variables are configured in your hosting environment
4. Set up your Supabase database with the provided migrations

### 🛡️ Deployment Configuration

- **Security Headers** (`public/_headers`) - Content Security Policy and security headers configuration
- **Redirects** (`public/_redirects`) - SPA routing configuration for static hosting platforms
- **Environment Variables** - Configure all required environment variables in your hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run typecheck`, `npm run lint`, `npm run knip`, `npm run format:check`, and `npm run build`
5. Submit a pull request

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Join our community discussions

---

Built with ❤️ for the solo builder community.

## Model retirement migration (December 2026)

The Supabase `openai-proxy` Edge Function uses `gpt-6.1-terra`. Deploy the Edge Function after pulling this update (`supabase functions deploy openai-proxy`); a frontend deployment alone does not publish the function. No model environment variable is required.
