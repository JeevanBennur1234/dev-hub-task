document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Validation Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/; // At least 8 chars, 1 upper, 1 number

    // Helper: Show/Hide Inline Errors
    function setFieldState(input, isValid, message = '') {
        if (isValid) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            input.setAttribute('aria-invalid', 'false');
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            input.setAttribute('aria-invalid', 'true');
            const feedbackId = input.getAttribute('aria-describedby');
            if (feedbackId) {
                const feedbackEl = document.getElementById(feedbackId);
                if (feedbackEl) feedbackEl.textContent = message;
            }
        }
    }

    // Helper: Validate Single Field
    function validateField(input) {
        const value = input.value.trim();
        const id = input.id;
        let isValid = true;
        let message = '';

        if (!value) {
            isValid = false;
            message = 'This field is required.';
        } else {
            if (id === 'email') {
                isValid = emailRegex.test(value);
                message = 'Please enter a valid email address.';
            } else if (id === 'password') {
                // Only validate strength on signup or if explicitly needed (login usually just checks existence)
                // But per requirements "Password strength: >= 8 chars, at least one uppercase, one number"
                // We'll apply it to signup. For login, we might just check not empty, but let's be consistent if requested.
                // Actually, for login, strict format validation reveals security policy, but it's fine for this task.
                if (signupForm || id === 'password') { 
                     // Apply strict check for signup, maybe looser for login? 
                     // Requirement says "Password strength...". Let's apply to both for now or just signup.
                     // Usually login just needs to be not empty. Let's stick to strict for signup, simple for login.
                     if (signupForm) {
                        isValid = passwordRegex.test(value);
                        message = 'Password must be 8+ chars, with 1 uppercase & 1 number.';
                     }
                }
            } else if (id === 'confirmPassword') {
                const password = document.getElementById('password').value;
                isValid = value === password;
                message = 'Passwords do not match.';
            }
        }

        setFieldState(input, isValid, message);
        return isValid;
    }

    // Attach Real-time Validation (on blur and input)
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('is-invalid')) {
                validateField(input);
            }
        });
    });

    // Form Submission Handler
    async function handleFormSubmit(e, formType) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries()); // Note: inputs need 'name' attr or we grab by ID manually
        
        // Manual data gathering since we used IDs mostly
        const payload = {};
        let isFormValid = true;
        
        // Validate all fields again
        Array.from(form.elements).forEach(el => {
            if (el.tagName === 'INPUT') {
                const valid = validateField(el);
                if (!valid) isFormValid = false;
                payload[el.id] = el.value;
            }
        });

        if (!isFormValid) {
            showAlert('Please fix the errors in the form.', 'danger');
            return;
        }

        const endpoint = formType === 'login' ? '/api/auth/login' : '/api/auth/signup';
        
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            
            if (response.ok) {
                if (formType === 'login') {
                    localStorage.setItem('token', result.token);
                    localStorage.setItem('user', JSON.stringify(result.user));
                    showAlert('Login successful! Redirecting...', 'success');
                    setTimeout(() => window.location.href = 'dashboard.html', 1000);
                } else {
                    showAlert('Signup successful! Redirecting to login...', 'success');
                    setTimeout(() => window.location.href = 'index.html', 1500);
                }
            } else {
                showAlert(result.message || 'An error occurred.', 'danger');
            }
        } catch (error) {
            console.error('Error:', error);
            showAlert('Server error. Please try again later.', 'danger');
        }
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => handleFormSubmit(e, 'login'));
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => handleFormSubmit(e, 'signup'));
    }

    function showAlert(message, type) {
        const alertPlaceholder = document.getElementById('alertPlaceholder');
        const wrapper = document.createElement('div');
        wrapper.innerHTML = [
            `<div class="alert alert-${type} alert-dismissible fade show" role="alert">`,
            `   <div>${message}</div>`,
            '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
            '</div>'
        ].join('');

        alertPlaceholder.innerHTML = '';
        alertPlaceholder.append(wrapper);
        
        // Auto dismiss after 5 seconds
        setTimeout(() => {
            const alert = bootstrap.Alert.getOrCreateInstance(wrapper.querySelector('.alert'));
            if(alert) alert.close();
        }, 5000);
    }
});

