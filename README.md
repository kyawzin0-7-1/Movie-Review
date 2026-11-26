# Movie Review App

A modern movie discovery and review web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and the **TMDB API**. Users can browse movies by genre, search for specific titles, view detailed movie information with cast lists, and explore actor profiles.

## Features

- **Browse by Genre:** Persistent sidebar navigation with active state highlighting (`usePathname`) and dynamic genre routing (`/genre/[name]/[id]`).
- **Movie Search:** Real-time search functionality powered by URL query parameters (`/search?q=...`).
- **Movie Details:** Dedicated detail pages (`/detail/[id]`) featuring hero banners, movie overviews, and cast lists.
- **Person / Cast Profiles:** Actor detail pages (`/person/[id]`) displaying biographies, personal details, and a "Known For" movie carousel.
- **Optimized Performance:** Built with React Server Components, Next.js Caching (`"use cache"`), and `<Suspense>` boundaries for smooth loading states.

## Tech Stack

- **Framework:** Next.js 16 (App Router & Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, shadcn/ui, Lucide Icons
- **Data Source:** [TMDB (The Movie Database) API](https://www.themoviedb.org/documentation/api)

## Project Structure

```text
app/
├── detail/[id]/page.tsx       # Movie detail & cast page
├── genre/[name]/[id]/page.tsx # Movies filtered by genre
├── person/[id]/page.tsx       # Actor biography & known-for movies
├── search/page.tsx            # Movie search results
├── layout.tsx                 # Root layout with header & genre sidebar
├── loading.tsx                # Global loading UI
├── not-found.tsx              # Custom 404 page
└── page.tsx                   # Home page
components/
├── genre-sidebar.tsx          # Client component for active genre navigation
├── post-card.tsx              # Reusable movie card component
└── ui/                        # Reusable UI primitives (Button, Input)
types/
└── global.ts                  # TypeScript interfaces for TMDB data
```
