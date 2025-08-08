# Development & Testing Guide

## 🚀 Quick Start

1. **Clone and Install**:

   ```bash
   git clone <repository-url>
   cd ecom
   npm install
   ```

2. **Start Development Server**:

   ```bash
   npm run dev
   ```

   Visit: http://localhost:5173

3. **Build for Production**:
   ```bash
   npm run build
   npm run preview
   ```

## 🧪 Testing the Application

### Manual Testing Checklist

#### Navigation

- [ ] Click logo to return to homepage
- [ ] Navigate between Products, Cart, and Profile pages
- [ ] Check cart badge updates with item count
- [ ] Verify active page highlighting in navigation

#### Product Catalog (Dashboard)

- [ ] View all products with images, names, and prices
- [ ] Select different product variants
- [ ] Add products to cart with different variants
- [ ] Verify "Added to Cart!" feedback message
- [ ] Check out-of-stock products cannot be added
- [ ] Verify low stock warnings appear

#### Shopping Cart

- [ ] View added items with correct details
- [ ] Increase/decrease item quantities
- [ ] Remove items from cart
- [ ] Verify subtotal, tax, and shipping calculations
- [ ] Check free shipping threshold messaging
- [ ] Complete checkout process
- [ ] Verify cart clears after checkout

#### User Profile

- [ ] View user information (read-only)
- [ ] View existing addresses
- [ ] Add new addresses with all required fields
- [ ] Verify address validation (all fields required)
- [ ] Set default address option

### Browser Testing

Test in the following browsers:

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Responsive Testing

Test on different screen sizes:

- [ ] Mobile (320px - 768px)
- [ ] Tablet (768px - 1024px)
- [ ] Desktop (1024px+)

## 🔧 Development Workflow

### Adding New Features

1. **Create Feature Branch**:

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Add Types** (if needed):

   - Update `src/types/index.ts`
   - Add new interfaces/types

3. **Create Components**:

   - Add to appropriate directory
   - Export from index files
   - Follow TypeScript conventions

4. **Update State** (if needed):

   - Add action types to `AppAction`
   - Implement in reducer
   - Update initial state if needed

5. **Add Routes** (if needed):

   - Update `src/utils/routes.tsx`
   - Add to navigation

6. **Test Your Changes**:
   ```bash
   npm run dev
   npm run build
   npm run lint
   ```

### Code Style Guidelines

- Use TypeScript for all new code
- Follow existing naming conventions
- Use functional components with hooks
- Keep components small and focused
- Export from index files for clean imports
- Add proper TypeScript types for all props

### Debugging Tips

1. **React DevTools**: Install browser extension for component debugging
2. **Console Logging**: Add temporary console.logs for state debugging
3. **TypeScript Errors**: Fix all TypeScript errors before committing
4. **Build Errors**: Always test build process before deployment

## 📦 Project Structure Overview

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── layout/       # Layout components
│   └── product/      # Product-specific components
├── pages/            # Page components
├── context/          # React Context
├── store/            # State management
├── hooks/            # Custom hooks
├── types/            # TypeScript definitions
├── utils/            # Utility functions
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## 🐛 Common Issues & Solutions

### Build Issues

- **Tailwind CSS**: Ensure `@tailwindcss/postcss` is installed
- **TypeScript**: Check all type imports use `import type`
- **Missing Dependencies**: Run `npm install`

### Development Issues

- **Hot Reload**: Restart dev server if changes aren't reflecting
- **Port Conflicts**: Use `npm run dev -- --port 3001` for different port
- **TypeScript Errors**: Check editor TypeScript version matches project

### Runtime Issues

- **Context Errors**: Ensure components are wrapped with AppProvider
- **Router Errors**: Check BrowserRouter is properly configured
- **State Issues**: Use React DevTools to inspect state changes

## 🚀 Deployment

### Vercel (Recommended)

1. Connect GitHub repository
2. Auto-deploy on main branch push
3. Configure environment variables if needed

### Netlify

1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Traditional Hosting

1. Run `npm run build`
2. Upload `dist/` folder contents
3. Configure server for SPA routing

---

_Happy coding! 🎉_
