// Authentication handler

// Register form submission
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validation
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }

        // Create user object
        const user = {
            fullname: fullname,
            email: email,
            phone: phone,
            address: address,
            password: password
        };

        // Store in localStorage (in real app, send to server)
        let users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            alert('Email already registered!');
            return;
        }

        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    });
}

// Login form submission
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Find matching user
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Store logged in user
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            if (remember) {
                localStorage.setItem('rememberMe', 'true');
            }
            
            alert('Login successful!');
            window.location.href = 'book.html';
        } else {
            alert('Invalid email or password!');
        }
    });
}

// Check if user is logged in
function checkLogin() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

// Auto-login if remember me was checked
window.addEventListener('load', function() {
    const rememberMe = localStorage.getItem('rememberMe');
    const currentUser = localStorage.getItem('currentUser');
    
    if (rememberMe === 'true' && !currentUser) {
        // Could auto-login here if needed
    }
});
