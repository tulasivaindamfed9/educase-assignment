# PopX Authentication App

A pixel-perfect React application based on the provided UI designs. The application allows users to create an account, log in, and view their profile. It is built using React, Redux Toolkit, React Router DOM, LocalStorage, and external CSS.

## Live Demo

Add your deployed Vercel URL here:

```
to be added
```

## Features

- Pixel-perfect UI matching the provided design
- Mobile app interface centered on desktop
- Responsive design for mobile devices
- User Registration
- Login Authentication
- Profile Page
- Protected Routes
- Logout Functionality
- Form Validation
- Duplicate Email Validation
- LocalStorage Persistence
- Redux Toolkit State Management
- Reusable Components
- Clean Folder Structure

---

## Tech Stack

- React (Vite)
- React Router DOM
- Redux Toolkit
- React Redux
- JavaScript (ES6+)
- HTML5
- CSS3 (External CSS)
- LocalStorage

---

## Folder Structure

```
src/
│
├── assets/
│
├── components/
│   ├── Button/
│   ├── Header/
│   ├── InputField/
│   ├── MobileContainer/
│   └── ProtectedRoute/
│
├── pages/
│   ├── Welcome/
│   ├── Register/
│   ├── Login/
│   └── Profile/
│
├── redux/
│   ├── authSlice.js
│   └── store.js
│
├── services/
│   └── localStorageService.js
│
├── styles/
│   ├── global.css
│   └── variables.css
│
├── utils/
│   └── validation.js
│
├── App.jsx
└── main.jsx
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/yourusername/popx-app.git
```

Go to the project directory

```bash
cd popx-app
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev

---

## Application Flow

### Welcome Page

- Create Account
- Login

### Register

- Enter user details
- Required field validation
- Email format validation
- Phone number validation
- Duplicate email validation
- Store user data in LocalStorage
- Redirect to Login page

### Login

- Validate credentials
- Show appropriate error messages
- Store authenticated user in Redux Toolkit
- Persist login using LocalStorage
- Redirect to Profile page

### Profile

- Display logged-in user information
- Protected Route
- Logout functionality

---

## Validation

### Registration

- Full Name is required
- Phone Number is required
- Valid 10-digit phone number
- Email is required
- Valid email format
- Password is required
- Minimum password length validation
- Duplicate email prevention

### Login

- Email required
- Password required
- User must be registered
- Password must match

---

## State Management

Redux Toolkit is used to manage the authenticated user's session.

LocalStorage is used to persist:

- Registered Users
- Logged-in User

---

## Responsive Design

- Mobile-first layout
- Mobile interface centered on desktop
- Full-width layout on mobile devices
- Reusable UI components

---


## Author

**Tulasi Vaindam**

Frontend Developer

GitHub: https://github.com/tulasivaindamfed9

LinkedIn: https://www.linkedin.com/in/tulasi-vaindam/
