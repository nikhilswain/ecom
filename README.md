# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# E-Commerce App - Modular Architecture

A modern, production-ready e-commerce application built with React, TypeScript, and Tailwind CSS.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── index.ts
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── index.ts
│   ├── product/           # Product-specific components
│   │   ├── ProductCard.tsx
│   │   └── index.ts
│   └── Ecommerce.tsx      # [DEPRECATED] Original monolithic component
├── pages/                 # Page components
│   ├── Dashboard.tsx
│   ├── Cart.tsx
│   ├── Profile.tsx
│   └── index.ts
├── context/               # React Context
│   └── AppContext.tsx
├── store/                 # State management
│   ├── initialState.ts
│   └── reducer.ts
├── hooks/                 # Custom hooks
│   └── useAppContext.ts
├── types/                 # TypeScript definitions
│   └── index.ts
├── utils/                 # Utility functions
│   ├── routes.tsx
│   ├── pricing.ts
│   └── index.ts
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
├── index.css             # Global styles (Tailwind CSS)
└── index.ts              # Barrel export file
```

## 🚀 Features

- **Modular Architecture**: Clean separation of concerns with dedicated directories for components, pages, utilities, and types
- **TypeScript**: Full type safety with comprehensive interfaces and type definitions
- **React Router**: Proper client-side routing for SPA navigation
- **State Management**: Centralized state with React Context and useReducer
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Component Library**: Reusable UI components with consistent styling
- **Product Catalog**: Display products with variants and stock management
- **Shopping Cart**: Add/remove items, quantity management, and checkout flow
- **User Profile**: Address management and user information

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety and better developer experience
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library
- **Vite** - Fast build tool and development server

## 📦 Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## 🧩 Component Architecture

### UI Components (`/components/ui/`)

Reusable, styled components that can be used throughout the application:

- `Button` - Configurable button with multiple variants
- `Input` - Form input with label and error handling
- `Select` - Dropdown select component
- `Card` - Container component for content sections
- `Badge` - Small status/label indicators

### Layout Components (`/components/layout/`)

Components that define the overall structure:

- `Header` - Navigation bar with cart count and user actions

### Product Components (`/components/product/`)

Product-specific functionality:

- `ProductCard` - Display product information with add to cart functionality

### Pages (`/pages/`)

Full page components:

- `Dashboard` - Product catalog and main page
- `Cart` - Shopping cart with checkout functionality
- `Profile` - User profile and address management

## 🔄 State Management

The application uses React Context with useReducer for state management:

- **AppContext**: Provides global state and dispatch function
- **useAppContext**: Custom hook for accessing context with error handling
- **appReducer**: Handles all state updates with proper typing
- **initialState**: Default application state

### Available Actions:

- `SET_PAGE` - Navigate between pages
- `ADD_TO_CART` - Add product to cart
- `UPDATE_CART_QUANTITY` - Modify item quantities
- `REMOVE_FROM_CART` - Remove items from cart
- `CLEAR_CART` - Empty the cart
- `ADD_ADDRESS` - Add new user address

## 🎨 Styling

The application uses Tailwind CSS for styling with:

- Responsive design utilities
- Consistent color palette
- Component-level styling
- Hover and focus states
- Smooth transitions and animations

## 🔧 Development Guidelines

### Adding New Components

1. Create component in appropriate directory
2. Add TypeScript interfaces in `/types/index.ts`
3. Export from directory's `index.ts` file
4. Add to main `/src/index.ts` if needed

### State Management

1. Add action types to `AppAction` union type
2. Implement reducer case in `appReducer`
3. Use dispatch through `useAppContext` hook

### Routing

1. Add new routes in `/utils/routes.tsx`
2. Create corresponding page component
3. Update navigation in Header component

## 🚀 Future Enhancements

- [ ] Authentication and user management
- [ ] Product search and filtering
- [ ] Order history and tracking
- [ ] Payment integration
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] API integration
- [ ] Testing suite (Jest/React Testing Library)
- [ ] Storybook for component documentation
- [ ] Performance optimization with React.memo
- [ ] Internationalization (i18n)

## 📝 Migration Notes

The original monolithic `Ecommerce.tsx` component has been refactored into this modular structure. The old file is preserved but deprecated. All functionality has been moved to appropriate modules with improved TypeScript support and better separation of concerns.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
