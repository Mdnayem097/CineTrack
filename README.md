# CineTrack — Dynamic Movie Management Dashboard

CineTrack is a production-ready, minimalist client-side web application built with **React** and **Tailwind CSS**. It allows users to effortlessly track their favorite movies, build customized watchlists, toggle watched/unwatched states, and perform real-time multi-criteria filtering smoothly with an elegant user interface.

---

## Key Features

- **Dynamic Dashboard View**: Renders the movie collection cleanly in a fully responsive grid layout displaying Title, Genre, Release Year, and Poster.
- **Interactive Multi-Filters & Search**: 
  - Real-time client-side title search.
  - Tab switcher for quick filtering (*All, Watched, Unwatched, Watchlist*).
  - Custom dropdown for interactive **Genre Filtering**.
- **State Persistence**: Seamless synchronization with browser `localStorage` to retain movie records across page reloads.
- **Robust Validation**: Form validation on the "Add Movie" page preventing empty fields or invalid rating inputs (`0.0 - 10.0`).
- **Asynchronous UX Feedback**: Simulated artificial local delay (1.5s) showcasing modular loading spinners/skeleton states during initial state parsing for a premium user experience.

---

## Tech Stack & Prerequisites

Before setting up the project locally, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9.0.0 or higher)

**Technologies Used:** React, Vite, Tailwind CSS, React Router DOM, React Icons.

---

## Local Environment Setup Instructions

Follow these explicit step-by-step instructions to get your local development environment up and running:

### Step 1: Clone the Repository
Clone this repository to your local machine using git:
```bash
git clone <repository-url>
cd cinetrack