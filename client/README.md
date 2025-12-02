# React User Management Application

A modern user management system built with React and Vite, featuring full CRUD operations and a clean, responsive interface.

## Features

- **Complete CRUD Operations** - Create, read, update, and delete users
- **User Search** - Search functionality for finding users quickly
- **Data Table** - Clean table layout with user information display
- **Modal Dialogs** - Dedicated modals for viewing, editing, and deleting users
- **Error Handling** - Comprehensive error states and user feedback
- **CSS Modules** - Scoped styling for maintainable components
- **Responsive Design** - Works seamlessly across different screen sizes

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **CSS Modules** - Scoped component styling
- **REST API** - Backend integration for user data

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Nikoloff10/React-DynamicComponents-Exercise-SoftUni.git
cd React-DynamicComponents-Exercise-SoftUni/client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server and backend server:

--The backend server is NOT created by me

```bash
npm run dev
cd server
node server.js
```

4. Open your browser and navigate to `http://localhost:5173`

### Backend Server

Make sure the backend server is running on `http://localhost:3030`. The application expects the following endpoint:

- `GET/POST/PUT/DELETE /jsonstore/users`

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserTable.jsx
│   │   ├── UserTable.module.css
│   │   ├── UserRow.jsx
│   │   ├── UserDetails.jsx
│   │   ├── UserForm.jsx
│   │   ├── DeleteConfirm.jsx
│   │   ├── Pagination.jsx
│   │   └── Spinner.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── styles.css
└── package.json
```

## Component Architecture

- **App.jsx** - Root component managing state and API calls
- **UserTable.jsx** - Main table with error/empty state handling
- **UserRow.jsx** - Individual user row with action buttons
- **UserForm.jsx** - Modal for creating and editing users
- **UserDetails.jsx** - Modal for viewing detailed user information
- **DeleteConfirm.jsx** - Confirmation modal for user deletion
- **Header/Footer** - Layout components
- **SearchBar** - Search functionality component
- NOT implemented **Pagination** - Pagination controls
- NOT implemented **Spinner** - Loading indicator

## API Integration

The application communicates with a REST API at `http://localhost:3030/jsonstore/users`:

- **GET** - Fetch all users
- **POST** - Create new user
- **PUT** - Update existing user
- **DELETE** - Remove user

## License

This project is part of the SoftUni ReactJS course.
