# Social Anti-Fake News System

A sample application built with Vue 3 + TypeScript + Vite, demonstrating news authenticity verification, comments & voting, and global state management with Pinia, along with sub-route data sharing.

## Features

- Basic news feed with pagination: Provides sufficient mock data with filtering and pagination support
- News details: Voting (not fake/fake) and comments, optional images, comments persisted to localStorage
- Voting linkage: Dynamically calculates news status (fake news/not fake news) based on comment statistics and reflects it in the news list
- Login/Register: Local user registration and login (localStorage simple demo)
- Profile page: Displays current user's comment statistics and recent 5 comments, supports navigation to news details
- Progress bar feedback: Shows top loading progress bar on route changes (NProgress)
- Routes and sub-routes: `/` news list, `/news/:id` news details, `/me` profile
- Responsive layout: Adapted for desktop and mobile (pure CSS)

## Tech Stack

- Frontend framework: Vue 3 (Composition API)
- Language & build: TypeScript + Vite
- Routing: Vue Router 4 (Hash mode)
- Global state: Pinia
- UI & styling: Native CSS (`src/style.css`), NProgress for route loading feedback
- Persistence: `localStorage` (comments and user information)

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check + build
npm run build

# Preview build output
npm run preview
```

## Project Structure (Brief)

```
src/
  main.ts                # Entry point, registers Pinia, Router, NProgress
  App.vue                # Top-level component (includes login state navigation)
  components/
    NewsList.vue         # News list, filtering, pagination
    NewsDetail.vue       # News details, voting and comments
    Profile.vue          # Profile page: statistics and recent comments
    Login.vue            # Local login/register
  stores/
    newsStore.ts         # News data and state linkage
    commentStore.ts      # Comment data and statistics, localStorage persistence
  style.css              # Global styles and NProgress custom styles
```

## Data and Persistence Strategy

- News data: Mock data stored in `newsStore`, used for demonstrating filtering and pagination
- Comment data: Stored in `commentStore` and persisted using `localStorage` (grouped by `comments_{newsId}`)
- Login information: `localStorage.login_user`

## Deployment with Vercel

> Note: This project includes built-in mock data for testing and has implemented pagination, making it convenient to verify data lists and pagination effects directly in the deployed environment.

The following uses Vercel as an example (if you use another platform named "Vercel", the principle is the same: the build output directory is `dist/` and static hosting is performed).

### Console One-Click Deployment

1. Push this repository to GitHub/GitLab/Bitbucket
2. Create a new project in Vercel console and import this repository
3. Framework Preset: Vue
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click Deploy, and you'll get a production URL after completion

### Deploy Using Vercel CLI

```bash
# Install vercel CLI (if not installed)
npm i -g vercel

# Build
npm run build

# First deployment will guide you through login and project initialization
vercel --prod

# Or explicitly specify (optional)
vercel --prod --confirm --yes --cwd .
```

Optional: Create `vercel.json` to specify static site output directory and routes (as needed):

```json
{
  "version": 2,
  "builds": [{ "src": "dist/**", "use": "@vercel/static" }],
  "routes": [{ "src": "/(.*)", "dest": "/dist/$1" }]
}
```

## Future Enhancements

- Replace mock data with backend APIs (e.g., Express + MySQL, repository already includes related dependency examples)
- Integrate more comprehensive verification processes and permission systems
- Introduce UI frameworks or design systems (e.g., Tailwind, Element Plus)
- Move comments to server-side storage with pagination/query optimization
