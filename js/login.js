/* =====================================================
   LOGIN.JS — Validate form & authenticate (simulated)
===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect to home
    if (getUser()) {
        window.location.href = 'index.html';
        return;
    }

    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const serverError = document.getElementById('serverError');
    const loginBtn = document.getElementById('loginBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Reset
        [emailInput, passwordInput].forEach(i => i.classList.remove('is-invalid'));
        serverError.classList.add('d-none');

        const email = emailInput.value.trim();
        const password = passwordInput.value;
        let valid = true;

        // Validation
        if (!email) {
            emailError.textContent = 'Email is required';
            emailInput.classList.add('is-invalid');
            valid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            emailError.textContent = 'Invalid email format';
            emailInput.classList.add('is-invalid');
            valid = false;
        }

        if (!password) {
            passwordError.textContent = 'Password is required';
            passwordInput.classList.add('is-invalid');
            valid = false;
        } else if (password.length < 6) {
            passwordError.textContent = 'Minimum 6 characters required';
            passwordInput.classList.add('is-invalid');
            valid = false;
        }

        if (!valid) return;

        // Simulated auth delay
        loginBtn.disabled = true;
        btnText.classList.add('d-none');
        btnLoader.classList.remove('d-none');

        setTimeout(() => {
            const result = loginUser(email, password);
            if (result.success) {
                showToast('Login successful! Welcome back.', 'success');
                setTimeout(() => window.location.href = 'index.html', 800);
            } else {
                serverError.textContent = result.message;
                serverError.classList.remove('d-none');
                loginBtn.disabled = false;
                btnText.classList.remove('d-none');
                btnLoader.classList.add('d-none');
            }
        }, 800);
    });
});