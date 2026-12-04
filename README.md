# Coy Discover

A standalone, mobile-first swipe-based profile discovery application built using React, Vite, Node.js, Express, and SQLite. Developed as part of the Coy SDE Internship Assignment.

## 1. Project Overview

Coy Discover is a simple dating and profile-discovery application inspired by Coy. It allows users to explore profiles, like or pass on profiles, and discover mutual matches when two users express interest in each other.

The application provides a single-user demo experience with profile cards, swipe interactions, and match notifications. User actions are stored persistently in the backend, ensuring that previously swiped profiles do not appear again after refreshing the application.

## 2. Features

- **Profile Discovery:** Browse 30 seeded mock profiles.
- **Like and Pass:** Like or pass on profiles using interactive buttons.
- **Swipe Interaction:** Supports drag-based swipe gestures on both mobile and desktop.
- **Mutual Matching:** A match is created only when both users like each other.
- **Match Notification:** Displays an "It's a match!" screen when a mutual match occurs.
- **Matches Page:** View profiles that have mutually matched.
- **No Repeated Profiles:** Previously swiped profiles are automatically excluded from the discovery feed.
- **Empty State:** Displays a message when no more profiles are available.
- **Data Persistence:** SQLite stores swipe actions and matches across browser refreshes and server restarts.
- **Privacy:** Incoming likes are never exposed directly through the API.
- **Home Page:** Includes a demo Home section alongside Discover and Matches tabs.

## 3. Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- CORS

### Database
- SQLite

### Development Tools
- npm
- Git and GitHub
- Postman (API testing)

## 4. Project Folder Structure

```text
coy-discover-assignment/
│
├── backend/
│   ├── data/
│   │   └── coy.sqlite
│   ├── src/
│   │   ├── db.js
│   │   └── server.js
│   ├── package.json
│   └── ...
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

*Note: The folder structure above highlights the main project components. Additional files may exist in the actual implementation.*

## 5. Requirements

- Node.js 18+ (Node.js 20+ recommended)
- npm
- Git (optional, for cloning the repository)

## 6. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/coy-discover-assignment.git
cd coy-discover-assignment
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 2: Start the Backend

Open a terminal and run:

```bash
cd backend
npm install
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

The SQLite database is automatically created at:

```text
backend/data/coy.sqlite
```

On the first run, the application automatically seeds 30 mock profiles.

### Step 3: Start the Frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Open the URL displayed by Vite in your browser (usually):

```text
http://localhost:5173
```

## 7. API Documentation

The backend exposes the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend server status |
| GET | `/api/feed` | Retrieves profiles not yet swiped on |
| POST | `/api/swipe` | Records a like or pass action |
| GET | `/api/matches` | Retrieves mutual matches only |

### POST /api/swipe

Records the user's swipe action.

**Example Request:**

```json
{
  "profileId": 2,
  "action": "like"
}
```

The `action` field accepts:

- `like` – Expresses interest in a profile.
- `pass` – Skips a profile.

The backend checks whether the selected profile has already liked the demo user. If both users have liked each other, a mutual match is created and persisted in SQLite.

### GET /api/feed

Returns profiles that the demo user has not previously swiped on.

### GET /api/matches

Returns only mutual matches. Incoming likes are not exposed through this endpoint.

### GET /api/health

Provides a basic health check to verify that the backend server is running.

## 8. Application Screenshots

Add screenshots of your application after running it locally.

### Discover Page

<!-- Add your Discover page screenshot here -->

### Match Notification

<!-- Add your Match notification screenshot here -->

### Matches Page

<!-- Add your Matches page screenshot here -->

## 9. Demo Matching

Some seeded profiles have already liked the demo user.

Like those profiles to trigger a mutual match and display the match notification.

The application intentionally does not reveal which profiles have liked the user before a mutual match occurs.

## 10. Reset Demo Data

To reset the application and recreate the initial demo data:

1. Stop the backend server.
2. Delete the SQLite database file:

```text
backend/data/coy.sqlite
```

3. Restart the backend:

```bash
npm run dev
```

The database and 30 seeded profiles will be recreated automatically.

## 11. Project Objective

The objective of this project is to demonstrate practical full-stack development skills, including:

- Building responsive user interfaces using React.
- Developing RESTful APIs using Node.js and Express.
- Implementing swipe-based interactions.
- Designing mutual matching logic.
- Managing relational data using SQLite.
- Maintaining persistent application state.
- Integrating frontend and backend functionality.

## 12. Limitations and Notes

- The demo assumes a single logged-in user (`userId = 1`), as permitted by the assignment.
- Real authentication and user registration are not implemented.
- No real payment, messaging, or Coy platform integration is included.
- Profile photos use remote `images.unsplash.com` URLs, so an internet connection is required to load them.

---

**Developed as part of the Coy SDE Internship Assignment.**