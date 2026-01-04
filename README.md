# E-Commerce App 🛍️

A modern, high-performance e-commerce platform built with **React 19**, **TypeScript**, and **Redux Toolkit**. This application provides a seamless shopping experience with user authentication, category-based browsing, cart management, and a wishlist system.

## 🚀 Key Features

- **User Authentication**: Secure Login and Registration system using `json-server-auth`.
- **Product Catalog**: Browse products organized by categories.
- **Shopping Cart**: Add, remove, and manage quantities of items in your cart. Persistent storage ensures your cart is saved between sessions.
- **Wishlist**: Save your favorite products for later.
- **Order Management**: View your past orders and order details.
- **Responsive Design**: Fully responsive UI built with **React-Bootstrap** and **Tailwind CSS**.
- **Form Validation**: Robust client-side validation using **React Hook Form** and **Zod**.
- **Smooth Animations**: Interactive UI elements with **Lottie React** and **FontAwesome** icons.

## 🛠️ Tech Stack

- **Core**: React 19, Vite, TypeScript
- **State Management**: Redux Toolkit, Redux Persist
- **Routing**: React Router DOM (v7)
- **Styling**: Tailwind CSS, React-Bootstrap
- **Forms & Validation**: React Hook Form, Zod
- **API Handling**: Axios
- **Animations & Icons**: Lottie React, FontAwesome
- **Backend Mocking**: JSON Server & JSON Server Auth

## 📦 Project Structure

```text
src/
├── assets/         # Static assets like images and Lottie animations
├── components/     # Reusable UI components (Auth, eCommerce, feedback, forms, etc.)
├── hooks/          # Custom React hooks
├── layouts/        # Layout components (MainLayout)
├── models/         # TypeScript interfaces and types
├── pages/          # Page components (Home, Products, Cart, Wishlist, etc.)
├── routes/         # Application routing configuration
├── services/       # API service configurations
├── store/          # Redux store, slices, and async actions
├── types/          # Shared type definitions
├── utils/          # Helper functions logic
└── validation/     # Zod validation schemas
```

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd e-commerce-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file (or use the existing `env.env`) and add any necessary configurations.

### Running the Application

This project uses a mock backend. To run both the frontend and the mock server concurrently:

```bash
npm start
```

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **API Server**: [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev`: Starts the Vite development server.
- `npm start`: Starts both Vite and the JSON Server (for the mock backend) concurrently.
- `npm run build`: Compiles the application for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Previews the production build locally.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


