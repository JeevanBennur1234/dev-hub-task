# Web Recruitment Task - DevHub

A developer productivity dashboard application featuring a robust authentication system and an "UltraEdit-style" interface. Built with **Stack A** (Bootstrap 5, Express, SQLite, JWT).

## Project Overview

This project implements a 3-level recruitment task:
1.  **Level 1**: Responsive Login & Signup pages with split-screen layout and client-side validation.
2.  **Level 2**: An "UltraEdit-style" Dashboard with a collapsible sidebar, mock code editor, and dark/light theme toggle.
3.  **Level 3**: Full backend integration using Express, SQLite, and JWT for secure authentication.

## Getting Started

### Prerequisites
-   Node.js (v14+ recommended)
-   npm

### Installation & Running Locally

1.  **Clone/Navigate to the project**:
    ```bash
    cd web-recruitment-task
    ```

2.  **Install Server Dependencies**:
    ```bash
    cd server
    npm install
    ```

3.  **Initialize Database & Start Server**:
    The database (`db.sqlite`) is automatically initialized when the server starts.
    ```bash
    npm start
    ```
    *For development with auto-restart:*
    ```bash
    npm run dev
    ```

4.  **Access the Application**:
    Open your browser and navigate to:
    [http://localhost:3000](http://localhost:3000)

## API Endpoints

You can test the API using `curl` or Postman.

### 1. Signup
Create a new user account.
-   **URL**: `/api/auth/signup`
-   **Method**: `POST`
-   **Body**: JSON `{ "username": "...", "email": "...", "password": "..." }`

**Example**:
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username": "devuser", "email": "dev@example.com", "password": "Password123"}'
```

### 2. Login
Authenticate and receive a JWT token.
-   **URL**: `/api/auth/login`
-   **Method**: `POST`
-   **Body**: JSON `{ "email": "...", "password": "..." }`

**Example**:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "dev@example.com", "password": "Password123"}'
```

## Configuration

-   **Database**: The SQLite database file is located at `server/db.sqlite`.
-   **JWT Secret**: The secret key is currently hardcoded as `'super-secret-key-devhub'` in `server/routes/auth.js` and `server/middleware/authMiddleware.js`. **In a production environment, move this to a `.env` file.**
-   **Port**: Defaults to `3000`. Change via `PORT` environment variable.

## Implementation Status

| Feature | Status | Details |
| :--- | :---: | :--- |
| **Level 1: Auth Pages** | ✅ | Responsive split layout, Bootstrap 5, Validation |
| **Level 2: Dashboard** | ✅ | Sidebar, Editor Mock, Right Panel, Theme Toggle |
| **Level 3: Backend** | ✅ | Express, SQLite, JWT, Bcrypt, Middleware |
| **Bonus: Dark/Light Mode** | ✅ | Fully functional CSS variable toggle |
| **Bonus: Profile Page** | ❌ | Not implemented (Placeholder link exists) |
| **Bonus: Code Editor** | ⚠️ | Mock implementation (`contenteditable`) |

## Project Structure

```
web-recruitment-task/
├── public/              # Frontend static files (HTML)
├── src/
│   ├── css/             # Global and Dashboard styles
│   └── js/              # Client-side logic (Auth, Dashboard)
├── server/
│   ├── middleware/      # Auth middleware
│   ├── routes/          # API routes (Auth)
│   ├── index.js         # Express entry point
│   └── db.sqlite        # Database (auto-generated)
├── qa_test_cases.md     # QA Test Scenarios
└── README.md            # This file
```
