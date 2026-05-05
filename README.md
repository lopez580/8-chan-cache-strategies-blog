# 8chan — Next.js Cache Strategies Blog

A minimal blog application built to demonstrate the three caching strategies available in Next.js 15+ App Router.

## Tech Stack

- **Next.js 16** — App Router
- **Prisma ORM v7** — Database access
- **MySQL** — Hosted on Railway
- **Tailwind CSS v4** — Styling

## Cache Strategies

This project exposes three routes, each using a different caching strategy:

| Route | Strategy | Behavior |
|---|---|---|
| `/posts/force-cache` | `unstable_cache` with no revalidation | Data is frozen at build time. New posts won't appear until the next build. |
| `/posts/revalidate` | `unstable_cache` with `revalidate: 60` | Cache is refreshed every 60 seconds in the background. |
| `/posts/no-store` | No cache | Every request hits the database directly. Always fresh. |

## Features

- Login with predefined user (`alberto / alberto`)
- Create posts with title, content, optional image URL, and 4 emoji reactions
- Posts filtered by board (Tecnología, Deportes, Música, Random)
- Shows the latest 5 posts per board

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root:

```env
DATABASE_URL="your_mysql_connection_string"
NEXT_PUBLIC_URL="http://localhost:3000"
```

### 3. Run migrations and seed

```bash
npx prisma migrate dev
npx prisma db seed
```

### 4. Run in development

```bash
npm run dev
```

### 5. Run in production (required to observe cache behavior)

```bash
npm run build
npm run start
```

> Cache strategies only take effect in production mode. In development, all routes behave like `no-store`.

## Database Schema

- `User` — username and password
- `Board` — topic sections (Tecnología, Deportes, Música, Random)
- `Post` — title, content, optional image, author, board, and creation date