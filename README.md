# Authentication System Demo

A modern, production-ready authentication system built with **React 19**, **useActionState**, **React Hook Form**, **Zod**, and **Shadcn UI**. This project demonstrates best practices for form handling, validation, and user authentication in React applications.

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-7-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🚀 **React 19** with `useActionState` hook for managing form submissions
- 📝 **React Hook Form** for performant form state management
- ✅ **Zod** for type-safe schema validation
- 🎨 **Shadcn UI** for beautiful, accessible components
- 🔐 Complete **Login** and **Register** flows
- ⚡ Client-side and server-side validation
- 🎯 Type-safe with **TypeScript**
- 📱 Fully responsive design
- ♿ Accessibility-first approach
- 🌐 Easy API integration with clear placeholders

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [API Integration](#api-integration)
- [Available Scripts](#available-scripts)
- [Tech Stack](#tech-stack)
- [Documentation](#documentation)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm installed

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Start the development server:**

```bash
npm run dev
```

3. **Open your browser:**

Navigate to `http://localhost:5173`

### Demo Credentials

For testing the login form:
- **Email:** test@example.com
- **Password:** password123

## 📁 Project Structure

```
src/
├── components/
│   └── ui/              # Shadcn UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── form.tsx
│       ├── input.tsx
│       └── label.tsx
├── lib/
│   ├── actions.ts       # 🔴 REPLACE API CALLS HERE
│   ├── schemas.ts       # Zod validation schemas
│   ├── types.ts         # TypeScript type definitions
│   └── utils.ts         # Utility functions
├── pages/
│   ├── Home.tsx         # Landing page
│   ├── Login.tsx        # Login form
│   └── Register.tsx     # Registration form
├── App.tsx              # Router configuration
└── main.tsx             # App entry point
docs/
└── research-guide.md    # Comprehensive guide on useActionState
```

## 🔧 How It Works

### Form Flow

1. **User fills out the form** → React Hook Form manages state
2. **Client-side validation** → Zod schema validates instantly
3. **Form submission** → `useActionState` triggers action function
4. **Server validation** → Action validates data again with Zod
5. **API call** → Action sends data to your backend
6. **Handle response** → Success/error states update UI
7. **Display feedback** → User sees loading states, errors, or success

### useActionState Pattern

```typescript
const [state, formAction, isPending] = useActionState(loginAction, initialState);

// state: { success: boolean, message?: string, errors?: object, data?: any }
// formAction: Function to trigger the action
// isPending: Boolean indicating if action is in progress
```

### Validation Layers

1. **Client-side (immediate):** Zod schema via React Hook Form
2. **Server-side (secure):** Zod schema in action function
3. **API-side (final):** Your backend validation

## 🔌 API Integration

### Step 1: Update API Configuration

Open `src/lib/actions.ts` and find the `API_CONFIG` section:

```typescript
const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com/api', // ← CHANGE THIS
  ENDPOINTS: {
    LOGIN: '/auth/login',      // ← CHANGE THIS
    REGISTER: '/auth/register', // ← CHANGE THIS
  },
};
```

### Step 2: Replace Mock API Calls

In the same file, find the sections marked with:

```typescript
// ============================================
// REPLACE THIS SECTION WITH YOUR ACTUAL API CALL
// ============================================
```

### Step 3: Example Integration

```typescript
const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(validatedData),
});

if (!response.ok) {
  const errorData = await response.json();
  return {
    success: false,
    message: errorData.message || 'Login failed',
    errors: errorData.errors,
  };
}

const data = await response.json();

// Store token
if (data.token) {
  localStorage.setItem('authToken', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
}

return {
  success: true,
  message: 'Login successful!',
  data: data,
};
```

### Expected API Response Format

Your backend should return responses in this format:

**Success:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "123",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": {
    "email": ["Email not found"],
    "password": ["Incorrect password"]
  }
}
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🛠️ Tech Stack

### Core
- **React 19** - UI library with latest features
- **TypeScript** - Type safety
- **Vite** - Fast build tool

### Form Management
- **React Hook Form** - Performant form library
- **@hookform/resolvers** - Resolver for Zod integration

### Validation
- **Zod** - TypeScript-first schema validation

### UI Components
- **Shadcn UI** - Beautiful, accessible components
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible components
- **Lucide React** - Icon library

### Routing
- **React Router DOM** - Client-side routing

## 📚 Documentation

For an in-depth understanding of how this system works, check out:

- **[Research Guide](docs/research-guide.md)** - Comprehensive guide on useActionState, React Hook Form, and Zod integration

## 🎯 User Stories Implemented

✅ **Story 1:** Research useActionState with React Hook Form and Zod  
✅ **Story 2:** Login form using useActionState, RHF, Zod, and Shadcn UI  
✅ **Story 3:** Register form using useActionState, RHF, Zod, and Shadcn UI  
✅ **Story 4:** Authentication API integration with server actions  
✅ **Story 5:** Schema validation with Zod  
✅ **Story 6:** Custom authentication UI with Shadcn UI  

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [React Team](https://react.dev) for React 19 and useActionState
- [Shadcn](https://ui.shadcn.com) for the beautiful UI components
- [Colinhacks](https://github.com/colinhacks) for Zod
- [React Hook Form Team](https://react-hook-form.com) for the excellent form library

---

**Need Help?** Check the [Research Guide](docs/research-guide.md) or open an issue!
