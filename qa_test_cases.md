# QA Test Cases - Auth Pages

## Login Page (`public/index.html`)

### TC-001: Empty Fields Validation
- **Action**: Click "Sign In" without entering any data.
- **Expected Result**: 
    - Both Email and Password fields show red borders.
    - Inline error messages appear: "Please provide a valid email address" and "This field is required".
    - Top alert box shows "Please fix the errors in the form".

### TC-002: Invalid Email Format
- **Action**: Enter "invalid-email" in Email field and click "Sign In".
- **Expected Result**: 
    - Email field shows red border.
    - Inline error message: "Please enter a valid email address".

### TC-003: Successful Login
- **Action**: Enter valid credentials (e.g., created via signup) and click "Sign In".
- **Expected Result**:
    - Top alert box shows "Login successful! Redirecting...".
    - Redirects to `dashboard.html`.

## Signup Page (`public/signup.html`)

### TC-004: Password Strength Validation
- **Action**: Enter "weak" in Password field.
- **Expected Result**:
    - Password field shows red border on blur.
    - Inline error: "Password must be 8+ chars, with 1 uppercase & 1 number".

### TC-005: Password Mismatch
- **Action**: Enter valid password in Password field, but different text in Confirm Password.
- **Expected Result**:
    - Confirm Password field shows red border.
    - Inline error: "Passwords do not match".

### TC-006: Successful Signup
- **Action**: Enter valid Name, Email, Strong Password (e.g., "Test1234"), and matching Confirm Password. Click "Create Account".
- **Expected Result**:
    - Top alert box shows "Signup successful! Redirecting to login...".
    - Redirects to `index.html`.

## Accessibility & Layout

### TC-007: Responsive Layout
- **Action**: Resize browser window from desktop to mobile width (< 992px).
- **Expected Result**:
    - **Desktop**: Split screen (Left: Image/Gradient, Right: Form).
    - **Mobile**: Single column, centered card, Image side hidden.

### TC-008: Accessibility Navigation
- **Action**: Use `Tab` key to navigate form.
- **Expected Result**:
    - Focus moves logically through fields.
    - Error states are announced (if using screen reader) via `aria-invalid` and `aria-describedby`.
