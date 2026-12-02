
const authForm = document.getElementById("auth-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");

const nameGroup = document.getElementById("name-group");
const confirmGroup = document.getElementById("confirm-group");

const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const switchLink = document.getElementById("switch-link");

const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");
const eyebrow = document.getElementById("eyebrow");
const submitButton = document.getElementById("submit-button");
const switchText = document.getElementById("switch-text");
const formMessage = document.getElementById("form-message");

const authCard = document.getElementById("auth-card");
const dashboard = document.getElementById("dashboard");

const STORAGE_KEY = "accessly_demo_account";
const SESSION_KEY = "accessly_demo_session";

let currentMode = "login";

// Display validation errors
function showError(id, message) {
    document.getElementById(id).textContent = message;
}

// Clear all form errors
function clearErrors() {
    ["name-error", "email-error", "password-error", "confirm-error"]
        .forEach(id => showError(id, ""));

    formMessage.textContent = "";
    formMessage.className = "form-message";
}

// Show a message to the user
function showMessage(message, type = "error") {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// Switch between login and registration
function setMode(mode) {
    currentMode = mode;
    clearErrors();
    authForm.reset();

    const isRegistering = mode === "register";

    nameGroup.hidden = !isRegistering;
    confirmGroup.hidden = !isRegistering;

    loginTab.classList.toggle("active", !isRegistering);
    registerTab.classList.toggle("active", isRegistering);

    if (isRegistering) {
        eyebrow.textContent = "A NEW BEGINNING";
        formTitle.innerHTML = "Create your <em>account.</em>";
        formSubtitle.textContent = "Join us by creating your account.";
        submitButton.innerHTML = 'Create my account <span>→</span>';
        switchText.innerHTML =
            'Already have an account? <button type="button" id="switch-link">Sign in</button>';
    } else {
        eyebrow.textContent = "WELCOME BACK";
        formTitle.innerHTML = "Good to see you <em>again.</em>";
        formSubtitle.textContent = "Sign in to continue to your account.";
        submitButton.innerHTML = 'Sign in to your account <span>→</span>';
        switchText.innerHTML =
            'Don\'t have an account? <button type="button" id="switch-link">Create one</button>';
    }

    document.getElementById("switch-link").addEventListener("click", () => {
        setMode(isRegistering ? "login" : "register");
    });

    passwordInput.autocomplete = isRegistering
        ? "new-password"
        : "current-password";
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));

switchLink.addEventListener("click", () => setMode("register"));

// Show or hide passwords
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        const isHidden = input.type === "password";

        input.type = isHidden ? "text" : "password";
        button.textContent = isHidden ? "Hide" : "Show";
        button.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );
    });
});

// Create a password hash using the browser's Web Crypto API
async function hashPassword(password, salt) {
    const encoder = new TextEncoder();

    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const derivedBits = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: encoder.encode(salt),
            iterations: 100000,
            hash: "SHA-256"
        },
        keyMaterial,
        256
    );

    return Array.from(new Uint8Array(derivedBits))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Create a random salt for password hashing
function createSalt() {
    const randomValues = crypto.getRandomValues(new Uint8Array(16));

    return Array.from(randomValues)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Validate email addresses
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Register a new account
async function registerAccount() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    let valid = true;

    if (name.length < 2) {
        showError("name-error", "Please enter your full name.");
        valid = false;
    }

    if (!isValidEmail(email)) {
        showError("email-error", "Please enter a valid email address.");
        valid = false;
    }

    if (password.length < 8) {
        showError("password-error", "Your password must contain at least 8 characters.");
        valid = false;
    }

    if (password !== confirmPassword) {
        showError("confirm-error", "Your passwords do not match.");
        valid = false;
    }

    if (!valid) return;

    if (localStorage.getItem(STORAGE_KEY)) {
        showMessage("A demo account already exists in this browser. Please sign in instead.");
        return;
    }

    const salt = createSalt();
    const passwordHash = await hashPassword(password, salt);

    const account = {
        name,
        email,
        salt,
        passwordHash
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(account));

    showMessage("Your account has been created! You can now sign in.", "success");

    setMode("login");
    emailInput.value = email;
}

// Sign in to an existing account
async function loginAccount() {
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!isValidEmail(email)) {
        showError("email-error", "Please enter a valid email address.");
        return;
    }

    if (!password) {
        showError("password-error", "Please enter your password.");
        return;
    }

    const savedAccount = localStorage.getItem(STORAGE_KEY);

    if (!savedAccount) {
        showMessage("No account found. Please create an account first.");
        return;
    }

    const account = JSON.parse(savedAccount);

    if (account.email !== email) {
        showMessage("The email or password you entered is incorrect.");
        return;
    }

    const enteredHash = await hashPassword(password, account.salt);

    if (enteredHash !== account.passwordHash) {
        showMessage("The email or password you entered is incorrect.");
        return;
    }

    localStorage.setItem(SESSION_KEY, account.email);
    showDashboard(account);
}

// Display the dashboard
function showDashboard(account) {
    authCard.hidden = true;
    dashboard.hidden = false;

    document.getElementById("user-name").textContent = account.name;
    document.getElementById("dashboard-name").textContent = account.name;
    document.getElementById("dashboard-email").textContent = account.email;
}

// Return to the login screen
function showLoginScreen() {
    dashboard.hidden = true;
    authCard.hidden = false;
    setMode("login");
}

// Handle form submission
authForm.addEventListener("submit", async event => {
    event.preventDefault();
    clearErrors();

    submitButton.disabled = true;
    submitButton.style.opacity = "0.7";

    try {
        if (!window.crypto?.subtle) {
            showMessage("Please open this project using Live Server or localhost to use the authentication demo.");
            return;
        }

        if (currentMode === "register") {
            await registerAccount();
        } else {
            await loginAccount();
        }
    } catch (error) {
        console.error("Authentication error:", error);
        showMessage("Something went wrong. Please try again.");
    } finally {
        submitButton.disabled = false;
        submitButton.style.opacity = "1";
    }
});

// Log out
document.getElementById("logout-button").addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    showLoginScreen();
});

// Restore the signed-in session after refreshing
function restoreSession() {
    const sessionEmail = localStorage.getItem(SESSION_KEY);
    const savedAccount = localStorage.getItem(STORAGE_KEY);

    if (!sessionEmail || !savedAccount) return;

    try {
        const account = JSON.parse(savedAccount);

        if (account.email === sessionEmail) {
            showDashboard(account);
        } else {
            localStorage.removeItem(SESSION_KEY);
        }
    } catch (error) {
        localStorage.removeItem(SESSION_KEY);
    }
}

// Start the application
setMode("login");
restoreSession();
