const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const loginForm = document.querySelector("#loginForm");
const signupForm = document.querySelector("#signupForm");

// Toggle between sign in and sign up
sign_up_btn.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
});

// Toast notification function
function showToast(message, isError = false) {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    const toastIcon = toast.querySelector(".toast-icon");

    toastMessage.textContent = message;

    if (isError) {
        toast.classList.add("error");
        toastIcon.className = "fas fa-exclamation-circle toast-icon";
    } else {
        toast.classList.remove("error");
        toastIcon.className = "fas fa-check-circle toast-icon";
    }

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Local storage management
function getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function getUserByUsernameOrEmail(usernameOrEmail) {
    const users = getUsers();
    return users.find(
        (user) => user.username === usernameOrEmail || user.email === usernameOrEmail
    );
}

// Login form handler
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const usernameOrEmail = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    const rememberMe = document.getElementById("rememberMe").checked;

    // Get user from local storage
    const user = getUserByUsernameOrEmail(usernameOrEmail);

    if (!user) {
        showToast("User not found. Please check your credentials.", true);
        return;
    }

    if (user.password !== password) {
        showToast("Incorrect password. Please try again.", true);
        return;
    }

    // Save login session
    if (rememberMe) {
        localStorage.setItem("currentUser", JSON.stringify(user));
    } else {
        sessionStorage.setItem("currentUser", JSON.stringify(user));
    }

    showToast(`Welcome back, ${user.fullName}! Redirecting...`);
    
    // In a real application, you would redirect to a dashboard or home page
    setTimeout(() => {
        alert(`Login successful!\n\nWelcome, ${user.fullName}!\nEmail: ${user.email}\nUsername: ${user.username}`);
        loginForm.reset();
    }, 1000);
});

// Sign up form handler
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const username = document.getElementById("signupUsername").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("signupConfirmPassword").value;

    // Validation
    if (password.length < 6) {
        showToast("Password must be at least 6 characters long.", true);
        return;
    }

    if (password !== confirmPassword) {
        showToast("Passwords do not match. Please try again.", true);
        return;
    }

    // Check if user already exists
    const users = getUsers();

    if (users.some((user) => user.email === email)) {
        showToast("Email already registered. Please use a different email.", true);
        return;
    }

    if (users.some((user) => user.username === username)) {
        showToast("Username already taken. Please choose another username.", true);
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        fullName,
        email,
        username,
        password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    showToast("Account created successfully! Please sign in.");
    
    // Switch to sign in form after successful registration
    setTimeout(() => {
        container.classList.remove("sign-up-mode");
        signupForm.reset();
    }, 1500);
});

// Check if user is already logged in (on page load)
window.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser") || "null"
    );

    if (currentUser) {
        showToast(`Welcome back, ${currentUser.fullName}!`);
    }
});

// Social login placeholders
document.querySelectorAll(".social-icon").forEach((icon) => {
    icon.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Social login coming soon!", false);
    });
});

// Forgot password placeholder
document.querySelector(".forgot-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    const email = prompt("Enter your email to reset password:");
    if (email) {
        showToast("Password reset link sent to your email!");
    }
});
