# Test Plan - Web Recruitment Task

This document outlines the manual test cases for verifying the functionality of the DevHub application.

## 1. Authentication (Level 1 & 3)

### TC-AUTH-01: Signup Validation (Client-Side)
-   **Steps**:
    1.  Go to `/signup.html`.
    2.  Leave fields empty and click "Create Account".
    3.  Enter an invalid email (e.g., "test").
    4.  Enter a weak password (e.g., "pass").
    5.  Enter mismatched passwords.
-   **Expected**:
    -   Inline error messages appear for each invalid field.
    -   Form is not submitted.

### TC-AUTH-02: Successful Signup (End-to-End)
-   **Steps**:
    1.  Enter valid Name, Email, Strong Password (e.g., `TestUser1`, `test@test.com`, `Test1234`).
    2.  Click "Create Account".
-   **Expected**:
    -   Success alert appears.
    -   Redirects to `/index.html` after delay.
    -   Database `users` table contains the new record (verify via sqlite CLI if possible).

### TC-AUTH-03: Login Validation
-   **Steps**:
    1.  Go to `/index.html`.
    2.  Enter invalid email/password.
-   **Expected**:
    -   Error alert "Invalid credentials" appears.

### TC-AUTH-04: Successful Login
-   **Steps**:
    1.  Enter valid credentials from TC-AUTH-02.
    2.  Click "Sign In".
-   **Expected**:
    -   Success alert appears.
    -   Redirects to `/dashboard.html`.
    -   JWT token is stored in `localStorage`.

## 2. Dashboard & UI (Level 2)

### TC-DASH-01: Sidebar Navigation
-   **Steps**:
    1.  Log in and go to Dashboard.
    2.  Click the "Hamburger" icon (top left) or "Toggle" button.
-   **Expected**:
    -   **Desktop**: Sidebar collapses to icons only.
    -   **Mobile**: Sidebar slides in/out.

### TC-DASH-02: Theme Toggle
-   **Steps**:
    1.  Click the "Theme" button in the sidebar bottom.
-   **Expected**:
    -   UI switches between Dark and Light modes immediately.
    -   Preference is saved in `localStorage` (reload page to verify persistence).

### TC-DASH-03: Protected Route Check
-   **Steps**:
    1.  Clear `localStorage` (or open Incognito).
    2.  Navigate directly to `/dashboard.html`.
-   **Expected**:
    -   (If implemented) Redirects to login OR shows "Demo Mode" warning in console/UI.
    -   *Note: Current implementation allows demo access but warns in console.*

### TC-DASH-04: Logout
-   **Steps**:
    1.  Click "Logout" in sidebar or profile dropdown.
-   **Expected**:
    -   Redirects to `/index.html`.
    -   `localStorage` token is cleared.
