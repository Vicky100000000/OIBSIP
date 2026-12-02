# Accessly ✦

**A Login Authentication System**

*Your account, your space.*

## About the Project

Accessly is a simple login and registration web application developed to demonstrate the basic concepts of user authentication and account management.

The application allows users to create an account, sign in using their registered credentials, access a personalised dashboard, and log out when they are finished.

The project focuses on creating a clean, user-friendly interface while implementing essential authentication features using HTML, CSS, and JavaScript.

## Features

- **User Registration:** Create an account using a full name, email address, and password.
- **User Login:** Sign in using previously registered credentials.
- **Form Validation:** Validate required fields, email addresses, and password requirements.
- **Password Visibility:** Toggle password visibility when entering credentials.
- **Password Hashing:** Use the browser's Web Crypto API with PBKDF2 and a random salt to hash passwords in this demonstration.
- **Personalised Dashboard:** Display the signed-in user's name and account information.
- **Session Persistence:** Keep the demonstration session active after refreshing the page.
- **Logout:** Allow users to end their current session.
- **Responsive Design:** Provide a layout that adapts to different screen sizes.

## Technologies Used

- **HTML5:** Provides the structure of the application.
- **CSS3:** Handles styling, layout, colours, and responsive design.
- **JavaScript:** Implements the registration, login, validation, and session functionality.
- **Web Crypto API:** Demonstrates password hashing using PBKDF2.
- **Browser Local Storage:** Stores the demonstration account and session information.
- **Google Fonts:** Provides the typography used throughout the interface.

## Design and User Interface

Accessly uses a soft lavender, cream, and plum colour palette to create a clean and welcoming appearance.

The interface features rounded cards, subtle shadows, simple navigation tabs, and a personalised dashboard. The design aims to make the registration and login experience straightforward and pleasant.

## How to Run the Project

1. Download or clone the repository.
2. Open the `WebDev-L2-Task4-Login-Authentication` folder in Visual Studio Code.
3. Open `index.html`.
4. Right-click and select **Open with Live Server**.
5. Register a demonstration account.
6. Sign in using the credentials you created.
7. Explore the dashboard and test the logout functionality.

A local server such as Live Server is recommended because the project uses the Web Crypto API.

## Project Structure

```text
WebDev-L2-Task4-Login-Authentication/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## What I Learned

Building Accessly gave me practical experience with:

- Creating structured forms using HTML.
- Designing responsive interfaces using CSS.
- Handling form submissions and user interactions with JavaScript.
- Validating user input.
- Working with browser storage.
- Understanding password hashing and the Web Crypto API.
- Managing login sessions in a browser-based demonstration.
- Organising and documenting a web development project.

## Security Disclaimer

Accessly is an educational, frontend-only authentication demonstration.

Account information and session data are stored in the browser's Local Storage. Although passwords are hashed in this demonstration, client-side authentication is not suitable for protecting real user accounts.

A production authentication system would require a trusted backend or authentication provider, secure server-side credential handling, and appropriate session management.

## Acknowledgement

Created as part of the **Oasis Infobyte Web Development and Designing Internship (OIB-SIP)**.

Thank you for exploring Accessly!

*Your account, your space. ✦* 