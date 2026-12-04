# 🎬 StreamHeim — OTT Movie & Series Discovery Platform

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TMDB API](https://img.shields.io/badge/TMDB-v3_API-01B4E4)](https://www.themoviedb.org/)
[![YouTube API](https://img.shields.io/badge/YouTube-Data_API_v3-FF0000?logo=youtube&logoColor=white)](https://developers.google.com/youtube/v3)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://streamheim.vercel.app)

![StreamHeim Home](home.jpg)

> **Discover, search, and stream movies & web series.**  
> A responsive OTT discovery platform powered by TMDB v3 metadata and YouTube Data API playback.

🚀 [Live Demo](https://streamheim.vercel.app) · 🐛 [Report Bug](https://github.com/JPSOMRAN/StreamHeim/issues) · ✨ [Request Feature](https://github.com/JPSOMRAN/StreamHeim/issues)

---

## 📑 Table of Contents
- [🌍 Overview](#-overview)
- [📸 Screenshots](#-screenshots)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [🔑 Environment Variables](#-environment-variables)
- [👤 Author](#-author)

---

## 🌍 Overview

**StreamHeim** is a modern dark-mode OTT movie and web series discovery web application built with **React**, **Vite**, and **Tailwind CSS**, and deployed on **Vercel**. It aggregates real-time catalog metadata, cast details, ratings, and recommendations from the **TMDB v3 API** alongside official trailers, movie scenes, and full-length free releases via the **YouTube Data API v3**.

Users can sign in or bypass authentication with one click to browse trending and regional catalogs, manage a persistent personal watchlist/favourites list, and track their watch history seamlessly across sessions.

---

## 📸 Screenshots

### 🏠 Landing & Home Feed
| Landing / Auth (`login.jpg`) | Home Catalog (`home.jpg`) |
| :---: | :---: |
| ![Landing & Auth](login.jpg) | ![Home Catalog](home.jpg) |

### 🕐 Watch History & Watchlist
| Watch History (`history.jpg`) | Watchlist & Favourites (`fav.jpg`) |
| :---: | :---: |
| ![Watch History](history.jpg) | ![Watchlist & Favourites](fav.jpg) |

### 🎥 Movie Player, Scenes & Details
| Full Movie Player (`moviepage.jpg`) | Trailer & Scene Player (`moviescene.jpg`) |
| :---: | :---: |
| ![Full Movie Player](moviepage.jpg) | ![Trailer & Scene Player](moviescene.jpg) |

| Metadata, Cast & Related Titles (`moviedetails.jpg`) |
| :---: |
| ![Movie Details](moviedetails.jpg) |

---

## ✨ Features

### 🔐 Authentication & Guest Browsing
- Editorial poster collage landing page with email onboarding (`Get Started`)
- One-click **Skip Login & Browse Free** mode for instant catalog access
- Session state persisted via React Context API and `localStorage`

### 🔍 Discovery, Search & Category Filtering
- Real-time search across movies and web series
- Curated category pills: **All**, **Free Movies**, **Indian**, **Hollywood**, **Asian**, **European**, **Web Series**, **Popular**, and **Trending**
- Rating badges, release years, and media-type tags on every title card

### ❤️ Watchlist, Favourites & Watch History
- Save and organize titles in a dedicated **Your Watchlist** / **Favourites** view
- Automatic **Watch History** strip tracking recently viewed movies and series
- Client-side persistence across page reloads via `localStorage`

### 🎬 Rich Title Details & Playback
- Embedded player supporting both **Trailer** and **Watch Full Movie (Free)** modes
- Complete title overview: TMDB rating, vote count, runtime, genres, synopsis, director, and producer
- **Where to Watch** OTT availability badges, interactive user rating pills, **Official Scenes & Clips**, **Cast**, and **Related Movies** recommendations

---

## 🛠️ Tech Stack

### Frontend & APIs
| Technology | Purpose |
| :--- | :--- |
| **React + Vite** | Component-based UI architecture and fast dev/production bundling |
| **Tailwind CSS** | Responsive dark-mode styling and layout utilities |
| **React Router** | Client-side SPA routing with Vercel rewrite rules (`vercel.json`) |
| **React Context + `localStorage`** | Lightweight global state for user session, watchlist, and watch history |
| **TMDB v3 API** | Movie/series metadata, search, credits, and recommendations |
| **YouTube Data API v3** | Official trailers, movie scenes, and full-length free movie streams |
| **Vercel** | Continuous deployment and production hosting |

---

## 📁 Project Structure

```text
StreamHeim/
├── frontend/                        # React + Vite Application
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Authentication & session state
│   │   ├── css/                     # Custom stylesheets
│   │   ├── pages/
│   │   │   └── LandingAuth.jsx      # Landing & sign-in view
│   │   ├── services/
│   │   │   └── api.js               # TMDB & YouTube API integration
│   │   ├── App.jsx                  # Root routes & layout
│   │   └── main.jsx                 # Entry point
│   ├── .env.example                 # Environment variable template
│   ├── package.json
│   ├── vercel.json                  # SPA routing rewrites for Vercel
│   └── vite.config.js
├── fav.jpg
├── history.jpg
├── home.jpg
├── login.jpg
├── moviedetails.jpg
├── moviepage.jpg
├── moviescene.jpg
└── README.md

## 🏗️ Architecture & Data Flow

```text
┌───────────────────┐      ┌──────────────────────────┐
│   React UI (Vite) │◄────►│ AuthContext & Watchlist  │
│  (Tailwind CSS)   │      │     (localStorage)       │
└─────────┬─────────┘      └──────────────────────────┘
          │
          ▼
┌───────────────────┐      ┌──────────────────────────┐
│  services/api.js  │─────►│   TMDB v3 REST API       │
│ (Debounced Fetch) │      │ (Metadata, Cast, Search) │
└─────────┬─────────┘      └──────────────────────────┘
          │
          ▼
┌───────────────────┐
│ YouTube Data API  │
│ (Trailers/Movies) │
└───────────────────┘
